"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { HeroCube } from "./HeroCube";
import { CircleChevronIcon, CollapsiblePanel } from "./ThinLineDisclosure";

const HERO_PILLS = [
  {
    label: "Full-Stack Architecture",
    accent: "#22C55E",
    icon: "https://cdn.simpleicons.org/nextdotjs/22C55E",
  },
  {
    label: "WordPress & E-Commerce",
    accent: "#3B82F6",
    icon: "https://cdn.simpleicons.org/wordpress/3B82F6",
  },
  {
    label: "Technical SEO & Speed",
    accent: "#FFA012",
    icon: "https://cdn.simpleicons.org/googlesearchconsole/FFA012",
  },
  {
    label: "SaaS & Marketplace Systems",
    accent: "#A855F7",
    icon: "https://cdn.simpleicons.org/stripe/A855F7",
  },
  {
    label: "CEO · Reliablz Digital Studio",
    accent: "#EC4899",
    icon: "https://cdn.simpleicons.org/vercel/EC4899",
  },
];

export function HeroSection() {
  const [pillIdx, setPillIdx] = useState(0);
  const [isBioOpen, setIsBioOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPillIdx((prev) => (prev + 1) % HERO_PILLS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const currentPill = HERO_PILLS[pillIdx];

  return (
    <section
      id="about"
      className="relative w-full min-h-[100svh] flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
          <div className="inline-flex items-center justify-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#C87200]/30 dark:border-[#FFA012]/30 bg-[#FFA012]/10 text-[10px] sm:text-xs font-semibold tracking-wider sm:tracking-widest uppercase text-[#9A4E00] dark:text-[#FFD012] max-w-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_#4ade80] shrink-0" />
            <span>Top Rated on Upwork · Level 2 on Fiverr</span>
          </div>

          <h1 className="hero-name text-3xl sm:text-5xl xl:text-6xl font-bold text-[#C87200] dark:text-[#FFA012] drop-shadow-[0_2px_12px_rgba(200,114,0,0.16)] dark:drop-shadow-[0_0_24px_rgba(255,160,18,0.28)]">
            HASAN T.
          </h1>

          <div className="w-full max-w-2xl flex flex-col items-center lg:items-start">
            <h2 className="text-lg sm:text-2xl xl:text-[1.7rem] font-medium text-[#222325] dark:text-white leading-snug">
              <button
                type="button"
                onClick={() => setIsBioOpen((prev) => !prev)}
                aria-expanded={isBioOpen}
                aria-controls="hero-bio-panel"
                aria-label="Toggle bio description"
                className="group inline text-center lg:text-left cursor-pointer rounded-lg py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
              >
                <span>
                  Full-Stack Developer &amp;{" "}
                  <span className="text-[#B45309] dark:text-[#FFD012]">CEO, Reliablz</span>
                </span>
                <CircleChevronIcon
                  isOpen={isBioOpen}
                  size="md"
                  className="inline-block align-middle ml-2.5 -mt-0.5 text-[#74767E] dark:text-white/55 group-hover:text-[#B45309] dark:group-hover:text-[#FFD012]"
                  accentColor="#FFA012"
                />
              </button>
            </h2>

            <CollapsiblePanel id="hero-bio-panel" isOpen={isBioOpen} className="w-full">
              <p className="pt-3 text-[#52545B] dark:text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg max-w-xl">
                I&apos;m <b className="text-[#222325] dark:text-white font-semibold">Hasan Tareen</b> —
                architecting high-performance{" "}
                <b className="text-[#222325] dark:text-white font-semibold">full-stack web applications</b>,{" "}
                <b className="text-[#222325] dark:text-white font-semibold">conversion-engineered WordPress &amp; Next.js platforms</b>, and{" "}
                <b className="text-[#222325] dark:text-white font-semibold">technical &amp; local SEO systems</b>{" "}
                from Lahore, Pakistan for global founders across Canada, the US, UK,
                Europe, and Southeast Asia. As Founder &amp; CEO of{" "}
                <a
                  href="https://reliablzz.com"
                  target="_blank"
                  rel="noopener noreferrer me"
                  tabIndex={isBioOpen ? 0 : -1}
                  className="text-[#B45309] dark:text-[#FFA012] underline decoration-[#B45309]/40 dark:decoration-[#FFA012]/40 underline-offset-4 hover:text-[#92400E] dark:hover:text-[#FFD012]"
                >
                  Reliablz
                </a>
                , I turn complex ideas into fast, reliable digital products with{" "}
                <b className="text-[#222325] dark:text-white font-semibold">100% Job Success</b> and{" "}
                <b className="text-[#222325] dark:text-white font-semibold">113+ completed client deliveries</b>.
              </p>
            </CollapsiblePanel>
          </div>

          {/* Rotating 3D Flip Skill Pill + Watch Intro Video Button */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5 max-w-full">
            <div className="max-w-full" style={{ perspective: "600px" }}>
              <div
                key={currentPill.label}
                className="skill-flip-enter inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl backdrop-blur-md bg-white/95 dark:bg-[#0b0b12]/80 shadow-sm dark:shadow-none max-w-full"
                style={{
                  border: `1px solid ${currentPill.accent}60`,
                  boxShadow: `0 0 24px ${currentPill.accent}18, inset 0 0 14px ${currentPill.accent}10`,
                }}
              >
                <img
                  src={currentPill.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 shrink-0"
                />
                <span className="text-xs sm:text-base font-semibold tracking-wide text-[#222325] dark:text-white">
                  {currentPill.label}
                </span>
              </div>
            </div>

            <Link
              href="/intro"
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-[#C87200]/55 dark:border-[#FFA012]/50 bg-[#FFA012]/14 dark:bg-[#231706]/85 hover:bg-[#FFA012]/24 dark:hover:bg-[#332009] text-[#9A4E00] dark:text-[#FFD012] text-xs sm:text-base font-semibold tracking-wide shadow-[0_0_24px_rgba(255,160,18,0.16)] hover:shadow-[0_0_30px_rgba(255,160,18,0.28)] backdrop-blur-md transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
            >
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
              <span>Watch Intro Video</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive 3D Rotating Cube */}
        <div className="flex items-center justify-center pt-2 lg:pt-0">
          <HeroCube />
        </div>
      </div>
    </section>
  );
}
