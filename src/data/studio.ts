import { portfolioData, type Project } from "@/data/portfolio";

export interface StudioService {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  span: "md:col-span-3" | "md:col-span-2" | "md:col-span-1";
  accent: "emerald" | "sky" | "amber";
}

export interface StudioProofCase {
  id: string;
  title: string;
  category: string;
  tagline: string;
  solution: string;
  metrics: string;
  status: "In Production" | "In Development" | "Prototype";
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  youtubeUrl?: string;
  accentColor: string;
  span: "md:col-span-2" | "md:col-span-1";
}

export interface StudioProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export const STUDIO_YOUTUBE_URL = "https://www.youtube.com/@Promptoprod";
export const STUDIO_YOUTUBE_HANDLE = "@Promptoprod";
export const STUDIO_CAL_LINK = "https://cal.com/promptoprod/15min";

const projectMap = new Map<string, Project>(
  portfolioData.projects.map((project) => [project.id, project])
);

function getBaseProject(id: string): Project | undefined {
  return projectMap.get(id);
}

export const studioData = {
  brand: {
    name: "PromptToProd",
    shortName: "PTP",
    tagline: "AI-Native Product & Automation Studio",
    email: portfolioData.profile.email,
    youtubeUrl: STUDIO_YOUTUBE_URL,
    youtubeHandle: STUDIO_YOUTUBE_HANDLE,
    calLink: STUDIO_CAL_LINK,
    founderName: portfolioData.profile.name,
    location: "Remote · Worldwide",
  },

  hero: {
    pill: "PromptToProd (PTP) · Accepting Q4/Q1 Projects",
    headline: "From AI prompt to production software.",
    subtitle:
      "We engineer high-performance websites, deterministic AI automations, and custom MVPs. Built with AI velocity, audited line by line for security, speed, and zero-slop craft.",
    primaryCta: {
      label: "Start a Project",
      href: "#contact",
    },
    secondaryCta: {
      label: "Watch @Promptoprod",
      href: STUDIO_YOUTUBE_URL,
    },
    highlights: [
      "100/100 Lighthouse Targets",
      "WCAG AA/AAA Accessible",
      "Fixed Scope & Timeline",
    ],
  },

  services: [
    {
      id: "websites-redesigns",
      title: "High-Performance Websites & Redesigns",
      badge: "Web Engineering",
      description:
        "Editorial, conversion-focused Next.js sites and complete UI/UX overhauls engineered for sub-second loads, 60fps motion, and strict WCAG accessibility.",
      deliverables: [
        "Next.js App Router + Tailwind v4",
        "Core Web Vitals & SEO architecture",
        "WCAG AA/AAA contrast & keyboard audit",
      ],
      span: "md:col-span-2",
      accent: "emerald",
    },
    {
      id: "ai-automations",
      title: "AI Automations & Workflows",
      badge: "Pipelines & Agents",
      description:
        "End-to-end Python, API, and local/cloud AI pipelines that eliminate repetitive manual work—from media processing to structured data ingestion.",
      deliverables: [
        "Deterministic LLM & vision pipelines",
        "REST webhooks & CLI/cron workers",
        "Zero-bloat local or cloud execution",
      ],
      span: "md:col-span-1",
      accent: "sky",
    },
    {
      id: "custom-mvps",
      title: "Custom Web Apps & MVPs",
      badge: "0 → 1 Product",
      description:
        "Full-stack TypeScript & Python applications taken from raw concept to deployed product—with clean data models, auth, and battle-tested edge cases.",
      deliverables: [
        "Scoped architecture & data contracts",
        "Production-ready UI & API layer",
        "CI/CD deployment & living docs",
      ],
      span: "md:col-span-3",
      accent: "amber",
    },
  ] satisfies StudioService[],

  featuredProof: [
    {
      id: "davinci-autocut",
      title: "DaVinci Resolve Auto-Cut & Auto-Sub Plugin",
      category: "AI Automation & Media",
      tagline: "Automated silence removal and local AI subtitle generation inside DaVinci Resolve.",
      solution:
        "Open-source Python plugin hooked into the native DaVinci Resolve API using local faster-whisper inference to strip dead air, build a clean timeline, and export synced captions at $0 API cost.",
      metrics: "70% faster rough-cut turnaround · 100% offline privacy",
      status: "In Development",
      tags: getBaseProject("davinci-autocut")?.tags ?? ["Python", "DaVinci Resolve API", "faster-whisper", "FFmpeg"],
      githubUrl: getBaseProject("davinci-autocut")?.githubUrl,
      demoUrl: getBaseProject("davinci-autocut")?.demoUrl,
      youtubeUrl: getBaseProject("davinci-autocut")?.youtubeUrl,
      accentColor: getBaseProject("davinci-autocut")?.abstractVisual.accentColor ?? "#10B981",
      span: "md:col-span-2",
    },
    {
      id: "san-agustin-remaster",
      title: "Institutional Web Remaster — San Agustín",
      category: "High-Performance Web",
      tagline: "Complete architectural redesign of a legacy school platform into modern Next.js.",
      solution:
        "Replaced a slow, mobile-unfriendly legacy site with a structured Next.js App Router architecture, responsive navigation, and strict accessibility compliance.",
      metrics: "100/100 Lighthouse Performance · Strict WCAG AA",
      status: "In Development",
      tags: getBaseProject("san-agustin-remaster")?.tags ?? ["Next.js", "Tailwind CSS", "A11y", "Responsive Design"],
      githubUrl: getBaseProject("san-agustin-remaster")?.githubUrl,
      demoUrl: getBaseProject("san-agustin-remaster")?.demoUrl,
      youtubeUrl: getBaseProject("san-agustin-remaster")?.youtubeUrl,
      accentColor: getBaseProject("san-agustin-remaster")?.abstractVisual.accentColor ?? "#38BDF8",
      span: "md:col-span-1",
    },
    {
      id: "ironbot-ecovida",
      title: "IronBot 2026 & EcoVida Platform",
      category: "Custom App & Vision",
      tagline: "Event management platform with ACID SQLite persistence and visual waste classification.",
      solution:
        "Dual architecture combining a low-latency SQLite tournament dashboard with a computer-vision inference prototype for automated recyclable sorting.",
      metrics: "< 5ms query latency · Resilient local-first architecture",
      status: "In Production",
      tags: getBaseProject("ironbot-ecovida")?.tags ?? ["Python", "SQLite", "Computer Vision", "Tailwind CSS"],
      githubUrl: getBaseProject("ironbot-ecovida")?.githubUrl,
      demoUrl: getBaseProject("ironbot-ecovida")?.demoUrl,
      youtubeUrl: getBaseProject("ironbot-ecovida")?.youtubeUrl,
      accentColor: getBaseProject("ironbot-ecovida")?.abstractVisual.accentColor ?? "#10B981",
      span: "md:col-span-1",
    },
    {
      id: "just-breathe",
      title: "Just Breathe — Habits & Sleep MVP",
      category: "Custom MVP",
      tagline: "Unified mobile experience for daily habit tracking, sleep cycles, and guided breathwork.",
      solution:
        "Co-engineered iOS & Android MVP consolidating fragmented habit and sleep tools into a single calm, cohesive interface.",
      metrics: "Unified cross-platform mobile architecture",
      status: "In Development",
      tags: getBaseProject("just-breathe")?.tags ?? ["TypeScript", "React Native", "Health Tech"],
      githubUrl: getBaseProject("just-breathe")?.githubUrl,
      demoUrl: getBaseProject("just-breathe")?.demoUrl,
      youtubeUrl: getBaseProject("just-breathe")?.youtubeUrl,
      accentColor: getBaseProject("just-breathe")?.abstractVisual.accentColor ?? "#10B981",
      span: "md:col-span-2",
    },
  ] satisfies StudioProofCase[],

  process: [
    {
      step: "01",
      title: "Scope & Audit",
      duration: "Days 1–2",
      description:
        "We dissect your bottleneck, existing codebase, or product idea before writing a single line. Every edge case, data contract, and performance constraint is mapped upfront.",
      deliverables: ["Technical & UX audit", "Architecture spec", "Success metrics"],
    },
    {
      step: "02",
      title: "Fixed Plan & Timeline",
      duration: "Day 3",
      description:
        "You get a clear, fixed-scope roadmap with concrete milestones, stack decisions, and transparent pricing—no open-ended retainers or surprise scope creep.",
      deliverables: ["Fixed-price proposal", "Milestone calendar", "Deliverable checklist"],
    },
    {
      step: "03",
      title: "Build & Ship",
      duration: "1–3 Weeks",
      description:
        "Rapid AI-accelerated implementation paired with obsessive human QA, security checks, WCAG accessibility verification, and zero-downtime deployment.",
      deliverables: ["Production code & CI/CD", "QA & a11y sign-off", "Handover docs"],
    },
  ] satisfies StudioProcessStep[],

  serviceOptions: [
    "High-Performance Websites & Redesigns",
    "AI Automations & Workflows",
    "Custom Web Apps & MVPs",
    "Technical Audit / Other",
  ],
};
