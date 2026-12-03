"use client"

import dynamic from "next/dynamic"

const GlobeAnalytics = dynamic(
    () => import("../globe").then((mod) => mod.GlobeAnalytics),
    { ssr: false }
)

export default function Card1() {
    return (
        <div className="border border-neutral-200 rounded-lg relative h-[300px] w-full max-w-[340px] overflow-hidden bg-white p-4 sm:h-[430px] sm:max-w-[350px] sm:p-5 md:h-[420px] md:max-w-none md:min-w-0 md:flex-1">
            <div className="relative z-10 flex max-w-[16rem] flex-col gap-1.5 sm:gap-2">
                <h3 className="text-lg font-medium sm:text-2xl">Global Counseling</h3>
                <p className="text-xs leading-5 text-[#616161] sm:text-sm sm:leading-6">
                    Expert guidance to help you navigate global opportunities, make informed decisions, and move forward with confidence.
                </p>
            </div>
            <div className="absolute -right-[72px] -bottom-[88px] w-[310px] sm:-right-[120px] sm:-bottom-[150px] sm:w-[480px]">
                <GlobeAnalytics markers={[]} />
            </div>
        </div>
    );
}
