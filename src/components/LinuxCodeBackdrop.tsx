"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINUX_LOG_LINES = [
  { kind: "cmd", text: "sujit@ubuntu:~> uname -srm && whoami" },
  { kind: "out", text: "Linux ubuntu-node 6.8.0-x86_64 · sujitkr268" },
  { kind: "ok", text: "[ OK ] Mounted workspace /home/sujitkr268/portfolio" },
  { kind: "cmd", text: "sujit@ubuntu:~> cat /etc/academic-profile.conf" },
  { kind: "out", text: "INSTITUTION=Haldia_Institute_of_Technology  CGPA=9.06/10.0" },
  { kind: "cmd", text: "sujit@ubuntu:~> git log --oneline --merges -n 4" },
  { kind: "ok", text: "a91f3c2 Merge PR #25508 meshery/meshery theme tokens" },
  { kind: "ok", text: "7b4e10d Merge PR #286 Riya-Kharade/PetSathi leaderboard" },
  { kind: "ok", text: "4c88d19 Merge PR #2 varshahikity/paypal-ai-hackathon" },
  { kind: "ok", text: "2f19a0e Merge PR #1032 GoldRay19/Civic-Help-Setu" },
  { kind: "cmd", text: "sujit@ubuntu:~> systemctl status farmos-gemini-engine" },
  { kind: "out", text: "● Active: agmarknet + open-meteo + openrouteservice -> neon-pg" },
  { kind: "cmd", text: "sujit@ubuntu:~> ollama run open-weight-llm --task digest" },
  { kind: "out", text: "Summarizing multi-participant logs -> morning_briefing.json" },
  { kind: "cmd", text: "sujit@ubuntu:~> node verify-wallet.mjs --provider ethers" },
  { kind: "ok", text: "[ VERIFIED ] Zero-credential ECDSA signature check-in OK" },
  { kind: "cmd", text: "sujit@ubuntu:~> touchgrass --duration 30m --mode sensory" },
  { kind: "out", text: "Generated structured screen-free outdoor expedition" },
  { kind: "cmd", text: "sujit@ubuntu:~> python3 -m fastapi --app repopilot_ai.main" },
  { kind: "ok", text: "[ READY ] Autonomous open-source engineering pipeline online" },
  { kind: "cmd", text: "sujit@ubuntu:~> echo \"Thanks for scrolling through sujitkr268's build\"" },
  { kind: "out", text: "Session telemetry complete · exit code 0" },
];

export default function LinuxCodeBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ubuntuLogoRef = useRef<SVGSVGElement>(null);
  const [visibleCount, setVisibleCount] = useState<number>(3);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const logo = ubuntuLogoRef.current;
      if (!logo) return;

      const spinTween = gsap.to(logo, {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 22,
        repeat: -1,
        ease: "none",
      });

      let settleTween: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const dir = velocity >= 0 ? 1 : -1;
          const boost = Math.min(Math.abs(velocity) / 280, 5);
          spinTween.timeScale(dir * (1 + boost));

          if (settleTween) settleTween.kill();
          settleTween = gsap.to(spinTween, {
            timeScale: dir,
            duration: 0.75,
            ease: "power2.out",
          });
        },
      });
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const updateFromScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const count = Math.max(
        3,
        Math.min(
          LINUX_LOG_LINES.length,
          Math.floor(3 + progress * (LINUX_LOG_LINES.length - 3))
        )
      );
      setVisibleCount(count);
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const visibleLines = LINUX_LOG_LINES.slice(
    Math.max(0, visibleCount - 14),
    visibleCount
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-end justify-between gap-6 overflow-hidden p-5 sm:p-10 select-none"
    >
      {/* Left Side: Rotating Ubuntu Linux Logo (visible on mobile, tablet & desktop) */}
      <div className="flex shrink-0 items-center justify-center opacity-[0.38] drop-shadow-[0_0_24px_rgba(233,84,32,0.25)]">
        <svg
          ref={ubuntuLogoRef}
          viewBox="0 0 200 200"
          className="h-24 w-24 sm:h-44 sm:w-44 md:h-56 md:w-56 lg:h-64 lg:w-64"
        >
          {/* Outer subtle telemetry ring */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#5E6AD2"
            strokeWidth="1.2"
            strokeDasharray="4 8"
          />

          {/* Ubuntu Circle of Friends: 3 Segmented Arcs */}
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

          {/* 3 Circle Nodes (120 degrees apart around r=68) */}
          <circle
            cx="100"
            cy="32"
            r="12"
            fill="#08090A"
            stroke="#E95420"
            strokeWidth="4.5"
          />
          <circle
            cx="158.9"
            cy="134"
            r="12"
            fill="#08090A"
            stroke="#E95420"
            strokeWidth="4.5"
          />
          <circle
            cx="41.1"
            cy="134"
            r="12"
            fill="#08090A"
            stroke="#E95420"
            strokeWidth="4.5"
          />
        </svg>
      </div>

      {/* Right Side: Scroll-Driven Linux Terminal Runner */}
      <div className="w-full sm:max-w-xl rounded-xl border border-white/[0.06] bg-[#08090A]/55 p-3.5 font-mono text-[11px] sm:text-xs leading-6 opacity-[0.55] backdrop-blur-sm">
        {visibleLines.map((line, i) => {
          const colorClass =
            line.kind === "cmd"
              ? "text-[#5E6AD2]"
              : line.kind === "ok"
                ? "text-[#3FB950]"
                : "text-[#8A8F98]";
          return (
            <div key={`${line.text}-${i}`} className={`${colorClass} truncate`}>
              {line.text}
            </div>
          );
        })}
        <div className="text-[#5E6AD2] animate-pulse">_</div>
      </div>
    </div>
  );
}
