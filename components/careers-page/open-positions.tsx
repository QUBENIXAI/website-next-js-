import { CaretDownIcon, MapPinIcon } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import { WORK_MODE, durationLabel, roles, type Role } from "./data"
import { InternBadge, RoleIconTile, actionButton } from "./ui"

/**
 * Full internship listing (target of "See All" / "View All Roles"). Keeps the
 * existing filter + expandable-row behaviour; the open row is controlled by
 * the page so the category cards can open a specific role.
 */
export default function OpenPositions({
    openSlug,
    onToggle,
    onApply,
}: {
    openSlug: string | null
    onToggle: (slug: string) => void
    onApply: (role: Role) => void
}) {
    const [department, setDepartment] = useState("All")
    const [filterOpen, setFilterOpen] = useState(false)
    const departments = ["All", ...new Set(roles.map((role) => role.department))]
    const visible = roles.filter((role) => department === "All" || role.department === department)

    useEffect(() => {
        if (!filterOpen) return
        const close = () => setFilterOpen(false)
        window.addEventListener("pointerdown", close)
        return () => window.removeEventListener("pointerdown", close)
    }, [filterOpen])

    return (
        <section id="positions" aria-labelledby="positions-heading" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-24">
            <div className="grid w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-white md:grid-cols-[240px_1fr]">
                <aside className="border-[#E5E5E5] md:border-r" onPointerDown={(event) => event.stopPropagation()}>
                    <div className="border-b border-[#E5E5E5] px-4 py-4 sm:px-5">
                        <span className="block text-sm text-black">Location</span>
                        <span className="mt-0.5 block text-xs text-[#616161]">{WORK_MODE}</span>
                    </div>
                    <div className="border-b border-[#E5E5E5] md:border-b-0">
                        <button
                            type="button"
                            aria-expanded={filterOpen}
                            onClick={() => setFilterOpen((current) => !current)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                        >
                            <span>
                                <span className="block text-sm text-black">Department</span>
                                <span className="mt-0.5 block text-xs text-[#616161]">{department}</span>
                            </span>
                            <CaretDownIcon className={`size-3.5 shrink-0 transition-transform ${filterOpen ? "rotate-180" : ""}`} />
                        </button>
                        {filterOpen ? (
                            <ul className="border-t border-[#f2f2f2]">
                                {departments.map((option) => (
                                    <li key={option}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setDepartment(option)
                                                setFilterOpen(false)
                                            }}
                                            className={`w-full px-5 py-2.5 text-left text-sm ${option === department ? "text-black" : "text-[#616161]"}`}
                                        >
                                            {option}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </div>
                </aside>

                <div>
                    <h2 id="positions-heading" className="border-b border-[#E5E5E5] px-4 py-5 text-lg font-medium tracking-tight sm:px-6 sm:text-xl">
                        Open Internships <span className="text-[#616161]">({visible.length})</span>
                    </h2>
                    {visible.length === 0 ? (
                        <p className="px-4 py-8 text-sm text-[#616161] sm:px-6">No open internships for this filter.</p>
                    ) : (
                        visible.map((role) => (
                            <RoleRow
                                key={role.slug}
                                role={role}
                                open={openSlug === role.slug}
                                onToggle={() => onToggle(role.slug)}
                                onApply={() => onApply(role)}
                            />
                        ))
                    )}
                </div>
            </div>
        </section>
    )
}

function RoleRow({ role, open, onToggle, onApply }: { role: Role; open: boolean; onToggle: () => void; onApply: () => void }) {
    const panelId = `${role.slug}-details`
    return (
        <article id={role.slug} className="scroll-mt-28 border-b border-[#E5E5E5] last:border-b-0">
            <div className="flex items-center justify-between gap-4 px-4 py-5 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <RoleIconTile role={role} />
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-medium tracking-tight text-black sm:text-base">{role.title}</h3>
                            <InternBadge />
                        </div>
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#616161] sm:text-sm">
                            <MapPinIcon aria-hidden className="size-3.5" />
                            {WORK_MODE} · {role.category}
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={onToggle}
                    className="shrink-0 rounded-md border border-[#e4e4e4] px-3 py-1.5 text-xs text-black sm:px-3.5 sm:text-sm"
                >
                    {open ? "Close" : "Read more"}
                </button>
            </div>
            <div
                id={panelId}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="overflow-hidden" inert={open ? undefined : true}>
                    <div className="border-t border-[#f2f2f2] bg-[#F8F8F8] px-4 py-5 sm:px-6">
                        <p className="max-w-xl text-sm leading-6 text-[#616161]">{role.description}</p>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-[#616161]">
                            <span className="text-black">Focus:</span> {role.focus}
                        </p>
                        <p className="mt-2 text-sm text-[#616161]">
                            <span className="text-black">Duration:</span> {durationLabel}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                            {role.tags.map((tag) => (
                                <span key={tag} className="rounded-full border border-[#EFEFEF] bg-white px-2.5 py-1 text-xs text-[#3a3a3a]">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-10">
                            <DetailList label="Responsibilities" items={role.responsibilities} />
                            <DetailList label="Skills" items={role.skills} />
                        </div>
                        <button
                            type="button"
                            onClick={onApply}
                            aria-label={`Apply now for ${role.title}`}
                            className={`${actionButton} mt-6 h-10 px-5`}
                        >
                            Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

function DetailList({ label, items }: { label: string; items: string[] }) {
    return (
        <div>
            <p className="text-xs font-medium text-[#616161]">{label}</p>
            <ul className="mt-3 flex flex-col gap-2">
                {items.map((item) => (
                    <li key={item} className="text-sm leading-6 text-[#1a1a1a]">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}
