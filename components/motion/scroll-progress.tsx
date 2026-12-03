"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"

/**
 * Hairline scroll-progress indicator fixed to the top of the viewport.
 * Animates scaleX on the GPU and hides automatically for reduced-motion users.
 */
export function ScrollProgress() {
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 240,
        damping: 32,
        restDelta: 0.001,
    })

    if (reduce) return null

    return (
        <motion.div
            aria-hidden
            style={{ scaleX }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-[#3C32A3]"
        />
    )
}
