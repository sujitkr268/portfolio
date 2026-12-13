"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number; // depth layer 0.3 .. 1.0
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  color: string;
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(72, Math.floor((width * height) / 18000));
    const stars: Star[] = Array.from({ length: count }, (_, i) => {
      const z = 0.35 + Math.random() * 0.65;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.22 * z,
        vy: (Math.random() - 0.5) * 0.22 * z,
        radius: (Math.random() * 1.4 + 0.5) * z,
        phase: Math.random() * Math.PI * 2,
        color:
          i % 4 === 0
            ? "94, 106, 210"
            : i % 4 === 1
              ? "148, 163, 184"
              : "244, 244, 246",
      };
    });

    const mouse = { x: width * 0.5, y: height * 0.35 };
    const smoothMouse = { x: width * 0.5, y: height * 0.35 };
    let rafId = 0;
    let isVisible = true;
    let tick = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          draw();
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const draw = () => {
      if (!isVisible) return;
      tick += 0.012;

      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.04;
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // 1. Volumetric Aurora Nebulae (subtle cinematic glow clouds)
      const aurora1 = ctx.createRadialGradient(
        smoothMouse.x * 0.85 + Math.sin(tick * 0.6) * 80,
        smoothMouse.y * 0.75 + Math.cos(tick * 0.5) * 60,
        10,
        smoothMouse.x * 0.85,
        smoothMouse.y * 0.75,
        Math.max(width, height) * 0.42
      );
      aurora1.addColorStop(0, "rgba(94, 106, 210, 0.065)");
      aurora1.addColorStop(0.5, "rgba(148, 163, 184, 0.03)");
      aurora1.addColorStop(1, "rgba(7, 7, 9, 0)");
      ctx.fillStyle = aurora1;
      ctx.fillRect(0, 0, width, height);

      const aurora2X = width * 0.78 + Math.cos(tick * 0.4) * 90;
      const aurora2Y = height * 0.28 + Math.sin(tick * 0.5) * 70;
      const aurora2 = ctx.createRadialGradient(
        aurora2X,
        aurora2Y,
        10,
        aurora2X,
        aurora2Y,
        Math.max(width, height) * 0.36
      );
      aurora2.addColorStop(0, "rgba(148, 163, 184, 0.055)");
      aurora2.addColorStop(1, "rgba(7, 7, 9, 0)");
      ctx.fillStyle = aurora2;
      ctx.fillRect(0, 0, width, height);

      // 2. Depth-Layered Starfield + Mouse Constellation
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const twinkle = 0.35 + 0.35 * Math.sin(tick * 2 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${twinkle})`;
        ctx.fill();

        const mdx = s.x - smoothMouse.x;
        const mdy = s.y - smoothMouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 22000) {
          const alpha = (1 - mDistSq / 22000) * 0.22;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(smoothMouse.x, smoothMouse.y);
          ctx.strokeStyle = `rgba(94, 106, 210, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
