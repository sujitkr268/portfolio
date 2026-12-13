"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Printer, X } from "lucide-react";
import {
  CREDENTIALS,
  EXPERIENCE,
  OPEN_SOURCE_PRS,
  PROFILE,
  PROJECTS,
  TECH_GROUPS,
} from "@/data/profile";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const academicCreds = CREDENTIALS.filter((c) => c.category === "Academic");
  const certCreds = CREDENTIALS.filter((c) => c.category === "Certification");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="printable-resume relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#08090A] p-6 sm:p-10 shadow-2xl"
          >
            {/* Top Controls (hidden when printing) */}
            <div className="print:hidden mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs tracking-widest text-[#5E6AD2]">
                DOSSIER // VERIFIED RESUME
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#5E6AD2] px-3.5 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#7C86E8] transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>PRINT / SAVE PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="rounded-lg border border-white/15 bg-[#121316] p-1.5 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Header */}
            <div className="border-b border-white/10 pb-5">
              <h2 className="text-3xl font-bold tracking-tight text-[#F4F4F6]">
                {PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-xs sm:text-sm text-[#94A3B8]">
                Durgapur, West Bengal · {PROFILE.email} · {PROFILE.phone}
              </p>
              <p className="mt-1.5 font-mono text-xs text-zinc-400">
                {PROFILE.headline} · {PROFILE.handle} · Open to Internships (Remote &amp; On-Site)
              </p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-[#7C86E8]">
                <a href={PROFILE.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                <a href={PROFILE.social.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
                <a href={PROFILE.social.portfolio} target="_blank" rel="noopener noreferrer" className="hover:underline">Portfolio</a>
                <a href={PROFILE.social.leetcode} target="_blank" rel="noopener noreferrer" className="hover:underline">LeetCode</a>
                <a href={PROFILE.social.codeforces} target="_blank" rel="noopener noreferrer" className="hover:underline">Codeforces</a>
                <a href={PROFILE.social.x} target="_blank" rel="noopener noreferrer" className="hover:underline">X (Twitter)</a>
                <a href={PROFILE.social.devto} target="_blank" rel="noopener noreferrer" className="hover:underline">DEV.to</a>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="mt-5">
              <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                Profile
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {PROFILE.aboutBio}
              </p>
            </div>

            {/* Experience */}
            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                Experience
              </h3>
              <div className="mt-2.5 space-y-3">
                {EXPERIENCE.map((exp) => (
                  <div key={`${exp.role}-${exp.organization}`} className="text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="font-semibold text-zinc-100">
                        {exp.role}{" "}
                        <span className="font-normal text-zinc-400">
                          | {exp.organization}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-zinc-400">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-zinc-300">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-xs text-zinc-400">
                <span className="font-semibold text-[#94A3B8]">
                  GitHub ({PROFILE.githubStats.mergedPrs} Merged PRs):
                </span>{" "}
                {OPEN_SOURCE_PRS.map((pr) => pr.repo).join(" · ")}
              </div>
            </div>

            {/* Selected Projects */}
            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                Selected Projects
              </h3>
              <div className="mt-2.5 space-y-3">
                {PROJECTS.map((p) => (
                  <div key={p.id} className="text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-zinc-100">
                        {p.title} – {p.subtitle}
                      </span>
                      <span className="flex items-center gap-2 font-mono text-[11px] text-[#7C86E8]">
                        <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          GitHub
                        </a>
                        {p.liveUrl && (
                          <>
                            <span className="text-zinc-600">|</span>
                            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                              Live Demo
                            </a>
                          </>
                        )}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                      {p.tags.join(", ")}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {p.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                Education
              </h3>
              <div className="mt-2.5 space-y-2">
                {academicCreds.map((c) => (
                  <div
                    key={c.title}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-zinc-100">
                        {c.issuer}
                      </span>{" "}
                      <span className="text-zinc-400">— {c.title}</span>
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {c.metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                Technical Skills
              </h3>
              <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                {TECH_GROUPS.map((g) => (
                  <div key={g.category}>
                    <span className="font-semibold text-zinc-200">
                      {g.category}:
                    </span>{" "}
                    <span className="text-zinc-400">{g.items.join(", ")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Leadership */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                  Certifications
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-zinc-300">
                  {certCreds.map((c) => (
                    <li key={c.title}>
                      <span className="font-medium text-zinc-100">{c.title}</span>{" "}
                      — {c.issuer} ({c.metric})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#5E6AD2] uppercase">
                  Leadership &amp; Extracurricular
                </h3>
                <div className="mt-2 text-xs sm:text-sm">
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-zinc-100">
                    <span>
                      {PROFILE.leadership.role} | {PROFILE.leadership.organization}
                    </span>
                    <span className="font-mono text-xs font-normal text-zinc-400">
                      {PROFILE.leadership.period}
                    </span>
                  </div>
                  <p className="mt-1 text-zinc-300">{PROFILE.leadership.detail}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
