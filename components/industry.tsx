"use client"

import { BuildingsIcon } from "@phosphor-icons/react"
import IconCraft from "./icon-crafts/main"
import CornerDotGrids from "./corner-dot-grids"
import { Industries, type Industry } from "./industries-data"

function FrameCorners() {
    return (
        <>
            <span className="absolute -top-1 -left-1 size-2 bg-[#A78BFA]" />
            <span className="absolute -top-1 -right-1 size-2 bg-[#A78BFA]" />
            <span className="absolute -bottom-1 -left-1 size-2 bg-[#A78BFA]" />
            <span className="absolute -right-1 -bottom-1 size-2 bg-[#A78BFA]" />
        </>
    )
}

function IndustryCard({ industry }: { industry: Industry }) {
    return (
        <article className="h-full w-full min-w-0">
            <div className="relative flex h-full flex-col border border-dashed border-[#A78BFA] bg-white">
                <FrameCorners />
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#0E0B26]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={industry.image}
                        alt={industry.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>

                <div className="flex flex-1 flex-col bg-white px-3 pb-4 pt-3 sm:px-4 sm:pb-5 sm:pt-4">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-medium tracking-tight text-[#171717] sm:text-lg">
                            {industry.name}
                        </h3>
                        <span className="shrink-0 pt-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#8a8a8a] sm:text-[11px]">
                            {industry.badge}
                        </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-[#616161]">
                        {industry.description}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-[#616161]">
                        <span className="font-medium text-[#171717]">We build:</span>{" "}
                        {industry.builds}
                    </p>
                </div>
            </div>
        </article>
    )
}

export default function IndustriesSection() {
    return (
        <section id="industries" aria-labelledby="industries-heading" className="relative isolate w-full scroll-mt-24">
            <CornerDotGrids corners="top" />
            <div className="relative z-0 mx-auto flex w-full max-w-6xl flex-col items-center bg-background px-4 py-10 sm:px-6 sm:py-16">
                <IconCraft icon={<BuildingsIcon />} />
                <div className="mt-5 w-full max-w-2xl">
                    <h2 id="industries-heading" className="text-center text-4xl font-medium tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
                        Industries We Serve
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-center text-base leading-6 text-[#6b6b6b] sm:mt-4 sm:text-lg sm:leading-7 lg:text-xl lg:leading-8">
                        Software shaped around the way your industry runs. Across 25 sectors, we design and engineer the
                        platforms, workflows, and AI-ready systems each business depends on.
                    </p>
                    {/* <div className="mt-5 flex items-center justify-center">
                        <CtaButton label="Build with us" icon={<CirclesThreePlusIcon />} href="mailto:info@qubenix.in" />
                    </div> */}
                </div>

                <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8">
                    {Industries.map((industry) => (
                        <IndustryCard key={industry.name} industry={industry} />
                    ))}
                </div>
            </div>
        </section>
    )
}
