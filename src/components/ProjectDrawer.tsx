"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, ShieldCheck, X } from "lucide-react";
import type { ProjectItem } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { GithubIcon } from "./Icons";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ARCHITECTURE_FLOWS: Record<string, string[]> = {
  farmos: [
    "Agmarknet + Open-Meteo + OpenRouteService APIs",
    "Node.js & Express Spatial/Price Matcher",
    "PostgreSQL (Neon) Persistence",
    "Gemini AI Opportunity Engine -> Farmer Recommendations",
  ],
  "smartcart-ai": [
    "User Product Query & Budget Constraints",
    "Next.js + TypeScript Frontend Discovery UI",
    "FastAPI Recommendation & Budget Ranking API",
    "AI-Powered Shopping & Cart Optimization",
  ],
  "sloth-digest": [
    "Multi-Participant Chat Ingestion",
    "Local Ollama Open-Weight LLM Inference",
    "Failure-Mode State Tracker",
    "Morning Briefings, Action Items & Context Replies",
  ],
  "wallet-event-registration": [
    "MetaMask Cryptographic Signature",
    "ethers.js Zero-Credential Verification",
    "Node.js / Express + MongoDB Ticket Ledger",
    "Passwordless Event Check-In",
  ],
  "touchgrass-ai": [
    "User Time & Context Constraints (10-60 min)",
    "Structured LLM Prompt Constraint Pipeline",
    "React / Next.js Sensory Mission Renderer",
    "Screen-Free Outdoor Expedition",
  ],
};

export default function ProjectDrawer({
  project,
  onClose,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  const accentHex = project?.accent === "cyan" ? "#94A3B8" : "#5E6AD2";
  const flow = project ? ARCHITECTURE_FLOWS[project.id] ?? [] : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-xl overflow-y-auto border-l border-white/15 bg-[#09090B] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span
                className="font-mono text-xs tracking-widest"
                style={{ color: accentHex }}
              >
                CASE STUDY // {project.index}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-lg border border-white/15 bg-[#121216] p-2 text-zinc-400 hover:text-zinc-100 hover:border-white/30 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Title & Subtitle */}
            <div className="mt-6">
              <h3 className="text-3xl font-bold tracking-tight text-zinc-50">
                {project.title}
              </h3>
              <p
                className="mt-1.5 font-mono text-xs"
                style={{ color: accentHex }}
              >
                {project.subtitle}
              </p>
            </div>

            {/* Description */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#121216] p-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <ShieldCheck className="h-3.5 w-3.5 text-[#5E6AD2]" />
                Overview
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {project.summary}
              </p>
            </div>

            {/* Architecture Pipeline */}
            {flow.length > 0 && (
              <div className="mt-6 rounded-xl border border-white/10 bg-[#121216] p-5">
                <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-[#94A3B8]" />
                  Architecture Pipeline
                </div>
                <div className="space-y-2.5">
                  {flow.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#09090B] px-3.5 py-2.5 font-mono text-xs text-zinc-200"
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold text-[#09090B]"
                        style={{ backgroundColor: accentHex }}
                      >
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stack Tags */}
            <div className="mt-6">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#121216] px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {project.liveUrl && (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2EA043]/45 bg-[#2EA043]/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#3FB950] hover:bg-[#2EA043]/25 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>LIVE DEMO</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}
              {project.repoUrl && (
                <MagneticButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#5E6AD2] px-5 py-2.5 font-mono text-xs font-semibold text-white hover:bg-[#7C86E8] transition-colors"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>OPEN ON GITHUB</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 bg-[#121216] px-4 py-2.5 font-mono text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                CLOSE [ESC]
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
