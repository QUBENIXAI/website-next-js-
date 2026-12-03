import BlogBody from "@/components/blog/blog-body"
import BlogReveal from "@/components/blog/blog-reveal"
import { BlogArticleHeader, BlogFrame, BlogRule } from "@/components/blog/blog-chrome"
import JsonLd from "@/components/blog/json-ld"
import { SITE_URL, absoluteImage, extractFaqs, getPost, getPosts } from "@/lib/blog"
import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Suspense } from "react"

export async function generateStaticParams() {
    const posts = await getPosts()
    return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const found = await getPost(slug)
    if (!found) return { title: "Blog" }
    const { post } = found
    const url = `/blog/${post.slug}`
    const image = absoluteImage(post.image)
    return {
        title: post.title,
        description: post.description,
        keywords: post.keywords,
        authors: [{ name: post.author }],
        alternates: { canonical: url },
        openGraph: {
            type: "article",
            url,
            title: post.title,
            description: post.description,
            siteName: "Qubenix",
            publishedTime: post.isoDate || undefined,
            authors: [post.author],
            section: post.category,
            tags: post.keywords,
            images: [{ url: image, alt: post.imageAlt || post.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            images: [image],
        },
    }
}

export default function BlogArticlePage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    return (
        <Suspense fallback={<ArticleFallback />}>
            <Article params={params} />
        </Suspense>
    )
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const found = await getPost(slug)
    if (!found) notFound()

    const { post, next } = found
    const url = `${SITE_URL}/blog/${post.slug}`
    const faqs = extractFaqs(post.content)
    // Older posts open with their image in the body; only add a cover when they don't.
    const showCover = Boolean(post.image) && !post.content.trimStart().startsWith("![")

    const structuredData: Record<string, unknown>[] = [
        {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            image: absoluteImage(post.image),
            datePublished: post.isoDate || undefined,
            dateModified: post.isoDate || undefined,
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            author: { "@type": "Organization", name: post.author, url: SITE_URL },
            publisher: {
                "@type": "Organization",
                name: "Qubenix",
                url: SITE_URL,
                logo: { "@type": "ImageObject", url: `${SITE_URL}/Header.png` },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            url,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
        },
    ]
    if (faqs.length) {
        structuredData.push({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
        })
    }

    return (
        <main className="relative flex flex-1 flex-col">
            <JsonLd data={structuredData} />
            <BlogArticleHeader nextHref={next ? `/blog/${next.slug}` : undefined} />
            <BlogFrame>
            <BlogReveal>
                <p className="text-sm text-[#616161]">
                    <span className="font-medium text-[#3C32A3]">{post.category}</span>
                    <span className="px-1.5">·</span>
                    <time dateTime={post.isoDate || undefined}>{post.date}</time>
                </p>
                <h1 className="mt-3 text-3xl font-medium tracking-tight text-black sm:text-4xl">{post.title}</h1>
                <p className="mt-4 text-base leading-7 text-[#616161]">{post.description}</p>
                <p className="mt-6 text-sm text-[#616161]">
                    {post.author}
                    <span className="px-2">·</span>
                    {post.readingTime}
                </p>
                {showCover ? (
                    <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#f3f3f3]">
                        <Image
                            src={post.image}
                            alt={post.imageAlt || post.title}
                            fill
                            priority
                            sizes="(min-width: 1024px) 900px, 100vw"
                            className="object-cover"
                        />
                    </div>
                ) : null}
                <BlogBody content={post.content} />
            </BlogReveal>
            </BlogFrame>
            <BlogRule />
        </main>
    )
}

function ArticleFallback() {
    return (
        <BlogFrame>
        <div className="w-full px-5 py-8 sm:px-8">
            <div className="h-4 w-28 bg-[#f3f3f3]" />
            <div className="mt-4 h-10 w-4/5 bg-[#f3f3f3]" />
            <div className="mt-4 h-16 w-full bg-[#f3f3f3]" />
        </div>
        </BlogFrame>
    )
}
