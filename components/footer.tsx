"use client"

import Image from "next/image"
import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, XLogoIcon } from "@phosphor-icons/react"
import DoodleCrewFooter, { type CrewMember, type FooterColumn } from "@/components/ui/doodle-crew-footer"

/**
 * Site footer used on every page — currently the Christmas edition of the
 * Doodle Crew footer. To switch back after the holidays, render
 * `components/footer-classic.tsx` here instead.
 */

const crew: CrewMember[] = [
    { kind: "yeti", letter: 0, seat: "front", offset: -0.32, hat: true, name: "Bruno", says: "Ho ho ho! Got any cookies?" },
    { kind: "bird", letter: 1, seat: "top", offset: 0.02, name: "Pip", says: "Jingle bells, API calls!" },
    { kind: "mushroom", letter: 2, seat: "front", offset: 0.12, scale: 0.95, hat: true, name: "Morel", says: "I'm a fun guy. Even in December." },
    { kind: "kid", letter: 4, seat: "top", offset: -0.05, hat: true, name: "Juno", says: "Best seat for watching the snow!" },
    { kind: "ghost", letter: 5, seat: "behind", offset: 0, hat: true, name: "Boo", says: "I'm the Ghost of Christmas Future. It's automated." },
    { kind: "cat", letter: 6, seat: "front", offset: 0.42, flip: true, hat: true, name: "Patch", says: "Merry Christmas! Nice cursor." },
]

const columns: FooterColumn[] = [
    {
        title: "Company",
        links: [
            { label: "About", href: "/#about" },
            { label: "Team", href: "/our-team" },
            { label: "Portfolio", href: "/products" },
            { label: "Industries", href: "/industries" },
            { label: "Partners", href: "/partners" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Blog", href: "/blog" },
            { label: "AI Prompt Library", href: "/prompts" },
            { label: "Careers", href: "/careers" },
            { label: "FAQ", href: "/#faq" },
        ],
    },
    {
        title: "Get in touch",
        links: [
            { label: "Schedule a call", href: "https://calendly.com/qubenix-info/30min", external: true },
            { label: "Email us", href: "mailto:info@qubenix.in" },
            { label: "LinkedIn", href: "https://www.linkedin.com/company/qubenix", external: true },
        ],
    },
]

export default function Footer() {
    return (
        <div id="footer" className="w-full scroll-mt-24">
            <DoodleCrewFooter
                wordmark="QUBENIX"
                brand="Qubenix"
                brandLogo={<Image src="/Header.png" alt="Qubenix" width={6510} height={1701} sizes="160px" />}
                blurb="Qubenix designs intelligent business systems that connect AI, automation, software and data into one operating layer. Happy holidays from all of us!"
                tagline="Merry Christmas and a smarter New Year from the whole Qubenix family."
                columns={columns}
                actions={[
                    { label: "Email us", href: "mailto:info@qubenix.in", icon: "snowflake", variant: "outline" },
                    { label: "Schedule a Call", href: "https://calendly.com/qubenix-info/30min", icon: "gift", variant: "solid", external: true },
                ]}
                copyright="© 2026 Qubenix. Automate. Integrate. Elevate."
                legal={[
                    { label: "Privacy", href: "/legal/privacy-policy" },
                    { label: "Terms", href: "/legal/terms" },
                    { label: "Cookies", href: "/legal/cookies" },
                    { label: "Data Protection", href: "/legal/data-protection" },
                ]}
                socials={[
                    { label: "Instagram", href: "https://www.instagram.com/qubenix_ai/", external: true, icon: <InstagramLogoIcon /> },
                    { label: "LinkedIn", href: "https://www.linkedin.com/company/qubenix", external: true, icon: <LinkedinLogoIcon /> },
                    { label: "X", href: "https://x.com/qubenix_", external: true, icon: <XLogoIcon /> },
                    { label: "Facebook", href: "https://www.facebook.com/people/Qubenix-AI/61594704904079/", external: true, icon: <FacebookLogoIcon /> },
                ]}
                crew={crew}
                doodles={["snowflake", "gift", "candycane", "snowflake", "ornament", "holly", "snowflake", "tree", "bell", "star"]}
                doodleCount={16}
                preset="christmas"
                palette={{ ink: "#1f1a5c", wordmark: "#3C32AC", link: "#7164E8" }}
                buttons="brand"
                socialsPlacement="brand"
                backToTop={false}
                snow
                lights
            />
        </div>
    )
}
