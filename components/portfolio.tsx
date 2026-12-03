"use client"

import { motion } from 'motion/react'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import Image from 'next/image'
import PortfolioFanHero from './portfolio-fan-hero'
import { SectionHighlight } from './section-heading'


type Product = {
    image: string
    // controls the frame's aspect ratio so the artwork is never cropped
    className: string
    // show the tinted backdrop through transparent artwork
    backdrop?: boolean
    // per-product gradient, matched to the artwork's palette
    gradient?: string
    // inset the artwork on the gradient so it reads as a framed screenshot
    imageInset?: boolean
    title: string
    highlight: string
    description: string
    status: string
    productLink: string
}

const Products: Product[] = [
    {
        image: "/AIHR.webp",
        // 2000 × 1333 (transparent mockup, resized from the 25146 × 16764 source)
        className: "aspect-[3/2]",
        backdrop: true,
        gradient: "radial-gradient(120% 120% at 0% 0%, #f3ebff 0%, #e7dcfc 45%, #c8c5f5 100%)",
        title: "Qubenix AI HR",
        highlight: "Qubenix AI",
        description:
            "A human resource management platform designed to organise employee records, streamline HR workflows, manage attendance, and simplify everyday people operations.",
        status: "Planned",
        productLink: "",
    },
    {
        image: "/Finance.png",
        // 1024 × 696
        className: "aspect-[128/87]",
        gradient: "radial-gradient(120% 120% at 100% 0%, #e8f1ff 0%, #dde6fb 45%, #bccbf2 100%)",
        imageInset: true,
        title: "Qubenix AI Finance",
        highlight: "Qubenix AI",
        description:
            "A financial management platform designed to bring invoices, expenses, payments, cash flow, and financial reporting into one organised workspace with AI-assisted insights.",
        status: "Planned",
        productLink: "",
    },
    {
        image: "/QubenixCompliance.png",
        // 3762 × 3762
        className: "aspect-square",
        gradient: "radial-gradient(120% 120% at 0% 100%, #e2f4ff 0%, #cfe5ff 45%, #a9c2f2 100%)",
        imageInset: true,
        title: "Qubenix AI Compliance",
        highlight: "Qubenix AI",
        description:
            "A compliance management solution designed to organise regulatory obligations, important documents, deadlines, and internal follow-ups through a centralised workspace.",
        status: "Planned",
        productLink: "",
    },
    {
        image: "/AIEmployee.png",
        // 6705 × 3432
        className: "aspect-[6705/3432]",
        title: "Qubenix AI Employee",
        highlight: "Qubenix AI",
        description:
            "An AI workforce platform featuring specialised digital assistants for customer support, sales, research, HR, and operations, helping businesses automate repetitive tasks.",
        status: "Planned",
        productLink: "",
    },
    {
        image: "/QMAC.webp",
        // 2000 × 1279 (transparent mockup, resized from the 19155 × 12252 source)
        className: "aspect-[2000/1279]",
        backdrop: true,
        title: "QMAC",
        highlight: "QMAC",
        description:
            "A lightweight native macOS productivity utility designed to make everyday keyboard actions and desktop workflows more accessible through a simple menu bar experience.",
        status: "In Development",
        productLink: "",
    },
    {
        image: "/Brain.png",
        // 5643 × 5646
        className: "aspect-square",
        gradient: "radial-gradient(120% 120% at 100% 100%, #f4ebff 0%, #e9dffb 45%, #cec6f3 100%)",
        imageInset: true,
        title: "Qubenix AI Brain",
        highlight: "Qubenix AI",
        description:
            "An intelligent AI orchestration layer envisioned to connect business knowledge, AI models, specialised agents, and external tools into coordinated workflows.",
        status: "Concept",
        productLink: "",
    },
]

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number]

export default function Portfolio() {
    return (
        <div className="flex w-full flex-col">
            <PortfolioFanHero />
            <div className="flex w-full flex-col gap-16 sm:gap-20">
                <ProductShowCase />
                <MoreProductsDivider />
            </div>
        </div>
    )
}

const MoreProductsDivider = () => {
    return (
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 sm:gap-6">
            <span aria-hidden className="h-px flex-1 bg-black/10" />
            <p className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-[#616161] sm:text-xs sm:tracking-[0.18em]">
                More products in the making
            </p>
            <span aria-hidden className="h-px flex-1 bg-black/10" />
        </div>
    )
}

const productSkins = [
    "radial-gradient(120% 120% at 0% 0%, #e6d6c8 0%, #dcd3ea 45%, #b9c9ea 100%)",
    "radial-gradient(120% 120% at 100% 0%, #d9e7f7 0%, #cfdcf4 45%, #bcc6ee 100%)",
    "radial-gradient(120% 120% at 0% 100%, #e4e7f8 0%, #d7ddf3 45%, #c2cdf0 100%)",
    "radial-gradient(120% 120% at 100% 100%, #dcecdf 0%, #d3e3f2 45%, #c0c9ef 100%)",
    "radial-gradient(120% 120% at 0% 0%, #f4e7d6 0%, #e6dcf2 45%, #c3c9ef 100%)",
    "radial-gradient(120% 120% at 100% 0%, #f0dcdf 0%, #e2d8f2 45%, #c0c9ee 100%)",
]

const ProductShowCase = () => {
    return (
        <section id="products" className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:gap-10">
            <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-[#616161] sm:text-sm sm:tracking-[0.18em]">
                Side Products we have been building
            </h2>

            <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
                {Products.map((product, index) => (
                    <ProductRow key={product.title} product={product} index={index} />
                ))}
            </div>
        </section>
    )
}

const ProductRow = ({ product, index }: { product: Product; index: number }) => {
    const flip = index % 2 === 1
    const number = String(index + 1).padStart(2, "0")
    const remainder = product.title.replace(product.highlight, "").trim()
    const wordmark = product.title.split(" ")[0]
    const skin = productSkins[index % productSkins.length]

    return (
        <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease }}
            className="group grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16"
        >
            <div className={`flex flex-col items-start ${flip ? "md:order-2" : "md:order-1"}`}>
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.16em] sm:text-xs">
                    <span className="text-[#2F1BB1]">/ {number}</span>
                    <span aria-hidden className="h-px w-5 bg-black/15" />
                    <span className="text-[#616161]">{product.status}</span>
                </div>

                <h3 className="mt-3 max-w-md text-2xl font-medium leading-[1.25] tracking-tight text-black sm:text-3xl lg:text-4xl">
                    <SectionHighlight>{product.highlight}</SectionHighlight>
                    {remainder && <> {remainder}</>}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-[#616161] sm:text-base sm:leading-7">
                    {product.description}
                </p>

                <ProductLink product={product} />
            </div>

            <div
                className={`relative w-full overflow-hidden rounded-2xl bg-[#f3ebff] ring-1 ring-black/5 ${product.className} ${
                    flip ? "md:order-1" : "md:order-2"
                }`}
                style={{
                    background: "radial-gradient(120% 120% at 0% 0%, #f3ebff 0%, #e7dcfc 45%, #c8c5f5 100%)",
                }}
            >
                <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <div className={`relative h-full w-full overflow-hidden ${product.imageInset ? "p-3 sm:p-4" : ""}`}>
                        <div className={`relative h-full w-full overflow-hidden ${product.imageInset ? "rounded-lg sm:rounded-xl" : ""}`}>
                            {product.image ? (
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    priority={index < 2}
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            ) : (
                                <>
                                    <div className="absolute inset-0 flex items-center justify-center px-6">
                                        <span className="whitespace-nowrap text-[clamp(2rem,7vw,3.75rem)] font-semibold leading-none tracking-tight text-black/10">
                                            {wordmark}
                                        </span>
                                    </div>
                                    <div
                                        aria-hidden
                                        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/60 blur-3xl"
                                    />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.article>
    )
}

const ProductLink = ({ product }: { product: Product }) => {
    const className =
        "mt-6 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-medium text-black transition-colors duration-300"

    if (!product.productLink) {
        return (
            <span className="mt-6 inline-flex items-center rounded-full border border-black/10 bg-[#F8F8F8] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#616161]">
                Coming Soon
            </span>
        )
    }

    return (
        <a
            href={product.productLink}
            target="_blank"
            rel="noreferrer"
            className={`${className} hover:border-black hover:bg-black hover:text-white`}
        >
            Learn More
            <ArrowUpRightIcon className="h-3.5 w-3.5" weight="bold" />
        </a>
    )
}
