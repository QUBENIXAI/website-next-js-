"use client"

import {
    AirplaneIcon,
    BankIcon,
    BarbellIcon,
    BriefcaseIcon,
    BuildingsIcon,
    CarIcon,
    CellTowerIcon,
    CertificateIcon,
    ChatsCircleIcon,
    CloudIcon,
    CraneIcon,
    FactoryIcon,
    FilmSlateIcon,
    FlagIcon,
    ForkKnifeIcon,
    GameControllerIcon,
    GraduationCapIcon,
    HandHeartIcon,
    HeartbeatIcon,
    LightningIcon,
    MountainsIcon,
    PillIcon,
    PlantIcon,
    ScalesIcon,
    ShoppingBagIcon,
    SuitcaseRollingIcon,
    TShirtIcon,
    TicketIcon,
    TimerIcon,
    TruckIcon,
    type Icon,
} from "@phosphor-icons/react"
import { InfiniteSlider } from "@/components/infinite-slider"
import { ProgressiveBlur } from "@/components/progressive-blur"
import type { Industry } from "@/components/industries-data"

/** One icon per industry, matched by name. */
const ICONS: Record<string, Icon> = {
    Healthcare: HeartbeatIcon,
    "Banking and Financial Services": BankIcon,
    "E-commerce and Retail": ShoppingBagIcon,
    "Logistics and Supply Chain": TruckIcon,
    "Education and EdTech": GraduationCapIcon,
    "Real Estate and Tech": BuildingsIcon,
    "Travel and Hospitality": SuitcaseRollingIcon,
    "Restaurant and Food Services": ForkKnifeIcon,
    "On-Demand Services": TimerIcon,
    "Automotive, EV and E-Mobility": CarIcon,
    "Energy and Utilities": LightningIcon,
    Manufacturing: FactoryIcon,
    Construction: CraneIcon,
    Agriculture: PlantIcon,
    Aviation: AirplaneIcon,
    Telecommunication: CellTowerIcon,
    "Media and Entertainment": FilmSlateIcon,
    "Gaming and Sports": GameControllerIcon,
    "Social Networking": ChatsCircleIcon,
    "Fitness and Wellness": BarbellIcon,
    "Events and Conferences": TicketIcon,
    "Government and Public Sector": FlagIcon,
    SaaS: CloudIcon,
    "Legal and Professional Services": ScalesIcon,
    "Professional Training and Certification": CertificateIcon,
    "Mining and Metals": MountainsIcon,
    "Textiles and Apparel": TShirtIcon,
    "Pharmaceuticals and Life Sciences": PillIcon,
    "Non-Profits and NGOs": HandHeartIcon,
    "HR and Staffing": BriefcaseIcon,
}

/**
 * Endless strip of industry pills — a brand-gradient icon badge followed by
 * the industry name in italics.
 */
export default function MarqueeStrip({ industries }: { industries: Industry[] }) {
    return (
        <section aria-label="Industries at a glance" className="relative w-full overflow-hidden py-2">
            <InfiniteSlider gap={12} duration={70} durationOnHover={140}>
                {industries.map((industry) => {
                    const IconComponent = ICONS[industry.name] ?? BuildingsIcon
                    return (
                        <span
                            key={industry.name}
                            className="flex h-14 shrink-0 items-center gap-3 rounded-full border border-[#E5E5E5] bg-white py-2 pr-6 pl-2 text-sm font-medium whitespace-nowrap text-[#171717] italic sm:h-16 sm:text-base"
                        >
                            <span
                                aria-hidden
                                className="grid size-10 shrink-0 place-items-center rounded-full border border-white bg-linear-to-b from-[#7164E8] to-[#3F46B5] text-white shadow-[0_6px_10px_-4px_rgba(63,70,181,0.5)] sm:size-12"
                            >
                                <IconComponent weight="duotone" className="size-5 sm:size-6" />
                            </span>
                            {industry.name}
                        </span>
                    )
                })}
            </InfiniteSlider>
            <ProgressiveBlur direction="left" blurLayers={6} blurIntensity={0.6} className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28" />
            <ProgressiveBlur direction="right" blurLayers={6} blurIntensity={0.6} className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28" />
        </section>
    )
}
