import type { Metadata } from "next";
import Footer from "@/components/footer";
import Partnerships from "@/components/partnerships";

export const metadata: Metadata = {
    title: "Ecosystem, Recognitions & Payment Partners | Qubenix AI",
    description:
        "Technology ecosystem integrations, statutory recognitions and registrations, and banking & payment infrastructure of Qubenix AI Private Limited.",
    alternates: { canonical: "/partners" },
    openGraph: {
        type: "website",
        url: "/partners",
        title: "Ecosystem, Recognitions & Payment Partners | Qubenix AI",
        description:
            "Verified ecosystem integrations, official government registrations, and global payment & banking infrastructure.",
        siteName: "Qubenix",
    },
};

export default function PartnersPage() {
    return (
        <main className="flex w-full flex-1 flex-col items-center bg-background pt-10 sm:pt-14">
            <Partnerships />
            <div className="mt-16 w-full sm:mt-24">
                <Footer />
            </div>
        </main>
    );
}
