"use client"

import Image from "next/image"
import { ArrowUpRightIcon, CalendarDotIcon } from "@phosphor-icons/react"
import { motion, MotionConfig } from "motion/react"
import { CountUp } from "@/components/about-us/stats-illustrations"
import { CALENDLY, ease, photos } from "./shared"

/**
 * Split hero after the reference: a tall photo card on the left and a soft
 * lavender panel on the right with the headline, a pill button, a big stat in
 * a brand circle and a "book a call" pill with a photo behind it.
 */
export default function IndustriesHero({ industryCount }: { industryCount: number }) {
    return (
        <MotionConfig reducedMotion="user">
            <section aria-labelledby="industries-title" className="mx-auto grid w-full max-w-6xl gap-3 px-4 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-2">
                <motion.div
                    className="relative min-h-[320px] overflow-hidden rounded-3xl bg-[#1C1650] sm:min-h-[420px] lg:min-h-[600px]"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease }}
                >
                    <Image src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#1C1650]/45 via-transparent to-transparent" />
                </motion.div>

                <motion.div
                    className="flex flex-col justify-between gap-12 rounded-3xl bg-[#F1EFFA] p-7 sm:p-10 lg:p-12"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.15 }}
                >
                    <div>
                        <p className="text-sm font-medium text-[#3C32A3]">Industries</p>
                        <h1 id="industries-title" className="mt-3 text-4xl font-semibold leading-[1.02] tracking-tight text-[#171717] sm:text-6xl">
                            Software built
                            <br />
                            for the way your
                            <br />
                            <span className="text-[#3C32A3]">industry runs</span>
                        </h1>
                        <p className="mt-5 max-w-sm text-sm leading-6 text-[#616161] sm:text-[15px]">
                            We design and engineer platforms, workflows and AI-ready systems for businesses across{" "}
                            {industryCount} sectors — shaped around how each one actually works.
                        </p>
                        <a
                            href="#industries"
                            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium text-[#171717] shadow-[0_6px_16px_-8px_rgba(63,70,181,0.35)] transition-shadow hover:shadow-[0_10px_22px_-8px_rgba(63,70,181,0.45)]"
                        >
                            Explore industries
                            <span className="grid size-8 place-items-center rounded-full bg-[#C9BFFF] text-[#2F1BB1] transition-transform group-hover:rotate-45">
                                <ArrowUpRightIcon weight="bold" className="size-4" />
                            </span>
                        </a>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <span className="relative grid h-20 w-24 place-items-center">
                                <span aria-hidden className="absolute top-1/2 left-0 size-16 -translate-y-1/2 rounded-full bg-[#C9BFFF] sm:size-[72px]" />
                                <span className="relative pl-6 text-5xl font-semibold tracking-tight text-[#171717] sm:text-6xl">
                                    <CountUp to={industryCount} />
                                </span>
                            </span>
                            <span className="pl-3 text-sm leading-5 font-medium text-[#3a3a3a]">
                                industries
                                <br />
                                we build for
                            </span>
                        </div>

                        <a
                            href={CALENDLY}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative isolate inline-flex h-12 items-center gap-2 overflow-hidden rounded-full border border-white px-5 text-sm font-medium text-white shadow-[0_10px_8px_-2px_rgba(0,0,0,0.25)]"
                        >
                            <Image src={photos.pill.src} alt="" fill sizes="180px" className="-z-10 object-cover transition-transform duration-500 group-hover:scale-110" />
                            <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-[#3F46B5]/90 to-[#1C1650]/60" />
                            Book a call
                            <CalendarDotIcon className="size-4" />
                        </a>
                    </div>
                </motion.div>
            </section>
        </MotionConfig>
    )
}
