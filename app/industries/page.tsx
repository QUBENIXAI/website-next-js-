import { Industries } from "@/components/industries-data";
import IndustriesHero from "@/components/industries-page/hero";
import IntroCards from "@/components/industries-page/intro-cards";
import MarqueeStrip from "@/components/industries-page/marquee-strip";
import StatsBand, { type Stat } from "@/components/industries-page/stats-band";
import Footer from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: `Industries We Serve: Custom Software & AI for ${Industries.length} Sectors`,
    description: `Qubenix builds custom software, workflow automation and AI systems for healthcare, banking, retail, logistics, education, manufacturing, mining, pharma and ${Industries.length - 8} more industries.`,
    alternates: { canonical: "/industries" },
    openGraph: {
        type: "website",
        url: "/industries",
        title: "Industries We Serve | Qubenix",
        description: "Custom software, automation and AI systems shaped around the way your industry runs.",
        siteName: "Qubenix",
    },
};

// Every number here is already published on the site (this page's data and the homepage stats).
const stats: Stat[] = [
    { value: Industries.length, suffix: "", label: "industries we build for" },
    { value: 50, label: "industry specialisations" },
    { value: 50, label: "tools built for specific AI problems" },
    { value: 6, label: "industries already served" },
];

export default function IndustriesPage() {
    return (
        <main className="flex w-full flex-1 flex-col items-center bg-background">
            <IndustriesHero industryCount={Industries.length} />
            <IntroCards industries={Industries} />
            <MarqueeStrip industries={Industries} />
            <div className="mt-20 w-full sm:mt-28">
                <StatsBand stats={stats} />
            </div>
            <div className="mt-16 w-full sm:mt-24">
                <Footer />
            </div>
        </main>
    );
}
