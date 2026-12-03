import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

const RESUMES_DIR = path.join(process.cwd(), "storage", "resumes");

const MIME_TYPES: Record<string, string> = {
    ".pdf": "application/pdf",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export async function GET(
    _request: Request,
    context: { params: Promise<{ file: string }> },
) {
    const { file } = await context.params;
    const decoded = decodeURIComponent(file);

    // Prevent directory traversal
    if (!decoded || decoded.includes("/") || decoded.includes("\\") || decoded.includes("..")) {
        return NextResponse.json({ error: "Invalid file name." }, { status: 400 });
    }

    const filePath = path.join(RESUMES_DIR, decoded);
    try {
        const buffer = await readFile(filePath);
        const ext = path.extname(decoded).toLowerCase();
        const contentType = MIME_TYPES[ext] ?? "application/octet-stream";

        return new NextResponse(buffer, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Content-Disposition": `inline; filename="${decoded}"`,
                "X-Content-Type-Options": "nosniff",
            },
        });
    } catch {
        return NextResponse.json({ error: "Resume not found." }, { status: 404 });
    }
}
