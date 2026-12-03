"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"

export default function BlogReveal({ children }: { children: ReactNode }) {
    return (
        <motion.article
            className="w-full px-5 py-8 sm:px-8"
            initial={{ opacity: 0.65, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.article>
    )
}
