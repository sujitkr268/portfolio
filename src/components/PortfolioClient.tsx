"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import VelocityMarquee from "./VelocityMarquee";
import AmbientCanvas from "./AmbientCanvas";
import LinuxCodeBackdrop from "./LinuxCodeBackdrop";
import TechBackdrop from "./TechBackdrop";
import CinematicOpening from "./CinematicOpening";
import AboutAndCredentials from "./AboutAndCredentials";
import TechMatrix from "./TechMatrix";
import ProjectShowcase from "./ProjectShowcase";
import OpenSourceProof from "./OpenSourceProof";
import CodingStats from "./CodingStats";
import ContactFooter from "./ContactFooter";
import TerminalModal from "./TerminalModal";
import ResumeModal from "./ResumeModal";
import SoundEngine from "./SoundEngine";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PortfolioClient() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(".ambient-orb-left", {
        yPercent: 25,
        xPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      gsap.to(".ambient-orb-right", {
        yPercent: -25,
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });
    },
    { scope: rootRef }
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <SoundEngine>
      <div ref={rootRef} className="relative z-10 min-h-screen">
      {/* Cinematic Ambient Atmospheric Glows & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="ambient-orb-left absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-[#5E6AD2]/[0.07] blur-[140px]" />
        <div className="ambient-orb-right absolute top-1/3 -right-32 h-[540px] w-[540px] rounded-full bg-[#94A3B8]/[0.07] blur-[150px]" />
        <div className="cinematic-vignette absolute inset-0" />
      </div>

      <CinematicOpening />
      <AmbientCanvas />
      <TechBackdrop />
      <LinuxCodeBackdrop />
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />
      <main id="main-content" className="relative z-10">
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <VelocityMarquee />
        <ProjectShowcase />
        <OpenSourceProof />
        <AboutAndCredentials />
        <TechMatrix />
        <CodingStats />
      </main>
      <div className="relative z-10">
        <ContactFooter onOpenTerminal={() => setTerminalOpen(true)} />
      </div>
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121316]/90 px-3.5 py-2 font-mono text-[11px] text-zinc-200 backdrop-blur-md hover:border-[#5E6AD2] hover:text-[#5E6AD2] transition-colors shadow-lg cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5 text-[#5E6AD2]" />
          <span>TOP</span>
        </button>
      )}
      </div>
    </SoundEngine>
  );
}
