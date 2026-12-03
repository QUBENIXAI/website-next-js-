import { WORK_MODE, roles } from "./data"

/**
 * Section 1 — four equal stat columns. Every value is derived from confirmed
 * data (the role list and work mode); nothing here is a marketing estimate.
 */
const tracks = new Set(roles.map((role) => role.category)).size

const stats = [
    {
        value: String(roles.length),
        label: "Open internship positions",
        detail: "across engineering, QA, research and growth.",
    },
    {
        value: `${tracks} tracks`,
        label: "Learning & development",
        detail: "AI, software, QA, research and growth skills.",
    },
    {
        value: "Real",
        label: "Hands-on projects",
        detail: "contribute to Qubenix work, not mock tasks.",
    },
    {
        value: WORK_MODE === "Remote" ? "100% Remote" : WORK_MODE,
        label: "Career opportunities",
        detail: "every open role can be done from anywhere.",
    },
]

export default function StatsBar() {
    return (
        <section aria-label="Internships at a glance" className="w-full">
            <dl className="grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-y-0">
                {stats.map((stat, index) => (
                    <div
                        key={stat.label}
                        className={`flex flex-col items-center px-3 text-center sm:px-6 ${index % 2 === 1 ? "border-l border-[#E5E5E5]" : ""
                            } ${index > 0 ? "lg:border-l lg:border-[#E5E5E5]" : ""}`}
                    >
                        <dt className="order-2 mt-3 max-w-[15rem] text-xs leading-5 text-[#616161] sm:text-[13px]">
                            <span className="text-[#3A3A3A]">{stat.label}</span> {stat.detail}
                        </dt>
                        <dd className="order-1 whitespace-nowrap text-2xl font-medium leading-none sm:text-3xl lg:text-[2.6rem] tracking-tight text-[#171717]">
                            {stat.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}
