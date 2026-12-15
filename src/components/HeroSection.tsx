"use client";

import React, { useEffect, useState } from "react";
import { HeroCube } from "./HeroCube";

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
      className="relative w-full min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 md:px-12"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Left Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFA012]/30 bg-[#FFA012]/10 text-xs font-semibold tracking-widest uppercase text-[#FFD012]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80]" />
            Top Rated on Upwork · Level 2 on Fiverr
          </div>

          <h1 className="hero-name text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFA012] drop-shadow-[0_0_24px_rgba(255,160,18,0.28)]">
            HASAN T.
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-white">
            Full-Stack Developer &amp;{" "}
            <span className="text-[#FFD012]">CEO, Reliablz</span>
          </h2>

          <p className="text-gray-300 leading-relaxed text-base sm:text-lg max-w-xl">
            I&apos;m <b className="text-white font-semibold">Hasan Tareen</b> —
            architecting high-performance{" "}
            <b className="text-white font-semibold">full-stack web applications</b>,{" "}
            <b className="text-white font-semibold">conversion-engineered WordPress &amp; Next.js platforms</b>, and{" "}
            <b className="text-white font-semibold">technical &amp; local SEO systems</b>{" "}
            from Lahore, Pakistan for global founders across Canada, the US, UK,
            Europe, and Southeast Asia. As Founder &amp; CEO of{" "}
            <a
              href="https://reliablzz.com"
              target="_blank"
              rel="noopener noreferrer me"
              className="text-[#FFA012] underline decoration-[#FFA012]/40 underline-offset-4 hover:text-[#FFD012]"
            >
              Reliablz
            </a>
            , I turn complex ideas into fast, reliable digital products with{" "}
            <b className="text-white font-semibold">100% Job Success</b> and{" "}
            <b className="text-white font-semibold">113+ completed client deliveries</b>.
          </p>

          {/* Rotating 3D Flip Skill Pill */}
          <div className="pt-2" style={{ perspective: "600px" }}>
            <div
              key={currentPill.label}
              className="skill-flip-enter inline-flex items-center gap-3 px-6 py-3.5 rounded-xl backdrop-blur-md"
              style={{
                background: `${currentPill.accent}14`,
                border: `1px solid ${currentPill.accent}55`,
                boxShadow: `0 0 28px ${currentPill.accent}24, inset 0 0 18px ${currentPill.accent}12`,
              }}
            >
              <img
                src={currentPill.icon}
                alt=""
                width={20}
                height={20}
                className="w-5 h-5 shrink-0"
              />
              <span
                className="text-sm sm:text-base font-semibold tracking-wide"
                style={{ color: currentPill.accent }}
              >
                {currentPill.label}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Rotating Cube */}
        <div className="flex items-center justify-center pt-4 md:pt-0">
          <HeroCube />
        </div>
      </div>
    </section>
  );
}
