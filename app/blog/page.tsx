import BlogLanding from "@/components/blog/blog-landing"
import JsonLd from "@/components/blog/json-ld"
import { SITE_URL, absoluteImage, getPostMetas } from "@/lib/blog"
import type { Metadata } from "next"

const description =
    "Practical guides on AI agents, workflow automation, AI chatbots, WhatsApp automation, MCP, AI search (GEO) and business software for growing companies in India and worldwide."

export const metadata: Metadata = {
    title: "Blog: AI Automation, AI Agents & Business Software Insights",
    description,
    keywords: [
        "AI automation blog",
        "AI agents",
        "business automation",
        "AI chatbots",
        "WhatsApp automation India",
        "Model Context Protocol",
        "generative engine optimization",
        "n8n",
        "CRM vs ERP",
    ],
    alternates: { canonical: "/blog" },
    openGraph: {
        type: "website",
        url: "/blog",
        title: "Qubenix Blog: AI, Automation & Smarter Business Insights",
        description,
        siteName: "Qubenix",
        images: [{ url: "/Header.png", alt: "Qubenix" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Qubenix Blog: AI, Automation & Smarter Business Insights",
        description,
    },
}

export default async function BlogPage() {
    const posts = await getPostMetas()

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Qubenix Blog",
        url: `${SITE_URL}/blog`,
        description,
        publisher: { "@type": "Organization", name: "Qubenix", url: SITE_URL, logo: `${SITE_URL}/Header.png` },
        blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            url: `${SITE_URL}/blog/${post.slug}`,
            image: absoluteImage(post.image),
            datePublished: post.isoDate || undefined,
            author: { "@type": "Organization", name: post.author },
        })),
    }

    return (
        <>
            <JsonLd data={structuredData} />
            <BlogLanding posts={posts} />
        </>
    )
}
