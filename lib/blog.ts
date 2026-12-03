import { cacheLife } from "next/cache"
import fs from "fs"
import path from "path"

export type PostMeta = {
    slug: string
    title: string
    description: string
    date: string
    author: string
    readingTime: string
    image: string
    imageAlt: string
    order: number
    /** Short headline for index cards; falls back to `title`. */
    cardTitle: string
    /** Topic shown as a tag on cards and used for filtering. */
    category: string
    /** Comma-separated SEO keywords from frontmatter. */
    keywords: string[]
    /** `date` as an ISO string (for structured data and sitemaps). */
    isoDate: string
}

export type Faq = { question: string; answer: string }

/** The site's canonical origin, used for absolute URLs in metadata. */
export const SITE_URL = "https://qubenix.in"

export type Post = PostMeta & {
    content: string
}

const blogDir = path.join(process.cwd(), "content/blog")

function parseFrontmatter(raw: string) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
    if (!match) {
        throw new Error("Blog file is missing frontmatter")
    }

    const meta: Record<string, string> = {}
    for (const line of match[1].split("\n")) {
        const trimmed = line.trim()
        if (!trimmed) continue
        const separator = trimmed.indexOf(":")
        if (separator === -1) continue
        const key = trimmed.slice(0, separator).trim()
        let value = trimmed.slice(separator + 1).trim()
        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1)
        }
        meta[key] = value
    }

    return { meta, content: match[2].trim() }
}

function toIso(date: string) {
    const parsed = new Date(date)
    return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString()
}

function toPost(slug: string, raw: string): Post {
    const { meta, content } = parseFrontmatter(raw)
    return {
        slug,
        title: meta.title,
        description: meta.description,
        date: meta.date,
        author: meta.author,
        readingTime: meta.readingTime,
        image: meta.image,
        imageAlt: meta.imageAlt,
        order: Number(meta.order ?? 0),
        cardTitle: meta.cardTitle || meta.title,
        category: meta.category || "Insights",
        keywords: (meta.keywords || "")
            .split(",")
            .map((keyword) => keyword.trim())
            .filter(Boolean),
        isoDate: toIso(meta.date),
        content,
    }
}

export async function getPosts(): Promise<Post[]> {
    const stamp = fs
        .readdirSync(blogDir)
        .filter((file) => file.endsWith(".md"))
        .map((file) => fs.statSync(path.join(blogDir, file)).mtimeMs)
        .join(":")
    return readPosts(stamp)
}

async function readPosts(_stamp: string): Promise<Post[]> {
    "use cache"
    cacheLife("hours")
    const files = fs.readdirSync(blogDir).filter((file) => file.endsWith(".md"))
    return files
        .map((file) => {
            const slug = file.replace(/\.md$/, "")
            const raw = fs.readFileSync(path.join(blogDir, file), "utf8")
            return toPost(slug, raw)
        })
        .sort((a, b) => a.order - b.order)
}

export async function getPost(slug: string) {
    const posts = await getPosts()
    const index = posts.findIndex((post) => post.slug === slug)
    if (index === -1) return null
    return {
        post: posts[index],
        next: posts[index + 1] ?? null,
    }
}

/** Card data for the blog index — everything except the article body. */
export async function getPostMetas(): Promise<PostMeta[]> {
    const posts = await getPosts()
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return posts.map(({ content, ...meta }) => meta)
}

/** An absolute URL for a post image (local paths are prefixed with the site origin). */
export function absoluteImage(image: string) {
    if (!image) return `${SITE_URL}/Header.png`
    return image.startsWith("http") ? image : `${SITE_URL}${image}`
}

/**
 * Pulls question/answer pairs out of a post's FAQ section so they can be
 * published as FAQPage structured data. Expects the house format used in every
 * post: a "## …Questions…" heading, then `**Question?**` followed by the answer.
 */
export function extractFaqs(content: string): Faq[] {
    const section = content.split(/\n## /).find((part) => /^(frequently asked questions|questions we hear|faq)/i.test(part.trim()))
    if (!section) return []
    const faqs: Faq[] = []
    const pattern = /\*\*(.+?\?)\*\*\s*\n+([\s\S]*?)(?=\n\s*\*\*.+?\?\*\*|\n## |$)/g
    for (const match of section.matchAll(pattern)) {
        const question = match[1].trim()
        // first paragraph only, so a closing sign-off line isn't swallowed into the last answer
        const answer = match[2].split(/\n\s*\n/)[0].replace(/\s+/g, " ").replace(/\*\*/g, "").trim()
        if (question && answer && !answer.startsWith("The Qubenix")) faqs.push({ question, answer })
    }
    return faqs
}
