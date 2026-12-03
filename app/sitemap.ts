import type { MetadataRoute } from "next"
import { SITE_URL, getPostMetas } from "@/lib/blog"

const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/products", priority: 0.8 },
    { path: "/industries", priority: 0.8 },
    { path: "/partners", priority: 0.7 },
    { path: "/blog", priority: 0.9 },
    { path: "/prompts", priority: 0.7 },
    { path: "/careers", priority: 0.7 },
    { path: "/our-team", priority: 0.6 },
    { path: "/legal/privacy-policy", priority: 0.2 },
    { path: "/legal/terms", priority: 0.2 },
    { path: "/legal/cookies", priority: 0.2 },
    { path: "/legal/data-protection", priority: 0.2 },
    { path: "/legal/refund-policy", priority: 0.2 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getPostMetas()
    return [
        ...staticRoutes.map(({ path, priority }) => ({
            url: `${SITE_URL}${path}`,
            changeFrequency: "monthly" as const,
            priority,
        })),
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: post.isoDate || undefined,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
    ]
}
