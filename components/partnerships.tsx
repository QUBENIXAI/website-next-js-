"use client"

import { HandshakeIcon } from "@phosphor-icons/react"
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "motion/react"
import { useState } from "react"
import CornerDotGrids from "./corner-dot-grids"
import IconCraft from "./icon-crafts/main"
import { InfiniteSlider } from "./infinite-slider"

type PartnerLogo = {
    name: string
    role: string
    src: string
    alt: string
    /** Show brand name alongside icon-only marks (e.g. Shopify bag, Razorpay glyph). */
    showLabel?: boolean
    labelColor?: string
}

type PartnerGroup = {
    id: "ecosystem" | "recognitions" | "payments"
    index: string
    tag: string
    heading: string
    subtitle: string
    columnsClass: string
    items: PartnerLogo[]
}

const PARTNER_GROUPS: PartnerGroup[] = [
    {
        id: "ecosystem",
        index: "01",
        tag: "Ecosystem Integrations",
        heading: "Technology & Integration Ecosystem",
        subtitle: "Ecosystem integrations connecting enterprise ERP, commerce, and workflow automation.",
        columnsClass: "grid-cols-1 sm:grid-cols-3",
        items: [
            {
                name: "Odoo",
                role: "ERP & Operations",
                src: "/partners/odoo.svg",
                alt: "Odoo official logo",
            },
            {
                name: "Shopify",
                role: "Commerce Platform",
                src: "/partners/shopify.svg",
                alt: "Shopify official logo",
                showLabel: true,
                labelColor: "#171717",
            },
            {
                name: "Zapier",
                role: "Workflow Automation",
                src: "/partners/zapier.svg",
                alt: "Zapier official logo",
            },
        ],
    },
    {
        id: "recognitions",
        index: "02",
        tag: "Registrations & Recognitions",
        heading: "Recognised & Registered",
        subtitle: "Official government recognitions and statutory registrations.",
        columnsClass: "grid-cols-1 sm:grid-cols-3",
        items: [
            {
                name: "Startup Odisha",
                role: "State Recognition",
                src: "/partners/startup-odisha.png",
                alt: "Startup Odisha official logo",
            },
            {
                name: "Startup India (DPIIT)",
                role: "DPIIT Recognition",
                src: "/partners/startup-india.png",
                alt: "Startup India DPIIT official logo",
            },
            {
                name: "Ministry of MSME",
                role: "Govt. of India",
                src: "/partners/msme.png",
                alt: "Ministry of MSME Government of India official logo",
            },
        ],
    },
    {
        id: "payments",
        index: "03",
        tag: "Payment & Banking Infrastructure",
        heading: "Banking & Payment Infrastructure",
        subtitle: "Domestic and cross-border banking and payment infrastructure.",
        columnsClass: "grid-cols-2 sm:grid-cols-4",
        items: [
            {
                name: "Dodo Payments",
                role: "Global Payments",
                src: "/partners/dodo-payments.webp",
                alt: "Dodo Payments official logo",
            },
            {
                name: "Infinity",
                role: "Cross-Border FX",
                src: "/partners/infinity.png",
                alt: "Infinity official logo",
            },
            {
                name: "IDFC FIRST Bank",
                role: "Banking Infrastructure",
                src: "/partners/idfc-first-bank.svg",
                alt: "IDFC FIRST Bank official logo",
            },
            {
                name: "Razorpay",
                role: "Payment Infrastructure",
                src: "/partners/razorpay.svg",
                alt: "Razorpay official logo",
                showLabel: true,
                labelColor: "#0C2451",
            },
        ],
    },
]

const ALL_PARTNERS = PARTNER_GROUPS.flatMap((group) => group.items)

const FILTERS: { id: "all" | PartnerGroup["id"]; label: string }[] = [
    { id: "all", label: "All" },
    { id: "ecosystem", label: "Technology & Integration" },
    { id: "recognitions", label: "Recognised & Registered" },
    { id: "payments", label: "Banking & Payments" },
]

const ease = [0.22, 1, 0.36, 1] as const
const spring = { type: "spring" as const, stiffness: 380, damping: 32 }

export default function Partnerships() {
    const [activeFilter, setActiveFilter] = useState<"all" | PartnerGroup["id"]>("all")

    const visibleGroups =
        activeFilter === "all"
            ? PARTNER_GROUPS
            : PARTNER_GROUPS.filter((group) => group.id === activeFilter)

    const headingLines = [
        { text: "Ecosystem, Recognitions &", accent: false },
        { text: "Payment Partners", accent: true },
    ]

    return (
        <MotionConfig reducedMotion="user">
            <div className="relative isolate w-full overflow-hidden">
                <CornerDotGrids corners="top" />

                {/* ---------- Hero Header (matches /our-team & /careers) ---------- */}
                <section
                    aria-labelledby="ecosystem-heading"
                    className="relative z-0 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-6 pb-8 text-center sm:px-6 sm:pt-10 sm:pb-10"
                >
                    <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <IconCraft icon={<HandshakeIcon />} />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease, delay: 0.08 }}
                        className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#3C32A3]"
                    >
                        Qubenix AI Private Limited
                    </motion.p>

                    <h1
                        id="ecosystem-heading"
                        className="mt-3 max-w-3xl text-3xl font-medium leading-[1.08] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.25rem]"
                    >
                        {headingLines.map((line, i) => (
                            <span key={line.text} className="block overflow-hidden pb-1">
                                <motion.span
                                    className={`inline-block ${line.accent ? "text-[#3C32A3]" : ""}`}
                                    initial={{ y: "110%" }}
                                    animate={{ y: "0%" }}
                                    transition={{ duration: 0.75, ease, delay: 0.14 + i * 0.12 }}
                                >
                                    {line.text}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease, delay: 0.35 }}
                        className="mt-4 max-w-2xl text-sm leading-6 text-[#616161] sm:text-base sm:leading-7"
                    >
                        Core software ecosystem integrations, statutory recognitions, and banking &amp; payment
                        infrastructure supporting enterprise delivery.
                    </motion.p>

                    {/* Interactive Filter Tabs */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease, delay: 0.45 }}
                        className="mt-7 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E5E5E5] bg-white p-1.5 shadow-[0_4px_16px_-8px_rgba(16,12,36,0.08)]"
                        role="tablist"
                        aria-label="Filter partner categories"
                    >
                        <LayoutGroup id="partners-filter">
                            {FILTERS.map((filter) => {
                                const isActive = activeFilter === filter.id
                                return (
                                    <button
                                        key={filter.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveFilter(filter.id)}
                                        className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                                            isActive ? "text-white" : "text-[#616161] hover:text-[#171717]"
                                        }`}
                                    >
                                        {isActive ? (
                                            <motion.span
                                                layoutId="partner-filter-pill"
                                                transition={spring}
                                                className="absolute inset-0 rounded-xl bg-[#3C32A3]"
                                            />
                                        ) : null}
                                        <span className="relative z-10">{filter.label}</span>
                                    </button>
                                )
                            })}
                        </LayoutGroup>
                    </motion.div>
                </section>

                {/* ---------- Continuous Partner Ticker Strip ---------- */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.55 }}
                    className="mx-auto mb-8 w-full max-w-6xl px-4 sm:mb-10 sm:px-6"
                >
                    <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white py-3 shadow-[0_6px_20px_-14px_rgba(16,12,36,0.08)]">
                        <InfiniteSlider gap={36} duration={36} durationOnHover={80} className="w-full">
                            {ALL_PARTNERS.map((partner) => (
                                <div
                                    key={`ticker-${partner.name}`}
                                    className="flex shrink-0 items-center gap-2 px-2 opacity-80 transition-opacity hover:opacity-100"
                                >
                                    {partner.showLabel ? (
                                        <div className="flex items-center gap-1.5">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={partner.src}
                                                alt=""
                                                className="h-5 w-auto object-contain"
                                            />
                                            <span
                                                className="text-xs font-semibold tracking-tight"
                                                style={{ color: partner.labelColor ?? "#171717" }}
                                            >
                                                {partner.name}
                                            </span>
                                        </div>
                                    ) : (
                                        <>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={partner.src}
                                                alt=""
                                                className="h-5 w-auto max-w-[110px] object-contain"
                                            />
                                        </>
                                    )}
                                </div>
                            ))}
                        </InfiniteSlider>
                    </div>
                </motion.div>

                {/* ---------- Brochure Content Card ---------- */}
                <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-[0_14px_40px_-16px_rgba(16,12,36,0.08)] sm:p-10 lg:p-12">
                        <div>
                            <AnimatePresence mode="popLayout">
                                {visibleGroups.map((group, groupIndex) => (
                                    <motion.div
                                        key={group.id}
                                        layout
                                        initial={{ opacity: 0, y: 18 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -12 }}
                                        transition={{ duration: 0.45, ease }}
                                        className="relative"
                                    >
                                        {groupIndex > 0 ? (
                                            <motion.div
                                                aria-hidden
                                                initial={{ scaleX: 0 }}
                                                whileInView={{ scaleX: 1 }}
                                                viewport={{ once: true, amount: 0.5 }}
                                                transition={{ duration: 0.65, ease }}
                                                className="h-px w-full origin-left bg-[#EAEAEA]"
                                            />
                                        ) : null}

                                        <div className="grid gap-6 py-8 first:pt-2 last:pb-2 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.65fr)] lg:items-center lg:gap-10 lg:py-10">
                                            <div>
                                                <motion.div
                                                    initial={{ opacity: 0, x: -10 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true, amount: 0.4 }}
                                                    transition={{ duration: 0.45, ease }}
                                                    className="flex items-center gap-2.5"
                                                >
                                                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[#F1EFFA] px-2 font-mono text-xs font-semibold text-[#3C32A3]">
                                                        {group.index}
                                                    </span>
                                                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#616161]">
                                                        {group.tag}
                                                    </span>
                                                </motion.div>

                                                <h2 className="mt-3 text-xl font-medium tracking-tight text-[#171717] sm:text-2xl">
                                                    {group.heading}
                                                </h2>
                                                <p className="mt-2 max-w-sm text-xs leading-5 text-[#616161] sm:text-sm sm:leading-6">
                                                    {group.subtitle}
                                                </p>
                                            </div>

                                            <div className={`grid gap-3 sm:gap-4 ${group.columnsClass}`}>
                                                {group.items.map((item, itemIndex) => (
                                                    <motion.div
                                                        key={item.name}
                                                        title={item.name}
                                                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                                        viewport={{ once: true, amount: 0.2 }}
                                                        whileHover={{ y: -5, scale: 1.02 }}
                                                        whileTap={{ scale: 0.98 }}
                                                        transition={{
                                                            duration: 0.45,
                                                            ease,
                                                            delay: itemIndex * 0.07,
                                                        }}
                                                        className="group relative flex flex-col items-center justify-between gap-2.5 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white px-3.5 py-4 transition-colors duration-200 hover:border-[#3C32A3]/45 hover:shadow-[0_14px_28px_-12px_rgba(60,50,163,0.2)] sm:px-4 sm:py-5"
                                                    >
                                                        <span
                                                            aria-hidden
                                                            className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#3C32A3] transition-transform duration-300 group-hover:scale-x-100"
                                                        />
                                                        <div className="flex h-12 w-full items-center justify-center sm:h-14">
                                                            {item.showLabel ? (
                                                                <div className="flex max-w-full items-center gap-1.5">
                                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                    <img
                                                                        src={item.src}
                                                                        alt={item.alt}
                                                                        loading="lazy"
                                                                        className="h-5 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-6"
                                                                    />
                                                                    <span
                                                                        className="truncate text-sm font-semibold tracking-tight sm:text-[15px]"
                                                                        style={{ color: item.labelColor ?? "#171717" }}
                                                                    >
                                                                        {item.name}
                                                                    </span>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                                    <img
                                                                        src={item.src}
                                                                        alt={item.alt}
                                                                        loading="lazy"
                                                                        className="max-h-8 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-9"
                                                                    />
                                                                </>
                                                            )}
                                                        </div>
                                                        <span className="text-center text-[11px] font-medium text-[#616161] transition-colors group-hover:text-[#3C32A3]">
                                                            {item.role}
                                                        </span>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </section>
            </div>
        </MotionConfig>
    )
}
