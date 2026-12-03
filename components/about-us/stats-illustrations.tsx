"use client"

import {
    Bank,
    ChartLineUp,
    ChatCircleDots,
    Database,
    Factory,
    FirstAid,
    FlowArrow,
    Gear,
    GraduationCap,
    Lightning,
    Microphone,
    Robot,
    ShoppingCart,
    Truck,
    type Icon as PhosphorIcon,
} from "@phosphor-icons/react"
import { MotionConfig, animate, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"

/**
 * Small animated illustrations for the "Why Choose Us" stats card.
 * All loops are slow and decorative (aria-hidden); MotionConfig turns the
 * movement off for visitors who prefer reduced motion.
 */

const ease = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/* 50+ tools — 3 × 3 tool grid with a highlight hopping across tiles   */
/* ------------------------------------------------------------------ */

const TOOL_ICONS: PhosphorIcon[] = [Lightning, Robot, ChartLineUp, ChatCircleDots, Gear, Microphone, FlowArrow, Database, Lightning]
// Visit order for the highlight so it hops around rather than reading left-to-right.
const HOP_ORDER = [0, 4, 2, 7, 3, 8, 1, 6, 5]
const HOP_STEP = 0.45
const HOP_CYCLE = HOP_ORDER.length * HOP_STEP

export function ToolsGrid() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.4 })

    return (
        <MotionConfig reducedMotion="user">
            <div ref={ref} aria-hidden className="grid shrink-0 grid-cols-3 gap-1.5 xl:gap-2">
                {TOOL_ICONS.map((Icon, index) => {
                    const hop = HOP_ORDER.indexOf(index)
                    return (
                        <motion.span
                            key={index}
                            className="relative grid size-7 place-items-center overflow-hidden rounded-lg border border-[#E9E5FB] bg-[#F7F5FF] text-[#7164E8] xl:size-8"
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={inView ? { opacity: 1, scale: 1 } : undefined}
                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: index * 0.05 }}
                        >
                            <Icon weight="duotone" className="size-3.5 xl:size-4" />
                            {/* Brand-gradient highlight that hops between tiles */}
                            <motion.span
                                className="absolute inset-0 grid place-items-center bg-linear-to-b from-[#7164E8] to-[#3F46B5] text-white"
                                initial={{ opacity: 0 }}
                                animate={inView ? { opacity: [0, 1, 1, 0] } : undefined}
                                transition={{
                                    duration: HOP_STEP * 2,
                                    times: [0, 0.2, 0.6, 1],
                                    delay: 0.6 + hop * HOP_STEP,
                                    repeat: Infinity,
                                    repeatDelay: HOP_CYCLE - HOP_STEP * 2,
                                }}
                            >
                                <Icon weight="fill" className="size-3.5 xl:size-4" />
                            </motion.span>
                        </motion.span>
                    )
                })}
            </div>
        </MotionConfig>
    )
}

/* ------------------------------------------------------------------ */
/* 6+ industries — six industry icons orbiting a Qubenix-purple core   */
/* ------------------------------------------------------------------ */

const INDUSTRY_ICONS: PhosphorIcon[] = [FirstAid, Bank, ShoppingCart, Truck, GraduationCap, Factory]
const ORBIT_SECONDS = 28

export function IndustriesOrbit() {
    return (
        <MotionConfig reducedMotion="user">
            <div aria-hidden className="relative size-[104px] shrink-0 sm:size-[128px]">
                {/* Rings */}
                <span className="absolute inset-0 rounded-full border border-dashed border-[#D8D0FA]" />
                <span className="absolute inset-[24%] rounded-full border border-[#E9E5FB] bg-[#F7F5FF]" />

                {/* Core with a soft breathing glow */}
                <motion.span
                    className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7164E8]/30 sm:size-6"
                    animate={{ scale: [1, 1.9, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.6, ease: "easeOut", repeat: Infinity }}
                />
                <span className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-b from-[#7164E8] to-[#3F46B5] shadow-[0_4px_10px_-2px_rgba(63,70,181,0.5)] sm:size-6" />

                {/* Rotating ring of industries; each icon spins back to stay upright */}
                <motion.div
                    className="absolute inset-0"
                    animate={{ rotate: 360 }}
                    transition={{ duration: ORBIT_SECONDS, ease: "linear", repeat: Infinity }}
                >
                    {INDUSTRY_ICONS.map((Icon, index) => {
                        const angle = (index / INDUSTRY_ICONS.length) * Math.PI * 2 - Math.PI / 2
                        return (
                            <div
                                key={index}
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                                style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                            >
                                <motion.span
                                    className="grid size-6 place-items-center rounded-full border border-[#E9E5FB] bg-white text-[#3C32A3] shadow-[0_2px_6px_rgba(60,50,163,0.14)] sm:size-7"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: ORBIT_SECONDS, ease: "linear", repeat: Infinity }}
                                >
                                    <Icon weight="duotone" className="size-3 sm:size-3.5" />
                                </motion.span>
                            </div>
                        )
                    })}
                </motion.div>
            </div>
        </MotionConfig>
    )
}

/* ------------------------------------------------------------------ */
/* End-to-end — input → process → result nodes with a running light    */
/* ------------------------------------------------------------------ */

const FLOW_PATH = "M18 40 C 48 40, 52 18, 80 18 S 112 40, 142 40"
const FLOW_SECONDS = 2.6
const FLOW_GAP = 0.6

export function ConnectedFlow() {
    const nodes: { Icon: PhosphorIcon; left: string; top: string; at: number }[] = [
        { Icon: ChatCircleDots, left: "11.25%", top: "66.6%", at: 0.05 },
        { Icon: Gear, left: "50%", top: "30%", at: 0.5 },
        { Icon: ChartLineUp, left: "88.75%", top: "66.6%", at: 0.95 },
    ]
    return (
        <MotionConfig reducedMotion="user">
            <div aria-hidden className="relative aspect-[160/60] w-[150px] shrink-0 sm:w-[180px]">
                <svg viewBox="0 0 160 60" fill="none" className="absolute inset-0 size-full overflow-visible">
                    <defs>
                        <linearGradient id="flow-line" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#A78BFA" />
                            <stop offset="100%" stopColor="#3F46B5" />
                        </linearGradient>
                        <filter id="flow-glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="1.8" />
                        </filter>
                    </defs>
                    <path d={FLOW_PATH} stroke="url(#flow-line)" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 4" strokeLinecap="round" />
                    {[
                        { width: 5, color: "#A78BFA", dash: "0.16 0.84", glow: true },
                        { width: 2, color: "#3C32A3", dash: "0.12 0.88", glow: false },
                    ].map(({ width, color, dash, glow }) => (
                        <motion.path
                            key={width}
                            d={FLOW_PATH}
                            stroke={color}
                            strokeWidth={width}
                            strokeLinecap="round"
                            pathLength={1}
                            strokeDasharray={dash}
                            filter={glow ? "url(#flow-glow)" : undefined}
                            initial={{ strokeDashoffset: 0.12, opacity: 0 }}
                            animate={{ strokeDashoffset: [0.12, -1], opacity: [0, 1, 1, 0] }}
                            transition={{
                                duration: FLOW_SECONDS,
                                times: [0, 0.08, 0.9, 1],
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatDelay: FLOW_GAP,
                            }}
                        />
                    ))}
                </svg>

                {nodes.map(({ Icon, left, top, at }) => (
                    <FlowNode key={left} left={left} top={top} delay={at * FLOW_SECONDS}>
                        <Icon weight="duotone" className="size-3.5 sm:size-4" />
                    </FlowNode>
                ))}
            </div>
        </MotionConfig>
    )
}

function FlowNode({ left, top, delay, children }: { left: string; top: string; delay: number; children: ReactNode }) {
    return (
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
            <motion.span
                className="grid size-7 place-items-center rounded-lg border border-white bg-white/90 text-[#3F46B5] shadow-[0_4px_12px_-4px_rgba(63,70,181,0.35)] sm:size-8"
                animate={{ scale: [1, 1.18, 1] }}
                transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay,
                    repeat: Infinity,
                    repeatDelay: FLOW_SECONDS + FLOW_GAP - 0.5,
                }}
            >
                {children}
            </motion.span>
        </div>
    )
}

/* ------------------------------------------------------------------ */
/* Count-up number                                                    */
/* ------------------------------------------------------------------ */

/** Counts from 0 to `to` once scrolled into view; shows the final value straight away for Reduce Motion. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.6 })
    const reduce = useReducedMotion()
    const [shown, setShown] = useState(to)

    useEffect(() => {
        if (!inView || reduce) return
        const controls = animate(0, to, {
            duration: 1.4,
            ease,
            onUpdate: (latest) => setShown(Math.round(latest)),
        })
        return () => controls.stop()
    }, [inView, reduce, to])

    return (
        <span ref={ref}>
            {shown}
            {suffix}
        </span>
    )
}
