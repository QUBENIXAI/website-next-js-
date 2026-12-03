import { BugIcon, CodeIcon, FlaskIcon, HardDrivesIcon, LightningIcon, MegaphoneIcon } from "@phosphor-icons/react"
import type { Role, RoleIcon } from "./data"

/**
 * Shared visual tokens for the careers page (scoped here so the global design
 * system stays untouched). Colours follow the site palette:
 * neutral #F8F8F8 page, brand-purple category band, white cards, purple buttons.
 */
export const careersTheme = {
    background: "#F8F8F8",
    brand: "#3C32AC",
    /** Button gradient end (buttons run #7164E8 → #3F46B5, as the hero CTA). */
    action: "#3F46B5",
    ink: "#171717",
    muted: "#616161",
    line: "#E5E5E5",
}

/** Primary button classes — same colours as the home hero "Explore Our Work" CtaButton. */
export const actionButton =
    "inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#3C32A3] px-4 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3C32A3]"

const iconMap = {
    automation: LightningIcon,
    code: CodeIcon,
    research: FlaskIcon,
    social: MegaphoneIcon,
    backend: HardDrivesIcon,
    qa: BugIcon,
} satisfies Record<RoleIcon, unknown>

/** Pastel square tile with the role's category icon (as in the reference cards). */
export function RoleIconTile({ role, size = "md" }: { role: Role; size?: "sm" | "md" }) {
    const Icon = iconMap[role.icon]
    return (
        <span
            aria-hidden
            className={`grid shrink-0 place-items-center rounded-md ${size === "sm" ? "size-7" : "size-9"}`}
            style={{ backgroundColor: role.tint.bg, color: role.tint.fg }}
        >
            <Icon weight="fill" className={size === "sm" ? "size-4" : "size-5"} />
        </span>
    )
}

/** "Internship" pill shown on every role. */
export function InternBadge({ className = "" }: { className?: string }) {
    return (
        <span
            className={`inline-flex items-center rounded-full bg-[#EDE9FE] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#3C32AC] ${className}`}
        >
            Internship
        </span>
    )
}
