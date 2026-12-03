/** Shared constants for the Industries page sections. */

export const CALENDLY = "https://calendly.com/qubenix-info/30min"

export const ease = [0.22, 1, 0.36, 1] as const

const unsplash = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

/** Unsplash photos (Unsplash License — free for commercial use). */
export const photos = {
    hero: { src: unsplash("1486406146926-c627a92ad1ab"), alt: "Glass office towers seen from below against the sky" },
    pill: { src: unsplash("1494412574643-ff11b0a5c1c3", 400), alt: "" },
    impact: { src: unsplash("1565008447742-97f6f38c985c", 900), alt: "A glass tower under construction with cranes" },
    values: { src: unsplash("1581091226825-a6a2a5aee158", 900), alt: "An engineer working at a computer in a technology lab" },
    city: { src: unsplash("1444723121867-7a241cacace9", 2000), alt: "A city lit up at night seen from above" },
}
