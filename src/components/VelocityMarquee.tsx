"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRIMARY_ITEMS = [
  "/// FULL-STACK ENGINEERING",
  "/// AGENTIC AI PIPELINES",
  "/// WEB3 IDENTITY",
  "/// NEXT.JS & FASTAPI",
];

const SECONDARY_ITEMS = [
  "/// REACT & TYPESCRIPT",
  "/// GOOGLE GEMINI & OLLAMA",
  "/// POSTGRESQL & MONGODB",
  "/// ETHERS.JS & METAMASK",
];

export default function VelocityMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const topTrack = topTrackRef.current;
      const bottomTrack = bottomTrackRef.current;
      if (!topTrack || !bottomTrack) return;

      const topAnim = gsap.to(topTrack, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: "none",
      });

      const bottomAnim = gsap.fromTo(
        bottomTrack,
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 28,
          ease: "none",
        }
      );

      let resetTween: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const direction = velocity >= 0 ? 1 : -1;
          const speedBoost = Math.min(Math.abs(velocity) / 450, 3.2);
          const targetScale = direction * (1 + speedBoost);

          topAnim.timeScale(targetScale);
          bottomAnim.timeScale(targetScale);

          if (resetTween) resetTween.kill();
          resetTween = gsap.to([topAnim, bottomAnim], {
            timeScale: direction,
            duration: 0.65,
            ease: "power2.out",
          });
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/10 bg-[#121216]/80 py-5 select-none"
    >
      {/* Top Track */}
      <div className="flex overflow-hidden">
        <div
          ref={topTrackRef}
          className="flex shrink-0 items-center whitespace-nowrap font-mono text-sm sm:text-base font-semibold tracking-[0.2em] text-[#5E6AD2]"
        >
          {[...PRIMARY_ITEMS, ...PRIMARY_ITEMS, ...PRIMARY_ITEMS, ...PRIMARY_ITEMS].map(
            (text, idx) => (
              <span key={idx} className="mx-4">
                {text}
              </span>
            )
          )}
        </div>
      </div>

      {/* Bottom Reverse Track */}
      <div className="mt-2 flex overflow-hidden">
        <div
          ref={bottomTrackRef}
          className="flex shrink-0 items-center whitespace-nowrap font-mono text-xs sm:text-sm tracking-[0.22em] text-zinc-400"
        >
          {[
            ...SECONDARY_ITEMS,
            ...SECONDARY_ITEMS,
            ...SECONDARY_ITEMS,
            ...SECONDARY_ITEMS,
          ].map((text, idx) => (
            <span key={idx} className="mx-4 hover:text-[#94A3B8] transition-colors">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
