"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Award,
  FileText,
  GitBranch,
  GraduationCap,
  MapPin,
  TerminalSquare,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { DevToIcon, GithubIcon, LinkedinIcon, XIcon } from "./Icons";
import AnimatedAvatar from "./AnimatedAvatar";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const SCRAMBLE_TARGET = "STATUS: OPEN TO INTERNSHIPS • HIT CGPA 9.06/10";
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:/";

export default function Hero({ onOpenTerminal, onOpenResume }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [telemetryText, setTelemetryText] = useState<string>(SCRAMBLE_TARGET);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const scrambleState = { progress: 0 };
      const master = gsap.timeline();

      master.to(scrambleState, {
        progress: 1,
        duration: 0.75,
        ease: "power2.out",
        onUpdate: () => {
          const revealed = Math.floor(
            scrambleState.progress * SCRAMBLE_TARGET.length
          );
          const next = SCRAMBLE_TARGET.split("")
            .map((ch, idx) => {
              if (ch === " " || ch === ":" || ch === "•" || ch === "/") {
                return ch;
              }
              if (idx < revealed) return ch;
              return SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
            })
            .join("");
          setTelemetryText(next);
        },
        onComplete: () => setTelemetryText(SCRAMBLE_TARGET),
      });

      master.from(
        ".hero-mask-reveal",
        {
          yPercent: 100,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power4.out",
        },
        "-=0.4"
      );

      master.from(
        ".hero-studio-card",
        {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        },
        "-=0.6"
      );

      gsap.to(".hero-studio-card", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8"
    >
      {/* Overhead Linear-style Volumetric Stage Spotlight */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Minimal Telemetry Strip */}
        <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/[0.08] pb-3.5 font-mono text-[11px] sm:text-xs tracking-wider text-[#8A8F98]">
          <span className="text-[#F7F8F8]">{telemetryText}</span>
          <span className="hidden sm:inline text-slate-700">/</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" />
            {PROFILE.telemetry[1]}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="overflow-hidden">
              <p className="hero-mask-reveal font-mono text-xs sm:text-sm tracking-[0.2em] text-[#5E6AD2] uppercase">
                {PROFILE.headline}
              </p>
            </div>

            <div className="overflow-hidden">
              <h1 className="hero-mask-reveal text-5xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-tight leading-[0.95] text-slate-50">
                {PROFILE.name}
                <span className="block mt-2 text-slate-400 font-medium text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                  B.Tech CSE student building full-stack apps &amp; applied AI.
                </span>
              </h1>
            </div>

            <div className="overflow-hidden">
              <p className="hero-mask-reveal max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
                {PROFILE.subHeadline}
              </p>
            </div>

            {/* Clean Developer CTAs */}
            <div className="hero-mask-reveal flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-lg border border-[#5E6AD2]/45 bg-[#5E6AD2]/15 px-5 py-3 font-mono text-xs sm:text-sm text-indigo-100 hover:bg-[#5E6AD2]/25 hover:border-[#5E6AD2] transition-colors cursor-pointer"
              >
                <TerminalSquare className="h-4 w-4 text-[#5E6AD2]" />
                <span>ASK SUJIT AI [⌘K]</span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-[#22252B] bg-[#121316] px-4 py-3 font-mono text-xs sm:text-sm text-zinc-200 hover:border-[#5E6AD2]/60 hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#94A3B8]" />
                <span>RESUME</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/60 bg-[#121316] text-slate-300 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/60 bg-[#121316] text-slate-300 hover:border-[#94A3B8]/60 hover:text-[#94A3B8] transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.social.x}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="X (Twitter) Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/60 bg-[#121316] text-slate-300 hover:border-[#5E6AD2]/60 hover:text-white transition-colors"
              >
                <XIcon className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.social.devto}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="DEV Community Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/60 bg-[#121316] text-slate-300 hover:border-[#5E6AD2]/60 hover:text-white transition-colors"
              >
                <DevToIcon className="h-4 w-4" />
              </MagneticButton>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs text-[#8A8F98] hover:text-[#F7F8F8] transition-colors"
              >
                <span>Try Interactive Workbench ↓</span>
              </a>
            </div>
          </div>

          {/* Right Studio Bento Dossier with Animated Border Beam */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="hero-studio-card border-beam lab-card rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4 font-mono text-[11px] text-slate-400">
                <span>{PROFILE.brandHandle}</span>
                <span className="text-[#5E6AD2]">{PROFILE.handle}</span>
              </div>

              <div className="relative">
                <AnimatedAvatar />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#08090A]/90 px-2.5 py-1 border border-white/10 text-slate-200">
                    <GraduationCap className="h-3.5 w-3.5 text-[#94A3B8]" />
                    B.TECH CSE @ HIT
                  </span>
                  <span className="rounded bg-[#5E6AD2]/20 px-2.5 py-1 border border-[#5E6AD2]/45 text-indigo-200 font-semibold">
                    CGPA 9.06 / 10.0
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-3.5">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Internships &amp; ACM
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-slate-100 font-medium">
                    <Award className="h-3.5 w-3.5 text-[#5E6AD2]" />
                    <span>UptoSkills · FlyRank AI</span>
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#08090A]/80 p-3.5">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">
                    Open Source
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[#94A3B8] font-medium">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>24 Merged PRs · GSSoC &apos;26</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
