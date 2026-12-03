"use client";

import { MotionConfig, motion } from "motion/react";

export default function Bento1() {
    return (
        <div className="border border-neutral-200 flex w-full flex-col rounded-2xl bg-gradient-to-b from-[#A78BFA] to-[#3C32AC] px-3 py-3 sm:px-3.5 sm:py-3.5 xl:h-[695px] xl:w-[418px] xl:shrink-0">
    <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-white px-3 py-8 sm:rounded-2xl sm:px-4 sm:py-10">
        <DotGrid />
        <div className="relative z-10 w-full">
            <BentoVisual1 />
        </div>
    </div>

    <div className="mt-5 flex flex-col gap-3 px-1.5 pb-3">
        <h3 className="text-base font-medium text-white sm:text-lg">
            Web/Apps & Digital Experience
        </h3>
        <p className="text-sm leading-6 text-white">
            We design and build high-performance websites, scalable applications, and seamless digital experiences tailored to your brand, your customers, and your business goals. 
        </p>
    </div>
</div>
    )
}

const DOT_COLS = 26
const DOT_ROWS = 22

function DotGrid() {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-x-4 top-5 bottom-5 grid place-items-center"
            style={{
                gridTemplateColumns: `repeat(${DOT_COLS}, 1fr)`,
                gridTemplateRows: `repeat(${DOT_ROWS}, 1fr)`,
                maskImage: "radial-gradient(circle at center, black 10%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.28) 62%, transparent 80%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 10%, rgba(0,0,0,0.72) 38%, rgba(0,0,0,0.28) 62%, transparent 80%)",
            }}
        >
            {Array.from({ length: DOT_COLS * DOT_ROWS }, (_, i) => (
                <motion.span
                    key={i}
                    className="size-[2.2px] rounded-full bg-[#3a3a3a]"
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{
                        duration: 1.7 + (i % 5) * 0.3,
                        delay: ((i * 137) % 2200) / 1000,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times: [0, 0.16, 1],
                    }}
                />
            ))}
        </div>
    )
}

/**
 * Browser + phone wireframe, filled in as a mini website and mobile app.
 * Same grey wireframe style as before, with brand-purple accents and quiet
 * loops: a cursor clicks the hero CTA, chart bars breathe, the phone's line
 * chart draws itself and a notification slides in. MotionConfig turns the
 * movement off for visitors who prefer reduced motion.
 */
const BAR_HEIGHTS = [26, 40, 32, 52, 44, 58]
const CURSOR_CYCLE = 4.2

const BentoVisual1 = () => {
    return (
        <MotionConfig reducedMotion="user">
            <svg className="mx-auto h-auto w-full max-w-[333px]" viewBox="0 0 333 297" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <defs>
                    <linearGradient id="bv1-brand" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7164E8" />
                        <stop offset="100%" stopColor="#3F46B5" />
                    </linearGradient>
                    <linearGradient id="bv1-brand-h" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#A78BFA" />
                        <stop offset="100%" stopColor="#3F46B5" />
                    </linearGradient>
                    <linearGradient id="bv1-phone-card" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#A78BFA" />
                        <stop offset="100%" stopColor="#3C32A3" />
                    </linearGradient>
                </defs>

                {/* ---------- Browser frame (unchanged) ---------- */}
                <rect x="51" width="282" height="297" rx="10" fill="#E5E5E5" />
                <rect x="65" y="28" width="254" height="184" rx="10" fill="white" />
                <circle cx="70" cy="13" r="4" fill="white" />
                <circle cx="85" cy="13" r="4" fill="white" />
                <circle cx="100" cy="13" r="4" fill="white" />
                <rect x="65" y="219" width="254" height="6" rx="3" fill="white" />
                <rect x="219" y="230" width="100" height="6" rx="3" fill="white" />
                <rect x="189" y="241" width="130" height="6" rx="3" fill="white" />

                {/* ---------- Mini website ---------- */}
                {/* Nav */}
                <circle cx="79" cy="40" r="4" fill="url(#bv1-brand)" />
                <rect x="87" y="38" width="22" height="4" rx="2" fill="#D9D9D9" />
                <rect x="226" y="38" width="14" height="4" rx="2" fill="#E5E5E5" />
                <rect x="245" y="38" width="14" height="4" rx="2" fill="#E5E5E5" />
                <rect x="264" y="38" width="14" height="4" rx="2" fill="#E5E5E5" />
                <rect x="286" y="34" width="24" height="12" rx="6" fill="url(#bv1-brand)" />
                <rect x="292" y="39" width="12" height="2" rx="1" fill="white" />
                <rect x="73" y="51" width="238" height="0.6" fill="#EFEFEF" />

                {/* Hero copy */}
                <rect x="112" y="60" width="86" height="7" rx="3.5" fill="#CFCFCF" />
                <rect x="112" y="71" width="62" height="7" rx="3.5" fill="url(#bv1-brand-h)" />
                <rect x="112" y="84" width="84" height="3" rx="1.5" fill="#E5E5E5" />
                <rect x="112" y="89.5" width="68" height="3" rx="1.5" fill="#E5E5E5" />
                {/* Hero CTA — "pressed" when the cursor clicks it */}
                <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    animate={{ scale: [1, 1, 0.9, 1, 1] }}
                    transition={{ duration: CURSOR_CYCLE, times: [0, 0.46, 0.5, 0.56, 1], repeat: Infinity }}
                >
                    <rect x="112" y="99" width="42" height="13" rx="4" fill="url(#bv1-brand)" />
                    <rect x="120" y="104.5" width="26" height="2" rx="1" fill="white" />
                </motion.g>
                {/* Click ripple */}
                <motion.circle
                    cx="133"
                    cy="105.5"
                    r="10"
                    fill="none"
                    stroke="#7164E8"
                    strokeWidth="1.2"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 0, 0.8, 0, 0], scale: [0.4, 0.4, 0.6, 1.6, 1.6] }}
                    transition={{ duration: CURSOR_CYCLE, times: [0, 0.48, 0.5, 0.66, 1], repeat: Infinity }}
                />

                {/* Hero visual — analytics card with breathing bars */}
                <rect x="210" y="57" width="100" height="66" rx="6" fill="#F4F1FF" />
                <rect x="217" y="63" width="28" height="3" rx="1.5" fill="#D8D0FA" />
                <rect x="217" y="69" width="18" height="5" rx="2.5" fill="#A78BFA" />
                {BAR_HEIGHTS.map((h, i) => (
                    <motion.rect
                        key={i}
                        x={220 + i * 14}
                        y={117 - h * 0.62}
                        width="8"
                        height={h * 0.62}
                        rx="2"
                        fill={i === 5 ? "url(#bv1-brand)" : "#C4B5FD"}
                        style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
                        animate={{ scaleY: [1, 0.72, 1] }}
                        transition={{ duration: 2.4, ease: "easeInOut", delay: i * 0.18, repeat: Infinity }}
                    />
                ))}

                {/* Feature cards */}
                {[
                    { x: 112, tint: "#EDE9FE" },
                    { x: 181, tint: "#E0E7FF" },
                    { x: 250, tint: "#F3E8FF" },
                ].map(({ x, tint }, i) => (
                    <motion.g
                        key={x}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                    >
                        <rect x={x} y="134" width="61" height="66" rx="6" fill="#FAFAFA" stroke="#EEEEEE" strokeWidth="0.6" />
                        <rect x={x + 8} y="142" width="13" height="13" rx="3.5" fill={tint} />
                        <circle cx={x + 14.5} cy="148.5" r="2.6" fill="#7164E8" />
                        <rect x={x + 8} y="163" width="40" height="3.5" rx="1.75" fill="#D9D9D9" />
                        <rect x={x + 8} y="171" width="44" height="2.5" rx="1.25" fill="#ECECEC" />
                        <rect x={x + 8} y="176" width="34" height="2.5" rx="1.25" fill="#ECECEC" />
                        <rect x={x + 8} y="187" width="18" height="2.5" rx="1.25" fill="#A78BFA" />
                    </motion.g>
                ))}

                {/* Cursor travelling to the CTA and back */}
                <motion.g
                    animate={{ x: [282, 131, 131, 282, 282], y: [178, 104, 104, 178, 178] }}
                    transition={{ duration: CURSOR_CYCLE, times: [0, 0.44, 0.58, 0.95, 1], ease: "easeInOut", repeat: Infinity }}
                >
                    <path d="M0 0 L0 12 L3.4 8.8 L6 14 L8 13 L5.5 8 L10 8 Z" fill="#171717" stroke="white" strokeWidth="0.8" strokeLinejoin="round" />
                </motion.g>

                {/* ---------- Phone (same frame) ---------- */}
                <rect x="0.2" y="75.2" width="101.6" height="173.6" rx="9.8" fill="white" />
                <rect x="0.2" y="75.2" width="101.6" height="173.6" rx="9.8" stroke="black" strokeWidth="0.4" />

                {/* App header */}
                <circle cx="13" cy="87" r="6" fill="#EDE9FE" />
                <circle cx="13" cy="87" r="2.8" fill="#7164E8" />
                <rect x="23" y="83.5" width="30" height="3" rx="1.5" fill="#D9D9D9" />
                <rect x="23" y="88.5" width="20" height="2.5" rx="1.25" fill="#ECECEC" />
                <circle cx="88" cy="87" r="3.5" fill="#F4F4F4" />

                {/* App hero card with a line chart that draws itself */}
                <rect x="7" y="98" width="87" height="58" rx="5" fill="url(#bv1-phone-card)" />
                <rect x="13" y="104" width="24" height="2.5" rx="1.25" fill="white" fillOpacity="0.7" />
                <rect x="13" y="109" width="16" height="5" rx="2.5" fill="white" />
                <motion.path
                    d="M13 146 L27 138 L41 141 L55 127 L69 131 L86 116"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 1] }}
                    transition={{ duration: 3.2, times: [0, 0.6, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
                />
                <motion.circle
                    cx="86"
                    cy="116"
                    r="2.4"
                    fill="white"
                    animate={{ opacity: [0, 0, 1, 1] }}
                    transition={{ duration: 3.2, times: [0, 0.58, 0.62, 1], repeat: Infinity, repeatDelay: 0.6 }}
                />

                {/* App list rows */}
                <rect x="7" y="164" width="61" height="3" rx="1.5" fill="#E5E5E5" />
                <rect x="7" y="169" width="34" height="3" rx="1.5" fill="#E5E5E5" />
                <rect x="7" y="174" width="34" height="3" rx="1.5" fill="#E5E5E5" />
                <rect x="7" y="186" width="87" height="18" rx="4" fill="#FAFAFA" stroke="#EEEEEE" strokeWidth="0.5" />
                <rect x="11" y="190" width="10" height="10" rx="3" fill="#EDE9FE" />
                <rect x="25" y="191" width="40" height="2.5" rx="1.25" fill="#D9D9D9" />
                <rect x="25" y="196" width="28" height="2.5" rx="1.25" fill="#ECECEC" />
                <rect x="78" y="192" width="11" height="6" rx="3" fill="#7164E8" />

                {/* Notification sliding in */}
                <motion.g
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, 6] }}
                    transition={{ duration: 4, times: [0, 0.15, 0.8, 1], repeat: Infinity, repeatDelay: 1.5, delay: 1 }}
                >
                    <rect x="9" y="209" width="83" height="15" rx="4" fill="white" stroke="#E9E5FB" strokeWidth="0.6" />
                    <circle cx="16.5" cy="216.5" r="3" fill="url(#bv1-brand)" />
                    <rect x="23" y="213.5" width="38" height="2.5" rx="1.25" fill="#D9D9D9" />
                    <rect x="23" y="218" width="26" height="2.2" rx="1.1" fill="#ECECEC" />
                </motion.g>

                {/* Tab bar */}
                <rect x="7" y="230" width="87" height="0.5" fill="#EFEFEF" />
                {[20, 40, 60, 80].map((cx, i) => (
                    <rect key={cx} x={cx - 4} y="236" width="8" height="5" rx="2" fill={i === 0 ? "#7164E8" : "#E5E5E5"} />
                ))}
            </svg>
        </MotionConfig>
    )
}
