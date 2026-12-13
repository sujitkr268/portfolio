"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, Briefcase, GraduationCap, Users } from "lucide-react";
import { CREDENTIALS, EXPERIENCE, PROFILE } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutAndCredentials() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current;
      const triggerEl = timelineRef.current;
      if (!path || !triggerEl) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const totalLength = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top 78%",
          end: "bottom 60%",
          scrub: 0.8,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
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

        {/* Recruiter At-a-Glance Strip */}
        <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Internships
            </div>
            <div className="mt-1.5 text-sm font-semibold text-[#5E6AD2]">
              UptoSkills (Web Dev) · FlyRank AI (Backend AI)
            </div>
          </div>
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Academic Standing
            </div>
            <div className="mt-1.5 text-sm font-semibold text-[#FAFAFA]">
              2nd-Yr B.Tech CSE @ HIT · CGPA 9.06 / 10
            </div>
          </div>
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Open-Source Programs &amp; PRs
            </div>
            <div className="mt-1.5 text-sm font-semibold text-[#3FB950]">
              GSSoC &apos;26 · Nexus · 24 Merged PRs
            </div>
          </div>
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Primary Production Stack
            </div>
            <div className="mt-1.5 text-sm font-semibold text-zinc-200">
              React · Next.js 16 · FastAPI · Node.js · PostgreSQL
            </div>
          </div>
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Leadership
            </div>
            <div className="mt-1.5 text-sm font-semibold text-zinc-200">
              Developer · ACM HIT Tech Byte Series (2026 – Present)
            </div>
          </div>
          <div className="lab-card rounded-xl p-4">
            <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Direct Contact &amp; Location
            </div>
            <div className="mt-1.5 text-sm font-semibold text-zinc-200 truncate">
              {PROFILE.email} · Durgapur, IN
            </div>
          </div>
        </div>

        {/* Scroll-Scrubbed Circuit Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          {/* Glowing Vertical SVG Circuit Path (GSAP ScrollTrigger) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-1 sm:left-3 top-2 bottom-2 h-[calc(100%-16px)] w-6"
          >
            <defs>
              <linearGradient
                id="motionLabCircuit"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#5E6AD2" />
                <stop offset="50%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#5E6AD2" />
              </linearGradient>
            </defs>
            <path
              d="M 12 0 L 12 600"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
              fill="none"
            />
            <path
              ref={pathRef}
              d="M 12 0 L 12 600"
              stroke="url(#motionLabCircuit)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Profile Summary, Experience Timeline & ACM HIT Leadership */}
            <div className="lg:col-span-7 space-y-6">
              <div
                data-aos="fade-up"
                data-aos-delay="100"
                suppressHydrationWarning
                className="lab-card relative rounded-2xl p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-7 h-3 w-3 rounded-full border-2 border-[#5E6AD2] bg-[#08090A] shadow-[0_0_10px_#5E6AD2]"
                />
                <div className="mb-4 flex items-center justify-between font-mono text-xs text-zinc-400">
                  <span>PROFILE // SUMMARY</span>
                  <span className="text-[#94A3B8]">
                    DURGAPUR / HALDIA, WEST BENGAL, IN
                  </span>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-zinc-200">
                  {PROFILE.aboutBio}
                </p>
              </div>

              {/* Verified Internships & Open-Source Experience */}
              <div
                data-aos="fade-up"
                data-aos-delay="150"
                suppressHydrationWarning
                className="lab-card relative rounded-2xl p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-7 h-3 w-3 rounded-full border-2 border-[#3FB950] bg-[#08090A] shadow-[0_0_10px_#3FB950]"
                />
                <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5E6AD2]">
                  <Briefcase className="h-4 w-4" />
                  <span>Experience &amp; Open-Source Programs</span>
                </div>
                <div className="space-y-4 divide-y divide-white/[0.08]">
                  {EXPERIENCE.map((exp, i) => (
                    <div
                      key={`${exp.role}-${exp.organization}`}
                      className={i > 0 ? "pt-4" : ""}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-base font-semibold text-[#F4F4F6]">
                            {exp.role}
                          </h3>
                          <span className="font-mono text-xs text-[#94A3B8]">
                            | {exp.organization}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                              exp.type === "Internship"
                                ? "border border-[#5E6AD2]/40 bg-[#5E6AD2]/15 text-[#7C86E8]"
                                : "border border-[#2EA043]/40 bg-[#2EA043]/15 text-[#3FB950]"
                            }`}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="200"
                suppressHydrationWarning
                className="lab-card relative rounded-2xl p-6 sm:p-8 border-l-2 border-l-[#5E6AD2]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-7 h-3 w-3 rounded-full border-2 border-[#94A3B8] bg-[#08090A] shadow-[0_0_10px_#94A3B8]"
                />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 text-[#5E6AD2]">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-wider text-[#5E6AD2]">
                        Leadership &amp; Extracurricular
                      </div>
                      <h3 className="mt-1 text-xl font-semibold text-[#F4F4F6]">
                        {PROFILE.leadership.role} —{" "}
                        {PROFILE.leadership.organization}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-zinc-300">
                        {PROFILE.leadership.detail}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#08090A] px-3 py-1 font-mono text-xs text-zinc-300">
                    {PROFILE.leadership.period}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Verified Education & Certifications */}
            <div className="lg:col-span-5 space-y-3.5">
              {CREDENTIALS.map((cred, idx) => (
                <div
                  key={`${cred.title}-${cred.issuer}`}
                  data-aos="fade-up"
                  data-aos-delay={String(Math.min((idx + 1) * 60, 400))}
                  suppressHydrationWarning
                  className="lab-card group relative rounded-xl p-4 sm:p-5 hover:border-[#94A3B8]/50 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border border-[#94A3B8] bg-[#08090A]"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#08090A] text-[#94A3B8] group-hover:text-[#5E6AD2] transition-colors">
                        {cred.category === "Academic" ? (
                          <GraduationCap className="h-4 w-4" />
                        ) : (
                          <Award className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#F4F4F6]">
                          {cred.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-zinc-400">
                          {cred.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#5E6AD2]/30 bg-[#5E6AD2]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#5E6AD2]">
                      {cred.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
