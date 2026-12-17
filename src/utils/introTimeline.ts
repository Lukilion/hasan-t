export type IntroSceneId =
  | "profile-scroll"
  | "identity"
  | "skills-intro"
  | "skills-funnel"
  | "reviews-showcase"
  | "services-deck"
  | "packages"
  | "finale";

export interface IntroScene {
  id: IntroSceneId;
  chapterNumber: string;
  label: string;
  duration: number; // seconds
  accent: string;
}

export interface IntroSkillPair {
  shortLabel: string;
  left: string;
  leftSub: string;
  right: string;
  rightSub: string;
  leftAccent: string;
  rightAccent: string;
}

export interface IntroReview {
  shortLabel: string;
  client: string;
  country: string;
  quote: string;
  project: string;
  rating: number;
  accent: string;
}

export interface IntroService {
  id: string;
  category: string;
  headline: string;
  description: string;
  proofDomain: string;
  proofUrl: string;
  deliverables: string[];
  accent: string;
  secondaryAccent: string;
}

export interface IntroPackageTier {
  id: string;
  tier: string;
  tag: string;
  title: string;
  turnaround: string;
  summary: string;
  barWidthPercent: number;
  accent: string;
  secondaryAccent: string;
}

export const INTRO_SCENES: IntroScene[] = [
  {
    id: "profile-scroll",
    chapterNumber: "01",
    label: "My Profile",
    duration: 2.8,
    accent: "#FFA012",
  },
  {
    id: "identity",
    chapterNumber: "02",
    label: "Hasan T.",
    duration: 2.8,
    accent: "#FFD012",
  },
  {
    id: "skills-intro",
    chapterNumber: "03",
    label: "My Craft",
    duration: 2.0,
    accent: "#22C55E",
  },
  {
    id: "skills-funnel",
    chapterNumber: "04",
    label: "My Skills",
    duration: 4.5,
    accent: "#3B82F6",
  },
  {
    id: "reviews-showcase",
    chapterNumber: "05",
    label: "Client Reviews",
    duration: 7.0,
    accent: "#A855F7",
  },
  {
    id: "services-deck",
    chapterNumber: "06",
    label: "My Services",
    duration: 7.2,
    accent: "#EC4899",
  },
  {
    id: "packages",
    chapterNumber: "07",
    label: "Engagements",
    duration: 3.6,
    accent: "#06B6D4",
  },
  {
    id: "finale",
    chapterNumber: "08",
    label: "Let's Start",
    duration: 5.6,
    accent: "#FFA012",
  },
];

export const PROFILE_SCROLL_ITEMS: string[] = [
  "my profile",
  "my full name",
  "my languages",
  "my FAQs",
  "my country",
  "my skills",
  "my reviews",
  "my services",
];

export const PROFILE_SCROLL_ACCENTS: string[] = [
  "#FFD012",
  "#4ADE80",
  "#60A5FA",
  "#C084FC",
  "#F472B6",
  "#22D3EE",
  "#FFA012",
  "#4ADE80",
];

export const IDENTITY_DATA = {
  displayName: "Hasan T.",
  fullName: "Hasan Tareen",
  role: "Full-Stack Developer & CEO, Reliablz",
  country: "Pakistan",
  city: "Lahore, Pakistan",
  backgroundKeywordsTop: "Lahore · Pakistan",
  backgroundKeywordsBottom: "Full-Stack · Next.js · WordPress · Technical SEO",
  badgesLine: "Top Rated on Upwork · Level 2 on Fiverr · 100% Job Success",
};

export const SKILLS_INTRO_COPY = {
  headline: "I've got the skills!",
  subline: "Production web engineering, WordPress systems & technical SEO",
};

export const SKILL_PAIRS: IntroSkillPair[] = [
  {
    shortLabel: "Next.js & WordPress",
    left: "Next.js & React",
    leftSub: "TypeScript · App Router",
    right: "WordPress & PHP",
    rightSub: "Custom Themes & Plugins",
    leftAccent: "#22C55E",
    rightAccent: "#3B82F6",
  },
  {
    shortLabel: "SEO & SaaS",
    left: "Technical SEO",
    leftSub: "3,028+ Pages Audited",
    right: "SaaS & Marketplaces",
    rightSub: "Two-Sided Platforms",
    leftAccent: "#FFA012",
    rightAccent: "#A855F7",
  },
  {
    shortLabel: "Fintech & Speed",
    left: "Stripe & Fintech",
    leftSub: "Connect · Payoneer · Local Rails",
    right: "UI/UX & Speed",
    rightSub: "Core Web Vitals & CWV",
    leftAccent: "#EC4899",
    rightAccent: "#06B6D4",
  },
];

export const REVIEWS_INTRO_HEADLINE = "And rave client reviews!";

export const INTRO_REVIEWS: IntroReview[] = [
  {
    shortLabel: "Harrison",
    client: "Harrison Pyykko",
    country: "Canada",
    quote:
      "Best freelancer on Upwork. Outstanding stuff from him and his team.",
    project: "Glass & Window Project Solutions",
    rating: 5,
    accent: "#FFA012",
  },
  {
    shortLabel: "Mark",
    client: "Mark Nyemah II",
    country: "United States",
    quote: "Hired to do some website work — did an outstanding job.",
    project: "CPR Partner & Fortify LD",
    rating: 5,
    accent: "#3B82F6",
  },
  {
    shortLabel: "Khmerdeals",
    client: "Mr. Tan · Khmerdeals",
    country: "Southeast Asia",
    quote:
      "Deep 3,028-page SEO audit and seamless dual-site WordPress management.",
    project: "USA Excavators & Typhon Machinery",
    rating: 5,
    accent: "#22C55E",
  },
  {
    shortLabel: "113+ Clients",
    client: "113+ Verified Clients",
    country: "Global · 5.0★",
    quote:
      "100% Job Success on Upwork and spotless 5-star deliveries across 4+ regions.",
    project: "Upwork Top Rated & Fiverr Level 2",
    rating: 5,
    accent: "#EC4899",
  },
];

export const SERVICES_INTRO_LINES = ["Let's", "look", "at my", "services"];

export const INTRO_SERVICES: IntroService[] = [
  {
    id: "fullstack-nextjs",
    category: "Full-Stack & Next.js",
    headline:
      "I architect fast Next.js, React, and TypeScript apps built to scale from launch to production.",
    description:
      "From Stripe Checkout booking flows to two-sided SaaS marketplaces and 43-tool client-side web suites deployed on Vercel Edge.",
    proofDomain: "marketplace.reliablzz.com",
    proofUrl: "https://marketplace.reliablzz.com/",
    deliverables: [
      "Next.js 16 + TypeScript architecture",
      "Stripe Connect, Payoneer & local payouts",
      "Responsive dark/light UI systems",
      "API design & database integration",
      "Zero-downtime Vercel deployment",
    ],
    accent: "#22C55E",
    secondaryAccent: "#06B6D4",
  },
  {
    id: "wordpress-seo",
    category: "WordPress & Technical SEO",
    headline:
      "I engineer conversion-ready WordPress sites and technical SEO roadmaps that rank regionally.",
    description:
      "Custom WordPress plugins, localized multi-city service blueprints, canonical restructuring, and deep site audits up to 3,000+ pages.",
    proofDomain: "glassprojectsolutions.ca",
    proofUrl: "https://www.glassprojectsolutions.ca/",
    deliverables: [
      "Custom WordPress builds & migrations",
      "20+ localized city landing blueprints",
      "Schema.org JSON-LD & Yoast SEO",
      "Canonical & Core Web Vitals fixes",
      "Ongoing maintenance & 24-hr support",
    ],
    accent: "#3B82F6",
    secondaryAccent: "#FFA012",
  },
  {
    id: "reliablz-studio",
    category: "Reliablz Agency Partner",
    headline:
      "As Founder & CEO of Reliablz, I lead end-to-end digital delivery for global founders.",
    description:
      "One reliable partner for web engineering, brand systems, DNS & email hardening (SPF/DKIM/DMARC), and multi-milestone product growth.",
    proofDomain: "reliablzz.com",
    proofUrl: "https://reliablzz.com/",
    deliverables: [
      "Dedicated founder-led engineering",
      "100% Upwork Job Success track record",
      "113+ five-star client deliveries",
      "Hardened DNS, CDN & email security",
      "Direct communication across timezones",
    ],
    accent: "#A855F7",
    secondaryAccent: "#EC4899",
  },
];

export const INTRO_PACKAGES: IntroPackageTier[] = [
  {
    id: "starter",
    tier: "Starter",
    tag: "Audit & Sprint",
    title: "Technical SEO & Site Fix",
    turnaround: "24–48 hrs",
    summary:
      "Full crawl audit, Core Web Vitals speed boost, canonical/schema fixes, or urgent WordPress migration.",
    barWidthPercent: 68,
    accent: "#22C55E",
    secondaryAccent: "#06B6D4",
  },
  {
    id: "growth",
    tier: "Growth",
    tag: "Most Popular",
    title: "Conversion Website + Local SEO",
    turnaround: "5–10 days",
    summary:
      "Complete custom WordPress or Next.js business site with city landing pages, schema markup & analytics.",
    barWidthPercent: 84,
    accent: "#FFA012",
    secondaryAccent: "#FFD012",
  },
  {
    id: "flagship",
    tier: "Flagship",
    tag: "Full-Stack",
    title: "Custom SaaS & Marketplace",
    turnaround: "Dedicated Partner",
    summary:
      "End-to-end Next.js web application, Stripe Connect / multi-gateway payments, and ongoing Reliablz support.",
    barWidthPercent: 100,
    accent: "#A855F7",
    secondaryAccent: "#EC4899",
  },
];

export const FINALE_LINKS = {
  reliablzContact: "https://reliablzz.com/contact/",
  upwork: "https://www.upwork.com/freelancers/~01d420a534c350aa70",
  fiverr: "https://www.fiverr.com/kashaf_005",
  github: "https://github.com/Lukilion",
  email: "mailto:contact@reliablzz.com",
};

export function getTotalDuration(scenes: IntroScene[] = INTRO_SCENES): number {
  return Number(
    scenes.reduce((acc, scene) => acc + scene.duration, 0).toFixed(3)
  );
}

export function getSceneStartTime(
  index: number,
  scenes: IntroScene[] = INTRO_SCENES
): number {
  const safeIndex = Math.max(0, Math.min(index, scenes.length - 1));
  let total = 0;
  for (let i = 0; i < safeIndex; i++) {
    total += scenes[i].duration;
  }
  return Number(total.toFixed(3));
}

export function clampTime(
  time: number,
  scenes: IntroScene[] = INTRO_SCENES
): number {
  const total = getTotalDuration(scenes);
  if (!Number.isFinite(time) || time <= 0) return 0;
  if (time >= total) return total;
  return time;
}

export interface SceneResolution {
  scene: IntroScene;
  sceneIndex: number;
  localTime: number;
  sceneProgress: number; // 0..1
  overallProgress: number; // 0..1
}

export function getSceneAtTime(
  time: number,
  scenes: IntroScene[] = INTRO_SCENES
): SceneResolution {
  const total = getTotalDuration(scenes);
  const clamped = clampTime(time, scenes);
  if (clamped >= total && scenes.length > 0) {
    const last = scenes[scenes.length - 1];
    return {
      scene: last,
      sceneIndex: scenes.length - 1,
      localTime: last.duration,
      sceneProgress: 1,
      overallProgress: 1,
    };
  }

  let elapsed = 0;

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const nextElapsed = Number((elapsed + scene.duration).toFixed(3));
    if (clamped < nextElapsed || i === scenes.length - 1) {
      const localTime = Math.max(0, Math.min(scene.duration, clamped - elapsed));
      const rawProgress =
        scene.duration > 0 ? Math.min(1, Math.max(0, localTime / scene.duration)) : 1;
      const sceneProgress = rawProgress > 0.999999 ? 1 : rawProgress;
      return {
        scene,
        sceneIndex: i,
        localTime,
        sceneProgress,
        overallProgress: total > 0 ? clamped / total : 0,
      };
    }
    elapsed = nextElapsed;
  }

  const last = scenes[scenes.length - 1];
  return {
    scene: last,
    sceneIndex: scenes.length - 1,
    localTime: last.duration,
    sceneProgress: 1,
    overallProgress: 1,
  };
}

export function getNextSceneIndex(
  currentIndex: number,
  scenes: IntroScene[] = INTRO_SCENES
): number {
  return Math.min(scenes.length - 1, currentIndex + 1);
}

export function getPrevSceneIndex(currentIndex: number): number {
  return Math.max(0, currentIndex - 1);
}

export function formatTimecode(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getActiveItemIndex(
  progress: number,
  itemCount: number
): number {
  if (itemCount <= 1) return 0;
  const clamped = Math.max(0, Math.min(0.9999, progress));
  return Math.floor(clamped * itemCount);
}

/** Total scroll track height in viewport heights (1100vh = 1000vh of active scroll travel). */
export const TOTAL_SCROLL_VH = 1100;

/** Convert scrollY and maxScroll into a safe 0..1 progress ratio. */
export function getScrollProgress(scrollY: number, maxScroll: number): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(1, scrollY / maxScroll));
}

/** Resolve active scene and local progress directly from 0..1 overall scroll progress. */
export function getSceneAtScrollProgress(
  scrollProgress: number,
  scenes: IntroScene[] = INTRO_SCENES
): SceneResolution {
  const safeProgress = Number.isFinite(scrollProgress)
    ? Math.max(0, Math.min(1, scrollProgress))
    : 0;
  const total = getTotalDuration(scenes);
  return getSceneAtTime(safeProgress * total, scenes);
}

/** Compute the exact 0..1 overall scroll fraction for a target scene and optional progress within that scene. */
export function getScrollFractionForScene(
  index: number,
  withinSceneProgress = 0,
  scenes: IntroScene[] = INTRO_SCENES
): number {
  const total = getTotalDuration(scenes);
  if (total <= 0 || scenes.length === 0) return 0;
  const safeIndex = Math.max(0, Math.min(index, scenes.length - 1));
  const safeWithin = Number.isFinite(withinSceneProgress)
    ? Math.max(0, Math.min(0.99, withinSceneProgress))
    : 0;
  const start = getSceneStartTime(safeIndex, scenes);
  const targetTime = start + scenes[safeIndex].duration * safeWithin;
  return Math.max(0, Math.min(1, Number((targetTime / total).toFixed(6))));
}
