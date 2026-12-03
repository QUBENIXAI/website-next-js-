"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon, CalendarDotIcon } from "@phosphor-icons/react"
import { motion, MotionConfig } from "motion/react"
import { useMemo, useState } from "react"
import type { PostMeta } from "@/lib/blog"

/**
 * Blog index, laid out after the reference: a large image banner, a split
 * intro (big heading left, copy + button right), then topic cards with a
 * pastel top (tags, title, summary) and a photo with a "Read More" pill.
 * Colours follow the Qubenix palette instead of the reference's greens.
 */

const HERO_IMAGE = {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    alt: "A team working together at a long table in a bright office",
}

const CALENDLY = "https://calendly.com/qubenix-info/30min"

/** Soft card tops per topic, in the brand's lavender/indigo family plus warm accents. */
const TINTS: Record<string, { bg: string; dot: string }> = {
    "AI Agents": { bg: "#ECE8FF", dot: "#3C32A3" },
    Automation: { bg: "#E2F5EE", dot: "#1E8E63" },
    "Customer Experience": { bg: "#FDEDE2", dot: "#E0652B" },
    "Business Software": { bg: "#E6EEFE", dot: "#2F74D0" },
    "AI Integration": { bg: "#FCE8F0", dot: "#C2417A" },
    "Growth & SEO": { bg: "#F6F0DD", dot: "#B7871A" },
    Guides: { bg: "#F1ECFB", dot: "#3C32A3" },
}
const tint = (category: string) => TINTS[category] ?? { bg: "#EFEFF5", dot: "#3C32A3" }

const ease = [0.22, 1, 0.36, 1] as const

export default function BlogLanding({ posts }: { posts: PostMeta[] }) {
    const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((post) => post.category)))], [posts])
    const [active, setActive] = useState("All")
    const visible = active === "All" ? posts : posts.filter((post) => post.category === active)
    const featured = posts[0]

    return (
        <MotionConfig reducedMotion="user">
            <main className="mx-auto w-full max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28">
                {/* ---------- Hero banner ---------- */}
                <motion.section
                    aria-labelledby="blog-title"
                    className="relative isolate overflow-hidden rounded-3xl bg-[#3F46B5]"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease }}
                >
                    <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
                        <Image src={HERO_IMAGE.src} alt={HERO_IMAGE.alt} fill priority sizes="(min-width: 768px) 62vw, 100vw" className="object-cover" />
                    </div>
                    {/* Brand gradient that melts into the photo, as in the reference */}
                    <div aria-hidden className="absolute inset-0 bg-linear-to-r from-[#3F46B5] via-[#4B47C4]/95 to-[#7164E8]/10 md:via-[#4B47C4]/85 md:to-transparent" />
                    <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#2F1BB1]/50 to-transparent md:hidden" />

                    <div className="relative z-10 flex min-h-[380px] max-w-xl flex-col justify-center px-6 py-12 sm:min-h-[420px] sm:px-10 lg:px-12">
                        <p className="text-sm font-medium tracking-wide text-[#C4B5FD] sm:text-base">Qubenix Blog</p>
                        <h1 id="blog-title" className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                            AI, Automation &amp; Smarter Business Insights
                        </h1>
                        <p className="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                            Practical, no-hype guides on AI agents, workflow automation and business software — written
                            by the team that builds them.
                        </p>
                        {featured ? (
                            <Link
                                href={`/blog/${featured.slug}`}
                                className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#171717] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
                            >
                                Read the latest
                                <ArrowRightIcon weight="bold" className="size-4" />
                            </Link>
                        ) : null}
                    </div>
                </motion.section>

                {/* ---------- Intro split ---------- */}
                <section className="mt-16 grid gap-8 sm:mt-20 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
                    <div>
                        <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#171717] sm:text-6xl">
                            Your Guide to
                            <br />
                            Smarter Business
                        </h2>
                        <p className="mt-5 text-sm font-medium text-[#3a3a3a] sm:text-base">Explore the ideas, tools and systems behind modern teams</p>
                    </div>
                    <div className="lg:pt-3">
                        <p className="max-w-md text-[15px] leading-7 text-[#616161]">
                            We believe good technology should make work feel simpler. Our articles break down AI agents,
                            automation, integrations and software choices in plain language, so you can decide what to
                            build next with confidence.
                        </p>
                        <a
                            href={CALENDLY}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#3C32A3] px-5 py-3 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685]"
                        >
                            Schedule a Call
                            <CalendarDotIcon className="size-4" />
                        </a>
                    </div>
                </section>

                {/* ---------- Topic filter ---------- */}
                <section id="articles" aria-labelledby="articles-heading" className="mt-14 scroll-mt-28 sm:mt-16">
                    <h2 id="articles-heading" className="sr-only">
                        All articles
                    </h2>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActive(category)}
                                aria-pressed={active === category}
                                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${active === category
                                    ? "border-[#3C32A3] bg-[#3C32A3] text-white"
                                    : "border-[#E5E5E5] bg-white text-[#3a3a3a] hover:border-[#3C32A3]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* ---------- Cards ---------- */}
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {visible.map((post, index) => (
                            <PostCard key={post.slug} post={post} index={index} />
                        ))}
                    </div>
                </section>
            </main>
        </MotionConfig>
    )
}

function PostCard({ post, index }: { post: PostMeta; index: number }) {
    const { bg, dot } = tint(post.category)
    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease, delay: (index % 4) * 0.06 }}
            className="group flex flex-col overflow-hidden rounded-2xl"
            style={{ backgroundColor: bg }}
        >
            <Link href={`/blog/${post.slug}`} className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F46B5]">
                <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                            <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717]">{post.category}</span>
                            <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717]">{post.readingTime.replace(" read", "")}</span>
                        </div>
                        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full border-2" style={{ borderColor: dot }}>
                            <span className="size-2 rounded-full" style={{ backgroundColor: dot }} />
                        </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold leading-[1.15] tracking-tight text-[#171717] sm:text-[22px]" title={post.title}>
                        {post.cardTitle}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#3a3a3a]">{post.description}</p>
                </div>

                <div className="relative mx-0 aspect-[4/3.4] overflow-hidden rounded-t-2xl bg-white/50">
                    {post.image ? (
                        <Image
                            src={post.image}
                            alt={post.imageAlt || post.title}
                            fill
                            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    ) : null}
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-[#0E0B26]/80 py-1.5 pr-1.5 pl-3.5 text-[11px] font-medium text-white backdrop-blur-md">
                        Read More
                        <span className="grid size-6 place-items-center rounded-full bg-white text-[#171717] transition-transform group-hover:rotate-45">
                            <ArrowUpRightIcon weight="bold" className="size-3.5" />
                        </span>
                    </span>
                </div>
            </Link>
        </motion.article>
    )
}
