export type ProjectCategory = "All" | "Applied AI" | "Full-Stack" | "Web3";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  categories: Exclude<ProjectCategory, "All">[];
  accent: "coral" | "cyan" | "acid";
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: "Internship" | "Open Source";
  summary: string;
}

export interface OpenSourcePR {
  repo: string;
  title: string;
  status: "MERGED";
  url: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  metric: string;
  category: "Academic" | "Certification";
}

export type TechCategoryKey =
  | "Languages"
  | "Frontend & Motion"
  | "Backend & APIs"
  | "Databases & Cloud"
  | "Applied & Agentic AI"
  | "Web3 & DevOps";

export interface TechGroup {
  category: TechCategoryKey;
  telemetryLabel: string;
  accent: "coral" | "cyan" | "acid";
  items: string[];
}

export const PROFILE = {
  name: "Sujit Kumar",
  handle: "@sujitkr268",
  brandHandle: "SUJIT.DEV",
  username: "sujitkr268",
  leetcodeUsername: "sujit-kumar-o",
  codeforcesHandle: "sujitkrishna2006",
  email: "sujitkrishna2006@gmail.com",
  phone: "+91 84367 75969",
  headline: "Full-Stack & Applied AI Engineer",
  roleBadge: "FULL-STACK & APPLIED AI ENGINEER",
  subHeadline:
    "Building fast, reactive web applications and intelligent agentic pipelines.",
  telemetry: [
    "STATUS: OPEN TO INTERNSHIPS & COLLABS",
    "LOC: DURGAPUR / HALDIA, WEST BENGAL, IN",
    "ACADEMIC: B.TECH CSE @ HIT (CGPA: 9.06 / 10.0)",
  ],
  aboutBio:
    "Second-year B.Tech Computer Science & Engineering student at Haldia Institute of Technology (1st Year CGPA: 9.06 / 10.0) with hands-on internship and open-source experience in full-stack development, backend systems, and AI integration. Built and deployed production web apps using React, Next.js 16, FastAPI, Node.js, Express, PostgreSQL, MongoDB, Gemini AI, and local open-weight LLMs via Ollama.",
  leadership: {
    role: "Developer",
    organization: "ACM HIT Student Chapter, Tech Byte Series",
    period: "2026 – Present",
    detail:
      "Created technical educational content covering HashMap internals, overfitting, JSON, and the confusion matrix/accuracy paradox.",
  },
  social: {
    github: "https://github.com/sujitkr268",
    linkedin: "https://www.linkedin.com/in/sujit-kumar-18776b3a3/",
    portfolio: "https://sujitkr.vercel.app",
    x: "https://x.com/sujitkumar268",
    devto: "https://dev.to/sujit_kumar_83c1c8500570f",
    leetcode: "https://leetcode.com/u/sujit-kumar-o",
    codeforces: "https://codeforces.com/profile/sujitkrishna2006",
  },
  githubStats: {
    repositories: "48 Public Repositories",
    mergedPrs: 24,
    achievements: ["Pull Shark x2", "YOLO", "Quickdraw"],
  },
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Web Developer Intern",
    organization: "UptoSkills",
    period: "Sep 2026 – Present",
    type: "Internship",
    summary:
      "Working on responsive interfaces, frontend features, and practical web development assignments.",
  },
  {
    role: "Contributor",
    organization: "Nexus Spring of Code",
    period: "Oct 2026 – Present",
    type: "Open Source",
    summary:
      "Participating in repository-based open-source development, issue investigation, and collaborative coding.",
  },
  {
    role: "Contributor",
    organization: "GSSoC 2026 – Agents for India",
    period: "Aug 2026 – Present",
    type: "Open Source",
    summary:
      "Selected for the Agents for India track, contributing to AI agent development, localization, tuning, and datasets.",
  },
  {
    role: "Backend AI Engineer Intern",
    organization: "FlyRank AI",
    period: "Jul 2026 – Sep 2026",
    type: "Internship",
    summary:
      "Worked on backend logic, APIs, data processing, and AI integration for AI-powered applications.",
  },
  {
    role: "Contributor",
    organization: "Open Source Connect",
    period: "Sep 2026 – Nov 2026",
    type: "Open Source",
    summary:
      "Explored existing codebases, project requirements, and collaborative open-source contribution workflows.",
  },
];

export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    repo: "meshery/meshery",
    title: "fix(ui): use theme palette tokens in MesheryPatternCard",
    status: "MERGED",
    url: "https://github.com/meshery/meshery/pull/25508",
  },
  {
    repo: "Riya-Kharade/PetSathi",
    title: "feat(frontend): implement dynamic team & contributors leaderboard page",
    status: "MERGED",
    url: "https://github.com/Riya-Kharade/PetSathi/pull/286",
  },
  {
    repo: "varshahikity/paypal-ai-hackathon",
    title: "chore: verify full-stack build, clean environment template, and update Next.js artifacts",
    status: "MERGED",
    url: "https://github.com/varshahikity/paypal-ai-hackathon/pull/2",
  },
  {
    repo: "GoldRay19/Civic-Help-Setu",
    title: "feat: add property tax no-dues certificate guide",
    status: "MERGED",
    url: "https://github.com/GoldRay19/Civic-Help-Setu/pull/1032",
  },
  {
    repo: "nand834/kiroween-study-app",
    title: "feat(frontend): implement Haunted Study Sanctum AI frontend",
    status: "MERGED",
    url: "https://github.com/nand834/kiroween-study-app/pull/1",
  },
  {
    repo: "GoldRay19/Civic-Help-Setu",
    title: "feat: add Aadhaar enrolment and update acknowledgement guide",
    status: "MERGED",
    url: "https://github.com/GoldRay19/Civic-Help-Setu/pull/737",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "B.Tech – Computer Science and Engineering",
    issuer: "Haldia Institute of Technology (2025 – 2029)",
    metric: "CGPA: 9.06/10 (1st Year)",
    category: "Academic",
  },
  {
    title: "Class XII",
    issuer: "Zoom International School",
    metric: "81%",
    category: "Academic",
  },
  {
    title: "Class X",
    issuer: "St. Peter School – India",
    metric: "95%",
    category: "Academic",
  },
  {
    title: "Python Programming (Elite Certification)",
    issuer: "NPTEL",
    metric: "Score: 85%",
    category: "Certification",
  },
  {
    title: "Java Programming",
    issuer: "NPTEL",
    metric: "Score: 82%",
    category: "Certification",
  },
  {
    title: "Generative AI for All",
    issuer: "Physics Wallah & Microsoft",
    metric: "Verified Credential",
    category: "Certification",
  },
  {
    title: "Communication Skills",
    issuer: "TCS iON",
    metric: "Verified Credential",
    category: "Certification",
  },
  {
    title: "Career Soft Skills",
    issuer: "Udemy",
    metric: "Verified Credential",
    category: "Certification",
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: "Languages",
    telemetryLabel: "CORE SYNTAX",
    accent: "coral",
    items: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "C",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend & Motion",
    telemetryLabel: "UI & KINETICS",
    accent: "cyan",
    items: [
      "React",
      "Next.js 16",
      "Vite",
      "Tailwind CSS",
      "Anime.js v4",
      "Framer Motion",
      "React Router",
      "Lucide Icons",
    ],
  },
  {
    category: "Backend & APIs",
    telemetryLabel: "SERVER & SPEC",
    accent: "acid",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Swagger / OpenAPI",
      "Axios",
    ],
  },
  {
    category: "Databases & Cloud",
    telemetryLabel: "STORAGE ENGINE",
    accent: "cyan",
    items: [
      "PostgreSQL",
      "Neon Postgres",
      "Supabase",
      "MongoDB",
      "Mongoose",
      "SQLite",
    ],
  },
  {
    category: "Applied & Agentic AI",
    telemetryLabel: "LLM PIPELINES",
    accent: "coral",
    items: [
      "Google Gemini API",
      "Ollama",
      "Open-Weight LLMs",
      "Prompt Engineering",
      "Multi-Agent Workflows",
    ],
  },
  {
    category: "Web3 & DevOps",
    telemetryLabel: "CRYPTO & CI/CD",
    accent: "acid",
    items: [
      "MetaMask",
      "ethers.js",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vercel",
      "Render",
      "Postman",
    ],
  },
];

export const SANDBOX_PILLS = [
  { label: "Next.js 16", accent: "#22D3EE" },
  { label: "FastAPI", accent: "#A3E635" },
  { label: "Gemini AI", accent: "#FF4B4B" },
  { label: "Ollama", accent: "#22D3EE" },
  { label: "PostgreSQL", accent: "#A3E635" },
  { label: "ethers.js", accent: "#FF4B4B" },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Applied AI",
  "Full-Stack",
  "Web3",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "farmos",
    index: "01",
    title: "FarmOS",
    subtitle: "Agriculture Market Opportunity Platform",
    summary:
      "Built and deployed a platform matching farmer harvests with market prices, geographical distance, and weather data. Integrates Agmarknet, Open-Meteo, OpenRouteService, and Gemini API for actionable market insights and farmer decision support.",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL (Neon)",
      "Gemini AI",
    ],
    categories: ["Applied AI", "Full-Stack"],
    accent: "coral",
    repoUrl: "https://github.com/sujitkr268/FarmOs",
    liveUrl: "https://farm-os-beta-roan.vercel.app/",
  },
  {
    id: "smartcart-ai",
    index: "02",
    title: "SmartCart AI",
    subtitle: "AI-Powered Shopping Assistant",
    summary:
      "Developed an AI-powered shopping solution for the PayPal AI Hackathon, focused on product discovery and budget-aware shopping workflows.",
    tags: ["Next.js", "React", "TypeScript", "FastAPI", "AI APIs"],
    categories: ["Applied AI", "Full-Stack"],
    accent: "cyan",
    repoUrl: "https://github.com/sujitkr268/paypal-ai-hackathon",
    liveUrl: "https://smartcart-ai-khaki.vercel.app/",
  },
  {
    id: "sloth-digest",
    index: "03",
    title: "Sloth Digest",
    subtitle: "Open-Weight LLM Chat Summarizer",
    summary:
      "Built an AI workspace powered by local open-weight LLMs via Ollama that converts noisy group chats into structured summaries, verified action items, and suggested replies while evaluating LLM task-extraction and state-tracking limitations.",
    tags: [
      "Next.js 16",
      "Ollama",
      "Open-Weight LLMs",
      "Prompt Engineering",
    ],
    categories: ["Applied AI", "Full-Stack"],
    accent: "cyan",
    repoUrl: "https://github.com/sujitkr268/Hacktoberfest2026_week3",
    liveUrl: "https://hacktoberfest2026-week3.vercel.app",
  },
  {
    id: "wallet-event-registration",
    index: "04",
    title: "Wallet-Based Event Registration and Check-In",
    subtitle: "Web3 Identity & Ticketing",
    summary:
      "Full-stack MERN event registration platform eliminating traditional passwords via cryptographic MetaMask and ethers.js wallet authentication for zero-credential identity verification and instant check-ins.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "MetaMask",
      "ethers.js",
    ],
    categories: ["Web3", "Full-Stack"],
    accent: "acid",
    repoUrl: "https://github.com/sujitkr268/Wallet-Event-Checking",
    liveUrl: "https://wallet-event-checking-frontend.onrender.com",
  },
  {
    id: "touchgrass-ai",
    index: "05",
    title: "TouchGrass AI",
    subtitle: "Outdoor Sensory Mission Generator",
    summary:
      "On-demand micro-adventure generator built during the Hacktoberfest Open-Source AI Challenge. Uses structured LLM prompt constraint pipelines to curate customized 10-to-60 minute screen-free outdoor sensory expeditions.",
    tags: ["React", "Next.js", "Prompt Engineering", "LLM APIs"],
    categories: ["Applied AI", "Full-Stack"],
    accent: "coral",
    repoUrl: "https://github.com/sujitkr268/Hacktoberfest2026_week1",
    liveUrl: "https://hacktoberfest2026-week1.vercel.app",
  },
];
