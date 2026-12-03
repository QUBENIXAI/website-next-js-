"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/*
 * Cinematic "curtain reveal" footer.
 *
 * Adapted from the motion-footer component: content is passed in as props
 * (so pages supply their own brand, links and copy), colours use the Qubenix
 * brand purples instead of the theme's neutral primary/secondary, it keeps the
 * site's own font, and every animation is switched off for visitors who
 * prefer reduced motion.
 */

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  -webkit-font-smoothing: antialiased;

  --footer-brand: #7164E8;
  --footer-brand-deep: #3F46B5;
  --footer-brand-soft: #A78BFA;

  --pill-bg-1: color-mix(in oklch, var(--foreground) 4%, white);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 1%, white);
  --pill-shadow: color-mix(in oklch, var(--footer-brand-deep) 14%, transparent);
  --pill-highlight: color-mix(in oklch, white 90%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--foreground) 6%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 9%, transparent);

  --pill-bg-1-hover: color-mix(in oklch, var(--footer-brand) 10%, white);
  --pill-bg-2-hover: color-mix(in oklch, var(--footer-brand) 3%, white);
  --pill-border-hover: color-mix(in oklch, var(--footer-brand) 35%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--footer-brand-deep) 25%, transparent);
  --pill-highlight-hover: color-mix(in oklch, white 95%, transparent);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px color-mix(in oklch, var(--footer-brand) 50%, transparent)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px color-mix(in oklch, var(--footer-brand) 80%, transparent)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  display: inline-block;
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-footer-breathe,
  .animate-footer-scroll-marquee,
  .animate-footer-heartbeat {
    animation: none;
  }
}

/* Theme-adaptive Grid Background */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Brand Aurora Glow */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    color-mix(in oklch, var(--footer-brand) 22%, transparent) 0%,
    color-mix(in oklch, var(--footer-brand-soft) 16%, transparent) 40%,
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow:
      0 10px 30px -12px var(--pill-shadow),
      inset 0 1px 1px var(--pill-highlight),
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: background 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow:
      0 20px 40px -12px var(--pill-shadow-hover),
      inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--foreground);
}

/* Primary call-to-action pill: same gradient as the site's buttons */
.footer-cta-pill {
  background: linear-gradient(180deg, var(--footer-brand) 0%, var(--footer-brand-deep) 100%);
  border: 1px solid white;
  color: white;
  box-shadow: 0 10px 8px -2px rgba(0, 0, 0, 0.25), 0 20px 40px -16px color-mix(in oklch, var(--footer-brand-deep) 60%, transparent);
  transition: opacity 0.3s ease, box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-cta-pill:hover {
  box-shadow: 0 14px 10px -2px rgba(0, 0, 0, 0.25), 0 28px 50px -16px color-mix(in oklch, var(--footer-brand-deep) 75%, transparent);
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-size: 26vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--footer-brand-deep) 10%, transparent);
  background: linear-gradient(180deg, color-mix(in oklch, var(--footer-brand-deep) 16%, transparent) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Metallic Text Glow */
.footer-text-glow {
  background: linear-gradient(180deg, var(--foreground) 0%, color-mix(in oklch, var(--foreground) 45%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--footer-brand) 15%, transparent));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
      const element = localRef.current;
      if (!element || prefersReducedMotion()) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    const setRefs = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    return (
      <Component ref={setRefs} className={cn("cursor-pointer", className)} {...props}>
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. TYPES
// -------------------------------------------------------------------------
export interface FooterLink {
  label: string;
  href: string;
  /** Opens in a new tab (external sites, calendars). */
  external?: boolean;
  icon?: React.ReactNode;
}

export interface CinematicFooterProps {
  /** Anchor id, e.g. so a header button can scroll to the footer. */
  id?: string;
  /** Huge outlined word behind everything. */
  giantText: string;
  /** Phrases running across the diagonal marquee. */
  marqueeItems: string[];
  heading: React.ReactNode;
  /** First link is styled as the main brand call-to-action. */
  primaryLinks: FooterLink[];
  secondaryLinks: FooterLink[];
  /** Small text links under the pills (e.g. legal pages). */
  smallLinks?: FooterLink[];
  socials?: FooterLink[];
  copyright: string;
  craftedBy: string;
}

// -------------------------------------------------------------------------
// 4. MAIN COMPONENT
// -------------------------------------------------------------------------
function MarqueeItem({ items }: { items: string[] }) {
  return (
    <div className="flex items-center space-x-12 px-6">
      {items.map((item, index) => (
        <React.Fragment key={item}>
          <span>{item}</span>
          <span aria-hidden className={index % 2 ? "text-[#A78BFA]" : "text-[#7164E8]"}>
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

/** Internal links use Next's client-side navigation; external ones open in a new tab. */
function linkProps(link: FooterLink) {
  return link.external
    ? { as: "a" as const, href: link.href, target: "_blank", rel: "noopener noreferrer" }
    : link.href.startsWith("mailto:") || link.href.startsWith("tel:")
      ? { as: "a" as const, href: link.href }
      : { as: Link, href: link.href };
}

export function CinematicFooter({
  id,
  giantText,
  marqueeItems,
  heading,
  primaryLinks,
  secondaryLinks,
  smallLinks = [],
  socials = [],
  copyright,
  craftedBy,
}: CinematicFooterProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || prefersReducedMotion()) return;

    // React strict mode compatible GSAP context cleanup
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered Content Reveal
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const [cta, ...otherPrimary] = primaryLinks;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/*
        The "Curtain Reveal" Wrapper:
        It sits in standard flow. Because it has clip-path, its contents
        are ONLY visible within its bounding box.
      */}
      <div
        id={id}
        ref={wrapperRef}
        className="relative h-svh min-h-[640px] w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* The actual footer stays fixed to the viewport underneath everything */}
        <footer className="cinematic-footer-wrapper fixed bottom-0 left-0 flex h-svh min-h-[640px] w-full flex-col justify-between overflow-hidden bg-background text-foreground">
          {/* Ambient Light & Grid Background */}
          <div className="footer-aurora animate-footer-breathe pointer-events-none absolute top-1/2 left-1/2 z-0 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[80px]" />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0" />

          {/* Giant background text */}
          <div
            ref={giantTextRef}
            aria-hidden
            className="footer-giant-bg-text pointer-events-none absolute -bottom-[5vh] left-1/2 z-0 -translate-x-1/2 whitespace-nowrap select-none"
          >
            {giantText}
          </div>

          {/* 1. Diagonal Sleek Marquee (Top of footer) */}
          <div
            aria-hidden
            className="absolute top-12 left-0 z-10 w-full -rotate-2 scale-110 overflow-hidden border-y border-border/50 bg-background/60 py-4 shadow-2xl backdrop-blur-md"
          >
            <div className="animate-footer-scroll-marquee flex w-max text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase md:text-sm">
              <MarqueeItem items={marqueeItems} />
              <MarqueeItem items={marqueeItems} />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 mx-auto mt-24 flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6">
            <h2
              ref={headingRef}
              className="footer-text-glow mb-10 text-center text-4xl font-black tracking-tighter sm:text-6xl md:mb-12 md:text-8xl"
            >
              {heading}
            </h2>

            {/* Interactive Magnetic Pills Layout */}
            <div ref={linksRef} className="flex w-full flex-col items-center gap-5 md:gap-6">
              {/* Primary actions */}
              <div className="flex w-full flex-wrap justify-center gap-3 md:gap-4">
                {cta ? (
                  <MagneticButton
                    {...linkProps(cta)}
                    className="footer-cta-pill group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold md:px-10 md:py-5 md:text-base"
                  >
                    {cta.icon ? <span className="flex size-5 md:size-6 [&_svg]:size-full">{cta.icon}</span> : null}
                    {cta.label}
                  </MagneticButton>
                ) : null}
                {otherPrimary.map((link) => (
                  <MagneticButton
                    key={link.label}
                    {...linkProps(link)}
                    className="footer-glass-pill group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-foreground md:px-10 md:py-5 md:text-base"
                  >
                    {link.icon ? (
                      <span className="flex size-5 text-muted-foreground transition-colors group-hover:text-[#7164E8] md:size-6 [&_svg]:size-full">
                        {link.icon}
                      </span>
                    ) : null}
                    {link.label}
                  </MagneticButton>
                ))}
              </div>

              {/* Secondary Text Links */}
              <nav aria-label="Footer" className="mt-1 flex w-full flex-wrap justify-center gap-2 md:gap-3">
                {secondaryLinks.map((link) => (
                  <MagneticButton
                    key={link.label}
                    {...linkProps(link)}
                    className="footer-glass-pill rounded-full px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground md:px-6 md:py-3 md:text-sm"
                  >
                    {link.label}
                  </MagneticButton>
                ))}
              </nav>

              {smallLinks.length > 0 ? (
                <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground md:text-xs">
                  {smallLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="transition-colors hover:text-[#7164E8]">
                      {link.label}
                    </Link>
                  ))}
                </nav>
              ) : null}
            </div>
          </div>

          {/* 3. Bottom Bar / Credits */}
          <div className="relative z-20 flex w-full flex-col items-center justify-between gap-4 px-6 pb-6 md:flex-row md:gap-6 md:px-12 md:pb-8">
            {/* Copyright */}
            <div className="order-3 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase md:order-1 md:text-xs">
              {copyright}
            </div>

            {/* "Made with Love" Badge */}
            <div className="footer-glass-pill order-1 flex cursor-default items-center gap-2 rounded-full px-5 py-2.5 md:order-2 md:px-6 md:py-3">
              <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase md:text-xs">Crafted with</span>
              <span aria-label="love" className="animate-footer-heartbeat text-sm text-[#7164E8] md:text-base">
                ❤
              </span>
              <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase md:text-xs">by</span>
              <span className="ml-1 text-xs font-black tracking-normal text-foreground md:text-sm">{craftedBy}</span>
            </div>

            {/* Socials + back to top */}
            <div className="order-2 flex items-center gap-2 md:order-3">
              {socials.map((social) => (
                <MagneticButton
                  key={social.label}
                  as="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="footer-glass-pill flex size-10 items-center justify-center rounded-full text-muted-foreground hover:text-[#7164E8] md:size-11 [&_svg]:size-4"
                >
                  {social.icon}
                </MagneticButton>
              ))}
              <MagneticButton
                as="button"
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="footer-glass-pill group ml-1 flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground md:size-12"
              >
                <svg className="size-5 transition-transform duration-300 group-hover:-translate-y-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </MagneticButton>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
