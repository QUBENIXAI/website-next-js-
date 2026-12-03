import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/blog"

/** Allow all crawlers (including AI search crawlers) except the API routes. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    }
}
