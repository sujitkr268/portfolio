"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  HeartHandshake,
  Mail,
  TerminalSquare,
} from "lucide-react";
import {
  siC,
  siEthereum,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siJavascript,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVercel,
  siVite,
} from "simple-icons";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { DevToIcon, GithubIcon, LinkedinIcon, XIcon } from "./Icons";
import { useSound } from "./SoundEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ContactFooterProps {
  onOpenTerminal: () => void;
}

const OUTRO_INNER = [
  { name: "React", path: siReact.path, color: "#61DAFB" },
  { name: "Next.js", path: siNextdotjs.path, color: "#F7F8F8" },
  { name: "TypeScript", path: siTypescript.path, color: "#3178C6" },
  { name: "Python", path: siPython.path, color: "#3776AB" },
  { name: "FastAPI", path: siFastapi.path, color: "#009688" },
  { name: "Node.js", path: siNodedotjs.path, color: "#5FA04E" },
  { name: "PostgreSQL", path: siPostgresql.path, color: "#4169E1" },
  { name: "Ollama", path: siOllama.path, color: "#F7F8F8" },
];

const OUTRO_OUTER = [
  { name: "JavaScript", path: siJavascript.path, color: "#F7DF1E" },
  { name: "Java", path: siOpenjdk.path, color: "#ED8B00" },
  { name: "C", path: siC.path, color: "#A8B9CC" },
  { name: "Tailwind", path: siTailwindcss.path, color: "#06B6D4" },
  { name: "Vite", path: siVite.path, color: "#646CFF" },
  { name: "MongoDB", path: siMongodb.path, color: "#47A248" },
  { name: "Supabase", path: siSupabase.path, color: "#3FCF8E" },
  { name: "ethers.js", path: siEthereum.path, color: "#818CF8" },
  { name: "Git", path: siGit.path, color: "#F05032" },
  { name: "GitHub", path: siGithub.path, color: "#F7F8F8" },
  { name: "Actions", path: siGithubactions.path, color: "#2088FF" },
  { name: "Vercel", path: siVercel.path, color: "#F7F8F8" },
  { name: "Postman", path: siPostman.path, color: "#FF6C37" },
  { name: "Linux", path: siLinux.path, color: "#FCC624" },
  { name: "Ubuntu", path: siUbuntu.path, color: "#E95420" },
];

export default function ContactFooter({ onOpenTerminal }: ContactFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const outroTopRef = useRef<HTMLDivElement>(null);
  const outroBottomRef = useRef<HTMLDivElement>(null);
  const outroTechRef = useRef<HTMLDivElement>(null);
  const outroInnerRef = useRef<HTMLDivElement>(null);
  const outroOuterRef = useRef<HTMLDivElement>(null);
  const outroUbuntuRef = useRef<SVGSVGElement>(null);
  const outroCenterRef = useRef<HTMLDivElement>(null);
  const outroBeamRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const [outroActive, setOutroActive] = useState(false);
  const hasPlayedOutroRef = useRef(false);
  const { playThankYouSound, finishOutroRamp, musicOn } = useSound();

  useEffect(() => {
    if (!outroActive) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [outroActive]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const triggerOutro = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    playThankYouSound();
    setOutroActive(true);
  }, [playThankYouSound]);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        if (!hasPlayedOutroRef.current) {
          hasPlayedOutroRef.current = true;
          triggerOutro();
        } else if (musicOn) {
          finishOutroRamp();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOutro, finishOutroRamp, musicOn]);

  useGSAP(
    () => {
      if (!outroActive || !outroRef.current) return;

      const tl = gsap.timeline({
        onComplete: () => setOutroActive(false),
      });

      // 1. Shutters close seamlessly
      tl.fromTo(
        outroTopRef.current,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.55, ease: "power4.out" }
      )
        .fromTo(
          outroBottomRef.current,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.55, ease: "power4.out" },
          "<"
        )
        // 2. Ubuntu core + dual counter-rotating tech stack rings
        .fromTo(
          outroUbuntuRef.current,
          { scale: 0.25, opacity: 0, rotation: 140 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.6,
            ease: "back.out(1.4)",
          },
          "-=0.2"
        )
        .fromTo(
          ".outro-inner-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.38,
            stagger: 0.025,
            ease: "back.out(1.5)",
          },
          "-=0.35"
        )
        .fromTo(
          ".outro-outer-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 0.9,
            duration: 0.4,
            stagger: 0.02,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        )
        .to(
          outroInnerRef.current,
          { rotation: -75, duration: 0.95, ease: "power1.inOut" },
          "-=0.3"
        )
        .to(
          outroOuterRef.current,
          { rotation: 55, duration: 0.95, ease: "power1.inOut" },
          "<"
        )
        .to(
          outroUbuntuRef.current,
          { rotation: -180, duration: 0.95, ease: "power1.inOut" },
          "<"
        )
        // 3. Tech rings expand into cinematic bokeh behind Thank You rack-focus
        .to(outroTechRef.current, {
          scale: 1.4,
          opacity: 0.16,
          filter: "blur(1.5px)",
          duration: 0.5,
          ease: "power2.inOut",
        })
        .fromTo(
          ".outro-title",
          {
            yPercent: 90,
            opacity: 0,
            scale: 0.94,
            filter: "blur(10px)",
            letterSpacing: "0.42em",
          },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            letterSpacing: "0.16em",
            duration: 0.6,
            stagger: 0.09,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .fromTo(
          outroBeamRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: "power3.inOut" },
          "-=0.2"
        )
        // 4. Hold briefly, then clear and open shutters back to interactive footer
        .to([outroCenterRef.current, outroTechRef.current], {
          opacity: 0,
          scale: 1.06,
          duration: 0.3,
          delay: 0.85,
          ease: "power2.in",
        })
        .to(outroTopRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: "power4.inOut",
        })
        .to(
          outroBottomRef.current,
          {
            yPercent: 100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "<"
        );
    },
    { scope: outroRef, dependencies: [outroActive] }
  );

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".thank-you-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    },
    { scope: footerRef }
  );

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer
      ref={footerRef}
      className="border-t border-white/10 bg-transparent py-16 px-4 sm:px-6 lg:px-8"
    >
      {/* Seamless Widescreen Shutters + Dual-Ring Tech Cinema Outro */}
      {outroActive && (
        <div
          ref={outroRef}
          aria-live="polite"
          className="fixed inset-0 z-[95]"
        >
          <div
            ref={outroTopRef}
            className="absolute top-0 inset-x-0 h-1/2 bg-[#050506]"
          />
          <div
            ref={outroBottomRef}
            className="absolute bottom-0 inset-x-0 h-1/2 bg-[#050506]"
          />

          {/* Dual Counter-Rotating Tech Stack Rings + Ubuntu Core */}
          <div
            ref={outroTechRef}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
          >
            <div className="relative flex h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] items-center justify-center">
              <div
                ref={outroOuterRef}
                className="absolute inset-0 rounded-full border border-white/[0.05]"
              >
                {OUTRO_OUTER.map((icon, idx) => {
                  const angle = (idx / OUTRO_OUTER.length) * Math.PI * 2;
                  const x = (50 + Math.cos(angle) * 47).toFixed(2);
                  const y = (50 + Math.sin(angle) * 47).toFixed(2);
                  return (
                    <div
                      key={icon.name}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className="outro-outer-node absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#22252B] bg-[#121316]/90 opacity-0 shadow-lg"
                    >
                      <svg viewBox="0 0 24 24" width={16} height={16} fill={icon.color}>
                        <path d={icon.path} />
                      </svg>
                    </div>
                  );
                })}
              </div>

              <div
                ref={outroInnerRef}
                className="absolute inset-14 sm:inset-20 rounded-full border border-[#3FB950]/20"
              >
                {OUTRO_INNER.map((icon, idx) => {
                  const angle = (idx / OUTRO_INNER.length) * Math.PI * 2;
                  const x = (50 + Math.cos(angle) * 48).toFixed(2);
                  const y = (50 + Math.sin(angle) * 48).toFixed(2);
                  return (
                    <div
                      key={icon.name}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className="outro-inner-node absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-[#3FB950]/35 bg-[#121316] opacity-0 shadow-[0_0_16px_rgba(63,185,80,0.2)]"
                    >
                      <svg viewBox="0 0 24 24" width={18} height={18} fill={icon.color}>
                        <path d={icon.path} />
                      </svg>
                    </div>
                  );
                })}
              </div>

              <svg
                ref={outroUbuntuRef}
                viewBox="0 0 200 200"
                className="h-20 w-20 sm:h-28 sm:w-28 opacity-0 drop-shadow-[0_0_24px_rgba(233,84,32,0.45)]"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="88"
                  fill="none"
                  stroke="#3FB950"
                  strokeWidth="1.5"
                  strokeDasharray="4 8"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="52"
                  fill="none"
                  stroke="#E95420"
                  strokeWidth="16"
                  strokeDasharray="88 22"
                  strokeDashoffset="11"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="32" r="12" fill="#050506" stroke="#E95420" strokeWidth="4.5" />
                <circle cx="158.9" cy="134" r="12" fill="#050506" stroke="#E95420" strokeWidth="4.5" />
                <circle cx="41.1" cy="134" r="12" fill="#050506" stroke="#E95420" strokeWidth="4.5" />
              </svg>
            </div>
          </div>

          {/* Center Developer Exit & Thank You Stage */}
          <div
            ref={outroCenterRef}
            className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center"
          >
            <div className="overflow-hidden">
              <div className="outro-title font-mono text-[11px] sm:text-xs text-[#3FB950] uppercase opacity-0">
                BUILD COMPLETE · EXIT(0)
              </div>
            </div>
            <div className="overflow-hidden mt-3">
              <div className="outro-title text-3xl sm:text-5xl font-bold text-[#F7F8F8] uppercase opacity-0">
                THANK YOU FOR VISITING
              </div>
            </div>
            <div className="mt-5 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-transparent">
              <div
                ref={outroBeamRef}
                className="h-full w-full origin-center scale-x-0 opacity-0 bg-gradient-to-r from-[#5E6AD2] via-[#3FB950] to-[#5E6AD2] shadow-[0_0_18px_#3FB950]"
              />
            </div>
            <div className="overflow-hidden mt-4">
              <div className="outro-title font-mono text-[10px] sm:text-xs text-[#8A8F98] opacity-0">
                git commit -m &ldquo;session by {PROFILE.name} ({PROFILE.handle})&rdquo;
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOutroActive(false)}
            className="absolute bottom-6 right-6 z-30 rounded-full border border-[#22252B] bg-[#121316]/90 px-3.5 py-1.5 font-mono text-[10px] tracking-widest text-[#8A8F98] hover:border-[#5E6AD2] hover:text-[#F7F8F8] transition-colors cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      )}

      <div className="mx-auto max-w-7xl">
        {/* Cinema End-Credits Summary Block */}
        <div className="mb-12 relative overflow-hidden rounded-2xl border border-[#22252B] bg-[#121316]/70 py-10 px-6 text-center backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-44 w-72 rounded-full bg-[#5E6AD2]/10 blur-[80px]" />
          </div>
          <div className="relative z-10">
            <div className="thank-you-reveal inline-flex items-center gap-2 rounded-full border border-[#22252B] bg-[#08090A] px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#3FB950] uppercase">
              <HeartHandshake className="h-3.5 w-3.5 text-[#3FB950]" />
              <span>EXIT 0 · THANK YOU</span>
            </div>
            <h2 className="thank-you-reveal mt-5 text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F8F8]">
              Thank you for visiting.
            </h2>
            <p className="thank-you-reveal mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#8A8F98]">
              Engineered by {PROFILE.name} — always open to chatting about
              full-stack engineering, applied AI builds, or internship roles.
            </p>
            <div
              ref={lineRef}
              className="mx-auto mt-6 h-[2px] w-40 origin-center rounded-full bg-gradient-to-r from-transparent via-[#5E6AD2] to-transparent shadow-[0_0_12px_#5E6AD2]"
            />
            <button
              type="button"
              onClick={triggerOutro}
              className="mt-5 font-mono text-[11px] text-[#62666D] hover:text-[#5E6AD2] transition-colors cursor-pointer"
            >
              Replay Technical Outro ↻
            </button>
          </div>
        </div>

        <div
          data-aos="fade-up"
          suppressHydrationWarning
          className="border-beam lab-card rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs tracking-wider text-[#5E6AD2]">
              Get in touch
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
              Let&apos;s connect.
            </h3>
            <p className="max-w-xl text-sm sm:text-base text-slate-400">
              Open to Full-Stack and Applied AI internships or collaborative
              open-source work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#5E6AD2] px-5 py-3 font-mono text-xs sm:text-sm font-semibold text-white hover:bg-[#7C86E8] transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#08090A] px-5 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-100 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#08090A] px-5 py-3 font-mono text-xs sm:text-sm text-slate-100 hover:border-[#94A3B8]/60 hover:text-[#94A3B8] transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={handleCopyHandle}
              ariaLabel="Copy handle"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#08090A] px-4 py-3 font-mono text-xs sm:text-sm text-slate-300 hover:border-[#94A3B8]/60 hover:text-[#94A3B8] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#5E6AD2]" />
                  <span className="text-[#5E6AD2]">Copied {PROFILE.handle}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#94A3B8]" />
                  <span>{PROFILE.handle}</span>
                </>
              )}
            </MagneticButton>

            <MagneticButton
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#08090A] px-4 py-3 font-mono text-xs sm:text-sm text-slate-300 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors cursor-pointer"
            >
              <TerminalSquare className="h-4 w-4 text-[#5E6AD2]" />
              <span>Ask AI [⌘K]</span>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
          <div>
            © 2026 {PROFILE.name} ({PROFILE.handle})
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5E6AD2] transition-colors"
            >
              <XIcon className="h-3.5 w-3.5" />
              <span>X</span>
            </a>
            <a
              href={PROFILE.social.devto}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5E6AD2] transition-colors"
            >
              <DevToIcon className="h-3.5 w-3.5" />
              <span>DEV.to</span>
            </a>
            <a
              href={PROFILE.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#5E6AD2] transition-colors"
            >
              LeetCode
            </a>
            <a
              href={PROFILE.social.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#94A3B8] transition-colors"
            >
              Codeforces
            </a>
            <span>
              Durgapur / Haldia, IN{istTime ? ` · ${istTime}` : ""}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
