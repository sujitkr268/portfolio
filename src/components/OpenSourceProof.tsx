"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Bot, GitMerge, Terminal } from "lucide-react";
import { OPEN_SOURCE_PRS, PROFILE } from "@/data/profile";

const PR_CATEGORIES: Record<string, string> = {
  "https://github.com/meshery/meshery/pull/25508": "UI/Theme",
  "https://github.com/Riya-Kharade/PetSathi/pull/286": "Frontend",
  "https://github.com/varshahikity/paypal-ai-hackathon/pull/2": "Full-Stack",
  "https://github.com/GoldRay19/Civic-Help-Setu/pull/1032": "Docs",
  "https://github.com/nand834/kiroween-study-app/pull/1": "Frontend",
  "https://github.com/GoldRay19/Civic-Help-Setu/pull/737": "Docs",
};

const PIPELINE_STEPS = [
  "GitHub Issue",
  "Context Retriever",
  "LLM Planner",
  "Diff Generator",
  "Automated PR",
];

export default function OpenSourceProof() {
  const [mergedCount, setMergedCount] = useState<number>(
    PROFILE.githubStats.mergedPrs
  );
  const [repoTab, setRepoTab] = useState<"overview" | "architecture">("overview");

  useEffect(() => {
    let active = true;
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.github) return;
        if (typeof data.github.mergedPrs === "number") {
          setMergedCount(data.github.mergedPrs);
        }
      })
      .catch(() => {
        // Fallback to verified baseline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="opensource"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#22252B]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#22252B] pb-6">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#5E6AD2]">
              Community &amp; Merged Code
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F8F8]">
              Open-Source Contributions
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#2EA043]/40 bg-[#2EA043]/15 px-3.5 py-1.5 font-mono text-xs text-[#3FB950] font-semibold">
            <GitMerge className="h-3.5 w-3.5" />
            <span>{mergedCount} MERGED PRs</span>
          </span>
        </div>

        {/* Featured Flagship Repo Card: sujitkr268/RepoPilot-AI */}
        <div className="border-beam mb-8 lab-card rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#22252B] pb-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#5E6AD2]">
                <Bot className="h-3.5 w-3.5" />
                <span>FEATURED FLAGSHIP REPOSITORY · PYTHON</span>
              </div>
              <h3 className="mt-1 text-xl font-bold text-[#F7F8F8]">
                sujitkr268/RepoPilot-AI
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-[#22252B] bg-[#08090A] p-1 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setRepoTab("overview")}
                  className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                    repoTab === "overview"
                      ? "bg-[#5E6AD2] text-white font-semibold"
                      : "text-[#8A8F98] hover:text-white"
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setRepoTab("architecture")}
                  className={`rounded-md px-3 py-1 transition-colors cursor-pointer ${
                    repoTab === "architecture"
                      ? "bg-[#5E6AD2] text-white font-semibold"
                      : "text-[#8A8F98] hover:text-white"
                  }`}
                >
                  Agent Pipeline Architecture
                </button>
              </div>

              <a
                href="https://github.com/sujitkr268/RepoPilot-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#22252B] bg-[#08090A] px-3 py-1.5 font-mono text-xs text-[#F7F8F8] hover:border-[#5E6AD2] hover:text-[#5E6AD2] transition-colors"
              >
                <span>INSPECT REPO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {repoTab === "overview" ? (
            <div className="mt-4 space-y-3">
              <p className="text-sm text-[#8A8F98] leading-relaxed">
                Autonomous AI-Powered Open-Source Engineering Platform in Python.
                Automates issue triage, codebase context retrieval, multi-step
                planning, diff synthesis, and pull request generation.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#94A3B8]">
                <span className="rounded border border-[#22252B] bg-[#08090A] px-2.5 py-1">
                  Python
                </span>
                <span className="rounded border border-[#22252B] bg-[#08090A] px-2.5 py-1">
                  Agentic LLM Pipeline
                </span>
                <span className="rounded border border-[#22252B] bg-[#08090A] px-2.5 py-1">
                  Automated PRs
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-[#22252B] bg-[#08090A] p-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-[#3FB950]">
                <Terminal className="h-3.5 w-3.5" />
                <span>AUTONOMOUS EXECUTION PIPELINE</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {PIPELINE_STEPS.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-[#5E6AD2]/40 bg-[#5E6AD2]/10 px-3 py-1.5 text-[#F7F8F8]">
                      {step}
                    </span>
                    {idx < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#5E6AD2]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sleek Linear/GitHub-Style Merge Log Table */}
        <div
          data-aos="fade-up"
          suppressHydrationWarning
          className="overflow-hidden rounded-2xl border border-[#22252B] bg-[#121316]/70 divide-y divide-[#22252B]"
        >
          {OPEN_SOURCE_PRS.map((pr) => (
            <a
              key={pr.url}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[#1A1D24] transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[#2EA043]/40 bg-[#2EA043]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3FB950]">
                  <GitMerge className="h-3 w-3" />
                  MERGED
                </span>
                <span className="inline-flex shrink-0 items-center rounded border border-[#5E6AD2]/35 bg-[#5E6AD2]/10 px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                  {PR_CATEGORIES[pr.url] ?? "OSS"}
                </span>
                <span className="font-mono text-xs text-[#94A3B8] shrink-0">
                  {pr.repo}
                </span>
                <span className="text-sm text-[#F7F8F8] group-hover:text-white break-words sm:truncate">
                  {pr.title}
                </span>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#62666D] group-hover:text-[#5E6AD2] transition-colors">
                <span>VIEW PR</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
