import { ArrowRightIcon, ArrowUpRightIcon, BriefcaseIcon, ClockIcon, MapPinIcon, TagIcon } from "@phosphor-icons/react"
import { MotionConfig, motion } from "motion/react"
import type { ReactNode } from "react"
import { APPLY_URL, WORK_MODE, durationShort, roles, type Role } from "./data"
import { InternBadge, RoleIconTile, actionButton } from "./ui"

/**
 * Section 2 — the internship card. Same composition as the reference:
 * one tall featured card on the left, a 2-column grid of role cards on the right.
 */
export default function InternshipCategories({
    onViewRole,
    onApply,
}: {
    onViewRole: (slug: string) => void
    onApply: (role: Role) => void
}) {
    return (
        <section aria-labelledby="internships-heading" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            {/* Contained white card, same shape as the footer CTA block */}
            <div className="w-full rounded-3xl border border-[#ECECEC] bg-white px-4 py-10 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.12)] sm:rounded-[1.75rem] sm:px-8 sm:py-14 lg:px-10 lg:py-16">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-3xl">
                        <h2
                            id="internships-heading"
                            className="text-3xl font-medium leading-[1.1] tracking-tight text-[#171717] sm:text-[2.6rem]"
                        >
                            Explore Internship Opportunities
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-[#616161] sm:text-base">
                            Build real-world skills, work on meaningful projects, and grow your career with Qubenix.
                        </p>
                    </div>
                    <a
                        href="#positions"
                        className={`${actionButton} h-10 w-fit shrink-0 px-5`}
                    >
                        See All
                    </a>
                </div>

                <div className="mt-9 grid gap-3 sm:mt-10 md:grid-cols-2 lg:grid-cols-[1.42fr_1fr_1fr] lg:gap-3.5">
                    <FeaturedCard onViewRole={onViewRole} />
                    {roles.map((role) => (
                        <RoleCard key={role.slug} role={role} onViewRole={onViewRole} onApply={onApply} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function FeaturedCard({ onViewRole }: { onViewRole: (slug: string) => void }) {
    return (
        <article className="flex flex-col rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-6 md:col-span-2 lg:col-span-1 lg:row-span-3">
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-medium tracking-tight text-[#171717] sm:text-lg">Internships at Qubenix</h3>
                <a
                    href="#positions"
                    aria-label="View all internship roles"
                    className="grid size-8 shrink-0 place-items-center rounded-md border border-[#E5E5E5] text-[#616161] transition-colors hover:text-[#171717]"
                >
                    <ArrowUpRightIcon className="size-4" />
                </a>
            </div>
            <p className="mt-3 max-w-md text-[13px] leading-6 text-[#616161]">
                Qubenix helps businesses streamline operations through AI-powered automation, intelligent
                integrations, and scalable digital solutions. Join as an intern and learn by building alongside
                the team.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#171717]">
                <span aria-hidden className="size-1.5 rounded-full bg-[#171717]" />
                {roles.length} Internships Open · {WORK_MODE}
            </p>

            {/* Quick links to every open role's details */}
            <ul className="mt-4 grid gap-1.5 md:grid-cols-2 lg:grid-cols-1">
                {roles.map((role) => (
                    <li key={role.slug}>
                        <button
                            type="button"
                            onClick={() => onViewRole(role.slug)}
                            className="group flex w-full items-center gap-2.5 rounded-lg border border-[#EFEFEF] bg-[#FAFAFA] px-2.5 py-2 text-left transition-colors hover:border-[#E5E5E5] hover:bg-white"
                        >
                            <RoleIconTile role={role} size="sm" />
                            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#171717]">{role.title}</span>
                            <ArrowRightIcon
                                aria-hidden
                                className="size-3.5 shrink-0 text-[#616161] transition-transform group-hover:translate-x-0.5 group-hover:text-[#171717]"
                            />
                        </button>
                    </li>
                ))}
            </ul>

            <ArcVisual />

            <a href="#positions" className={`${actionButton} h-10 w-full`}>
                View All Roles
            </a>
        </article>
    )
}

/**
 * Half-circle "orbit" echoing the reference visual. The role icons travel
 * clockwise around the outer ring and the topic pills anticlockwise around the
 * inner ring; each item counter-rotates so it stays upright. The lower half is
 * clipped, so items glide in and out over the horizon. Reduce Motion stops it.
 */
function ArcVisual() {
    // 12 slots, 30° apart (each role twice), so six icons are always visible on the top half.
    const iconSlots = Array.from({ length: 12 }, (_, index) => ({ role: roles[index % roles.length], angle: index * 30 + 15 }))
    const pills = ["Automation", "Backend", "QA & Testing", "Growth"]
    return (
        <MotionConfig reducedMotion="user">
            <div aria-hidden className="relative mx-auto mt-auto mb-5 aspect-[2/1] w-full max-w-[440px] overflow-hidden">
                {["100%", "72%", "44%"].map((size, index) => (
                    <span
                        key={size}
                        className="absolute bottom-0 left-1/2 aspect-square -translate-x-1/2 translate-y-1/2 rounded-full border border-[#ECECEC]"
                        style={{ width: size, backgroundColor: ["#FAFAFA", "#F4F4F4", "#EFEFEF"][index] }}
                    />
                ))}

                <Orbit size="86%" duration={40} direction={1}>
                    {iconSlots.map(({ role, angle }) => (
                        <OrbitItem key={angle} angle={angle} duration={40} direction={1}>
                            <span className="block rounded-lg bg-white p-1 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                                <RoleIconTile role={role} size="sm" />
                            </span>
                        </OrbitItem>
                    ))}
                </Orbit>

                <Orbit size="58%" duration={56} direction={-1}>
                    {pills.map((label, index) => (
                        <OrbitItem key={label} angle={index * 90 + 30} duration={56} direction={-1}>
                            <span
                                className={`block whitespace-nowrap rounded-full border border-[#E5E5E5] bg-white px-3 py-1 text-[11px] text-[#3A3A3A] shadow-sm sm:text-xs ${index % 2 ? "rotate-[8deg]" : "-rotate-[10deg]"}`}
                            >
                                {label}
                            </span>
                        </OrbitItem>
                    ))}
                </Orbit>
            </div>
        </MotionConfig>
    )
}

/** A rotating ring centred on the arc's base point. */
function Orbit({ size, duration, direction, children }: { size: string; duration: number; direction: 1 | -1; children: ReactNode }) {
    return (
        <div className="absolute top-full left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2" style={{ width: size }}>
            <motion.div
                className="relative size-full"
                animate={{ rotate: 360 * direction }}
                transition={{ duration, ease: "linear", repeat: Infinity }}
            >
                {children}
            </motion.div>
        </div>
    )
}

/** Places an item on its orbit at `angle` and spins it back so it stays upright. */
function OrbitItem({ angle, duration, direction, children }: { angle: number; duration: number; direction: 1 | -1; children: ReactNode }) {
    const rad = (angle * Math.PI) / 180
    return (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
        >
            <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 * direction }}
                transition={{ duration, ease: "linear", repeat: Infinity }}
            >
                {children}
            </motion.div>
        </div>
    )
}

function RoleCard({
    role,
    onViewRole,
    onApply,
}: {
    role: Role
    onViewRole: (slug: string) => void
    onApply: (role: Role) => void
}) {
    const meta = [
        { icon: MapPinIcon, label: WORK_MODE },
        { icon: BriefcaseIcon, label: "Internship" },
        { icon: TagIcon, label: role.categoryShort },
        { icon: ClockIcon, label: durationShort },
    ]
    return (
        <article className="group relative flex flex-col rounded-xl border border-[#E5E5E5] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] sm:p-[18px]">
            <div className="flex items-center justify-between gap-3">
                <RoleIconTile role={role} />
                <InternBadge />
            </div>
            <h3 className="mt-3 text-sm font-medium tracking-tight text-[#171717] sm:text-[15px]">
                {/* Stretched button: the whole card opens the role's details. */}
                <button
                    type="button"
                    onClick={() => onViewRole(role.slug)}
                    className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#171717]"
                >
                    {role.title}
                </button>
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-[#616161]">{role.description}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px] text-[#616161]">
                {meta.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex min-w-0 items-center gap-1.5">
                        <Icon aria-hidden className="size-3.5 shrink-0" />
                        <span className="truncate" title={label}>
                            {label}
                        </span>
                    </li>
                ))}
            </ul>
            <div className="relative z-10 mt-auto flex items-center gap-2 pt-4">
                <button
                    type="button"
                    onClick={() => onApply(role)}
                    aria-label={`Apply now for ${role.title}`}
                    className={`${actionButton} h-9 flex-1`}
                >
                    Apply Now
                </button>
                <button
                    type="button"
                    onClick={() => onViewRole(role.slug)}
                    aria-label={`View details for ${role.title}`}
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#E5E5E5] text-[#616161] transition-colors hover:text-[#171717]"
                >
                    <ArrowRightIcon className="size-4" />
                </button>
            </div>
        </article>
    )
}
