"use client";

import React, { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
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
  const [videoOpen, setVideoOpen] = useState(false);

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

          <h2 className="text-lg sm:text-2xl xl:text-3xl font-medium text-[#222325] dark:text-white">
            Full-Stack Developer &amp;{" "}
            <span className="text-[#B45309] dark:text-[#FFD012]">CEO, Reliablz</span>
          </h2>

          <p className="text-[#52545B] dark:text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg max-w-xl">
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
              className="text-[#B45309] dark:text-[#FFA012] underline decoration-[#B45309]/40 dark:decoration-[#FFA012]/40 underline-offset-4 hover:text-[#92400E] dark:hover:text-[#FFD012]"
            >
              Reliablz
            </a>
            , I turn complex ideas into fast, reliable digital products with{" "}
            <b className="text-[#222325] dark:text-white font-semibold">100% Job Success</b> and{" "}
            <b className="text-[#222325] dark:text-white font-semibold">113+ completed client deliveries</b>.
          </p>

          {/* Rotating 3D Flip Skill Pill + Watch Intro Video CTA */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 max-w-full">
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

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl border border-[#B45309]/40 dark:border-[#FFA012]/45 bg-[#FFA012]/12 text-[#B45309] dark:text-[#FFD012] text-xs sm:text-base font-semibold tracking-wide hover:bg-[#FFA012]/22 hover:border-[#FFA012] hover:shadow-[0_0_24px_rgba(255,160,18,0.28)] transition cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch Intro Video
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Rotating Cube */}
        <div className="flex items-center justify-center pt-2 lg:pt-0">
          <HeroCube />
        </div>
      </div>

      {/* Intro Video Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hasan T. Introduction Video"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-[#FFA012]/40 bg-[#0E0F12] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/hasan.jpg"
                  alt="Hasan T."
                  className="w-7 h-7 rounded-full object-cover border border-[#FFA012]/60"
                />
                <span className="text-sm font-bold text-white">
                  Hasan T. — Full-Stack Developer &amp; CEO, Reliablz (Intro)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close intro video"
                className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#FFA012]/50 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <video
              src="/videos/hasan-intro.mp4"
              poster="/images/og-preview.jpg"
              controls
              autoPlay
              playsInline
              className="w-full aspect-video bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}
