"use client"

import Image from "next/image"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react"
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion, type PanInfo } from "motion/react"
import { useCallback, useEffect, useState } from "react"
import AstrologySVG from "./astrology-svg"

/*
 * "Works" — a spotlight carousel modelled on Calendly's customer-story slider:
 * one wide card in the middle (copy on the left, the work's visual on the
 * right) with the other works as narrow portrait slivers that shrink towards
 * the edges. Advancing grows a sliver into the main card while the old card
 * folds back into a sliver (shared layout animation). Content is unchanged
 * from the previous bento grid.
 */

export type Work = {
    title: string
    description: string
    productLink?: string
    // optional artwork that replaces the wordmark backdrop
    artwork?: string
    artworkWidth?: number
    artworkHeight?: number
    // where the artwork sits and slides in from
    artworkPlacement?: "right" | "top"
    // rendered illustration instead of the wordmark
    visual?: "astrology" | "swabalambi"
    // image that fills the whole card
    cover?: string
    // optional per-work palette overrides
    background?: string
    ink?: string
}

export const Works: Work[] = [
    {
        title: "Swabalambi Odisha",
        description:
            "A community platform empowering Odisha entrepreneurs through connections, collaboration, and opportunities.",
        visual: "swabalambi",
        background: "#ffffff",
        productLink: "https://share.google/Mx7nWknLt92mZDD1J",
    },
    {
        title: "Cravsy",
        description:
            "A homemade food platform connecting people with delicious, freshly prepared meals made with love.",
        artwork: "/products/Cravsy.png",
        artworkWidth: 1401,
        artworkHeight: 1962,
        artworkPlacement: "top",
        background: "linear-gradient(to bottom, #FFFDBC 0%, #FFC2C2 100%)",
        productLink: "https://share.google/s2N34nOSSVHpiJFkg",
    },
    {
        title: "EV Applications",
        description:
            "Mobile applications designed to simplify electric vehicle management and everyday EV operations.",
        artwork: "/products/Scooty.png",
        artworkPlacement: "right",
        background: "linear-gradient(to bottom, #008A00 0%, #002B02 100%)",
        ink: "#F3FFF3",
    },
    {
        title: "Astrology App",
        description:
            "An astrology application offering personalised insights, horoscope readings, and astrological guidance.",
        background: "#EFAA00",
        visual: "astrology",
    },
    {
        title: "Ride Handling App",
        description:
            "A mobile application designed to streamline ride management, bookings, and transportation operations.",
        cover: "/products/Ride.png",
        ink: "#FFFFFF",
    },
    {
        title: "Real Estate Dashboard",
        description:
            "A centralised dashboard for managing real estate properties, tracking operations, and monitoring property data.",
        cover: "/products/Estate.png",
    },
]

const ease = [0.22, 1, 0.36, 1] as const
const layoutSpring = { type: "spring" as const, stiffness: 220, damping: 30, mass: 0.9 }
const AUTOPLAY_MS = 5500
/** How many slivers to show on each side of the main card. */
const SIDE = 2

/** Sliver size by distance from the centre — a calm, even taper. */
const sliverClass = (distance: number) => (distance === 1 ? "md:block h-[320px] w-16" : "lg:block h-[236px] w-10")

/** Progress fill for the active dot; paused with the carousel. */
const DOT_CSS = "@keyframes works-dot-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}"

export default function WorksCarousel() {
    const count = Works.length
    const [active, setActive] = useState(0)
    const [paused, setPaused] = useState(false)
    const reduce = useReducedMotion()

    const go = useCallback((index: number) => setActive(((index % count) + count) % count), [count])
    const next = useCallback(() => setActive((current) => (current + 1) % count), [count])
    const prev = useCallback(() => setActive((current) => (current - 1 + count) % count), [count])

    useEffect(() => {
        if (reduce || paused) return
        const id = window.setInterval(next, AUTOPLAY_MS)
        return () => window.clearInterval(id)
    }, [reduce, paused, next, active])

    // Signed distance from the active card, wrapped around the ring.
    const offsetOf = (index: number) => {
        let offset = (index - active + count) % count
        if (offset > count / 2) offset -= count
        return offset
    }
    const visible = Works.map((work, index) => ({ work, index, offset: offsetOf(index) }))
        .filter(({ offset }) => Math.abs(offset) <= SIDE)
        .sort((a, b) => a.offset - b.offset)

    const onPanEnd = (_: PointerEvent, info: PanInfo) => {
        if (Math.abs(info.offset.x) < 40) return
        if (info.offset.x < 0) next()
        else prev()
    }

    const arrow =
        "grid size-11 place-items-center rounded-full border border-[#1f1a5c]/10 bg-white/70 text-[#1f1a5c] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F46B5]"

    return (
        <MotionConfig reducedMotion="user">
            <style>{DOT_CSS}</style>
            <section id="works" className="mx-auto flex w-full max-w-6xl scroll-mt-28 flex-col gap-6 sm:gap-8">
                <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-[#616161] sm:text-sm sm:tracking-[0.18em]">Works</h2>

                <div
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Selected works"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocusCapture={() => setPaused(true)}
                    onBlurCapture={() => setPaused(false)}
                    onKeyDown={(event) => {
                        if (event.key === "ArrowRight") next()
                        if (event.key === "ArrowLeft") prev()
                    }}
                    className="relative isolate overflow-hidden rounded-[2rem] px-5 pt-14 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-24"
                    style={{
                        background:
                            "radial-gradient(130% 85% at 50% 0%, #2F2A8F 0%, #4B44C8 26%, #7D6FE6 44%, rgba(201,191,255,0.7) 62%, rgba(246,238,244,0.95) 80%, #FBF8F3 100%)",
                    }}
                >
                    {/* Soft light behind the main card so it lifts off the gradient */}
                    <div aria-hidden className="pointer-events-none absolute top-[38%] left-1/2 -z-10 h-[320px] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/35 blur-[90px]" />

                    <motion.div className="flex min-h-[460px] touch-pan-y items-center justify-center gap-5 lg:gap-6" onPanEnd={onPanEnd}>
                        <LayoutGroup>
                            <AnimatePresence initial={false} mode="popLayout">
                                {visible.map(({ work, index, offset }) =>
                                    offset === 0 ? (
                                        <ActiveCard key={work.title} work={work} position={index + 1} total={count} />
                                    ) : (
                                        <Sliver key={work.title} work={work} offset={offset} onSelect={() => go(index)} />
                                    ),
                                )}
                            </AnimatePresence>
                        </LayoutGroup>
                    </motion.div>

                    {/* Controls: previous · progress dots · next */}
                    <div className="mt-10 flex items-center justify-center gap-5 sm:mt-14">
                        <button type="button" onClick={prev} aria-label="Previous work" className={arrow}>
                            <ArrowLeftIcon className="size-4" weight="bold" />
                        </button>
                        <div className="flex items-center gap-2" role="group" aria-label="Choose a work">
                            {Works.map((work, index) => (
                                <button
                                    key={work.title}
                                    type="button"
                                    onClick={() => go(index)}
                                    aria-label={`Show ${work.title}`}
                                    aria-current={index === active}
                                    className="grid h-8 place-items-center"
                                >
                                    <span
                                        className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${index === active ? "w-10 bg-[#1f1a5c]/15" : "w-1.5 bg-[#1f1a5c]/25 hover:bg-[#1f1a5c]/45"}`}
                                    >
                                        {index === active ? (
                                            <span
                                                key={active}
                                                className="absolute inset-0 origin-left rounded-full bg-[#3F46B5]"
                                                style={{
                                                    animation: reduce ? "none" : `works-dot-fill ${AUTOPLAY_MS}ms linear forwards`,
                                                    animationPlayState: paused ? "paused" : "running",
                                                    transform: reduce ? "scaleX(1)" : undefined,
                                                }}
                                            />
                                        ) : null}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <button type="button" onClick={next} aria-label="Next work" className={arrow}>
                            <ArrowRightIcon className="size-4" weight="bold" />
                        </button>
                    </div>
                </div>
            </section>
        </MotionConfig>
    )
}

/** The wide centre card: copy on the left, the work's visual on the right. */
function ActiveCard({ work, position, total }: { work: Work; position: number; total: number }) {
    return (
        <motion.article
            layout
            layoutId={`work-${work.title}`}
            transition={layoutSpring}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            style={{ borderRadius: 28 }}
            className="relative z-10 flex h-auto w-full max-w-[680px] shrink-0 flex-col-reverse overflow-hidden bg-white p-3 shadow-[0_40px_80px_-40px_rgba(31,26,92,0.6),0_2px_6px_rgba(31,26,92,0.06)] sm:p-4 md:h-[430px] md:w-[min(680px,58vw)] md:flex-row"
        >
            <motion.div
                layout="position"
                className="flex flex-col justify-between gap-8 px-4 pt-6 pb-5 sm:px-8 sm:pt-9 sm:pb-8 md:w-[44%] md:px-9"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: 0.18 }}
            >
                <div>
                    <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3F46B5]">
                            Selected work
                        </span>
                        <span className="text-xs font-medium tabular-nums text-[#616161]">
                            {String(position).padStart(2, "0")} / {String(total).padStart(2, "0")}
                        </span>
                    </div>
                    <h3 className="mt-7 text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-[#171717] sm:text-[2.1rem]">{work.title}</h3>
                    <p className="mt-4 max-w-[32ch] text-[15px] leading-7 text-[#616161]">{work.description}</p>
                </div>
                {work.productLink ? (
                    <a
                        href={work.productLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
                    >
                        Visit project
                        <ArrowUpRightIcon className="size-3.5" weight="bold" />
                    </a>
                ) : (
                    <span className="inline-flex w-fit rounded-full border border-black/8 bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#616161]">Case study coming soon</span>
                )}
            </motion.div>

            <motion.div layout="position" className="relative isolate h-64 overflow-hidden rounded-[20px] sm:h-80 md:h-full md:flex-1">
                <WorkArt work={work} animateIn />
            </motion.div>
        </motion.article>
    )
}

/** A narrow portrait preview of a work; click to bring it to the centre. */
function Sliver({ work, offset, onSelect }: { work: Work; offset: number; onSelect: () => void }) {
    const distance = Math.abs(offset)
    return (
        <motion.button
            type="button"
            layout
            layoutId={`work-${work.title}`}
            transition={layoutSpring}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: distance === 1 ? 1 : 0.6, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ opacity: 1, y: -4 }}
            onClick={onSelect}
            aria-label={`Show ${work.title}`}
            style={{ borderRadius: distance === 1 ? 22 : 18 }}
            className={`relative isolate hidden shrink-0 overflow-hidden border-[3px] border-white/90 bg-white shadow-[0_24px_40px_-24px_rgba(31,26,92,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${sliverClass(distance)}`}
        >
            <WorkArt work={work} compact />
        </motion.button>
    )
}

/** The work's own visual (same artwork/backgrounds as before), sized to its box. */
function WorkArt({ work, compact = false, animateIn = false }: { work: Work; compact?: boolean; animateIn?: boolean }) {
    const fromTop = work.artworkPlacement === "top"
    const enter = animateIn ? (fromTop ? { y: "-40%", opacity: 0 } : { x: "40%", opacity: 0 }) : false

    return (
        <motion.div layout="position" className="absolute inset-0" style={{ background: work.background ?? "#EDE9FE" }}>
            {work.cover ? (
                <Image src={work.cover} alt="" fill sizes={compact ? "80px" : "(min-width: 768px) 400px, 90vw"} className="object-cover" />
            ) : null}

            {work.artwork ? (
                <motion.div
                    initial={enter}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.1 }}
                    className={fromTop ? "absolute inset-x-0 top-0 flex justify-center" : "absolute right-0 bottom-0 h-[80%] w-auto"}
                >
                    <Image
                        src={work.artwork}
                        alt=""
                        width={work.artworkWidth ?? 1722}
                        height={work.artworkHeight ?? 1413}
                        sizes={compact ? "120px" : "(min-width: 1024px) 30vw, 60vw"}
                        className={`max-w-none object-contain ${fromTop ? (compact ? "h-auto w-[180%]" : "h-auto w-[70%]") : compact ? "h-full w-auto -translate-x-1/3" : "h-full w-auto"}`}
                    />
                </motion.div>
            ) : null}

            {work.visual === "swabalambi" ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                        src="/swabalambi/logo.png"
                        alt={compact ? "" : "Swabalambi Odisha"}
                        width={528}
                        height={392}
                        sizes={compact ? "120px" : "(min-width: 1024px) 30vw, 60vw"}
                        className={`h-auto object-contain ${compact ? "w-[260%] max-w-none" : "w-[78%] max-w-[360px]"}`}
                    />
                </div>
            ) : null}

            {work.visual === "astrology" ? (
                <motion.div
                    initial={animateIn ? { opacity: 0, scale: 0.9 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease }}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                    <AstrologySVG className={compact ? "h-full w-auto max-w-none" : "h-[95%] w-auto"} />
                </motion.div>
            ) : null}
        </motion.div>
    )
}
