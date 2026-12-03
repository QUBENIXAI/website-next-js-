import Image from "next/image"
import { CodeIcon, FolderOpenIcon, GlobeHemisphereWestIcon } from "@phosphor-icons/react"
import { useState, type ComponentType } from "react"
import { photos } from "./data"

/**
 * Section 4 — same composition as the reference testimonials (heading left,
 * copy right, three cards with a highlighted centre card and slider bars).
 *
 * There are no genuine intern testimonials yet, so the cards carry honest
 * internship benefits instead of invented names, quotes or star ratings.
 * When real testimonials exist, swap them into `items`.
 */
const items: { tag: string; title: string; body: string; icon: ComponentType<{ className?: string; weight?: "fill" }> }[] = [
    {
        tag: "Hands-on work",
        title: "Real Projects, Real Impact",
        icon: FolderOpenIcon,
        body: "Contribute to actual Qubenix workflows, web applications and AI prototypes rather than mock assignments, and leave with work you can show.",
    },
    {
        tag: "Modern stack",
        title: "Learn Today's AI & Web Tools",
        icon: CodeIcon,
        body: "Work hands-on with n8n, APIs and webhooks, React and TypeScript, LLMs and generative AI tools alongside the Qubenix team.",
    },
    {
        tag: "Flexible",
        title: "Fully Remote Internships",
        icon: GlobeHemisphereWestIcon,
        body: "Every open internship is remote, so you can learn, build and collaborate with the team from wherever you are.",
    },
]

export default function WhyJoin() {
    const [active, setActive] = useState(0)
    const count = items.length
    const at = (offset: number) => (active + offset + count) % count

    return (
        <section aria-labelledby="why-heading" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
            <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-16">
                <h2 id="why-heading" className="text-3xl font-medium leading-[1.15] tracking-tight text-[#171717] sm:text-[2.6rem]">
                    Why Interns Choose
                    <br className="hidden sm:block" /> to Build With Qubenix
                </h2>
                <p className="max-w-md text-sm leading-6 text-[#616161] sm:text-[15px] lg:justify-self-end">
                    Discover how working with Qubenix helps aspiring developers, creators, and innovators develop
                    practical skills and build their careers.
                </p>
            </div>

            <div className="mt-12 flex items-end justify-center gap-4 sm:mt-14 lg:gap-5" aria-live="polite">
                <SideCard index={at(-1)} onSelect={setActive} />
                <FeatureCard index={at(0)} />
                <SideCard index={at(1)} onSelect={setActive} />
            </div>

            <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Choose a highlight">
                {items.map((item, index) => (
                    <button
                        key={item.title}
                        type="button"
                        aria-label={`Show “${item.title}”`}
                        aria-pressed={index === active}
                        onClick={() => setActive(index)}
                        className="grid h-10 place-items-center"
                    >
                        <span
                            className={`block h-1 w-12 rounded-full transition-colors sm:w-14 ${index === active ? "bg-[#3C32AC]" : "bg-[#D9D9D9] hover:bg-[#C8C8C8]"
                                }`}
                        />
                    </button>
                ))}
            </div>
        </section>
    )
}

function Tag({ index, tone }: { index: number; tone: "light" | "dark" }) {
    const { icon: Icon, tag } = items[index]
    return (
        <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${tone === "dark" ? "text-[#C4B5FD]" : "text-[#3C32AC]"}`}
        >
            <Icon weight="fill" className="size-3.5" />
            {tag}
        </span>
    )
}

function SideCard({ index, onSelect }: { index: number; onSelect: (index: number) => void }) {
    const item = items[index]
    return (
        <button
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Show “${item.title}”`}
            className="hidden w-[29%] max-w-[300px] flex-col rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-5 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors hover:bg-white md:flex"
        >
            <Tag index={index} tone="light" />
            <span className="mt-2.5 block text-sm font-medium text-[#171717]">{item.title}</span>
            <span className="mt-2.5 block text-xs leading-5 text-[#616161]">{item.body}</span>
        </button>
    )
}

function FeatureCard({ index }: { index: number }) {
    const item = items[index]
    return (
        <article className="relative aspect-[0.86/1] w-full max-w-[380px] overflow-hidden rounded-xl bg-[#2F1BB1] shadow-[0_14px_40px_rgba(60,50,172,0.25)] md:w-[34%]">
            <Image
                src={photos.collaborate.src}
                alt={photos.collaborate.alt}
                fill
                sizes="(min-width: 768px) 380px, 92vw"
                className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute inset-x-3 bottom-3 rounded-lg border border-white/10 bg-[#111]/55 p-4 backdrop-blur-md sm:inset-x-4 sm:bottom-4">
                <Tag index={index} tone="dark" />
                <h3 className="mt-2 text-sm font-medium text-white sm:text-base">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-white/80">{item.body}</p>
            </div>
        </article>
    )
}
