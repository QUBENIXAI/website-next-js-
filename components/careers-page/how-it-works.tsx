import Image from "next/image"
import { BriefcaseIcon, DotsThreeIcon, GlobeHemisphereWestIcon } from "@phosphor-icons/react"
import { MotionConfig, animate, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { WORK_MODE, photos, roles } from "./data"

/** Shared easing + "play once when scrolled into view" settings. */
const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: true, amount: 0.35 } as const

const steps = [
    {
        title: "Apply for an Internship",
        body: "Explore available roles and submit your application based on your interests and skills.",
    },
    {
        title: "Learn, Build & Collaborate",
        body: "Work with the Qubenix team, learn modern technologies, and contribute to meaningful projects.",
    },
    {
        title: "Grow Your Career",
        body: "Gain practical experience, build your portfolio, and develop skills for your professional journey.",
    },
]

/**
 * Section 3 — photo collage with floating stat cards (left) and three numbered steps (right).
 * Animations play once on scroll; MotionConfig drops movement for Reduce Motion users.
 */
export default function HowItWorks() {
    return (
        <MotionConfig reducedMotion="user">
        <section aria-labelledby="how-heading" className="mx-auto w-full max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
                <h2 id="how-heading" className="text-3xl font-medium tracking-tight text-[#171717] sm:text-[2.6rem] sm:leading-[1.1]">
                    How Qubenix Internships Work.
                </h2>
                <p className="mt-4 text-sm leading-6 text-[#616161] sm:text-[15px]">
                    Discover a simple way to take the next step in your career. From choosing the right role to
                    building with our team, everything happens in a few easy steps.
                </p>
            </div>

            <div className="mt-12 grid items-center gap-12 sm:mt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
                <Collage />
                <motion.ol
                    className="relative mx-auto flex w-full max-w-md flex-col gap-10 sm:gap-14 lg:mx-0"
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                >
                    {/* Dotted connector — draws downward through the number tiles. */}
                    <motion.span
                        aria-hidden
                        className="absolute top-8 bottom-8 left-[31px] origin-top border-l-2 border-dotted border-[#A78BFA] sm:left-[35px]"
                        variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.2, ease, delay: 0.2 } } }}
                    />
                    {steps.map((step, index) => (
                        <motion.li
                            key={step.title}
                            className="relative flex items-start gap-5 sm:gap-6"
                            variants={{
                                hidden: { opacity: 0, x: 24 },
                                show: { opacity: 1, x: 0, transition: { duration: 0.6, ease, delay: 0.15 + index * 0.35 } },
                            }}
                        >
                            <NumberTile n={index + 1} delay={0.15 + index * 0.35} />
                            <div className="pt-1.5">
                                <h3 className="text-base font-medium tracking-tight text-[#171717] sm:text-lg">{step.title}</h3>
                                <p className="mt-1.5 text-[13px] leading-6 text-[#616161] sm:text-sm">{step.body}</p>
                            </div>
                        </motion.li>
                    ))}
                </motion.ol>
            </div>
        </section>
        </MotionConfig>
    )
}

function NumberTile({ n, delay }: { n: number; delay: number }) {
    return (
        <motion.span
            aria-hidden
            variants={{
                hidden: { scale: 0.6, rotate: -8 },
                show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 16, delay } },
            }}
            whileHover={{ scale: 1.06, rotate: -3 }}
            className="relative z-10 grid size-16 shrink-0 place-items-center rounded-xl bg-linear-to-b from-[#A78BFA] to-[#3C32AC] p-1.5 shadow-[0_4px_14px_rgba(60,50,172,0.3)] sm:size-[72px]"
        >
            <span className="relative grid size-full place-items-center overflow-hidden rounded-lg bg-white">
                <span className="absolute -top-2 -right-2 size-8 rounded-full bg-[#EDE9FE]" />
                <span className="relative text-xl font-medium tracking-tight text-[#171717] sm:text-2xl">
                    {String(n).padStart(2, "0")}
                </span>
            </span>
        </motion.span>
    )
}

function Collage() {
    return (
        <div className="relative mx-auto aspect-[1.12/1] w-full max-w-[560px]">
            {/* Back photo, top-right */}
            <motion.div
                className="absolute top-0 right-0 h-[66%] w-[58%] overflow-hidden rounded-xl border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                initial={{ opacity: 0, x: 40, y: -16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.9, ease }}
            >
                <Image src={photos.developer.src} alt={photos.developer.alt} fill sizes="(min-width: 1024px) 320px, 58vw" className="object-cover transition-transform duration-700 ease-out hover:scale-105" />
            </motion.div>
            {/* Front photo, bottom-left, overlapping */}
            <motion.div
                className="absolute bottom-0 left-0 h-[66%] w-[66%] overflow-hidden rounded-xl border-4 border-white shadow-[0_10px_34px_rgba(0,0,0,0.12)]"
                initial={{ opacity: 0, x: -40, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.9, ease, delay: 0.15 }}
            >
                <Image src={photos.team.src} alt={photos.team.alt} fill sizes="(min-width: 1024px) 370px, 66vw" className="object-cover transition-transform duration-700 ease-out hover:scale-105" />
            </motion.div>

            <FloatCard
                className="top-[4%] left-0"
                icon={<BriefcaseIcon weight="fill" className="size-3.5" />}
                iconClass="bg-[#E1EEFF] text-[#2F74D0]"
                value={roles.length}
                label="Open internships"
                bar="bg-[#2F74D0]"
                delay={0.55}
                floatOffset={0}
            />
            <FloatCard
                className="right-[2%] bottom-[8%]"
                icon={<GlobeHemisphereWestIcon weight="fill" className="size-3.5" />}
                iconClass="bg-[#FFE6DA] text-[#E0652B]"
                value={100}
                suffix="%"
                label={`${WORK_MODE} roles`}
                bar="bg-[#A78BFA]"
                delay={0.75}
                floatOffset={1.6}
            />
        </div>
    )
}

function FloatCard({
    className,
    icon,
    iconClass,
    value,
    suffix = "",
    label,
    bar,
    delay,
    floatOffset,
}: {
    className: string
    icon: ReactNode
    iconClass: string
    value: number
    suffix?: string
    label: string
    bar: string
    delay: number
    /** Phase offset so the two cards don't bob in sync. */
    floatOffset: number
}) {
    return (
        // Outer: pop-in on scroll. Inner: slow, gentle float loop.
        <motion.div
            className={`absolute z-10 w-[36%] min-w-[124px] max-w-[190px] ${className}`}
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewport}
            transition={{ type: "spring", stiffness: 220, damping: 18, delay }}
        >
            <motion.div
                className="rounded-lg bg-white p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] sm:p-3.5"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: delay + 0.8 + floatOffset }}
            >
                <div className="flex items-center justify-between">
                    <span aria-hidden className={`grid size-6 place-items-center rounded-md ${iconClass}`}>
                        {icon}
                    </span>
                    <DotsThreeIcon aria-hidden className="size-4 text-[#616161]" />
                </div>
                <p className="mt-2 text-lg font-medium leading-none tracking-tight text-[#171717] sm:mt-3 sm:text-2xl">
                    <CountUp to={value} delay={delay} />
                    {suffix}
                </p>
                <p className="mt-1 text-[10px] text-[#616161] sm:text-[11px]">{label}</p>
                <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-[#EFEFEF]">
                    <motion.span
                        className={`block h-full origin-left rounded-full ${bar}`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={viewport}
                        transition={{ duration: 1.2, ease, delay: delay + 0.2 }}
                    />
                </span>
            </motion.div>
        </motion.div>
    )
}

/** Counts up from 0 to `to` once in view (shows the final value straight away for Reduce Motion). */
function CountUp({ to, delay }: { to: number; delay: number }) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, viewport)
    const reduce = useReducedMotion()
    const [shown, setShown] = useState(to)

    useEffect(() => {
        if (!inView || reduce) return
        const controls = animate(0, to, {
            duration: 1.2,
            delay,
            ease: "easeOut",
            onUpdate: (latest) => setShown(Math.round(latest)),
        })
        return () => controls.stop()
    }, [inView, reduce, to, delay])

    return <span ref={ref}>{shown}</span>
}
