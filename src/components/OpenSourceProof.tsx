"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { OPEN_SOURCE_PRS, PROFILE } from "@/data/profile";

export default function OpenSourceProof() {
  const [mergedCount, setMergedCount] = useState<number>(
    PROFILE.githubStats.mergedPrs
  );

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

        {/* Notable Owned AI Platform Callout */}
        <a
          href="https://github.com/sujitkr268/RepoPilot-AI"
          target="_blank"
          rel="noopener noreferrer"
          className="border-beam mt-6 lab-card group relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl p-5 hover:bg-[#1A1D24] transition-colors"
        >
          <div>
            <div className="font-mono text-[11px] text-[#5E6AD2]">
              NOTABLE OWNED REPOSITORY · PYTHON
            </div>
            <div className="mt-1 text-base font-bold text-[#F7F8F8] group-hover:text-white">
              sujitkr268/RepoPilot-AI
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#8A8F98]">
              Autonomous AI-Powered Open-Source Engineering Platform
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#F7F8F8] group-hover:text-[#5E6AD2] transition-colors">
            <span>INSPECT REPO</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
}
