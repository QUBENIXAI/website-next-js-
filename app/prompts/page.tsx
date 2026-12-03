import type { Metadata } from "next";
import Footer from "@/components/footer";
import PromptsLibrary from "@/components/prompts-library";

export const metadata: Metadata = {
    title: "AI Prompt Library | Qubenix",
    description:
        "Production-ready AI prompts for agents, workflow automation, engineering, sales, and SEO built by Qubenix.",
    alternates: { canonical: "/prompts" },
};

export default function PromptsPage() {
    return (
        <main className="flex w-full flex-1 flex-col items-center bg-background">
            <PromptsLibrary />
            <div className="mt-16 w-full sm:mt-24">
                <Footer />
            </div>
        </main>
    );
}
