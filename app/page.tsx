import FaqSection from "@/components/faq-section";
import WhatWeProvide from "@/components/what-we-do/main";
import HeroSection from "@/components/hero-section";
import Footer from "@/components/footer";
import ProcessSection from "@/components/process/process-section";
import SectionHeading from "@/components/section-heading";
import Bento1 from "@/components/bento-section/bento-1";
import Bento2 from "@/components/bento-section/bento-2";
import Bento3 from "@/components/bento-section/bento-3";
import AboutUs from "@/components/about-us/about-us";
import TestimonialSection from "@/components/testimonials";
import { FadeUp } from "@/components/motion/fade-up";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col items-center gap-16 bg-background font-sans sm:gap-24">
      <HeroSection />
      <section id="services" className="flex w-full flex-col items-center px-4 sm:px-6">
        <div className="flex w-full max-w-6xl flex-col items-center gap-2 text-center">
          <SectionHeading align="center" className="text-3xl font-medium sm:text-5xl">
            Our Services
          </SectionHeading>
          <p className="max-w-lg text-sm leading-6 text-[#616161] sm:text-lg sm:leading-7">
            Websites, business systems, industry AI, and voice agents built around how your team operates.
          </p>
        </div>
        <FadeUp className="mt-8 w-full max-w-6xl sm:mt-10">
          <div className="flex w-full flex-col gap-4 xl:flex-row xl:items-stretch">
            <Bento1 />
            <div className="flex w-full min-w-0 flex-1 flex-col gap-4">
              <Bento2 />
              <Bento3 />
            </div>
          </div>
        </FadeUp>
      </section>
      <WhatWeProvide />
      <ProcessSection />
      <AboutUs />
      <TestimonialSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
