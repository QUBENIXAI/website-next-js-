"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "@phosphor-icons/react"
import { motion } from "motion/react"
import type { ReactNode } from "react"
import { ease } from "./shared"

export type CardTone = "dark" | "lavender" | "photo"

/**
 * The reference's card: a numbered rule at the top, title, copy and an
 * underlined link, with an arrow button sitting in a cut-out bottom-right
 * corner. Three looks — dark indigo, lavender (optionally with media) and
 * image-backed with a dark wash.
 */
export default function FeatureCard({
    index,
    number,
    tone,
    title,
    body,
    detail,
    link,
    media,
    bgImage,
}: {
    /** Position, used only to stagger the entrance. */
    index: number
    number: string
    tone: CardTone
    title: string
    body: string
    /** Optional small print under the body (e.g. "We build: …"). */
    detail?: ReactNode
    link: { label: string; href: string; external?: boolean }
    media?: ReactNode
    /** Background for the `photo` tone. */
    bgImage?: { src: string; alt: string }
}) {
    const light = tone === "lavender"
    const text = light ? "text-[#171717]" : "text-white"
    const muted = light ? "text-[#3a3a3a]" : "text-white/75"
    const rule = light ? "bg-[#171717]/25" : "bg-white/30"
    const linkClass = `mt-4 inline-block w-fit border-b pb-0.5 text-xs font-semibold ${light ? "border-[#171717] text-[#171717]" : "border-white text-white"}`
    const svg = bgImage?.src.endsWith(".svg")

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease, delay: (index % 3) * 0.12 }}
            className={`group relative isolate flex min-h-[360px] flex-col overflow-hidden rounded-3xl p-6 sm:min-h-[400px] ${light ? "bg-[#C9BFFF]" : "bg-[#1C1650]"}`}
        >
            {tone === "photo" && bgImage ? (
                <>
                    <Image
                        src={bgImage.src}
                        alt={bgImage.alt}
                        fill
                        unoptimized={svg}
                        sizes="(min-width: 768px) 380px, 92vw"
                        className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-[#100C24]/95 via-[#100C24]/55 to-[#100C24]/15" />
                </>
            ) : null}

            <div className="flex items-center gap-3">
                <span className={`text-[11px] font-semibold ${muted}`}>{number}.</span>
                <span aria-hidden className={`h-px flex-1 ${rule}`} />
            </div>

            <div className={`flex flex-1 flex-col ${media ? "" : "justify-end"}`}>
                <h3 className={`text-2xl font-semibold leading-tight tracking-tight ${text} ${media ? "mt-6" : "mt-6"}`}>{title}</h3>
                <p className={`mt-2 max-w-[34ch] text-sm leading-6 ${muted}`}>{body}</p>
                {detail ? <p className={`mt-3 max-w-[34ch] pr-10 text-xs leading-5 ${muted}`}>{detail}</p> : null}
                {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.label}
                    </a>
                ) : (
                    <Link href={link.href} className={linkClass}>
                        {link.label}
                    </Link>
                )}
                {media}
            </div>

            {/* Corner arrow, sitting in a notch like the reference */}
            <span aria-hidden className="absolute right-0 bottom-0 grid size-14 place-items-center rounded-tl-3xl bg-background">
                <span className="grid size-9 place-items-center rounded-full bg-[#C9BFFF] text-[#2F1BB1] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRightIcon weight="bold" className="size-4" />
                </span>
            </span>
        </motion.article>
    )
}
