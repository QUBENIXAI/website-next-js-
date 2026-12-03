"use client"

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react"
import { useEffect, useRef, useState, type ReactNode } from "react"

/**
 * Mobile horizontal snap-carousel with accessible pagination dots and prev/next
 * controls (`md:hidden`), leaving desktop layouts untouched.
 */
export function MobileCarousel({
    items,
    label,
    desktopClassName = "",
}: {
    items: ReactNode[]
    label: string
    desktopClassName?: string
}) {
    const trackRef = useRef<HTMLDivElement | null>(null)
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const el = trackRef.current
        if (!el) return

        const onScroll = () => {
            const firstChild = el.firstElementChild as HTMLElement | null
            if (!firstChild) return
            const step = firstChild.offsetWidth + 32 // gap-8 = 32px
            if (step <= 0) return
            const idx = Math.round(el.scrollLeft / step)
            setActiveIndex(Math.max(0, Math.min(items.length - 1, idx)))
        }

        el.addEventListener("scroll", onScroll, { passive: true })
        return () => el.removeEventListener("scroll", onScroll)
    }, [items.length])

    const scrollTo = (index: number) => {
        const el = trackRef.current
        if (!el) return
        const target = Math.max(0, Math.min(items.length - 1, index))
        const firstChild = el.firstElementChild as HTMLElement | null
        if (!firstChild) return
        const step = firstChild.offsetWidth + 32
        el.scrollTo({ left: target * step, behavior: "smooth" })
        setActiveIndex(target)
    }

    return (
        <>
            <div className="w-full md:hidden">
                <div
                    ref={trackRef}
                    role="region"
                    aria-label={label}
                    className="-mx-4 carousel-inset mt-8 flex w-[calc(100%+2rem)] snap-x snap-mandatory gap-8 overflow-x-auto overscroll-x-contain scroll-smooth [-webkit-overflow-scrolling:touch] [scrollbar-width:none] sm:-mx-6 sm:mt-10 sm:w-[calc(100%+3rem)] [&::-webkit-scrollbar]:hidden"
                >
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="w-[calc(100%-3.25rem)] shrink-0 snap-start [&>div]:w-full [&>div]:max-w-none"
                        >
                            {item}
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => scrollTo(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        aria-label={`Previous ${label} card`}
                        className="grid size-7 place-items-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-opacity disabled:opacity-35"
                    >
                        <CaretLeftIcon weight="bold" className="size-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                        {items.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                aria-current={activeIndex === index ? "true" : undefined}
                                aria-label={`Go to slide ${index + 1}`}
                                onClick={() => scrollTo(index)}
                                className={`h-1.5 rounded-full transition-all ${
                                    activeIndex === index ? "w-5 bg-[#3C32A3]" : "w-1.5 bg-neutral-300"
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => scrollTo(activeIndex + 1)}
                        disabled={activeIndex === items.length - 1}
                        aria-label={`Next ${label} card`}
                        className="grid size-7 place-items-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-opacity disabled:opacity-35"
                    >
                        <CaretRightIcon weight="bold" className="size-3.5" />
                    </button>
                </div>
            </div>

            {desktopClassName ? (
                <div className={desktopClassName}>{items}</div>
            ) : null}
        </>
    )
}
