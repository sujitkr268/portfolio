"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import {
  CREDENTIALS,
  EXPERIENCE,
  OPEN_SOURCE_PRS,
  PROFILE,
  PROJECTS,
  TECH_GROUPS,
} from "@/data/profile";

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  lines: string[];
}

const SUGGESTED_QUESTIONS = [
  "Who is Sujit?",
  "Experience & Internships",
  "Tell me about his AI projects",
  "Education & Certifications",
  "Full tech stack",
  "Contact & profiles",
];

function generateSujitAnswer(rawQuery: string): string[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  // Specific project lookups
  const matchedProject = PROJECTS.find(
    (p) =>
      q.includes(p.title.toLowerCase()) ||
      q.includes(p.id.replace(/-/g, " "))
  );
  if (matchedProject) {
    return [
      `${matchedProject.title} — ${matchedProject.subtitle}`,
      matchedProject.summary,
      `Tech Stack: ${matchedProject.tags.join(", ")}`,
      `GitHub: ${matchedProject.repoUrl}${
        matchedProject.liveUrl ? ` | Live Demo: ${matchedProject.liveUrl}` : ""
      }`,
    ];
  }

  // Internships & Work Experience
  if (
    q.includes("intern") ||
    q.includes("experience") ||
    q.includes("uptoskills") ||
    q.includes("flyrank") ||
    q.includes("gssoc") ||
    q.includes("nexus") ||
    q.includes("job")
  ) {
    return [
      "Sujit's Verified Internships & Open-Source Experience:",
      ...EXPERIENCE.map(
        (e) => `• ${e.role} | ${e.organization} (${e.period}): ${e.summary}`
      ),
    ];
  }

  // AI / LLM / Gemini / Ollama
  if (
    q.includes("ai") ||
    q.includes("llm") ||
    q.includes("gemini") ||
    q.includes("ollama") ||
    q.includes("agent")
  ) {
    const aiProjects = PROJECTS.filter((p) =>
      p.categories.includes("Applied AI")
    );
    return [
      "Sujit focuses on Applied & Agentic AI using Google Gemini API, Ollama, Open-Weight LLMs, Prompt Engineering, and Multi-Agent Workflows.",
      ...aiProjects.map(
        (p) => `• ${p.title}: ${p.summary}`
      ),
      "Credential: Generative AI for All — Microsoft & Physics Wallah (Verified Credential).",
    ];
  }

  // Web3 / MetaMask / ethers.js
  if (
    q.includes("web3") ||
    q.includes("blockchain") ||
    q.includes("wallet") ||
    q.includes("metamask") ||
    q.includes("ethers")
  ) {
    const web3 = PROJECTS.find((p) => p.id === "wallet-event-registration");
    return web3
      ? [
          `${web3.title} (${web3.subtitle}):`,
          web3.summary,
          `Stack: ${web3.tags.join(", ")}`,
        ]
      : ["Sujit builds Web3 cryptographic identity apps using MetaMask and ethers.js."];
  }

  // Open-Source PRs & Contributions
  if (
    q.includes("open source") ||
    q.includes("opensource") ||
    q.includes("pull request") ||
    q.includes("pr") ||
    q.includes("contribut") ||
    q.includes("meshery") ||
    q.includes("aossie")
  ) {
    return [
      `Sujit has ${PROFILE.githubStats.mergedPrs} Merged Pull Requests across ${PROFILE.githubStats.repositories}:`,
      ...OPEN_SOURCE_PRS.map(
        (pr) => `• [MERGED] ${pr.repo} — ${pr.title}`
      ),
      `Notable Owned Repo: sujitkr268/RepoPilot-AI (Autonomous AI-Powered Open-Source Engineering Platform).`,
      `Achievements: ${PROFILE.githubStats.achievements.join(", ")}.`,
    ];
  }

  // Projects overview
  if (
    q.includes("project") ||
    q.includes("build") ||
    q.includes("work") ||
    q.includes("portfolio")
  ) {
    return [
      `Sujit has built ${PROJECTS.length} featured projects:`,
      ...PROJECTS.map(
        (p) =>
          `• ${p.title} (${p.subtitle}) — ${p.tags.join(", ")}${
            p.liveUrl ? ` | Live: ${p.liveUrl}` : ""
          }`
      ),
      "You can ask about any specific project by name (e.g., FarmOS, SmartCart AI, or Sloth Digest).",
    ];
  }

  // Education, CGPA, HIT, Certifications, ACM HIT
  if (
    q.includes("cgpa") ||
    q.includes("education") ||
    q.includes("college") ||
    q.includes("school") ||
    q.includes("hit") ||
    q.includes("haldia") ||
    q.includes("certif") ||
    q.includes("acm") ||
    q.includes("nptel") ||
    q.includes("udemy") ||
    q.includes("leader")
  ) {
    const academics = CREDENTIALS.filter((c) => c.category === "Academic");
    const certs = CREDENTIALS.filter((c) => c.category === "Certification");
    return [
      "Academic Record:",
      ...academics.map((a) => `• ${a.issuer} — ${a.title} (${a.metric})`),
      `Leadership: ${PROFILE.leadership.role} — ${PROFILE.leadership.organization} (${PROFILE.leadership.period}): ${PROFILE.leadership.detail}`,
      "Verified Certifications:",
      ...certs.map((c) => `• ${c.title} — ${c.issuer} (${c.metric})`),
    ];
  }

  // Tech stack / skills
  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("know") ||
    q.includes("language") ||
    q.includes("backend") ||
    q.includes("frontend") ||
    q.includes("database")
  ) {
    return [
      "Sujit's Verified Tech Stack:",
      ...TECH_GROUPS.map((g) => `• ${g.category}: ${g.items.join(", ")}`),
    ];
  }

  // Contact / Email / Phone / GitHub / LinkedIn / LeetCode / Codeforces / Location
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("phone") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("leetcode") ||
    q.includes("codeforces") ||
    q.includes("twitter") ||
    q.includes("dev.to") ||
    q.includes("devto") ||
    q.includes("social") ||
    q.includes("x.com") ||
    q.includes("hire") ||
    q.includes("where") ||
    q.includes("location")
  ) {
    return [
      "Status: Open to Internships & Collaborations (Durgapur / Haldia, West Bengal, India).",
      `• Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
      `• GitHub: ${PROFILE.social.github} (${PROFILE.githubStats.repositories}; Achievements: ${PROFILE.githubStats.achievements.join(", ")})`,
      `• LinkedIn: ${PROFILE.social.linkedin}`,
      `• X (Twitter): ${PROFILE.social.x}`,
      `• DEV Community: ${PROFILE.social.devto}`,
      `• LeetCode: ${PROFILE.social.leetcode}`,
      `• Codeforces: ${PROFILE.social.codeforces}`,
    ];
  }

  // Default: friendly comprehensive intro about Sujit
  return [
    `${PROFILE.name} (${PROFILE.handle}) is a ${PROFILE.headline} based in Durgapur / Haldia, West Bengal, India.`,
    PROFILE.aboutBio,
    `Leadership: ${PROFILE.leadership.role} — ${PROFILE.leadership.organization} (${PROFILE.leadership.period}).`,
  ];
}

export default function TerminalModal({
  isOpen,
  onClose,
  onOpenResume,
}: TerminalModalProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      lines: [
        `Hi! I'm ${PROFILE.name}'s portfolio AI.`,
        "Ask me anything about Sujit's projects, CGPA, certifications, ACM HIT role, or tech stack.",
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const askQuestion = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "resume" && onOpenResume) {
      setInput("");
      onClose();
      onOpenResume();
      return;
    }

    const answerLines = generateSujitAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", lines: [trimmed] },
      { id: Date.now() + 1, role: "assistant", lines: answerLines },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#08090A] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#121316] px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-2.5 text-zinc-100">
                <Bot className="h-4 w-4 text-[#5E6AD2]" />
                <span>ASK SUJIT AI</span>
              </div>
              <div className="flex items-center gap-3">
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResume();
                    }}
                    className="rounded border border-white/10 bg-[#08090A] px-2.5 py-1 text-[10px] text-[#94A3B8] hover:border-[#94A3B8]/60 transition-colors cursor-pointer"
                  >
                    OPEN RESUME
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI assistant"
                  className="rounded-md border border-white/10 p-1 text-zinc-400 hover:border-white/25 hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Suggested Questions */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#0B0B0F] px-4 py-2.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className="rounded-full border border-white/10 bg-[#121316] px-3 py-1 font-mono text-[11px] text-zinc-300 hover:border-[#5E6AD2]/60 hover:text-[#5E6AD2] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Conversation Feed */}
            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-xs sm:text-sm space-y-1.5 ${
                      msg.role === "user"
                        ? "bg-[#5E6AD2] text-white font-medium"
                        : "border border-white/10 bg-[#121316] text-zinc-200"
                    }`}
                  >
                    {msg.lines.map((line, i) => (
                      <p key={i} className="leading-relaxed break-words">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Context-Aware Starter Chips */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#0D0E11] px-4 py-2.5">
                {[
                  "Summarize Sujit's Full-Stack & Applied AI stack",
                  "Walk me through FarmOS and RepoPilot-AI",
                  "What open-source contributions has Sujit merged?",
                  "Draft a short recruiter outreach note for an AI internship",
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => askQuestion(chip)}
                    className="rounded-full border border-[#5E6AD2]/35 bg-[#5E6AD2]/10 px-2.5 py-1 font-mono text-[11px] text-indigo-200 hover:bg-[#5E6AD2]/25 hover:border-[#5E6AD2] transition-colors cursor-pointer text-left"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#121316] px-4 py-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Sujit (e.g. Tell me about FarmOS, CGPA, skills)..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5E6AD2] text-white hover:bg-[#7C86E8] transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
