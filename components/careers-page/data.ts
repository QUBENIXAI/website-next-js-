/**
 * Careers page content. Everything shown on /careers comes from here so the
 * roles, apply link and confirmed facts stay in one place.
 *
 * Only confirmed facts belong in this file. Anything not confirmed (e.g. the
 * internship duration) stays `null` and the UI renders an honest fallback.
 */

/**
 * The existing application flow (Google Form). All roles share it; the form
 * itself asks which role the candidate is applying for.
 */
export const APPLY_URL = "https://forms.gle/Ly42TBuUJ3ybbnFc9"

/** Confirmed work mode — every open role is remote. */
export const WORK_MODE = "Remote"

/**
 * Internship duration. Not confirmed anywhere on the site yet, so it is left
 * `null`; set it (e.g. "3 months") once confirmed and every card updates.
 */
export const INTERNSHIP_DURATION: string | null = null

export const durationLabel = INTERNSHIP_DURATION ?? "Duration shared at interview"
/** Compact form for the small card meta grid. */
export const durationShort = INTERNSHIP_DURATION ?? "Duration TBC"

export type RoleIcon = "automation" | "code" | "research" | "social" | "backend" | "qa"

export interface Role {
    slug: string
    title: string
    category: string
    /** Fits the compact meta row on the category cards. */
    categoryShort: string
    department: string
    icon: RoleIcon
    /** Pastel tile + icon colour, as in the reference cards. */
    tint: { bg: string; fg: string }
    focus: string
    description: string
    tags: string[]
    responsibilities: string[]
    skills: string[]
    applyUrl: string
}

/**
 * Open internships — same six roles, in the same order, as the role options on
 * the application form.
 */
export const roles: Role[] = [
    {
        slug: "ai-automation-engineer-intern",
        title: "AI Automation Engineer Intern",
        category: "AI & Automation",
        categoryShort: "AI & Automation",
        department: "Engineering",
        icon: "automation",
        tint: { bg: "#FFF4D6", fg: "#C98A00" },
        focus: "n8n, APIs, workflow automation, AI agents and integrations.",
        description:
            "Build intelligent automation systems and AI-powered workflows for real-world business problems.",
        tags: ["n8n", "APIs & Webhooks", "Workflow Automation", "AI Agents", "Integrations"],
        responsibilities: [
            "Identify opportunities to automate repetitive tasks.",
            "Design and implement automation workflows.",
            "Work with APIs, webhooks, and business applications.",
            "Explore tools such as n8n and AI automation platforms.",
            "Test workflows and document their behaviour.",
        ],
        skills: [
            "Logical thinking and problem-solving",
            "Understanding of APIs and webhooks",
            "Familiarity with automation tools",
            "Basic programming knowledge",
            "Interest in AI agents and workflow automation",
        ],
        applyUrl: APPLY_URL,
    },
    {
        slug: "full-stack-developer-intern",
        title: "Full Stack Developer Intern",
        category: "Software Development",
        categoryShort: "Software Dev",
        department: "Engineering",
        icon: "code",
        tint: { bg: "#F6E3FB", fg: "#B04AD0" },
        focus: "Frontend, backend, APIs and databases.",
        description:
            "Develop modern web applications, integrate APIs, and contribute to production-level software projects.",
        tags: ["Frontend", "Backend", "APIs", "Databases", "TypeScript", "Git"],
        responsibilities: [
            "Develop responsive user interfaces.",
            "Implement application features.",
            "Work with APIs and backend services.",
            "Debug and test application behaviour.",
            "Maintain code quality and documentation.",
        ],
        skills: [
            "HTML, CSS, and JavaScript or TypeScript",
            "Familiarity with React or a comparable frontend framework",
            "Understanding of APIs and backend fundamentals",
            "Familiarity with Git",
            "Interest in databases and software architecture",
        ],
        applyUrl: APPLY_URL,
    },
    {
        slug: "growth-marketing-intern",
        title: "Growth & Marketing Intern",
        category: "Growth & Marketing",
        categoryShort: "Growth & Marketing",
        department: "Marketing",
        icon: "social",
        tint: { bg: "#FFE6DA", fg: "#E0652B" },
        focus: "Social media, content planning, creative campaigns, SEO and community growth.",
        description:
            "Grow Qubenix's digital presence through social media, content strategy, campaigns and community building.",
        tags: ["Social Media", "Content Strategy", "Campaigns", "SEO Basics", "Community Growth"],
        responsibilities: [
            "Plan and maintain the social media content calendar.",
            "Create posts, captions, and short-form video concepts.",
            "Develop creative campaigns around Qubenix products and ideas.",
            "Support website content and basic SEO improvements.",
            "Engage with and help grow our online community.",
            "Review content performance when analytics are available.",
        ],
        skills: [
            "Strong writing and communication",
            "Understanding of social media platforms",
            "Creative thinking and storytelling",
            "Familiarity with design, video or analytics tools",
            "Interest in technology and AI",
        ],
        applyUrl: APPLY_URL,
    },
    {
        slug: "research-operations-intern",
        title: "Research & Operations Intern",
        category: "Research & Operations",
        categoryShort: "Research & Ops",
        department: "Research & Operations",
        icon: "research",
        tint: { bg: "#E1EEFF", fg: "#2F74D0" },
        focus: "AI research, emerging technologies, prototyping, project coordination and documentation.",
        description:
            "Research emerging AI tools and help the team plan, coordinate and document projects so work runs smoothly.",
        tags: ["AI Research", "Prototyping", "Project Coordination", "Documentation", "Process Improvement"],
        responsibilities: [
            "Research relevant AI models, tools and techniques.",
            "Evaluate tools and APIs, and document their limitations.",
            "Help prototype AI-powered features.",
            "Track project tasks, progress and follow-ups.",
            "Maintain documentation and identify operational bottlenecks.",
        ],
        skills: [
            "Strong analytical and research skills",
            "Interest in machine learning and generative AI",
            "Organisation and time management",
            "Clear written communication",
            "Familiarity with Python or project management tools is a plus",
        ],
        applyUrl: APPLY_URL,
    },
    {
        slug: "backend-developer-intern",
        title: "Backend Developer Intern",
        category: "Backend Development",
        categoryShort: "Backend Dev",
        department: "Engineering",
        icon: "backend",
        tint: { bg: "#DDF5EC", fg: "#138A61" },
        focus: "Server-side logic, REST APIs, databases, authentication and integrations.",
        description:
            "Build and maintain the APIs, databases and server-side services that power Qubenix applications.",
        tags: ["Node.js / Python", "REST APIs", "Databases & SQL", "Authentication", "Git"],
        responsibilities: [
            "Design and build REST APIs and backend services.",
            "Model data and write efficient database queries.",
            "Integrate third-party services and webhooks.",
            "Handle authentication, validation and error handling.",
            "Write tests and document endpoints.",
        ],
        skills: [
            "Familiarity with Node.js, Python or a similar backend language",
            "Understanding of REST APIs and HTTP",
            "Basic SQL and database design",
            "Familiarity with Git",
            "Interest in scalable, secure system design",
        ],
        applyUrl: APPLY_URL,
    },
    {
        slug: "qa-testing-engineer-intern",
        title: "QA & Testing Engineer Intern",
        category: "Quality Assurance",
        categoryShort: "QA & Testing",
        department: "Quality Assurance",
        icon: "qa",
        tint: { bg: "#FFE4EC", fg: "#D6336C" },
        focus: "Manual and automated testing, test cases, bug reporting and regression checks.",
        description:
            "Test Qubenix websites, apps and automations to catch bugs early and help ship reliable software.",
        tags: ["Manual Testing", "Test Cases", "Bug Reporting", "Automated Testing", "Regression Testing"],
        responsibilities: [
            "Write and run test cases for new features.",
            "Find, reproduce and clearly report bugs.",
            "Run regression checks before releases.",
            "Help build automated tests where useful.",
            "Verify fixes and document testing results.",
        ],
        skills: [
            "Attention to detail and a curious mindset",
            "Understanding of how web applications work",
            "Clear written communication for bug reports",
            "Familiarity with testing tools is a plus",
            "Basic programming knowledge is a plus",
        ],
        applyUrl: APPLY_URL,
    },
]

/** Unsplash photos (Unsplash License — free for commercial use). */
export const photos = {
    developer: {
        src: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=900&q=80",
        alt: "Developer working with code on multiple monitors in a bright office",
    },
    team: {
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
        alt: "Young team collaborating on laptops around a shared table",
    },
    collaborate: {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        alt: "Two colleagues reviewing work together at a computer",
    },
} as const
