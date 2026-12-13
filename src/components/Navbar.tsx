"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  FileText,
  Menu,
  Moon,
  Music,
  Sun,
  TerminalSquare,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { useSound } from "./SoundEngine";

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: "projects", label: "PROJECTS", href: "#projects" },
  { id: "opensource", label: "OPEN SOURCE", href: "#opensource" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "stack", label: "STACK", href: "#stack" },
  { id: "stats", label: "STATS", href: "#stats" },
];

export default function Navbar({
  onOpenTerminal,
  onOpenResume,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const { musicOn, sfxOn, toggleMusic, toggleSfx } = useSound();

  useEffect(() => {
    // Strictly default to Dark theme on load unless user explicitly toggled Light in sujit_theme_v2
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
    try {
      const saved = localStorage.getItem("sujit_theme_v2");
      if (saved === "light") {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        requestAnimationFrame(() => setIsLight(true));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    setIsLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", next);
      document.documentElement.classList.toggle("dark", !next);
      try {
        localStorage.setItem("sujit_theme_v2", next ? "light" : "dark");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#08090A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 sm:gap-3 font-mono text-sm tracking-wider text-zinc-100 shrink-0"
        >
          <span className="font-semibold tracking-widest group-hover:text-[#5E6AD2] transition-colors">
            {PROFILE.brandHandle}
          </span>
          <span className="hidden xl:inline text-xs text-zinc-500">
            {PROFILE.handle}
          </span>
        </a>

        {/* Desktop Navigation Links (lg+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 font-mono text-xs tracking-widest text-zinc-400"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#5E6AD2] font-semibold"
                    : "hover:text-zinc-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveDot"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#5E6AD2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Theme, Music, SFX, Resume, Ask AI + Mobile/Tablet Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            title={isLight ? "Dark Mode" : "Light Mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#121316] text-[#8A8F98] hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {isLight ? (
              <Moon className="h-3.5 w-3.5 text-[#5E6AD2]" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-[#FACC15]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicOn ? "Turn off ambient music" : "Turn on ambient music"}
            title={musicOn ? "Ambient Synth: ON" : "Ambient Synth: OFF"}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2 sm:px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
              musicOn
                ? "border-[#5E6AD2] bg-[#5E6AD2]/20 text-indigo-200"
                : "border-white/15 bg-[#121316] text-[#8A8F98] hover:text-zinc-100"
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">
              {musicOn ? "SYNTH ON" : "SYNTH OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSfx}
            aria-label={sfxOn ? "Mute click sound" : "Unmute click sound"}
            title={sfxOn ? "Click Sound: ON" : "Click Sound: OFF"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#121316] text-[#8A8F98] hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {sfxOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#3FB950]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          <MagneticButton
            onClick={onOpenResume}
            ariaLabel="Open printable resume dossier"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#121316] px-2.5 sm:px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#94A3B8]/60 hover:text-[#94A3B8] transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[#94A3B8]" />
            <span className="hidden sm:inline">RESUME</span>
          </MagneticButton>

          <MagneticButton
            onClick={onOpenTerminal}
            ariaLabel="Ask Sujit AI assistant"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md border border-white/15 bg-[#121316] px-2.5 sm:px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors cursor-pointer"
          >
            <TerminalSquare className="h-3.5 w-3.5 text-[#5E6AD2]" />
            <span>ASK AI</span>
            <kbd className="hidden md:inline-block rounded border border-white/10 bg-black/50 px-1.5 py-0.5 text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </MagneticButton>

          {/* Mobile & Tablet Menu Button (< lg) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#121316] text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#08090A]/95 backdrop-blur-md"
          >
            <div className="flex flex-col px-4 py-3 space-y-1 font-mono text-xs tracking-wider">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 transition-colors ${
                      isActive
                        ? "bg-[#5E6AD2]/15 text-[#5E6AD2] font-semibold"
                        : "text-zinc-300 hover:bg-[#121316]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 1px Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#5E6AD2] to-[#94A3B8]"
      />
    </header>
  );
}
