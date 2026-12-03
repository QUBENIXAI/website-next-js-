"use client"

import { ArrowUpRightIcon } from "@phosphor-icons/react"
import { motion, MotionConfig } from "motion/react"
import type { Industry } from "@/components/industries-data"
import { CALENDLY, ease } from "./shared"

/**
 * Industries grid styled after the clean rounded-card layout:
 * a white elevated container with a two-tone header + CTA button on top,
 * and a 3-column grid of rounded image-backed cards with bottom gradient overlays.
 */
export default function IndustryCards({ industries }: { industries: Industry[] }) {
    return (
        <MotionConfig reducedMotion="user">
            <section id="industries" aria-labelledby="industries-heading" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 sm:px-6">
                <div className="rounded-3xl border border-[#E5E5E5]/80 bg-white p-6 shadow-[0_14px_40px_-16px_rgba(16,12,36,0.1)] sm:p-10 lg:p-12">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 id="industries-heading" className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                                {industries.length} industries,{" "}
                                <span className="text-[#5145F5]">one way of building</span>
                            </h2>
                            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[#616161] sm:text-base">
                                Each sector runs differently. These are the platforms, workflows and AI-ready systems we design
                                and engineer for each one.
                            </p>
                        </div>

                        <a
                            href={CALENDLY}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#5145F5] px-5 py-3 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(81,69,245,0.55)] transition-colors hover:bg-[#3F46B5]"
                        >
                            Discuss your project
                            <ArrowUpRightIcon weight="bold" className="size-4" />
                        </a>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {industries.map((industry, index) => (
                            <motion.a
                                key={industry.name}
                                href={CALENDLY}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, ease, delay: (index % 3) * 0.08 }}
                                className="group relative isolate flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0E0B26] p-5 shadow-[0_12px_28px_-12px_rgba(14,11,38,0.45)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-12px_rgba(81,69,245,0.35)] sm:min-h-[300px] sm:p-6"
                            >
                                {/* Background artwork */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={industry.image}
                                    alt={`${industry.name} illustration`}
                                    loading="lazy"
                                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Dark bottom gradient for crisp text legibility */}
                                <div
                                    aria-hidden
                                    className="absolute inset-0 -z-10 bg-linear-to-t from-[#0E0B26]/95 via-[#0E0B26]/65 to-[#0E0B26]/15 transition-opacity duration-300 group-hover:from-[#0E0B26]"
                                />

                                {/* Top meta row */}
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-xs">
                                        {industry.badge}
                                    </span>
                                    <span
                                        aria-hidden
                                        className="grid size-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#5145F5]"
                                    >
                                        <ArrowUpRightIcon weight="bold" className="size-3.5" />
                                    </span>
                                </div>

                                {/* Bottom content */}
                                <div className="mt-10">
                                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-white">
                                        {industry.name}
                                    </h3>
                                    <p className="mt-1.5 text-[13px] leading-5 text-white/85">
                                        {industry.description}
                                    </p>
                                    <p className="mt-2.5 border-t border-white/15 pt-2.5 text-[11px] leading-4 text-[#C9BFFF]">
                                        <span className="font-semibold text-white">We build:</span> {industry.builds}
                                    </p>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    )
}
