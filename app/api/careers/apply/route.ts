import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { roles } from "@/components/careers-page/data";
import { getMongoDb } from "@/lib/mongodb";

const STORAGE_DIR = path.join(process.cwd(), "storage");
const RESUMES_DIR = path.join(STORAGE_DIR, "resumes");
const JSON_PATH = path.join(STORAGE_DIR, "applications.json");
const CSV_PATH = path.join(STORAGE_DIR, "applications.csv");

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTS = new Set([".pdf", ".doc", ".docx"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CSV_HEADER = [
    "Application ID",
    "Submitted At",
    "Role",
    "Role Slug",
    "Full Name",
    "Email",
    "Phone",
    "Portfolio / LinkedIn",
    "Cover Note",
    "Resume File",
    "Resume URL",
    "Status",
];

function escapeCsv(value: string): string {
    if (/[",\n\r]/.test(value)) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}

function sanitizeFileName(name: string): string {
    return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}

export async function POST(request: Request) {
    let formData: FormData;
    try {
        formData = await request.formData();
    } catch {
        return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
    }

    // Honeypot check for automated bots
    const honeypot = String(formData.get("website") ?? "").trim();
    if (honeypot) {
        return NextResponse.json({ ok: true, applicationId: "QBX-000000" }, { status: 201 });
    }

    const roleSlug = String(formData.get("roleSlug") ?? "").trim();
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const phone = String(formData.get("phone") ?? "").trim();
    const portfolioUrl = String(formData.get("portfolioUrl") ?? "").trim();
    const coverNote = String(formData.get("coverNote") ?? "").trim();
    const resumeEntry = formData.get("resume");

    const matchedRole = roles.find((r) => r.slug === roleSlug);
    if (!matchedRole) {
        return NextResponse.json({ error: "Please select a valid internship role." }, { status: 400 });
    }
    if (fullName.length < 2) {
        return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
        return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone.length < 7) {
        return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
        return NextResponse.json({ error: "Please attach your resume (PDF, DOC, or DOCX)." }, { status: 400 });
    }
    if (resumeEntry.size > MAX_RESUME_BYTES) {
        return NextResponse.json({ error: "Resume file must be 5 MB or smaller." }, { status: 400 });
    }

    const ext = path.extname(resumeEntry.name).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
        return NextResponse.json({ error: "Only PDF, DOC, or DOCX resumes are accepted." }, { status: 400 });
    }

    const applicationId = `QBX-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const submittedAt = new Date().toISOString();
    const safeFileName = `${applicationId}-${sanitizeFileName(resumeEntry.name)}`;
    const resumeFilePath = path.join(RESUMES_DIR, safeFileName);

    const origin = new URL(request.url).origin;
    const resumeRelativePath = `/api/careers/resumes/${encodeURIComponent(safeFileName)}`;
    const resumeUrl = `${origin}${resumeRelativePath}`;

    const fileBuffer = Buffer.from(await resumeEntry.arrayBuffer());

    await mkdir(RESUMES_DIR, { recursive: true });
    await writeFile(resumeFilePath, fileBuffer);

    const record = {
        applicationId,
        submittedAt,
        roleTitle: matchedRole.title,
        roleSlug: matchedRole.slug,
        fullName,
        email,
        phone,
        portfolioUrl,
        coverNote,
        resumeFileName: safeFileName,
        resumeUrl: resumeRelativePath,
        status: "new",
    };

    // Persist to applications.json
    let existing: typeof record[] = [];
    try {
        const raw = await readFile(JSON_PATH, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
    } catch {
        // First application
    }
    existing.push(record);
    await writeFile(JSON_PATH, JSON.stringify(existing, null, 2), "utf8");

    // Persist to applications.csv (Excel / Google Sheets compatible)
    let csvExists = false;
    try {
        await readFile(CSV_PATH, "utf8");
        csvExists = true;
    } catch {
        csvExists = false;
    }

    const csvRow = [
        applicationId,
        submittedAt,
        matchedRole.title,
        matchedRole.slug,
        fullName,
        email,
        phone,
        portfolioUrl,
        coverNote,
        safeFileName,
        resumeUrl,
        "new",
    ]
        .map(escapeCsv)
        .join(",");

    if (!csvExists) {
        await writeFile(CSV_PATH, `${CSV_HEADER.map(escapeCsv).join(",")}\n${csvRow}\n`, "utf8");
    } else {
        const currentCsv = await readFile(CSV_PATH, "utf8");
        await writeFile(CSV_PATH, `${currentCsv}${csvRow}\n`, "utf8");
    }

    // Persist to aaPanel MongoDB when MONGODB_URI is configured
    let savedToMongo = false;
    try {
        const db = await getMongoDb(process.env.MONGODB_DB?.trim() || "carrerpage");
        if (db) {
            await db.collection("applications").insertOne({
                ...record,
                resumeAbsoluteUrl: resumeUrl,
                createdAt: new Date(),
            });
            savedToMongo = true;
        }
    } catch (err) {
        console.error("MongoDB insert failed:", err);
    }

    // Optional live Google Sheets sync via Apps Script Web App
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
    let syncedToSheet = false;
    if (webhookUrl) {
        try {
            const sheetRes = await fetch(webhookUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...record,
                    resumeUrl,
                    resumeMimeType: resumeEntry.type || "application/pdf",
                    resumeBase64: fileBuffer.toString("base64"),
                }),
                signal: AbortSignal.timeout(8000),
            });
            syncedToSheet = sheetRes.ok;
        } catch {
            // Local JSON/CSV + resume file are already saved safely
        }
    }

    return NextResponse.json(
        {
            ok: true,
            applicationId,
            resumeUrl: resumeRelativePath,
            savedToMongo,
            syncedToSheet,
        },
        { status: 201 },
    );
}
