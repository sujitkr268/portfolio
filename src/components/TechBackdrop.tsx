"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  siAxios,
  siC,
  siCss,
  siEthereum,
  siExpress,
  siFastapi,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siMongoose,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siReact,
  siReactrouter,
  siRender,
  siSqlite,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siUbuntu,
  siVercel,
  siVite,
  siPython,
} from "simple-icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BgIconItem {
  title: string;
  path: string;
  color: string;
  top: string;
  left: string;
  size: number;
  dir: 1 | -1;
}

const BACKDROP_ICONS: BgIconItem[] = [
  { title: "React", path: siReact.path, color: "#61DAFB", top: "9%", left: "3%", size: 34, dir: 1 },
  { title: "Next.js", path: siNextdotjs.path, color: "#F7F8F8", top: "14%", left: "93%", size: 32, dir: -1 },
  { title: "TypeScript", path: siTypescript.path, color: "#3178C6", top: "11%", left: "44%", size: 28, dir: 1 },
  { title: "JavaScript", path: siJavascript.path, color: "#F7DF1E", top: "18%", left: "58%", size: 28, dir: -1 },
  { title: "Python", path: siPython.path, color: "#3776AB", top: "10%", left: "82%", size: 34, dir: 1 },
  { title: "Java", path: siOpenjdk.path, color: "#ED8B00", top: "24%", left: "94%", size: 32, dir: -1 },
  { title: "C", path: siC.path, color: "#A8B9CC", top: "25%", left: "4%", size: 30, dir: 1 },
  { title: "HTML5", path: siHtml5.path, color: "#E34F26", top: "29%", left: "34%", size: 28, dir: -1 },
  { title: "CSS3", path: siCss.path, color: "#663399", top: "27%", left: "52%", size: 28, dir: 1 },
  { title: "Tailwind CSS", path: siTailwindcss.path, color: "#06B6D4", top: "24%", left: "76%", size: 32, dir: -1 },
  { title: "Vite", path: siVite.path, color: "#646CFF", top: "38%", left: "2%", size: 34, dir: 1 },
  { title: "Framer Motion", path: siFramer.path, color: "#F7F8F8", top: "40%", left: "24%", size: 28, dir: -1 },
  { title: "React Router", path: siReactrouter.path, color: "#CA4245", top: "39%", left: "46%", size: 30, dir: 1 },
  { title: "FastAPI", path: siFastapi.path, color: "#009688", top: "37%", left: "68%", size: 32, dir: -1 },
  { title: "Node.js", path: siNodedotjs.path, color: "#5FA04E", top: "41%", left: "92%", size: 34, dir: 1 },
  { title: "Express", path: siExpress.path, color: "#F7F8F8", top: "52%", left: "4%", size: 32, dir: -1 },
  { title: "Swagger", path: siSwagger.path, color: "#85EA2D", top: "54%", left: "33%", size: 28, dir: 1 },
  { title: "Axios", path: siAxios.path, color: "#5A29E4", top: "51%", left: "57%", size: 28, dir: -1 },
  { title: "PostgreSQL", path: siPostgresql.path, color: "#4169E1", top: "53%", left: "89%", size: 34, dir: 1 },
  { title: "Supabase", path: siSupabase.path, color: "#3FCF8E", top: "64%", left: "3%", size: 30, dir: -1 },
  { title: "MongoDB", path: siMongodb.path, color: "#47A248", top: "66%", left: "27%", size: 32, dir: 1 },
  { title: "Mongoose", path: siMongoose.path, color: "#E11D48", top: "63%", left: "48%", size: 30, dir: -1 },
  { title: "SQLite", path: siSqlite.path, color: "#38BDF8", top: "67%", left: "70%", size: 30, dir: 1 },
  { title: "Ollama", path: siOllama.path, color: "#F7F8F8", top: "77%", left: "5%", size: 32, dir: 1 },
  { title: "Ethereum / ethers.js", path: siEthereum.path, color: "#818CF8", top: "78%", left: "39%", size: 30, dir: -1 },
  { title: "Git", path: siGit.path, color: "#F05032", top: "76%", left: "60%", size: 32, dir: 1 },
  { title: "GitHub", path: siGithub.path, color: "#F7F8F8", top: "78%", left: "92%", size: 32, dir: -1 },
  { title: "GitHub Actions", path: siGithubactions.path, color: "#2088FF", top: "89%", left: "4%", size: 30, dir: 1 },
  { title: "Vercel", path: siVercel.path, color: "#F7F8F8", top: "90%", left: "30%", size: 28, dir: -1 },
  { title: "Render", path: siRender.path, color: "#46E3B7", top: "88%", left: "51%", size: 28, dir: 1 },
  { title: "Postman", path: siPostman.path, color: "#FF6C37", top: "90%", left: "72%", size: 30, dir: -1 },
  { title: "Ubuntu", path: siUbuntu.path, color: "#E95420", top: "88%", left: "94%", size: 30, dir: 1 },
  { title: "Linux", path: siLinux.path, color: "#FCC624", top: "46%", left: "95%", size: 30, dir: -1 },
];

export default function TechBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const nodes = gsap.utils.toArray<HTMLElement>(".bg-tech-icon");
      nodes.forEach((node, idx) => {
        const dir = BACKDROP_ICONS[idx]?.dir ?? 1;
        gsap.to(node, {
          rotation: dir * 360,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {BACKDROP_ICONS.map((icon) => (
        <div
          key={icon.title}
          style={{ top: icon.top, left: icon.left }}
          className="bg-tech-icon absolute opacity-[0.42] drop-shadow-[0_0_10px_rgba(94,106,210,0.22)] will-change-transform"
          title={icon.title}
        >
          <svg
            viewBox="0 0 24 24"
            width={icon.size}
            height={icon.size}
            fill={icon.color}
          >
            <path d={icon.path} />
          </svg>
        </div>
      ))}
    </div>
  );
}
