import type { Metadata } from "next";
import { Caveat, Geist_Mono } from "next/font/google";
import Header from "@/components/header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base for absolute URLs in Open Graph / canonical tags across the site.
  metadataBase: new URL("https://qubenix.in"),
  title: "Qubenix AI: Automate. Integrate. Elevate.",
  description: "Qubenix helps businesses streamline operations through AI-powered automation, intelligent integrations, and scalable digital solutions built for growth.",
  icons: {
    icon: "/Icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <MotionProvider>
          <ScrollProgress />
          <Header />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
