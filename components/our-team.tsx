"use client"

import Image from "next/image"
import { AnimatePresence, MotionConfig, motion, useReducedMotion, type PanInfo } from "motion/react"
import { useCallback, useEffect, useState } from "react"
import { ArrowLeftIcon, ArrowRightIcon, CirclesThreePlusIcon, UsersFourIcon } from "@phosphor-icons/react"
import CornerDotGrids from "./corner-dot-grids"
import CtaButton from "./cta-button"
import IconCraft from "./icon-crafts/main"

interface OurTeamProps {
    name: string
    designation: string
    description: string
    profileImage: string
}

export const TeamMembers: OurTeamProps[] = [
    {
        name: "Survasamir Jena",
        designation: "Director and CTO",
        description: "Architects and directs the core engineering philosophy at Qubenix, uniting multi-agent reasoning, deterministic backend systems, and mission-critical automation into a single cohesive operating layer.",
        profileImage: "/team/Surva.jpg",
    },
    {
        name: "Pritam Kumar Rout",
        designation: "Founder and CEO",
        description:
            "A technology entrepreneur and ex Co-Founder of Nexathread Pvt. Ltd., with experience in business strategy, operations, marketing, and technology. He has contributed to strategic decision-making, brand growth, and digital product development, combining technical expertise.",
        profileImage: "/team/Pritam.png",
    },
    // {
    //     name: "Manshi Mishra",
    //     designation: "Head of Business Development",
    //     description: "Leads business development pipelines, structuring strategic client engagements and scaling institutional adoption for high-growth businesses.",
    //     profileImage: "/team/Manshi.png",
    // },
    {
        name: "Abhinash Pritiraj",
        designation: "VP of Technology",
        description: "Steers technical architecture, cloud scalability, and engineering execution across flagship applications, microservices, and enterprise deployments.",
        profileImage: "/team/Abhinash.png",
    },
    {
        name: "Akash Khushhal",
        designation: "Head of Product Design",
        description: "Leads product design engineering, interface design systems, and user experience paradigms across web, mobile, and internal tool ecosystems.",
        profileImage: "/team/Akash.png",
    },
    {
        name: "Abhinash Saho",
        designation: "Editorial Director",
        description: "Oversees editorial strategy, brand storytelling, and communication frameworks that articulate complex technical architecture clearly to stakeholders.",
        profileImage: "/team/Abhinash2.png",
    },
    {
        name: "Smiti Suhani Satapathy",
        designation: "Head of Content Strategy",
        description: "Heads content strategy and creative campaign development, directing messaging across enterprise campaigns, tutorials, and partner enablement.",
        profileImage: "/team/Smiti.png",
    },
    {
        name: "Fareedah Adedayo",
        designation: "AI Automations Engineer",
        description: "Designs and deploys intelligent automation workflows, AI agent pipelines, and seamless system integrations that eliminate repetitive operational bottlenecks.",
        profileImage: "/team/Fareedah.jpg",
    },
    {
        name: "Yash Anand",
        designation: "Head of Product Design",
        description: "Directs product design systems, interface architecture, and user-centered experiences across web, mobile, and enterprise AI platforms.",
        profileImage: "/team/Yash.jpg",
    },
    {
        name: "Aditya Srivastava",
        designation: "Full Stack Developer",
        description: "Engineers scalable full-stack web applications, resilient APIs, and responsive user interfaces powering Qubenix's core products and client platforms.",
        profileImage: "/team/Aditya.jpg",
    },
    // {
    //     name: "Sanket Panda",
    //     designation: "Marketing Intern",
    //     description: "Contributes to marketing analytics, multi-channel distribution, audience research, and data-driven growth initiatives.",
    //     profileImage: "/team/Sanket.png",
    // },
]


/*
 * "Meet Our Team" — a spotlight carousel with a stacked deck.
 * One member is featured; the next few wait in a deck to the right, each
 * smaller and softer. Moving forward slides the featured card out to the left
 * while the next one grows into the spotlight. Auto-swipes every few seconds
 * (off for Reduce Motion), with arrows, swipe, keyboard and thumbnail navigation.
 */

const ease = [0.22, 1, 0.36, 1] as const
const deckSpring = { type: "spring" as const, stiffness: 320, damping: 32, mass: 0.6 }
const AUTOPLAY_MS = 4000

/** Where each card sits, by its distance from the featured card. */
function deckPose(offset: number, count: number) {
    if (offset === 0) return { x: "0%", scale: 1, opacity: 1, veil: 0, zIndex: 40 }
    if (offset === count - 1) return { x: "-35%", scale: 0.92, opacity: 0, veil: 0.2, zIndex: 45 } // just left the spotlight
    if (offset === 1) return { x: "74%", scale: 0.8, opacity: 1, veil: 0.28, zIndex: 30 }
    if (offset === 2) return { x: "124%", scale: 0.64, opacity: 1, veil: 0.48, zIndex: 20 }
    if (offset === 3) return { x: "162%", scale: 0.5, opacity: 0.85, veil: 0.65, zIndex: 10 }
    return { x: "190%", scale: 0.4, opacity: 0, veil: 0.8, zIndex: 0 }
}

const pad = (n: number) => String(n).padStart(2, "0")

function FrameCorners() {
    return (
        <>
            <span className="absolute -top-1 -left-1 z-10 size-2 bg-[#A78BFA]" />
            <span className="absolute -top-1 -right-1 z-10 size-2 bg-[#A78BFA]" />
            <span className="absolute -bottom-1 -left-1 z-10 size-2 bg-[#A78BFA]" />
            <span className="absolute -right-1 -bottom-1 z-10 size-2 bg-[#A78BFA]" />
        </>
    )
}

export default function OurTeam() {
    const count = TeamMembers.length
    const [active, setActive] = useState(0)
    const [direction, setDirection] = useState<1 | -1>(1)
    const reduceMotion = useReducedMotion()

    const go = useCallback(
        (next: number, dir?: 1 | -1) => {
            setActive((current) => {
                const target = ((next % count) + count) % count
                setDirection(dir ?? (target >= current ? 1 : -1))
                return target
            })
        },
        [count],
    )
    const next = useCallback(() => setActive((c) => (setDirection(1), (c + 1) % count)), [count])
    const prev = useCallback(() => setActive((c) => (setDirection(-1), (c - 1 + count) % count)), [count])

    // Auto-swipe to the next member every few seconds. Manual navigation
    // restarts the timer (the effect re-runs when `active` changes).
    // Off for visitors who prefer reduced motion.
    useEffect(() => {
        if (reduceMotion) return
        const id = window.setInterval(next, AUTOPLAY_MS)
        return () => window.clearInterval(id)
    }, [reduceMotion, next, active])

    const onKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === "ArrowRight") {
            event.preventDefault()
            next()
        } else if (event.key === "ArrowLeft") {
            event.preventDefault()
            prev()
        }
    }

    const onPanEnd = (_: PointerEvent, info: PanInfo) => {
        if (Math.abs(info.offset.x) < 40) return
        if (info.offset.x < 0) next()
        else prev()
    }

    const member = TeamMembers[active]

    return (
        <MotionConfig reducedMotion="user">
            <div className="relative isolate w-full overflow-hidden">
                <CornerDotGrids corners="top" />
                <div
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Meet our team"
                    onKeyDown={onKeyDown}
                    className="relative z-0 mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:items-center lg:gap-12"
                >
                    {/* ---------- Left: heading, intro, CTA, counter + arrows ---------- */}
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
                            <IconCraft icon={<UsersFourIcon />} />
                        </motion.div>
                        <h1 className="mt-5 whitespace-nowrap text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.3rem]">
                            {["Meet", "Our", "Team"].map((word, i) => (
                                <span key={word} className="inline-block overflow-hidden pb-1 align-bottom">
                                    <motion.span
                                        className={`inline-block ${word === "Our" ? "text-[#3C32A3]" : ""}`}
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.12 }}
                                    >
                                        {word}
                                    </motion.span>
                                    {i < 2 ? <span>&nbsp;</span> : null}
                                </span>
                            ))}
                        </h1>
                        <motion.p
                            className="mt-4 max-w-sm text-base leading-6 text-[#6b6b6b] sm:text-lg sm:leading-7"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease, delay: 0.45 }}
                        >
                            The people bringing thoughtful ideas to life through technology, creativity, and collaboration.
                        </motion.p>
                        <motion.div
                            className="mt-6"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease, delay: 0.55 }}
                        >
                            <CtaButton label="Be a part of us" icon={<CirclesThreePlusIcon />} href="mailto:info@qubenix.in" />
                        </motion.div>

                        {/* Counter + arrows (desktop) */}
                        <div className="mt-10 hidden items-end gap-6 lg:flex">
                            <Counter active={active} count={count} direction={direction} />
                            <Arrows onPrev={prev} onNext={next} />
                        </div>
                    </div>

                    {/* ---------- Right: the deck ---------- */}
                    <div>
                        <motion.div
                            className="relative w-[58%] touch-pan-y sm:w-[46%] lg:w-[48%]"
                            onPanEnd={onPanEnd}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.9, ease, delay: 0.25 }}
                        >
                            <div className="relative aspect-3/4 w-full">
                                {TeamMembers.map((person, index) => {
                                    const offset = (index - active + count) % count
                                    const pose = deckPose(offset, count)
                                    const isActive = offset === 0
                                    return (
                                        <motion.button
                                            key={person.name}
                                            type="button"
                                            tabIndex={isActive || offset > 3 || offset === count - 1 ? -1 : 0}
                                            aria-hidden={!isActive && (offset > 3 || offset === count - 1)}
                                            aria-label={isActive ? `${person.name}, ${person.designation}` : `Show ${person.name}`}
                                            onClick={() => (isActive ? next() : go(index, 1))}
                                            className="absolute inset-0 origin-left cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A78BFA]"
                                            style={{ zIndex: pose.zIndex, pointerEvents: pose.opacity === 0 ? "none" : "auto" }}
                                            initial={false}
                                            animate={{ x: pose.x, scale: pose.scale, opacity: pose.opacity }}
                                            transition={deckSpring}
                                        >
                                            <div className={`relative size-full bg-white ${isActive ? "border border-dashed border-[#A78BFA] p-1.5 shadow-[0_24px_50px_-24px_rgba(63,70,181,0.45)]" : "p-0 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.3)]"}`}>
                                                {isActive ? <FrameCorners /> : null}
                                                <div className="relative size-full overflow-hidden bg-[#F4F4F4]">
                                                    <motion.div
                                                        className="absolute inset-0"
                                                        animate={{ scale: isActive ? 1 : 1.08 }}
                                                        transition={{ duration: 0.5, ease }}
                                                    >
                                                        <Image
                                                            src={person.profileImage}
                                                            alt={person.name}
                                                            fill
                                                            loading="eager"
                                                            priority={index < 2}
                                                            sizes="(min-width: 1024px) 340px, (min-width: 640px) 46vw, 58vw"
                                                            className="object-cover object-top"
                                                        />
                                                    </motion.div>
                                                    {/* Soft veil that fades cards further back in the deck */}
                                                    <motion.span
                                                        aria-hidden
                                                        className="absolute inset-0 bg-[#F8F8F8]"
                                                        initial={false}
                                                        animate={{ opacity: pose.veil }}
                                                        transition={{ duration: 0.3, ease }}
                                                    />
                                                </div>
                                            </div>
                                        </motion.button>
                                    )
                                })}
                            </div>
                        </motion.div>

                        {/* Name, role and bio of the featured member */}
                        <div className="relative mt-6 min-h-[9.5rem] max-w-md sm:min-h-[8.5rem]" aria-live="polite">
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={member.name}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25, ease }}
                                >
                                    <p className="text-xl font-medium tracking-tight text-[#171717] sm:text-2xl">{member.name}</p>
                                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7164E8] sm:text-[13px]">
                                        {member.designation}
                                    </p>
                                    <p className="mt-3 text-sm leading-6 text-[#616161]">{member.description}</p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Counter + arrows (mobile/tablet) */}
                        <div className="mt-4 flex items-end justify-between gap-6 lg:hidden">
                            <Counter active={active} count={count} direction={direction} />
                            <Arrows onPrev={prev} onNext={next} />
                        </div>

                        {/* Thumbnails: jump straight to anyone */}
                        <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Choose a team member">
                            {TeamMembers.map((person, index) => (
                                <button
                                    key={person.name}
                                    type="button"
                                    onClick={() => go(index)}
                                    aria-label={`Show ${person.name}`}
                                    aria-current={index === active}
                                    className={`relative size-10 overflow-hidden rounded-full border-2 transition-all duration-300 sm:size-11 ${index === active ? "border-[#7164E8] ring-2 ring-[#7164E8]/25" : "border-white opacity-60 grayscale hover:opacity-100 hover:grayscale-0"}`}
                                >
                                    <Image src={person.profileImage} alt="" fill sizes="44px" className="object-cover object-top" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MotionConfig>
    )
}

function Counter({ active, count, direction }: { active: number; count: number; direction: 1 | -1 }) {
    return (
        <p className="flex items-end gap-1.5 font-medium tracking-tight text-[#171717]" aria-label={`${active + 1} of ${count}`}>
            <span className="relative inline-flex h-10 overflow-hidden text-4xl leading-10 sm:h-12 sm:text-5xl sm:leading-[3rem]">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.span
                        key={active}
                        custom={direction}
                        variants={{
                            enter: (d: number) => ({ y: d > 0 ? "100%" : "-100%" }),
                            center: { y: "0%" },
                            exit: (d: number) => ({ y: d > 0 ? "-100%" : "100%" }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3, ease }}
                        className="inline-block"
                    >
                        {pad(active + 1)}
                    </motion.span>
                </AnimatePresence>
            </span>
            <span className="pb-1 text-sm text-[#616161]">/ {pad(count)}</span>
        </p>
    )
}

function Arrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
    const base =
        "grid size-11 place-items-center rounded-full border border-[#E5E5E5] bg-white text-[#171717] transition-colors hover:border-[#7164E8] hover:text-[#7164E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7164E8]"
    return (
        <div className="flex gap-2">
            <button type="button" onClick={onPrev} aria-label="Previous team member" className={base}>
                <ArrowLeftIcon className="size-4" />
            </button>
            <button
                type="button"
                onClick={onNext}
                aria-label="Next team member"
                className="grid size-11 place-items-center rounded-full bg-[#3C32A3] text-white shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3C32A3]"
            >
                <ArrowRightIcon className="size-4" />
            </button>
        </div>
    )
}
