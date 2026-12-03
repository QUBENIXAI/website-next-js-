"use client"

import Link from "next/link"
import { ArrowUpRightIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react"
import { MotionConfig } from "motion/react"
import { useState } from "react"
import type { Industry } from "@/components/industries-data"
import { InfiniteSlider } from "@/components/infinite-slider"
import { CALENDLY } from "./shared"

/**
 * "Who we are" section with all 30 industries auto-scrolling right-to-left
 * inside the white rounded container.
 */
export default function IntroCards({ industries }: { industries: Industry[] }) {
    const [paused, setPaused] = useState(false)

    return (
        <MotionConfig reducedMotion="user">
            <section id="industries" aria-labelledby="who-heading" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
                <div className="rounded-3xl border border-[#E5E5E5]/80 bg-white p-6 shadow-[0_14px_40px_-16px_rgba(16,12,36,0.1)] sm:p-10 lg:p-12">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <span className="inline-block rounded-full border border-[#E5E5E5] bg-[#F8F8F8] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#3a3a3a] uppercase">
                                Who we are
                            </span>
                            <h2 id="who-heading" className="mt-3 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                                We build software that{" "}
                                <span className="text-[#3C32A3]">moves real industries forward</span>
                            </h2>
                        </div>

                        <div className="flex items-center gap-2.5 self-start lg:self-end">
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                aria-pressed={paused}
                                aria-label={paused ? "Resume industries auto-scroll" : "Pause industries auto-scroll"}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-3.5 py-3 text-xs font-medium text-[#171717] transition-colors hover:bg-neutral-200/70"
                            >
                                {paused ? <PlayIcon weight="fill" className="size-3.5 text-[#3C32A3]" /> : <PauseIcon weight="fill" className="size-3.5 text-[#3C32A3]" />}
                                {paused ? "Play" : "Pause"}
                            </button>

                            <Link
                                href="/products"
                                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#3C32A3] px-5 py-3 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685]"
                            >
                                See our work
                                <ArrowUpRightIcon weight="bold" className="size-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="mt-8 sm:mt-10">
                        <InfiniteSlider gap={24} duration={95} durationOnHover={220} paused={paused} className="w-full py-2">
                            {industries.map((industry) => (
                                <a
                                    key={industry.name}
                                    href={CALENDLY}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative isolate flex min-h-[290px] w-[280px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#0E0B26] p-5 shadow-[0_12px_28px_-12px_rgba(14,11,38,0.45)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-12px_rgba(81,69,245,0.35)] sm:min-h-[300px] sm:w-[325px] sm:p-6"
                                >
                                    {/* Background artwork */}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={industry.image}
                                        alt={`${industry.name} photo`}
                                        loading="eager"
                                        decoding="async"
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
                                            className="grid size-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#3C32A3]"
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
                                </a>
                            ))}
                        </InfiniteSlider>
                    </div>
                </div>
            </section>
        </MotionConfig>
    )
}
