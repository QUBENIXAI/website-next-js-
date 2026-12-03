"use client"

import Image from "next/image"
import { motion, MotionConfig } from "motion/react"
import { CountUp } from "@/components/about-us/stats-illustrations"
import { ease, photos } from "./shared"

export type Stat = { value: number; suffix?: string; label: string }

/**
 * Dark cityscape band with stats at staggered heights, each hanging from a
 * thin vertical line with a dot — the reference's "numbers over the city".
 * Every value passed in comes from data already published on the site.
 */
export default function StatsBand({ stats }: { stats: Stat[] }) {
    // Heights (desktop) so the numbers step up and down like the reference.
    const offsets = ["lg:mt-40", "lg:mt-8", "lg:mt-56", "lg:mt-20"]

    return (
        <MotionConfig reducedMotion="user">
            <section aria-label="Qubenix in numbers" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <div className="relative isolate overflow-hidden rounded-3xl bg-[#100C24]">
                    <Image src={photos.city.src} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="-z-10 object-cover opacity-60" />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-[#100C24]/75 via-[#1C1650]/55 to-[#0E0B26]/95" />

                    <div className="grid grid-cols-2 gap-x-6 gap-y-12 px-6 py-14 sm:px-10 sm:py-16 lg:min-h-[520px] lg:grid-cols-4 lg:gap-8 lg:px-12 lg:py-0">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className={`relative flex flex-col pl-5 ${offsets[index % offsets.length]}`}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, ease, delay: index * 0.12 }}
                            >
                                {/* line running from the dot down to the bottom edge */}
                                <span aria-hidden className="absolute top-2 left-0 h-[calc(100%+3.5rem)] w-px bg-white/25 lg:h-[600px]" />
                                <span aria-hidden className="absolute top-1 left-[-3.5px] size-2 rounded-full border border-white/70 bg-[#100C24]" />
                                <p className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                                    <CountUp to={stat.value} />
                                    <sup className="ml-0.5 text-2xl text-[#C9BFFF] sm:text-3xl">{stat.suffix ?? "+"}</sup>
                                </p>
                                <p className="mt-2 max-w-[14ch] text-sm leading-5 text-white/75">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    )
}
