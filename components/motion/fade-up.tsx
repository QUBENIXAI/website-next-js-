"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from "@/lib/motion"

export function FadeUp({
    children,
    delay = 0,
    className = "",
}: {
    children: ReactNode
    delay?: number
    className?: string
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
