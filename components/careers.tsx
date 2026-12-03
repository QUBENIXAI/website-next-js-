"use client"

import { BriefcaseIcon } from "@phosphor-icons/react"
import { motion } from "motion/react"
import { useCallback, useEffect, useState } from "react"
import CornerDotGrids from "./corner-dot-grids"
import IconCraft from "./icon-crafts/main"
import { roles, type Role } from "./careers-page/data"
import StatsBar from "./careers-page/stats-bar"
import InternshipCategories from "./careers-page/internship-categories"
import HowItWorks from "./careers-page/how-it-works"
import WhyJoin from "./careers-page/why-join"
import OpenPositions from "./careers-page/open-positions"
import ApplyModal from "./careers-page/apply-modal"

/**
 * Careers page. Layout follows the JobBridge reference: stats bar, mint
 * internship band, how-it-works, highlights carousel, then the full listing.
 */
export default function Careers() {
    const [openSlug, setOpenSlug] = useState<string | null>(null)
    const [applyRole, setApplyRole] = useState<Role | null>(null)

    /** Open a role's details in the listing and bring it into view. */
    const viewRole = useCallback((slug: string) => {
        setOpenSlug(slug)
        history.replaceState(null, "", `#${slug}`)
        requestAnimationFrame(() => {
            document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" })
        })
    }, [])

    // Deep links such as /careers#full-stack-developer-intern open that role.
    useEffect(() => {
        const sync = () => {
            const slug = window.location.hash.slice(1)
            if (roles.some((role) => role.slug === slug)) viewRole(slug)
        }
        const frame = requestAnimationFrame(sync)
        window.addEventListener("hashchange", sync)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener("hashchange", sync)
        }
    }, [viewRole])

    return (
        <div className="relative isolate w-full bg-[#F8F8F8]">
            <motion.div
                className="relative"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                <CornerDotGrids corners="top" />
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <section className="flex w-full flex-col items-center gap-4 pt-28 pb-4 text-center sm:pt-32">
                        <div className="flex flex-col items-center gap-5">
                            <IconCraft icon={<BriefcaseIcon />} />
                            <h1 className="mb-2 text-4xl font-medium leading-[1.05] tracking-tight text-black sm:text-5xl xl:text-6xl">
                                Join us
                                <br />
                                to build what&apos;s next
                            </h1>
                        </div>
                        <p className="max-w-xl text-base leading-6 text-[#616161] sm:text-lg sm:leading-7">
                            Internships for people who want to build smarter systems{" "}
                            <br className="hidden sm:block" />
                            with the Qubenix team. All of them are remote.
                        </p>
                    </section>
                    <StatsBar />
                </div>
            </motion.div>

            <InternshipCategories onViewRole={viewRole} onApply={setApplyRole} />
            <HowItWorks />
            <WhyJoin />
            <OpenPositions
                openSlug={openSlug}
                onToggle={(slug) => setOpenSlug((current) => (current === slug ? null : slug))}
                onApply={setApplyRole}
            />
            <ApplyModal role={applyRole} onClose={() => setApplyRole(null)} />
        </div>
    )
}
