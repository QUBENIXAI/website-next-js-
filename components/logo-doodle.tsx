"use client"

import { MotionConfig, motion } from "motion/react"

/**
 * Holiday doodle around the header logo, in the spirit of Google's seasonal
 * doodles and drawn in the Christmas footer's style (dark-indigo ink outline,
 * the footer's hat, holly, tree and gift shapes).
 *
 * Everything is an overlay positioned in % of the logo box, so the logo image
 * itself is untouched and the decorations scale with it. Purely decorative:
 * aria-hidden, no pointer events. Motion is turned off for Reduce Motion.
 *
 * Letter positions in /Header.png (fractions of width): Q 2–24.5%, U 27–38%,
 * B 40–51%, E 53.5–63%, N 65.5–77%, I 80–83%, X 85–98%; letters run from
 * 25% to 74% of the height.
 */

const INK = "#1f1a5c"
const RED = "#d62839"
const GOLD = "#ffd23f"
const PINE = "#2f8f5b"

export default function LogoDoodle() {
    return (
        <MotionConfig reducedMotion="user">
            <span aria-hidden className="pointer-events-none absolute inset-0">
                <SantaHat />

                {/* Holly on the top of U and X */}
                <Holly className="top-[-4%] left-[33%] w-[9%] rotate-[18deg]" />
                <Holly className="top-[-4%] left-[83.5%] w-[9%] -rotate-[12deg]" />

                {/* Stockings hanging from U, E and I */}
                <Stocking className="top-[66%] left-[29.5%]" color={RED} delay={0} />
                <Stocking className="top-[66%] left-[55%]" color={GOLD} delay={0.5} />
                <Stocking className="top-[66%] left-[78.5%]" color={PINE} delay={1} />

                {/* Tree with presents after the wordmark */}
                <span className="absolute bottom-[-2%] left-[calc(100%+2px)] flex h-[118%] items-end gap-px">
                    <Tree />
                    <motion.span
                        className="flex h-[40%] items-end"
                        animate={{ y: [0, 0, -3, 0, 0] }}
                        transition={{ duration: 3.6, times: [0, 0.7, 0.78, 0.86, 1], repeat: Infinity, ease: "easeOut" }}
                    >
                        <Gift className="h-full -rotate-6" />
                    </motion.span>
                </span>
            </span>
        </MotionConfig>
    )
}

/** The footer's Santa hat, perched on the top-left corner of the "Q". */
function SantaHat() {
    return (
        <svg
            viewBox="-31 -42 77 52"
            fill="#fffdf7"
            stroke={INK}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute top-[-44%] left-[-6%] w-[23%] -rotate-[14deg]"
        >
            <path fill={RED} d="M-22 -4 C-19 -24 -6 -38 12 -38 C23 -38 31 -31 34 -21 C27 -25 19 -23 14 -17 C16 -12 18 -8 20 -4 Z" />
            <path fill="none" strokeWidth="1.5" d="M-10 -20 C-4 -28 6 -31 14 -30" />
            <path d="M-27 -5 C-10 -12 10 -12 27 -5 L26 5 C10 -1 -10 -1 -26 5 Z" />
            <path fill="none" strokeWidth="1.5" d="M-18 -3 l1 3 M-6 -5 l0.5 3 M7 -5 l-0.5 3 M18 -3 l-1 3" />
            <motion.circle
                cx="34"
                cy="-20"
                r="7.5"
                animate={{ cy: [-20, -18, -20] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
        </svg>
    )
}

/** Two holly leaves and three berries (the footer's holly doodle). */
function Holly({ className }: { className: string }) {
    return (
        <svg viewBox="-15 -10 30 22" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" className={`absolute ${className}`}>
            <path fill={PINE} d="M-1 3 C-4 -2 -10 -3 -13 1 C-10 2 -11 5 -8 6 C-9 9 -5 10 -4 7 C-3 6 -2 5 -1 3 Z" />
            <path fill={PINE} d="M1 3 C4 -2 10 -3 13 1 C10 2 11 5 8 6 C9 9 5 10 4 7 C3 6 2 5 1 3 Z" />
            <circle cx="-2.6" cy="-1" r="3.2" fill={RED} />
            <circle cx="2.8" cy="-1.6" r="3.2" fill={RED} />
            <circle cx="0" cy="-5.6" r="3.2" fill={RED} />
        </svg>
    )
}

/** A stocking on a short string, swinging gently from its hook. */
function Stocking({ className, color, delay }: { className: string; color: string; delay: number }) {
    return (
        <motion.span
            className={`absolute w-[6.5%] ${className}`}
            style={{ transformOrigin: "50% 0%" }}
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay }}
        >
            <svg viewBox="0 0 20 30" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" className="block w-full">
                <path fill="none" d="M9 0 V5" />
                <path fill={color} d="M4.5 10 H13.5 V18.5 C15.5 18.5 18 19.5 18.5 22 C19 25 16.5 27.5 13 26.8 L7 25 C5 24.4 4.5 23 4.5 21 Z" />
                <rect x="3" y="5" width="12" height="5.5" rx="1.8" fill="#ffffff" />
            </svg>
        </motion.span>
    )
}

/** The footer's tree, with a twinkling star and blinking baubles. */
function Tree() {
    const baubles = [
        { cx: -3.5, cy: 3, fill: RED },
        { cx: 4, cy: 5.5, fill: GOLD },
        { cx: 1, cy: -0.5, fill: "#4b9ce8" },
        { cx: -5.5, cy: 7, fill: GOLD },
        { cx: 6.5, cy: 1.5, fill: RED },
    ]
    return (
        <svg viewBox="-12 -19 24 33" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" className="h-full w-auto">
            <rect x="-2.6" y="8" width="5.2" height="5" rx="1" fill="#8b5a2b" />
            <path fill={PINE} d="M0 -12 L7.5 -3 L3.8 -3 L10.5 8 L-10.5 8 L-3.8 -3 L-7.5 -3 Z" />
            {baubles.map((b, i) => (
                <motion.circle
                    key={i}
                    cx={b.cx}
                    cy={b.cy}
                    r="1.5"
                    fill={b.fill}
                    strokeWidth="0.8"
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                />
            ))}
            <motion.path
                fill={GOLD}
                d="M0 -18.5 L1.6 -14.6 L5.6 -14.4 L2.5 -11.9 L3.5 -8 L0 -10.2 L-3.5 -8 L-2.5 -11.9 L-5.6 -14.4 L-1.6 -14.6 Z"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={{ scale: [1, 1.25, 1], rotate: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
        </svg>
    )
}

/** The footer's gift doodle. */
function Gift({ className }: { className: string }) {
    return (
        <svg viewBox="-16 -16 32 32" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" className={`aspect-square w-auto ${className}`}>
            <rect x="-11" y="-5" width="22" height="17" rx="2" fill={RED} />
            <rect x="-13" y="-10" width="26" height="6" rx="1.6" fill="#ef4757" />
            <path fill={GOLD} d="M-2.2 -10 H2.2 V12 H-2.2 Z" />
            <path fill={GOLD} d="M0 -10 C-5 -17 -12 -15 -8 -10 Z M0 -10 C5 -17 12 -15 8 -10 Z" />
        </svg>
    )
}
