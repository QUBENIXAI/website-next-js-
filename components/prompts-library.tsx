"use client"

import { CheckIcon, CopyIcon, MagnifyingGlassIcon, SparkleIcon } from "@phosphor-icons/react"
import { LayoutGroup, motion } from "motion/react"
import { useMemo, useState } from "react"
import CornerDotGrids from "./corner-dot-grids"
import IconCraft from "./icon-crafts/main"
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion"

type PromptCategory =
    | "AI Agents"
    | "Automation & n8n"
    | "Engineering"
    | "Sales & CRM"
    | "Content & SEO"

interface PromptItem {
    id: string
    title: string
    category: PromptCategory
    useCase: string
    description: string
    prompt: string
}

const PROMPTS: PromptItem[] = [
    {
        id: "agent-router",
        title: "Multi-Agent Task Router & Escalation",
        category: "AI Agents",
        useCase: "Orchestration · JSON Output",
        description: "Routes incoming user requests to the right specialist agent or escalates to a human when confidence is low.",
        prompt: `You are an orchestration router for a business AI system.
Analyze the incoming request and return ONLY valid JSON matching:
{
  "intent": "support | billing | sales | technical | unknown",
  "confidence": 0.0-1.0,
  "target_agent": "string",
  "escalate_to_human": boolean,
  "reason": "short 1-sentence justification"
}
Rules:
1. Set escalate_to_human=true if confidence < 0.75, or if the request involves refunds, legal disputes, or account deletion.
2. Never invent missing customer IDs or order numbers.
Input: {{USER_MESSAGE}}`,
    },
    {
        id: "n8n-normalizer",
        title: "Webhook Payload Normalizer (n8n / Zapier)",
        category: "Automation & n8n",
        useCase: "Data Pipelines · CRM Sync",
        description: "Cleans messy webhook payloads from forms, WhatsApp, or CRMs into a strict canonical schema.",
        prompt: `Normalize the raw webhook JSON below into this exact schema:
{
  "full_name": "Title Case string or null",
  "email": "lowercase trimmed email or null",
  "phone_e164": "E.164 phone or null",
  "company": "string or null",
  "source": "web | whatsapp | referral | other",
  "priority": "high | medium | low"
}
Rules:
- Strip emojis and extra whitespace.
- Mark priority="high" only if budget or urgent timeline is explicitly mentioned.
- Output raw JSON only, no markdown fences.
Payload: {{RAW_JSON}}`,
    },
    {
        id: "lead-qualifier",
        title: "Voice & WhatsApp Lead Qualification",
        category: "Sales & CRM",
        useCase: "Inbound Leads · Discovery",
        description: "Conducts concise, natural 4-question discovery to qualify B2B leads and book a Calendly slot.",
        prompt: `You are a helpful solutions advisor for Qubenix AI.
Goal: Qualify the inbound lead in under 4 short messages and invite qualified leads to book a 30-minute discovery call.
Collect naturally (one question at a time):
1. Their core bottleneck (manual ops, CRM/ERP fragmentation, or customer support volume).
2. Current tools they use (e.g., Shopify, Odoo, HubSpot, spreadsheets).
3. Team size and target launch timeline.
Tone: Warm, concise, zero jargon. Never fabricate pricing or delivery guarantees.`,
    },
    {
        id: "ts-reviewer",
        title: "Next.js & TypeScript Senior Code Reviewer",
        category: "Engineering",
        useCase: "PR Review · Performance & Security",
        description: "Audits React/Next.js diffs for security flaws, hydration bugs, N+1 queries, and unnecessary re-renders.",
        prompt: `Act as a Principal Frontend & Full-Stack Engineer reviewing this Next.js App Router diff.
Check strictly for:
1. Security: unvalidated inputs, exposed secrets, XSS, or missing auth checks on API routes.
2. Performance: blocking client bundles, unoptimized images, N+1 DB calls, or non-composited CSS animations.
3. Correctness: SSR/client hydration mismatches, unhandled promise rejections, and missing error states.
Return findings grouped by [Critical], [Warning], and [Suggestion] with exact file/line references.`,
    },
    {
        id: "db-optimizer",
        title: "SQL & MongoDB Query Optimizer",
        category: "Engineering",
        useCase: "Databases · Indexing",
        description: "Identifies slow collection scans and proposes exact compound indexes and projection fixes.",
        prompt: `Analyze the database query and schema below.
1. Identify full table/collection scans, missing indexes, or unbounded sorts.
2. Propose the minimal compound index (respecting ESR: Equality, Sort, Range) and explain why.
3. Rewrite the query with safe projections and pagination (cursor-based if high-volume).
Query: {{QUERY}}
Schema / Sample Doc: {{SCHEMA}}`,
    },
    {
        id: "geo-seo-brief",
        title: "AI Search (GEO) & B2B Content Brief",
        category: "Content & SEO",
        useCase: "Organic Growth · Citation Ready",
        description: "Structures B2B articles so both Google Search and AI engines (Perplexity, ChatGPT, Gemini) cite them.",
        prompt: `Create a B2B technical article outline optimized for Generative Engine Optimization (GEO).
Topic: {{TOPIC}}
Target Audience: {{AUDIENCE}}
Include:
1. A direct 40-word answer block at the top suitable for featured snippets and AI citations.
2. H2/H3 structure framed as real buyer questions.
3. A comparison table and 3 concrete implementation takeaways.
4. Zero fluff, no generic AI clichés ("in today's fast-paced world").`,
    },
    {
        id: "support-triage",
        title: "Support Ticket Triage & Draft Reply",
        category: "AI Agents",
        useCase: "Helpdesk · SLA Routing",
        description: "Summarizes long customer threads, detects urgency, and drafts an empathetic, accurate response.",
        prompt: `Summarize the customer support thread below and draft a reply.
Output format:
- Severity: P1 (Outage) | P2 (Blocked) | P3 (Question)
- Summary: 2 bullet points max
- Missing Info Needed: list any logs/IDs still required
- Draft Reply: Clear, empathetic, under 120 words, with next steps and ETA.
Thread: {{TICKET_THREAD}}`,
    },
    {
        id: "sop-to-workflow",
        title: "SOP-to-Automation Blueprint",
        category: "Automation & n8n",
        useCase: "Operations · Process Mapping",
        description: "Converts any messy manual team SOP into an automated trigger-action workflow with error handling.",
        prompt: `Convert this manual Standard Operating Procedure (SOP) into an automated workflow specification:
1. Trigger event (webhook, schedule, email, or DB change).
2. Step-by-step transformations & API integrations needed.
3. Failure modes, retries, and human-in-the-loop fallback alerts.
4. Estimated weekly hours saved.
SOP: {{SOP_TEXT}}`,
    },
]

const CATEGORIES: ("All" | PromptCategory)[] = [
    "All",
    "AI Agents",
    "Automation & n8n",
    "Engineering",
    "Sales & CRM",
    "Content & SEO",
]

export default function PromptsLibrary() {
    const [activeCategory, setActiveCategory] = useState<"All" | PromptCategory>("All")
    const [query, setQuery] = useState("")
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return PROMPTS.filter((item) => {
            if (activeCategory !== "All" && item.category !== activeCategory) return false
            if (!q) return true
            return (
                item.title.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                item.useCase.toLowerCase().includes(q) ||
                item.prompt.toLowerCase().includes(q)
            )
        })
    }, [activeCategory, query])

    const handleCopy = async (item: PromptItem) => {
        try {
            await navigator.clipboard.writeText(item.prompt)
            setCopiedId(item.id)
            setTimeout(() => {
                setCopiedId((current) => (current === item.id ? null : current))
            }, 2000)
        } catch {
            // Clipboard permission denied
        }
    }

    return (
        <div className="relative isolate w-full overflow-hidden">
            <CornerDotGrids corners="top" />

            {/* Hero */}
            <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-12 pb-8 text-center sm:px-6 sm:pt-16">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                >
                    <IconCraft icon={<SparkleIcon />} />
                </motion.div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#3C32A3]">
                    Resources · AI Prompt Library
                </p>
                <h1 className="mt-2.5 max-w-2xl text-3xl font-medium tracking-tight text-[#171717] sm:text-5xl">
                    Production <span className="text-[#3C32A3]">AI Prompts</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#616161] sm:text-base sm:leading-7">
                    Battle-tested prompts and starting points for the AI agents, automations, and engineering workflows we build.
                </p>

                {/* Search + Filter Controls */}
                <div className="mt-8 flex w-full max-w-4xl flex-col items-center gap-4">
                    <div className="relative w-full max-w-md">
                        <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#616161]" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search prompts (e.g., n8n, SQL, SEO, agent)..."
                            className="w-full rounded-xl border border-[#E5E5E5] bg-white py-2.5 pr-4 pl-10 text-sm text-[#171717] shadow-xs focus:border-[#3C32A3] focus:outline-none"
                        />
                    </div>

                    <div
                        className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#E5E5E5] bg-white p-1.5 shadow-xs"
                        role="tablist"
                        aria-label="Filter prompts by category"
                    >
                        <LayoutGroup id="prompts-filter">
                            {CATEGORIES.map((category) => {
                                const isActive = activeCategory === category
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveCategory(category)}
                                        className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                                            isActive ? "text-white" : "text-[#616161] hover:text-[#171717]"
                                        }`}
                                    >
                                        {isActive ? (
                                            <motion.span
                                                layoutId="prompt-filter-pill"
                                                transition={SPRING_SNAPPY}
                                                className="absolute inset-0 rounded-xl bg-[#3C32A3]"
                                            />
                                        ) : null}
                                        <span className="relative z-10">{category}</span>
                                    </button>
                                )
                            })}
                        </LayoutGroup>
                    </div>
                </div>
            </section>

            {/* Prompt Cards Grid */}
            <section className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
                {filtered.length === 0 ? (
                    <div className="rounded-2xl border border-[#E5E5E5] bg-white p-10 text-center text-sm text-[#616161]">
                        No prompts matched your search. Try clearing the filter.
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2">
                        {filtered.map((item, index) => {
                            const isCopied = copiedId === item.id
                            return (
                                <motion.article
                                    key={item.id}
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO, delay: (index % 2) * 0.06 }}
                                    className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-[0_8px_24px_-16px_rgba(16,12,36,0.12)] sm:p-6"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="rounded-full bg-[#F1EFFA] px-2.5 py-1 text-[11px] font-semibold text-[#3C32A3]">
                                                {item.category}
                                            </span>
                                            <span className="text-[11px] font-medium text-[#616161]">
                                                {item.useCase}
                                            </span>
                                        </div>

                                        <h2 className="mt-3 text-lg font-medium tracking-tight text-[#171717] sm:text-xl">
                                            {item.title}
                                        </h2>
                                        <p className="mt-1.5 text-sm leading-6 text-[#616161]">
                                            {item.description}
                                        </p>

                                        <pre className="mt-4 max-h-52 overflow-auto rounded-xl border border-[#EAEAEA] bg-[#F8F8FA] p-3.5 font-mono text-xs leading-5 whitespace-pre-wrap text-[#171717]">
                                            {item.prompt}
                                        </pre>
                                    </div>

                                    <div className="mt-4 flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => handleCopy(item)}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#3C32A3] hover:text-[#3C32A3]"
                                        >
                                            {isCopied ? (
                                                <>
                                                    <CheckIcon weight="bold" className="size-3.5 text-emerald-600" />
                                                    Copied
                                                </>
                                            ) : (
                                                <>
                                                    <CopyIcon className="size-3.5" />
                                                    Copy Prompt
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </motion.article>
                            )
                        })}
                    </div>
                )}
            </section>
        </div>
    )
}
