"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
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
import { useSound } from "./SoundEngine";

gsap.registerPlugin(useGSAP);

const INNER_RING = [
  { name: "React", path: siReact.path, color: "#61DAFB" },
  { name: "Next.js", path: siNextdotjs.path, color: "#F7F8F8" },
  { name: "TypeScript", path: siTypescript.path, color: "#3178C6" },
  { name: "Python", path: siPython.path, color: "#3776AB" },
  { name: "FastAPI", path: siFastapi.path, color: "#009688" },
  { name: "Node.js", path: siNodedotjs.path, color: "#5FA04E" },
  { name: "PostgreSQL", path: siPostgresql.path, color: "#4169E1" },
  { name: "Ollama", path: siOllama.path, color: "#F7F8F8" },
];

const OUTER_RING = [
  { name: "JavaScript", path: siJavascript.path, color: "#F7DF1E" },
  { name: "Java", path: siOpenjdk.path, color: "#ED8B00" },
  { name: "C", path: siC.path, color: "#A8B9CC" },
  { name: "Tailwind CSS", path: siTailwindcss.path, color: "#06B6D4" },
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

// Tech stack icons riding alongside Ubuntu (left) & Windows (right) into the collision
// Positioned on the outer arc so the OS emblems slam nose-to-nose without occluding any tech icon
const LEFT_CLUSTER = [
  { name: "Python", path: siPython.path, color: "#3776AB", angleDeg: -135 },
  { name: "React", path: siReact.path, color: "#61DAFB", angleDeg: -175 },
  { name: "FastAPI", path: siFastapi.path, color: "#009688", angleDeg: 168 },
  { name: "PostgreSQL", path: siPostgresql.path, color: "#4169E1", angleDeg: 132 },
];

const RIGHT_CLUSTER = [
  { name: "Next.js", path: siNextdotjs.path, color: "#F7F8F8", angleDeg: -45 },
  { name: "TypeScript", path: siTypescript.path, color: "#3178C6", angleDeg: -5 },
  { name: "Node.js", path: siNodedotjs.path, color: "#5FA04E", angleDeg: 12 },
  { name: "MongoDB", path: siMongodb.path, color: "#47A248", angleDeg: 48 },
];

export default function CinematicOpening() {
  const rootRef = useRef<HTMLDivElement>(null);
  const topShutterRef = useRef<HTMLDivElement>(null);
  const bottomShutterRef = useRef<HTMLDivElement>(null);
  const leftClusterRef = useRef<HTMLDivElement>(null);
  const rightClusterRef = useRef<HTMLDivElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const techStageRef = useRef<HTMLDivElement>(null);
  const ubuntuRingRef = useRef<SVGSVGElement>(null);
  const innerOrbitRef = useRef<HTMLDivElement>(null);
  const outerOrbitRef = useRef<HTMLDivElement>(null);
  const centerStageRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const { playWelcomeSound } = useSound();

  useEffect(() => {
    if (!done) {
      playWelcomeSound();
    }
  }, [done, playWelcomeSound]);

  useEffect(() => {
    if (done) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDone(true);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      // Stage 1 (0.0s - 2.15s): Ubuntu + Tech Stack Left & Windows + Tech Stack Right approach and COLLIDE
      tl.fromTo(
        leftClusterRef.current,
        { xPercent: -95, scale: 0.82, opacity: 0, rotation: -22 },
        {
          xPercent: -17,
          scale: 1.04,
          opacity: 1,
          rotation: 4,
          duration: 1.45,
          ease: "power2.in",
        }
      )
        .fromTo(
          rightClusterRef.current,
          { xPercent: 95, scale: 0.82, opacity: 0, rotation: 22 },
          {
            xPercent: 17,
            scale: 1.04,
            opacity: 1,
            rotation: -4,
            duration: 1.45,
            ease: "power2.in",
          },
          "<"
        )
        // Impact flash peak + shockwave + brief impact beat
        .to(
          [leftClusterRef.current, rightClusterRef.current],
          {
            scale: 1.12,
            duration: 0.14,
            ease: "power3.out",
          }
        )
        .fromTo(
          shockwaveRef.current,
          { scale: 0.25, opacity: 1 },
          { scale: 3.6, opacity: 0, duration: 0.8, ease: "power2.out" },
          "<"
        )
        .fromTo(
          spotlightRef.current,
          { scale: 0.4, opacity: 0 },
          { scale: 1.4, opacity: 1, duration: 0.65, ease: "power2.out" },
          "<"
        )
        .to(leftClusterRef.current, {
          xPercent: -24,
          scale: 1.06,
          duration: 0.16,
          ease: "power2.out",
        })
        .to(
          rightClusterRef.current,
          {
            xPercent: 24,
            scale: 1.06,
            duration: 0.16,
            ease: "power2.out",
          },
          "<"
        )
        // Impact merges both clusters directly into the expanding dual-ring tech constellation
        .to(rightClusterRef.current, {
          xPercent: 52,
          scale: 0.45,
          opacity: 0,
          rotation: 28,
          duration: 0.45,
          ease: "power2.in",
        })
        .to(
          leftClusterRef.current,
          {
            xPercent: 0,
            scale: 0.85,
            opacity: 0,
            duration: 0.42,
            ease: "power2.in",
          },
          "<"
        )
        // Stage 2 (2.15s - 4.0s): Accelerating eruption of Ubuntu core & all 23 Tech Stack SVGs
        .fromTo(
          ubuntuRingRef.current,
          { scale: 0.45, opacity: 0, rotation: -90 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.55,
            ease: "back.out(1.4)",
          },
          "-=0.32"
        )
        .fromTo(
          ".intro-inner-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.025,
            ease: "back.out(1.5)",
          },
          "-=0.35"
        )
        .fromTo(
          ".intro-outer-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 0.92,
            duration: 0.4,
            stagger: 0.02,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        )
        .to(
          innerOrbitRef.current,
          { rotation: 165, duration: 1.05, ease: "power2.in" },
          "-=0.2"
        )
        .to(
          outerOrbitRef.current,
          { rotation: -135, duration: 1.05, ease: "power2.in" },
          "<"
        )
        .to(
          ubuntuRingRef.current,
          { rotation: 360, duration: 1.05, ease: "power2.in" },
          "<"
        )
        // Stage 3 (4.0s - 5.4s): Bokeh expansion + Welcome rack-focus
        .to(techStageRef.current, {
          scale: 1.45,
          opacity: 0.16,
          filter: "blur(1.5px)",
          duration: 0.48,
          ease: "power3.inOut",
        })
        .fromTo(
          ".cinema-title",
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
            letterSpacing: "0.18em",
            duration: 0.6,
            stagger: 0.09,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .fromTo(
          beamRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.45, ease: "power3.inOut" },
          "-=0.2"
        )
        // Stage 4 (5.65s - 6.45s): Fast shutter reveal into live portfolio
        .to([centerStageRef.current, techStageRef.current], {
          opacity: 0,
          scale: 1.06,
          duration: 0.26,
          delay: 0.38,
          ease: "power2.in",
        })
        .to(
          topShutterRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "-=0.04"
        )
        .to(
          bottomShutterRef.current,
          {
            yPercent: 100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "<"
        );
    },
    { scope: rootRef }
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[95] pointer-events-auto"
    >
      {/* Seamless Widescreen Shutters */}
      <div
        ref={topShutterRef}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#050506]"
      />
      <div
        ref={bottomShutterRef}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#050506]"
      />

      {/* Cinema Spotlight Glow */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
      >
        <div className="h-96 w-96 rounded-full bg-[#5E6AD2]/22 blur-[120px]" />
      </div>

      {/* Collision Stage: Ubuntu + Tech Stack Cluster vs Windows + Tech Stack Cluster */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
        <div
          ref={shockwaveRef}
          className="absolute h-28 w-28 sm:h-36 sm:w-36 rounded-full border-2 border-[#E95420]/85 shadow-[0_0_40px_#5E6AD2] opacity-0"
        />

        {/* Left Collision Cluster: Balanced Ubuntu Emblem + Core Tech */}
        <div
          ref={leftClusterRef}
          className="absolute flex h-44 w-44 sm:h-52 sm:w-52 md:h-56 md:w-56 items-center justify-center opacity-0"
        >
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center rounded-full border border-[#E95420]/40 bg-[#E95420]/10 shadow-[0_0_36px_rgba(233,84,32,0.4)]">
            <svg
              viewBox="0 0 24 24"
              className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 drop-shadow-[0_0_22px_rgba(233,84,32,0.8)]"
              fill="#E95420"
            >
              <path d={siUbuntu.path} />
            </svg>
          </div>
          {LEFT_CLUSTER.map((item) => {
            const rad = (item.angleDeg * Math.PI) / 180;
            const left = (50 + Math.cos(rad) * 44).toFixed(2);
            const top = (50 + Math.sin(rad) * 44).toFixed(2);
            return (
              <div
                key={item.name}
                style={{ left: `${left}%`, top: `${top}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 items-center justify-center rounded-xl border border-[#E95420]/45 bg-[#121316]/95 shadow-[0_0_18px_rgba(233,84,32,0.28)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill={item.color}
                >
                  <path d={item.path} />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Right Collision Cluster: Balanced Windows Emblem + Core Tech */}
        <div
          ref={rightClusterRef}
          className="absolute flex h-44 w-44 sm:h-52 sm:w-52 md:h-56 md:w-56 items-center justify-center opacity-0"
        >
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center rounded-2xl border border-[#00A4EF]/40 bg-[#00A4EF]/10 shadow-[0_0_36px_rgba(0,164,239,0.38)]">
            <svg
              viewBox="0 0 24 24"
              className="h-12 w-12 sm:h-14 sm:w-14 md:h-18 md:w-18 drop-shadow-[0_0_22px_rgba(0,164,239,0.8)]"
              fill="#00A4EF"
            >
              <rect x="2" y="2" width="9.2" height="9.2" rx="1.2" />
              <rect x="12.8" y="2" width="9.2" height="9.2" rx="1.2" />
              <rect x="2" y="12.8" width="9.2" height="9.2" rx="1.2" />
              <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1.2" />
            </svg>
          </div>
          {RIGHT_CLUSTER.map((item) => {
            const rad = (item.angleDeg * Math.PI) / 180;
            const left = (50 + Math.cos(rad) * 44).toFixed(2);
            const top = (50 + Math.sin(rad) * 44).toFixed(2);
            return (
              <div
                key={item.name}
                style={{ left: `${left}%`, top: `${top}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 items-center justify-center rounded-xl border border-[#00A4EF]/45 bg-[#121316]/95 shadow-[0_0_18px_rgba(0,164,239,0.28)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill={item.color}
                >
                  <path d={item.path} />
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dual Counter-Rotating Tech Stack Constellation + Ubuntu Core */}
      <div
        ref={techStageRef}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
      >
        <div className="relative flex h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] md:h-[520px] md:w-[520px] items-center justify-center">
          <div
            ref={outerOrbitRef}
            className="absolute inset-0 rounded-full border border-white/[0.05]"
          >
            {OUTER_RING.map((icon, idx) => {
              const angle = (idx / OUTER_RING.length) * Math.PI * 2;
              const x = (50 + Math.cos(angle) * 47).toFixed(2);
              const y = (50 + Math.sin(angle) * 47).toFixed(2);
              return (
                <div
                  key={icon.name}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="intro-outer-node absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-[#22252B] bg-[#121316]/90 opacity-0 shadow-lg"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill={icon.color}>
                    <path d={icon.path} />
                  </svg>
                </div>
              );
            })}
          </div>

          <div
            ref={innerOrbitRef}
            className="absolute inset-14 sm:inset-20 rounded-full border border-[#5E6AD2]/20"
          >
            {INNER_RING.map((icon, idx) => {
              const angle = (idx / INNER_RING.length) * Math.PI * 2;
              const x = (50 + Math.cos(angle) * 48).toFixed(2);
              const y = (50 + Math.sin(angle) * 48).toFixed(2);
              return (
                <div
                  key={icon.name}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="intro-inner-node absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-[#5E6AD2]/35 bg-[#121316] opacity-0 shadow-[0_0_18px_rgba(94,106,210,0.26)]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill={icon.color}>
                    <path d={icon.path} />
                  </svg>
                </div>
              );
            })}
          </div>

          <svg
            ref={ubuntuRingRef}
            viewBox="0 0 200 200"
            className="h-24 w-24 sm:h-32 sm:w-32 opacity-0 drop-shadow-[0_0_26px_rgba(233,84,32,0.5)]"
          >
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#5E6AD2"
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

      {/* Welcome Title Stage */}
      <div
        ref={centerStageRef}
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <div className="overflow-hidden">
          <div className="cinema-title font-mono text-[11px] sm:text-xs text-[#5E6AD2] uppercase opacity-0">
            WELCOME TO THE PORTFOLIO OF
          </div>
        </div>

        <div className="overflow-hidden mt-3">
          <div className="cinema-title text-3xl sm:text-5xl font-bold text-[#F7F8F8] uppercase opacity-0">
            {PROFILE.name}
          </div>
        </div>

        <div className="mt-5 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-transparent">
          <div
            ref={beamRef}
            className="h-full w-full origin-center scale-x-0 opacity-0 bg-gradient-to-r from-transparent via-[#5E6AD2] to-transparent shadow-[0_0_18px_#5E6AD2]"
          />
        </div>

        <div className="overflow-hidden mt-4">
          <div className="cinema-title font-mono text-[10px] sm:text-xs text-[#8A8F98] uppercase opacity-0">
            {PROFILE.headline}
          </div>
        </div>
      </div>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={() => setDone(true)}
        className="absolute bottom-6 right-6 z-30 rounded-full border border-[#22252B] bg-[#121316]/90 px-3.5 py-1.5 font-mono text-[10px] tracking-widest text-[#8A8F98] hover:border-[#5E6AD2] hover:text-[#F7F8F8] transition-colors cursor-pointer"
      >
        SKIP
      </button>
    </div>
  );
}
