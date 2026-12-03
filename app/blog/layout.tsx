import Footer from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Blog",
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-full flex-1 flex-col bg-background">
            {children}
            <div className="mt-16 w-full sm:mt-24">
                <Footer />
            </div>
        </div>
    )
}
