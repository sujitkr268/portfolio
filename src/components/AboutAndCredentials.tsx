"use client";

import { Award, Briefcase, CheckCircle2, Code2, GraduationCap } from "lucide-react";

const INTERNSHIPS_AND_LEADERSHIP = [
  {
    role: "Web Developer Intern",
    org: "UptoSkills",
    period: "2026 – Present",
    summary:
      "Building responsive full-stack web modules and optimizing UI performance in production.",
  },
  {
    role: "Backend AI Engineer Intern",
    org: "FlyRank AI",
    period: "2026 – Present",
    summary:
      "Designing FastAPI endpoints, LLM evaluation pipelines, and scalable AI inference workflows.",
  },
  {
    role: "Developer",
    org: "ACM HIT Student Chapter",
    period: "2026 – Present",
    summary:
      "Contributing to the ACM HIT Tech Byte Series and mentoring peers on web & applied AI.",
  },
];

const OPEN_SOURCE_PROGRAMS = [
  {
    role: "Contributor",
    org: "GSSoC 2026 – Agents for India",
    period: "2026",
    summary:
      "Shipping production PRs across AI agent workflows, frontend interfaces, and documentation.",
  },
  {
    role: "Contributor",
    org: "Nexus Spring of Code",
    period: "2026",
    summary:
      "Collaborating on full-stack features, UI/UX refinements, and automated build checks.",
  },
  {
    role: "Contributor",
    org: "Open Source Connect",
    period: "2025 – 2026",
    summary:
      "Merged community-driven enhancements across React, Next.js, and Python repositories.",
  },
];

const CERTIFICATIONS = [
  "NPTEL Python 85%",
  "NPTEL Java 82%",
  "PW & Microsoft GenAI",
  "TCS iON Communication",
  "Udemy Soft Skills",
];

export default function AboutAndCredentials() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#5E6AD2]">
              Experience, Education &amp; Background
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6]">
              Experience &amp; Credentials
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Haldia Institute of Technology · Durgapur, IN
          </span>
        </div>

        {/* 2-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Internships & Leadership */}
          <div className="lab-card rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-[#22252B] pb-3.5">
              <Briefcase className="h-4 w-4 text-[#5E6AD2]" />
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F7F8F8] font-semibold">
                Internships &amp; Leadership
              </h3>
            </div>

            <div className="relative pl-5 border-l border-[#22252B] space-y-6">
              {INTERNSHIPS_AND_LEADERSHIP.map((item) => (
                <div key={`${item.role}-${item.org}`} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#5E6AD2] bg-[#08090A]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-[#F7F8F8]">
                      {item.role}{" "}
                      <span className="text-[#5E6AD2]">@ {item.org}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#8A8F98]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#8A8F98] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Open-Source Programs */}
          <div className="lab-card rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-2.5 border-b border-[#22252B] pb-3.5">
              <Code2 className="h-4 w-4 text-[#3FB950]" />
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F7F8F8] font-semibold">
                Open-Source Programs
              </h3>
            </div>

            <div className="relative pl-5 border-l border-[#22252B] space-y-6">
              {OPEN_SOURCE_PROGRAMS.map((item) => (
                <div key={item.org} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#3FB950] bg-[#08090A]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-[#F7F8F8]">
                      {item.org}
                    </div>
                    <span className="font-mono text-[11px] text-[#8A8F98]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#8A8F98] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Education & Certifications Strip */}
        <div className="mt-6 lab-card rounded-2xl p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Education */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5E6AD2] font-semibold">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm sm:text-base font-bold text-[#F7F8F8]">
                  B.Tech CSE @ Haldia Institute of Technology
                </div>
                <span className="rounded-md border border-[#3FB950]/40 bg-[#3FB950]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#3FB950]">
                  CGPA: 9.06/10
                </span>
              </div>
              <div className="flex flex-wrap gap-3 font-mono text-xs text-[#8A8F98]">
                <span className="rounded border border-[#22252B] bg-[#08090A] px-2.5 py-1">
                  Class XII: <strong className="text-[#F7F8F8]">81%</strong>
                </span>
                <span className="rounded border border-[#22252B] bg-[#08090A] px-2.5 py-1">
                  Class X: <strong className="text-[#F7F8F8]">95%</strong>
                </span>
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-6 space-y-3 lg:border-l lg:border-[#22252B] lg:pl-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] font-semibold">
                <Award className="h-4 w-4 text-[#5E6AD2]" />
                <span>Verified Certifications</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#22252B] bg-[#08090A] px-3 py-1.5 font-mono text-[11px] text-zinc-200 hover:border-[#5E6AD2]/50 transition-colors"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#3FB950]" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
