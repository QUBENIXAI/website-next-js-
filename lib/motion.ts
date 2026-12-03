/** Shared Motion (Framer Motion) timing tokens for Qubenix. */

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export const SPRING_SNAPPY = {
    type: "spring" as const,
    stiffness: 380,
    damping: 32,
}

export const SPRING_GENTLE = {
    type: "spring" as const,
    stiffness: 260,
    damping: 28,
}

export const VIEWPORT_ONCE = {
    once: true,
    amount: 0.2,
} as const
