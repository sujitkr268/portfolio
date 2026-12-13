"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function AnimatedAvatar() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(".avatar-float", {
        y: -6,
        scale: 1.025,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".avatar-ring-outer", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 24,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".avatar-scanline", {
        y: 260,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#08090A]"
    >
      {/* Animated Anime Portrait */}
      <div className="avatar-float relative h-full w-full">
        <Image
          src="/anime-avatar.jpg"
          alt="Animated anime developer portrait of Sujit Kumar"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 440px"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle Orbital Telemetry Ring Overlay */}
      <svg
        viewBox="0 0 280 210"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        <circle
          cx="140"
          cy="105"
          r="92"
          fill="none"
          stroke="rgba(94, 106, 210, 0.22)"
          strokeWidth="1"
          strokeDasharray="6 10"
          className="avatar-ring-outer"
        />
      </svg>

      {/* Subtle Holographic Scanline */}
      <div
        aria-hidden="true"
        className="avatar-scanline pointer-events-none absolute inset-x-0 -top-4 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#5E6AD2]/40 to-transparent"
      />

      {/* Bottom editorial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#08090A] via-transparent to-transparent opacity-85"
      />
    </div>
  );
}
