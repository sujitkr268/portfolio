"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  CloudSun,
  Compass,
  ExternalLink,
  KeyRound,
  Layers,
  MessageSquareText,
  ShoppingCart,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { GithubIcon } from "./Icons";
import ProjectDrawer from "./ProjectDrawer";

/* --- Interactive Project Concept Previews --- */

function FarmOSSimulator() {
  const [crop, setCrop] = useState<"Wheat" | "Paddy" | "Potato">("Wheat");
  const [weather, setWeather] = useState<"Clear" | "Rain Alert">("Clear");

  const recommendations: Record<
    string,
    { mandi: string; distance: string; window: string; advice: string }
  > = {
    "Wheat-Clear": {
      mandi: "Durgapur Regulated Mandi",
      distance: "14 km · Optimal Route",
      window: "Sell within 48 hrs",
      advice:
        "Clear sky preserves grain moisture; nearby mandi shows strongest margin after transport cost.",
    },
    "Wheat-Rain Alert": {
      mandi: "Bardhaman Covered Yard",
      distance: "38 km · Highway Route",
      window: "Dispatch Today (Before 16:00)",
      advice:
        "Incoming rain risk detected via Open-Meteo; prioritize covered storage yard over open auction.",
    },
    "Paddy-Clear": {
      mandi: "Haldia Agro Hub",
      distance: "22 km · Low Traffic",
      window: "Hold 24 hrs · Peak Demand",
      advice:
        "Agmarknet spread favors Haldia Hub; favorable dry conditions allow optimal dispatch timing.",
    },
    "Paddy-Rain Alert": {
      mandi: "Local Procurement Center",
      distance: "9 km · Shortest Path",
      window: "Immediate Covered Drop",
      advice:
        "OpenRouteService selects nearest dry-intake center to minimize spoilage during rain window.",
    },
    "Potato-Clear": {
      mandi: "Asansol Wholesale Market",
      distance: "29 km · Cold Chain",
      window: "Morning Auction Slot",
      advice:
        "Stable weather enables longer haul to higher-demand regional wholesale buyer.",
    },
    "Potato-Rain Alert": {
      mandi: "Durgapur Cold Storage Link",
      distance: "11 km · Direct Access",
      window: "Store 72 hrs / Skip Wet Transit",
      advice:
        "High humidity alert; Gemini Opportunity Engine advises short-distance cold storage.",
    },
  };

  const result = recommendations[`${crop}-${weather}`];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22252B] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#3FB950]">
          <CloudSun className="h-3.5 w-3.5" />
          INTERACTIVE PREVIEW · GEMINI OPPORTUNITY ENGINE
        </span>
        <div className="flex gap-1.5 font-mono text-[11px]">
          {(["Wheat", "Paddy", "Potato"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCrop(c)}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                crop === c
                  ? "bg-[#5E6AD2] text-white font-semibold"
                  : "bg-[#1A1D24] text-[#8A8F98] hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 font-mono text-[11px]">
        <span className="text-[#62666D]">WEATHER INPUT:</span>
        {(["Clear", "Rain Alert"] as const).map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWeather(w)}
            className={`rounded border px-2.5 py-1 transition-colors cursor-pointer ${
              weather === w
                ? "border-[#5E6AD2] bg-[#5E6AD2]/15 text-[#F7F8F8]"
                : "border-[#22252B] bg-[#08090A] text-[#8A8F98]"
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#22252B] bg-[#08090A] p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[#F7F8F8] font-semibold">{result.mandi}</span>
          <span className="text-[#3FB950]">{result.window}</span>
        </div>
        <div className="font-mono text-[11px] text-[#8A8F98]">
          {result.distance}
        </div>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-1 border-t border-[#22252B]">
          {result.advice}
        </p>
      </div>
    </div>
  );
}

function SlothDigestSimulator() {
  const [mode, setMode] = useState<"raw" | "tldr">("raw");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22252B] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5E6AD2]">
          <MessageSquareText className="h-3.5 w-3.5" />
          INTERACTIVE PREVIEW · LOCAL OLLAMA SUMMARIZER
        </span>
        <div className="flex gap-1.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode("raw")}
            className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
              mode === "raw"
                ? "bg-[#5E6AD2] text-white font-semibold"
                : "bg-[#1A1D24] text-[#8A8F98] hover:text-white"
            }`}
          >
            Raw Group Chat (142 msgs)
          </button>
          <button
            type="button"
            onClick={() => setMode("tldr")}
            className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
              mode === "tldr"
                ? "bg-[#3FB950] text-[#08090A] font-semibold"
                : "bg-[#1A1D24] text-[#8A8F98] hover:text-white"
            }`}
          >
            Sloth AI TL;DR
          </button>
        </div>
      </div>

      {mode === "raw" ? (
        <div className="space-y-2 rounded-xl border border-[#22252B] bg-[#08090A] p-4 font-mono text-xs text-[#8A8F98]">
          <div>[08:12] Priya: Wait did we push the FastAPI auth hotfix yet?</div>
          <div>[08:14] Rohan: Checking PR #42, also Neon DB URL changed in staging</div>
          <div>[08:15] Aman: Demo moved to 3 PM! Need slides by 1:30 PM</div>
          <div>[08:19] Priya: @Sujit can you verify the Swagger schema before noon?</div>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-[#3FB950]/40 bg-[#08090A] p-4">
          <div className="font-mono text-[11px] text-[#3FB950]">
            KEY DECISIONS &amp; ACTION ITEMS · 142 MSGS CONDENSED
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-200">
            <li>• <span className="text-zinc-400 font-mono text-[11px]">[DECISION]</span> Demo shifted to 3:00 PM — deck due 1:30 PM.</li>
            <li>• <span className="text-zinc-400 font-mono text-[11px]">[ACTION @Sujit]</span> Verify Swagger schema before 12:00 PM.</li>
            <li>• <span className="text-zinc-400 font-mono text-[11px]">[INFRA]</span> Update Neon DB staging URL after PR #42.</li>
          </ul>
          <div className="rounded bg-[#121316] px-3 py-2 font-mono text-[11px] text-[#8A8F98]">
            Suggested Reply: &ldquo;On it — verifying Swagger schema now and updating staging env.&rdquo;
          </div>
        </div>
      )}
    </div>
  );
}

function WalletAuthSimulator() {
  const [verified, setVerified] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22252B] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#3FB950]">
          <KeyRound className="h-3.5 w-3.5" />
          INTERACTIVE PREVIEW · METAMASK + ETHERS.JS
        </span>
        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className={`rounded-md px-3 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
            verified
              ? "bg-[#1A1D24] text-[#8A8F98] hover:text-white border border-[#22252B]"
              : "bg-[#5E6AD2] text-white hover:bg-[#7C86E8]"
          }`}
        >
          {verified ? "Reset Pass" : "Connect MetaMask & Verify Ticket"}
        </button>
      </div>

      <div className="rounded-xl border border-[#22252B] bg-[#08090A] p-4 font-mono text-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[#8A8F98]">Auth Method:</span>
          <span className="text-[#F7F8F8]">Zero-Password ECDSA Signature</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#8A8F98]">Challenge Nonce:</span>
          <span className="text-[#8A8F98]">0x9f4a...7c21</span>
        </div>
        <div className="flex items-center justify-between border-t border-[#22252B] pt-2.5">
          <span className="text-[#8A8F98]">Pass Status:</span>
          {verified ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3FB950]/40 bg-[#3FB950]/10 px-2.5 py-0.5 text-[#3FB950] font-semibold"
            >
              <CheckCircle2 className="h-3.5 w-3.5 animate-pulse" />
              VERIFIED ON-CHAIN (0x71C...89A)
            </motion.span>
          ) : (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-amber-300">
              PENDING SIGNATURE
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function TouchGrassSimulator() {
  const [weather, setWeather] = useState<"Sunny" | "Cloudy" | "Evening">("Sunny");
  const [missionIdx, setMissionIdx] = useState(0);

  const missions: Record<"Sunny" | "Cloudy" | "Evening", string[]> = {
    Sunny: [
      "Step outside without headphones for 15 mins. Count 5 distinct architectural textures and track shadow angles.",
      "Walk a 1.5km sunlit loop. Spot 3 natural color gradients and pause at a quiet bench for 3 minutes.",
    ],
    Cloudy: [
      "Take a brisk 20-minute walk under overcast skies. Notice wind direction and listen for 4 distant ambient sounds.",
      "Explore an unfamiliar side street for 15 minutes. Sketch or note 3 interesting storefront or tree patterns.",
    ],
    Evening: [
      "Screen-free twilight walk: leave your phone in your pocket and observe streetlamps flickering on along a 1km path.",
      "15-minute evening reset: step onto a terrace or park path, breathe 4-7-8, and spot the first visible stars.",
    ],
  };

  const currentMission = missions[weather][missionIdx % missions[weather].length];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22252B] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5E6AD2]">
          <Compass className="h-3.5 w-3.5" />
          INTERACTIVE PREVIEW · MISSION PIPELINE
        </span>
        <div className="flex gap-1.5 font-mono text-[11px]">
          {(["Sunny", "Cloudy", "Evening"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => {
                setWeather(w);
                setMissionIdx(0);
              }}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                weather === w
                  ? "bg-[#5E6AD2] text-white font-semibold"
                  : "bg-[#1A1D24] text-[#8A8F98] hover:text-white"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#22252B] bg-[#08090A] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="font-mono text-[11px] text-[#3FB950]">
            SENSORY MISSION · {weather.toUpperCase()} MODE
          </div>
          <button
            type="button"
            onClick={() => setMissionIdx((i) => i + 1)}
            className="rounded-md bg-[#5E6AD2] px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-[#7C86E8] transition-colors cursor-pointer"
          >
            Generate Outdoor Mission
          </button>
        </div>
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
          {currentMission}
        </p>
      </div>
    </div>
  );
}

function SmartCartSimulator() {
  const [query, setQuery] = useState<
    "ANC Headphones < ₹3,000" | "Ergonomic Mechanical Keyboard" | "4K USB-C Monitor"
  >("ANC Headphones < ₹3,000");

  const comparisons: Record<
    "ANC Headphones < ₹3,000" | "Ergonomic Mechanical Keyboard" | "4K USB-C Monitor",
    { winner: string; score: string; pros: string; cons: string }
  > = {
    "ANC Headphones < ₹3,000": {
      winner: "Soundcore Q20i (₹2,799)",
      score: "9.2 / 10 Best Value",
      pros: "Hybrid ANC, 40hr battery, multipoint Bluetooth",
      cons: "Micro-USB/older plastic hinge feel",
    },
    "Ergonomic Mechanical Keyboard": {
      winner: "Keychron K2 V2 Hot-Swap (₹6,499)",
      score: "9.4 / 10 Best Value",
      pros: "Mac/Linux layout, tactile Gateron switches, compact 75%",
      cons: "Tall front profile without wrist rest",
    },
    "4K USB-C Monitor": {
      winner: "LG 27UP850-W 27\" IPS (₹31,999)",
      score: "9.1 / 10 Best Value",
      pros: "96W USB-C PD, 95% DCI-P3, crisp text scaling",
      cons: "60Hz refresh rate, basic built-in speakers",
    },
  };

  const active = comparisons[query];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22252B] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5E6AD2]">
          <ShoppingCart className="h-3.5 w-3.5" />
          INTERACTIVE PREVIEW · SMARTCART AI COMPARISON
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
        {(
          [
            "ANC Headphones < ₹3,000",
            "Ergonomic Mechanical Keyboard",
            "4K USB-C Monitor",
          ] as const
        ).map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setQuery(q)}
            className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
              query === q
                ? "bg-[#5E6AD2] text-white font-semibold"
                : "bg-[#1A1D24] text-[#8A8F98] hover:text-white"
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#22252B] bg-[#08090A] p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[#F7F8F8] font-semibold">{active.winner}</span>
          <span className="rounded bg-[#3FB950]/15 px-2 py-0.5 text-[#3FB950] font-semibold">
            {active.score}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#22252B] text-xs">
          <div className="text-zinc-300">
            <span className="font-mono text-[11px] text-[#3FB950]">PROS: </span>
            {active.pros}
          </div>
          <div className="text-zinc-400">
            <span className="font-mono text-[11px] text-amber-400">CONS: </span>
            {active.cons}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectSimulator({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "farmos":
      return <FarmOSSimulator />;
    case "smartcart-ai":
      return <SmartCartSimulator />;
    case "sloth-digest":
      return <SlothDigestSimulator />;
    case "wallet-event-registration":
      return <WalletAuthSimulator />;
    case "touchgrass-ai":
      return <TouchGrassSimulator />;
    default:
      return null;
  }
}

export default function ProjectShowcase() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(category));

  const activeProject =
    filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0];

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#22252B]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-[#22252B] pb-6">
          <div>
            <span className="font-mono text-xs tracking-wider text-[#5E6AD2]">
              Featured Work · Interactive Workbench
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F8F8]">
              Selected Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#22252B] bg-[#121316] p-1.5 font-mono text-xs">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const nextList =
                      cat === "All"
                        ? PROJECTS
                        : PROJECTS.filter((p) => p.categories.includes(cat));
                    if (nextList[0]) setActiveId(nextList[0].id);
                  }}
                  className={`relative rounded-lg px-3.5 py-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-[#8A8F98] hover:text-[#F7F8F8]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#5E6AD2]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split-Screen Interactive Workbench (No Repetitive Boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Editorial Project Index */}
          <div className="lg:col-span-5 divide-y divide-[#22252B] border-y border-[#22252B]">
            {filteredProjects.map((project) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`group w-full text-left py-5 px-4 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#121316] border-l-2 border-l-[#5E6AD2]"
                      : "hover:bg-[#121316]/50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span
                      className={
                        isSelected ? "text-[#5E6AD2] font-semibold" : "text-[#62666D]"
                      }
                    >
                      {project.index}
                    </span>
                    <span className="text-[11px] text-[#62666D] group-hover:text-[#8A8F98]">
                      {isSelected ? "ACTIVE PREVIEW" : "SELECT →"}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#F7F8F8] group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#8A8F98]">
                    {project.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Live Interactive Stage */}
          {activeProject && (
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="border-beam lab-card rounded-2xl p-6 sm:p-8 space-y-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-[#5E6AD2]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>
                          {activeProject.index} · {activeProject.subtitle}
                        </span>
                      </div>
                      <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#F7F8F8]">
                        {activeProject.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDrawerProject(activeProject)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#22252B] bg-[#08090A] px-3 py-2 font-mono text-xs text-[#8A8F98] hover:border-[#3A3F4B] hover:text-white transition-colors cursor-pointer"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>ARCHITECTURE</span>
                      </button>

                      {activeProject.liveUrl && (
                        <MagneticButton
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2EA043]/45 bg-[#2EA043]/15 px-3.5 py-2 font-mono text-xs font-semibold text-[#3FB950] hover:bg-[#2EA043]/25 transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </MagneticButton>
                      )}

                      <MagneticButton
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#5E6AD2] px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-[#7C86E8] transition-colors"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>CODE</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                    {activeProject.summary}
                  </p>

                  {/* Interactive Concept Demo */}
                  <div className="rounded-xl border border-[#22252B] bg-[#1A1D24]/40 p-4 sm:p-5">
                    <ProjectSimulator projectId={activeProject.id} />
                  </div>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-2 border-t border-[#22252B] pt-4">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#22252B] bg-[#1A1D24] px-2.5 py-1 font-mono text-[11px] text-[#8A8F98]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <ProjectDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
