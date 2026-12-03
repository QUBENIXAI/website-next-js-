"use client"

import Image from "next/image"
import { ArrowDownIcon } from "@phosphor-icons/react"
import { MotionConfig, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import AstrologySVG from "./astrology-svg"

/*
 * Portfolio hero after the reference: a big centred heading, then our works
 * and products as square cards that start stacked in the middle and fan out
 * into a gentle arc (edges tilted and dropped), with a couple of floating name
 * tags. Hovering a card lifts it out of the fan. Copy is the page's existing
 * heading and intro.
 */

type FanCard = {
    title: string
    background: string
    image?: string
    /** `cover` fills the card; `contain` sits the artwork inside with padding. */
    fit?: "cover" | "contain"
    /** Push the artwork to an edge (e.g. a scooter sitting on the bottom-right). */
    align?: string
    astrology?: boolean
}

const CARDS: FanCard[] = [
    { title: "Qubenix AI HR", image: "/AIHR.webp", fit: "contain", background: "radial-gradient(120% 120% at 0% 0%, #f3ebff 0%, #e7dcfc 45%, #c8c5f5 100%)" },
    { title: "Ride Handling App", image: "/products/Ride.png", fit: "cover", background: "#111" },
    { title: "Qubenix AI Finance", image: "/Finance.png", fit: "contain", background: "radial-gradient(120% 120% at 100% 0%, #e8f1ff 0%, #dde6fb 45%, #bccbf2 100%)" },
    { title: "Cravsy", image: "/products/Cravsy.png", fit: "contain", align: "object-top", background: "linear-gradient(to bottom, #FFFDBC 0%, #FFC2C2 100%)" },
    { title: "Qubenix AI Compliance", image: "/QubenixCompliance.png", fit: "contain", background: "radial-gradient(120% 120% at 0% 100%, #e2f4ff 0%, #cfe5ff 45%, #a9c2f2 100%)" },
    { title: "Swabalambi Odisha", image: "/swabalambi/logo.png", fit: "contain", background: "#ffffff" },
    { title: "EV Applications", image: "/products/Scooty.png", fit: "contain", align: "object-right-bottom", background: "linear-gradient(to bottom, #008A00 0%, #002B02 100%)" },
    { title: "Qubenix AI Brain", image: "/Brain.png", fit: "contain", background: "radial-gradient(120% 120% at 100% 100%, #f4ebff 0%, #e9dffb 45%, #cec6f3 100%)" },
    { title: "Astrology App", astrology: true, background: "#EFAA00" },
    { title: "Real Estate Dashboard", image: "/products/Estate.png", fit: "cover", background: "#dfe9f5" },
    { title: "QMAC", image: "/QMAC.webp", fit: "contain", background: "radial-gradient(120% 120% at 0% 0%, #e6d6c8 0%, #dcd3ea 45%, #b9c9ea 100%)" },
]

/** Names that get a floating tag, like the reference's "@handle" bubbles. */
const TAGS: Record<string, { side: "left" | "right"; label: string }> = {
    Cravsy: { side: "left", label: "Cravsy" },
    "Qubenix AI Brain": { side: "right", label: "AI Brain" },
}

const ease = [0.22, 1, 0.36, 1] as const
const spring = { type: "spring" as const, stiffness: 120, damping: 18, mass: 0.9 }

/** Tracks the fan's width so the spread scales from phones to desktop. */
function useWidth() {
    const ref = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState(1100)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return [ref, width] as const
}

export default function PortfolioFanHero() {
    const [fanRef, width] = useWidth()
    const reduce = useReducedMotion()
    const [hovered, setHovered] = useState<number | null>(null)

    // Fewer cards on small screens so the arc never gets cramped.
    const cards = width < 520 ? CARDS.filter((_, i) => i % 2 === 0 || i === 5) : CARDS
    const n = cards.length
    // Big, hero-sized cards that overlap like a hand of cards.
    const size = Math.round(Math.min(215, Math.max(118, width * 0.19)))
    const spacing = Math.min(size * 0.62, (width - size) / Math.max(1, n - 1))

    return (
        <MotionConfig reducedMotion="user">
            <section aria-labelledby="works-title" className="flex w-full flex-col items-center overflow-x-clip pt-10 pb-6 text-center sm:pt-16 sm:pb-10">
                <motion.h1
                    id="works-title"
                    className="max-w-3xl text-4xl font-medium leading-[1.04] tracking-tight text-black sm:text-6xl xl:text-7xl"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease }}
                >
                    Selected Works
                </motion.h1>

                {/* The fan */}
                <div ref={fanRef} className="relative mt-10 w-full sm:mt-14" style={{ height: size * 1.35 }}>
                    {cards.map((card, i) => {
                        const t = i - (n - 1) / 2
                        const isHovered = hovered === i
                        const fanned = {
                            x: t * spacing,
                            y: t * t * (size * 0.02) + (isHovered ? -size * 0.22 : 0),
                            rotate: isHovered ? 0 : t * 3.2,
                            scale: isHovered ? 1.12 : 1,
                            opacity: 1,
                        }
                        return (
                            <motion.button
                                key={card.title}
                                type="button"
                                aria-label={card.title}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
                                onFocus={() => setHovered(i)}
                                onBlur={() => setHovered((h) => (h === i ? null : h))}
                                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })}
                                className="absolute top-0 left-1/2 origin-bottom cursor-pointer focus-visible:outline-none"
                                style={{ width: size, height: size, marginLeft: -size / 2, zIndex: isHovered ? 50 : 10 + Math.round(10 - Math.abs(t)) }}
                                initial={reduce ? fanned : { x: 0, y: size * 0.25, rotate: (i % 2 ? 1 : -1) * 3, scale: 0.9, opacity: i === Math.floor(n / 2) ? 1 : 0 }}
                                animate={fanned}
                                transition={{ ...spring, delay: hovered === null ? 0.5 + Math.abs(t) * 0.07 : 0 }}
                            >
                                <span
                                    className="relative block size-full overflow-hidden rounded-[18px] border-[3px] border-white shadow-[0_18px_36px_-18px_rgba(31,26,92,0.45)] ring-1 ring-black/5 sm:rounded-[22px]"
                                    style={{ background: card.background }}
                                >
                                    {card.astrology ? (
                                        <span className="absolute inset-0 flex items-center justify-center">
                                            <AstrologySVG className="h-[115%] w-auto max-w-none" />
                                        </span>
                                    ) : card.image ? (
                                        <Image
                                            src={card.image}
                                            alt=""
                                            fill
                                            sizes="240px"
                                            className={`${card.fit === "cover" ? "object-cover" : "object-contain p-[10%]"} ${card.align ?? ""}`}
                                        />
                                    ) : null}
                                </span>

                                {/* Name chip on hover / focus */}
                                <motion.span
                                    className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 text-[11px] font-medium text-white"
                                    initial={false}
                                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -4 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {card.title}
                                </motion.span>

                                {/* Floating name tags, like the reference's "@handle" bubbles */}
                                {TAGS[card.title] && width >= 640 ? (
                                    <motion.span
                                        className={`pointer-events-none absolute -top-7 whitespace-nowrap rounded-full bg-linear-to-b from-[#7164E8] to-[#3F46B5] px-3 py-1 text-[11px] font-semibold text-white shadow-[0_8px_16px_-6px_rgba(63,70,181,0.6)] ${TAGS[card.title].side === "left" ? "-left-6" : "-right-6"}`}
                                        initial={{ opacity: 0, y: 8, scale: 0.8 }}
                                        animate={{ opacity: hovered === null || isHovered ? 1 : 0, y: [0, -4, 0], scale: 1 }}
                                        transition={{ opacity: { duration: 0.3, delay: hovered === null ? 1.4 : 0 }, scale: { duration: 0.4, delay: 1.4 }, y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.8 } }}
                                    >
                                        @{TAGS[card.title].label}
                                    </motion.span>
                                ) : null}
                            </motion.button>
                        )
                    })}
                </div>

                <motion.p
                    className="mt-8 max-w-xl px-4 text-base leading-6 text-[#616161] sm:mt-10 sm:text-lg sm:leading-7"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 1.1 }}
                >
                    A collection of products, experiments, and digital experiences{" "}
                    <br className="hidden sm:block" />
                    We have designed and built, both independently and in collaboration with clients.
                </motion.p>

                <motion.div
                    className="mt-7 flex flex-wrap items-center justify-center gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 1.25 }}
                >
                    <a
                        href="#products"
                        className="inline-flex items-center gap-2 rounded-full bg-[#3C32A3] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685]"
                    >
                        Explore products
                        <ArrowDownIcon weight="bold" className="size-3.5" />
                    </a>
                </motion.div>
            </section>
        </MotionConfig>
    )
}
