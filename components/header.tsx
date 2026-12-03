"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDownIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { CalendarDotIcon } from "@phosphor-icons/react";
import { AnimatePresence, LayoutGroup, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import LogoDoodle from "./logo-doodle";

const Links = {
    Products: "/products",
    Industry: "/industries",
    Partners: "/partners",
    Resources: "/blog",
    OurTeam: "/our-team",
    careers: "/careers",
}

const labels: Record<keyof typeof Links, string> = {
    Products: "Portfolio",
    Industry: "Industries",
    Partners: "Partners",
    Resources: "Resources",
    OurTeam: "Our Team",
    careers: "Careers",
}

const RESOURCE_ITEMS = [
    {
        label: "Blogs",
        description: "AI automation, agents & software insights",
        href: "/blog",
    },
    {
        label: "AI Prompts",
        description: "Production-ready prompts for workflows & agents",
        href: "/prompts",
    },
]

const hoverSpring = { type: "spring" as const, stiffness: 380, damping: 32 }

export default function Header() {
    const pathname = usePathname();
    const [hoveredLink, setHoveredLink] = useState<keyof typeof Links | null>(null);
    const [resourcesOpen, setResourcesOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const currentLink =
        pathname === "/blog" || pathname === "/prompts"
            ? "Resources"
            : (Object.keys(Links) as (keyof typeof Links)[]).find(
                  (name) => pathname === Links[name]
              ) ?? null;
    const highlighted = hoveredLink ?? currentLink;
    const blogIndex = pathname === "/blog"
    const { scrollY } = useScroll();
    const backdropOpacity = useTransform(scrollY, [0, 72], [0, 1]);
    useEffect(() => {
        setMenuOpen(false)
        setResourcesOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!menuOpen) return
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false)
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        window.addEventListener("keydown", onKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", onKeyDown)
        }
    }, [menuOpen])
    if (pathname.startsWith("/blog/") || pathname.startsWith("/legal")) return null
    return (
        <header
            className={`pointer-events-none sticky top-4 z-40 flex w-full flex-col items-center px-3 transition-opacity duration-200 in-data-[team-pop=open]:invisible in-data-[team-pop=open]:opacity-0 sm:px-5 ${blogIndex
                ? "bg-[#f4f4f4] before:pointer-events-none before:absolute before:inset-x-0 before:-top-4 before:h-4 before:bg-[#f4f4f4]"
                : ""
                }`}
        >
            <div className="pointer-events-auto relative z-50 grid w-full max-w-5xl grid-cols-[1fr_auto] items-center px-3 py-2 sm:px-4 lg:grid-cols-[1fr_auto_1fr]">
                <motion.span
                    aria-hidden
                    style={{ opacity: backdropOpacity }}
                    className={`pointer-events-none absolute inset-0 -z-10 rounded-lg border border-black/10 backdrop-blur-[20px] ${
                        blogIndex ? "bg-[#f4f4f4]/92" : "bg-[#f8f8f8]/82"
                    }`}
                />
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <HeaderLogo />
                </Link>

                {/* Desktop Navigation */}
                <LayoutGroup>
                    <nav
                        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
                        onMouseLeave={() => {
                            setHoveredLink(null)
                            setResourcesOpen(false)
                        }}
                    >
                        {Object.entries(Links).map(([key, value]) => {
                            const name = key as keyof typeof Links
                            const active = highlighted === name

                            if (name === "Resources") {
                                return (
                                    <div
                                        key={key}
                                        className="relative"
                                        onMouseEnter={() => {
                                            setHoveredLink("Resources")
                                            setResourcesOpen(true)
                                        }}
                                        onMouseLeave={() => setResourcesOpen(false)}
                                    >
                                        <button
                                            type="button"
                                            aria-expanded={resourcesOpen}
                                            aria-haspopup="menu"
                                            onClick={() => setResourcesOpen((open) => !open)}
                                            className="relative inline-flex items-center gap-1 whitespace-nowrap px-4 py-2.5 text-xs font-medium sm:text-sm"
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="nav-hover"
                                                    className="pointer-events-none absolute inset-0 border border-dashed border-[#8063D8]"
                                                    transition={hoverSpring}
                                                >
                                                    <span className="absolute -top-1 -left-1 size-2 bg-[#8063D8]" />
                                                    <span className="absolute -top-1 -right-1 size-2 bg-[#8063D8]" />
                                                    <span className="absolute -bottom-1 -left-1 size-2 bg-[#8063D8]" />
                                                    <span className="absolute -right-1 -bottom-1 size-2 bg-[#8063D8]" />
                                                </motion.span>
                                            )}

                                            <motion.span
                                                className="relative inline-flex items-center gap-1"
                                                animate={{
                                                    color: active ? "#8063D8" : "#171717",
                                                }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {labels[name]}
                                                <CaretDownIcon
                                                    weight="bold"
                                                    className={`size-3 transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
                                                />
                                            </motion.span>
                                        </button>

                                        <AnimatePresence>
                                            {resourcesOpen ? (
                                                <motion.div
                                                    role="menu"
                                                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                                                    transition={{ duration: 0.16 }}
                                                    className="absolute top-full left-1/2 z-50 mt-2 w-64 -translate-x-1/2 rounded-xl border border-[#E5E5E5] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(16,12,36,0.18)]"
                                                >
                                                    {RESOURCE_ITEMS.map((item) => {
                                                        const isItemActive = pathname === item.href
                                                        return (
                                                            <Link
                                                                key={item.href}
                                                                href={item.href}
                                                                role="menuitem"
                                                                onClick={() => setResourcesOpen(false)}
                                                                className={`block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F1EFFA] ${
                                                                    isItemActive ? "bg-[#F1EFFA]" : ""
                                                                }`}
                                                            >
                                                                <span
                                                                    className={`block text-xs font-semibold sm:text-sm ${
                                                                        isItemActive ? "text-[#3C32A3]" : "text-[#171717]"
                                                                    }`}
                                                                >
                                                                    {item.label}
                                                                </span>
                                                                <span className="mt-0.5 block text-[11px] leading-4 text-[#616161]">
                                                                    {item.description}
                                                                </span>
                                                            </Link>
                                                        )
                                                    })}
                                                </motion.div>
                                            ) : null}
                                        </AnimatePresence>
                                    </div>
                                )
                            }

                            return (
                                <Link
                                    href={value}
                                    key={key}
                                    aria-current={
                                        currentLink === name ? "page" : undefined
                                    }
                                    className="relative whitespace-nowrap px-4 py-2.5 text-xs font-medium sm:text-sm"
                                    onMouseEnter={() => setHoveredLink(name)}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="nav-hover"
                                            className="pointer-events-none absolute inset-0 border border-dashed border-[#8063D8]"
                                            transition={hoverSpring}
                                        >
                                            <span className="absolute -top-1 -left-1 size-2 bg-[#8063D8]" />
                                            <span className="absolute -top-1 -right-1 size-2 bg-[#8063D8]" />
                                            <span className="absolute -bottom-1 -left-1 size-2 bg-[#8063D8]" />
                                            <span className="absolute -right-1 -bottom-1 size-2 bg-[#8063D8]" />
                                        </motion.span>
                                    )}

                                    <motion.span
                                        className="relative"
                                        animate={{
                                            color: active ? "#8063D8" : "#171717",
                                        }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {labels[name]}
                                    </motion.span>
                                </Link>
                            )
                        })}
                    </nav>
                </LayoutGroup>

                {/* Right Actions */}
                <div className="flex items-center justify-end gap-2 md:col-start-3">

                    {/* Desktop CTA */}
                    <div className="hidden lg:block">
                        <button
                            type="button"
                            onClick={() =>
                                window.open(
                                    "https://calendly.com/qubenix-info/30min",
                                    "_blank",
                                    "noopener,noreferrer"
                                )
                            }
                            className="rounded-md p-0.5 text-white"
                        >
                            <span className="flex items-center justify-center gap-1.5 rounded-sm border border-neutral-300 bg-white px-3 py-2 sm:gap-2 sm:px-4 sm:py-3">
                                <span className="text-xs font-medium text-black sm:text-sm">
                                    Schedule a Call
                                </span>

                                <span className="flex [&_svg]:size-3.5 sm:[&_svg]:size-4">
                                    <CalendarDotIcon color="black" />
                                </span>
                            </span>
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        className="inline-flex size-9 items-center justify-center text-[#171717] lg:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? (
                            <XIcon size={22} />
                        ) : (
                            <ListIcon size={22} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            key="mobile-nav-backdrop"
                            aria-hidden
                            className="pointer-events-auto fixed inset-0 z-30 bg-neutral-950/20 backdrop-blur-md lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            onClick={() => setMenuOpen(false)}
                        />

                        <motion.nav
                            key="mobile-nav"
                            id="mobile-nav"
                            className="pointer-events-auto fixed top-20 right-3 bottom-4 z-40 flex w-[calc(100vw-1.5rem)] max-w-xs flex-col overflow-y-auto border border-black/10 bg-background/95 p-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:right-5 sm:w-[calc(100vw-2.5rem)] lg:hidden"
                            initial={{ x: "110%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "110%" }}
                            transition={{ type: "spring", stiffness: 320, damping: 34 }}
                        >
                            {Object.entries(Links).map(([key, value]) => {
                                const name = key as keyof typeof Links
                                const active = currentLink === name

                                if (name === "Resources") {
                                    return (
                                        <div key={key} className="px-3 py-2">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-[#616161]">
                                                Resources
                                            </p>
                                            <div className="mt-1.5 flex flex-col border-l border-[#E5E5E5] pl-3">
                                                {RESOURCE_ITEMS.map((item) => (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        aria-current={pathname === item.href ? "page" : undefined}
                                                        className={`py-2 text-sm font-medium ${
                                                            pathname === item.href ? "text-[#8063D8]" : "text-[#171717]"
                                                        }`}
                                                        onClick={() => setMenuOpen(false)}
                                                    >
                                                        {item.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )
                                }

                                return (
                                    <Link
                                        href={value}
                                        key={key}
                                        aria-current={active ? "page" : undefined}
                                        className={`px-3 py-2.5 text-sm font-medium ${active
                                            ? "text-[#8063D8]"
                                            : "text-[#171717]"
                                            }`}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {labels[name]}
                                    </Link>
                                )
                            })}

                            {/* Mobile CTA */}
                            <div className="px-2 pt-2 pb-1">
                                <a
                                    href="https://calendly.com/qubenix-info/30min"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMenuOpen(false)}
                                    className="block w-full rounded-md p-0.5 text-white"
                                >
                                    <span className="flex items-center justify-center gap-1.5 rounded-xl bg-[#3C32A3] px-3 py-2.5 shadow-[0_8px_20px_-6px_rgba(60,50,163,0.45)] transition-colors hover:bg-[#2F2685] sm:gap-2 sm:px-4 sm:py-3">
                                        <span className="text-xs font-medium sm:text-sm">
                                            Schedule a Call
                                        </span>

                                        <span className="flex [&_svg]:size-3.5 sm:[&_svg]:size-4">
                                            <CalendarDotIcon />
                                        </span>
                                    </span>
                                </a>
                            </div>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </header>
    )
}

export const HeaderLogo = () => {
    return (
        <div className="flex items-center gap-2">
            {/* Seasonal doodle (components/logo-doodle): decorative overlays only —
                the logo image itself is unchanged. Remove <LogoDoodle /> after the holidays. */}
            <span className="group/logo relative inline-block shrink-0">
            <Image
  src="/Header.png"
  alt="Qubenix"
  width={6510}
  height={1701}
  sizes="160px"
  priority
  style={{ width: "auto" }}
  className="h-7 shrink-0 object-contain sm:h-8 md:h-7 lg:h-9"
/>
                <LogoDoodle />
            </span>
            {/* <h1 className="font-sans text-lg font-semibold sm:text-xl text-[#2F1BB1]">
                QUBENIX
            </h1> */}
        </div>
    )
}
