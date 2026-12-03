import SectionHeading from "@/components/section-heading";
import { FadeUp } from "@/components/motion/fade-up";
import { MobileCarousel } from "@/components/ui/mobile-carousel";
import Card1 from "./Card1";
import Card2 from "./Card2";
import Card3 from "./Card3";

export default function WhatWeProvide() {
    return (
        <div id="what-we-do" className="flex w-full flex-col items-center px-4 sm:px-6">
            <section className="flex w-full max-w-6xl flex-col items-center gap-2 text-center">
                <SectionHeading align="center" className="text-3xl font-medium sm:text-5xl">
                    Who We Serve
                </SectionHeading>
                <p className="max-w-lg text-sm leading-6 text-[#616161] sm:text-lg sm:leading-7">
                    We partner with businesses across industries to simplify operations, embrace innovation, and unlock new opportunities through intelligent technology and tailored digital solutions.
                </p>
            </section>

            <FadeUp className="w-full max-w-6xl">
                <MobileCarousel
                    label="Who We Serve"
                    items={[<Card1 key="1" />, <Card2 key="2" />, <Card3 key="3" />]}
                    desktopClassName="mt-8 hidden w-full max-w-6xl items-stretch gap-4 sm:mt-10 md:flex md:flex-row"
                />
            </FadeUp>
        </div>
    )
}