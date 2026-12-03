"use client"

import { CheckCircleIcon, FileArrowUpIcon, XIcon } from "@phosphor-icons/react"
import { AnimatePresence, motion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { EASE_OUT_EXPO } from "@/lib/motion"
import { roles, type Role } from "./data"

export default function ApplyModal({
    role,
    onClose,
}: {
    role: Role | null
    onClose: () => void
}) {
    const [selectedSlug, setSelectedSlug] = useState(role?.slug ?? roles[0].slug)
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [portfolioUrl, setPortfolioUrl] = useState("")
    const [coverNote, setCoverNote] = useState("")
    const [resumeFile, setResumeFile] = useState<File | null>(null)
    const [honeypot, setHoneypot] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<{ applicationId: string; resumeUrl: string } | null>(null)

    const fileInputRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (role) {
            setSelectedSlug(role.slug)
            setError(null)
            setSuccess(null)
        }
    }, [role])

    useEffect(() => {
        if (!role) return
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        window.addEventListener("keydown", onKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", onKeyDown)
        }
    }, [role, onClose])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!resumeFile) {
            setError("Please attach your resume (PDF, DOC, or DOCX).")
            return
        }

        setSubmitting(true)
        try {
            const fd = new FormData()
            fd.append("roleSlug", selectedSlug)
            fd.append("fullName", fullName)
            fd.append("email", email)
            fd.append("phone", phone)
            fd.append("portfolioUrl", portfolioUrl)
            fd.append("coverNote", coverNote)
            fd.append("website", honeypot)
            fd.append("resume", resumeFile)

            const res = await fetch("/api/careers/apply", {
                method: "POST",
                body: fd,
            })
            const data = await res.json()
            if (!res.ok) {
                setError(data?.error || "Could not submit your application. Please try again.")
                return
            }

            setSuccess({
                applicationId: data.applicationId,
                resumeUrl: data.resumeUrl,
            })
            setFullName("")
            setEmail("")
            setPhone("")
            setPortfolioUrl("")
            setCoverNote("")
            setResumeFile(null)
        } catch {
            setError("Network error while submitting. Please try again.")
        } finally {
            setSubmitting(false)
        }
    }

    const activeRole = roles.find((r) => r.slug === selectedSlug) ?? role

    return (
        <AnimatePresence>
            {role ? (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="apply-modal-title"
                        initial={{ opacity: 0, y: 16, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-2xl sm:p-7"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3C32A3]">
                                    Internship Application
                                </p>
                                <h2 id="apply-modal-title" className="mt-1 text-xl font-medium tracking-tight text-[#171717] sm:text-2xl">
                                    {activeRole?.title ?? "Apply at Qubenix"}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close application form"
                                className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#E5E5E5] text-[#616161] transition-colors hover:text-[#171717]"
                            >
                                <XIcon weight="bold" className="size-4" />
                            </button>
                        </div>

                        {success ? (
                            <div className="mt-6 rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] p-5 text-center">
                                <div className="mx-auto grid size-11 place-items-center rounded-full bg-[#F1EFFA] text-[#3C32A3]">
                                    <CheckCircleIcon weight="fill" className="size-6" />
                                </div>
                                <h3 className="mt-3 text-lg font-medium text-[#171717]">
                                    Application Submitted
                                </h3>
                                <p className="mt-1.5 text-sm leading-6 text-[#616161]">
                                    Thank you for applying for <span className="font-medium text-[#171717]">{activeRole?.title}</span>.
                                    Your reference ID is{" "}
                                    <span className="font-mono font-semibold text-[#3C32A3]">{success.applicationId}</span>.
                                </p>
                                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                                    <a
                                        href={success.resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#3C32A3]"
                                    >
                                        View Uploaded Resume
                                    </a>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="rounded-lg bg-[#3C32A3] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2F2685]"
                                    >
                                        Done
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
                                {/* Honeypot field (hidden from real users) */}
                                <input
                                    type="text"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    className="hidden"
                                />

                                <div>
                                    <label htmlFor="apply-role" className="block text-xs font-medium text-[#171717]">
                                        Role
                                    </label>
                                    <select
                                        id="apply-role"
                                        value={selectedSlug}
                                        onChange={(e) => setSelectedSlug(e.target.value)}
                                        className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] focus:border-[#3C32A3] focus:outline-none"
                                    >
                                        {roles.map((r) => (
                                            <option key={r.slug} value={r.slug}>
                                                {r.title} ({r.categoryShort})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="apply-name" className="block text-xs font-medium text-[#171717]">
                                            Full Name *
                                        </label>
                                        <input
                                            id="apply-name"
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Aarav Sharma"
                                            className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder:text-[#9a9a9a] focus:border-[#3C32A3] focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="apply-phone" className="block text-xs font-medium text-[#171717]">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="apply-phone"
                                            type="tel"
                                            required
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder:text-[#9a9a9a] focus:border-[#3C32A3] focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="apply-email" className="block text-xs font-medium text-[#171717]">
                                            Email Address *
                                        </label>
                                        <input
                                            id="apply-email"
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder:text-[#9a9a9a] focus:border-[#3C32A3] focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="apply-portfolio" className="block text-xs font-medium text-[#171717]">
                                            Portfolio / GitHub / LinkedIn
                                        </label>
                                        <input
                                            id="apply-portfolio"
                                            type="url"
                                            value={portfolioUrl}
                                            onChange={(e) => setPortfolioUrl(e.target.value)}
                                            placeholder="https://github.com/..."
                                            className="mt-1.5 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder:text-[#9a9a9a] focus:border-[#3C32A3] focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="apply-resume" className="block text-xs font-medium text-[#171717]">
                                        Resume (PDF, DOC, DOCX · Max 5 MB) *
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#D0C9F7] bg-[#F8F8FC] px-4 py-3.5 text-sm text-[#3a3a3a] transition-colors hover:border-[#3C32A3]"
                                    >
                                        <FileArrowUpIcon className="size-5 shrink-0 text-[#3C32A3]" />
                                        <span className="truncate">
                                            {resumeFile ? resumeFile.name : "Choose resume file"}
                                        </span>
                                    </button>
                                    <input
                                        ref={fileInputRef}
                                        id="apply-resume"
                                        type="file"
                                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                        onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                                        className="sr-only"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="apply-note" className="block text-xs font-medium text-[#171717]">
                                        Why Qubenix? / Relevant Projects
                                    </label>
                                    <textarea
                                        id="apply-note"
                                        rows={3}
                                        value={coverNote}
                                        onChange={(e) => setCoverNote(e.target.value)}
                                        placeholder="Briefly share what you've built or why you're excited about this role..."
                                        className="mt-1.5 w-full resize-none rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder:text-[#9a9a9a] focus:border-[#3C32A3] focus:outline-none"
                                    />
                                </div>

                                {error ? (
                                    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                                        {error}
                                    </p>
                                ) : null}

                                <div className="mt-1 flex items-center justify-end gap-2.5">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-[#616161] transition-colors hover:text-[#171717]"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="rounded-lg bg-[#3C32A3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2F2685] disabled:opacity-60"
                                    >
                                        {submitting ? "Submitting..." : "Submit Application"}
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    )
}
