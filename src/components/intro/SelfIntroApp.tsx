"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  INTRO_PACKAGES,
  INTRO_REVIEWS,
  INTRO_SCENES,
  INTRO_SERVICES,
  SKILL_PAIRS,
  TOTAL_SCROLL_VH,
  getSceneAtScrollProgress,
  getScrollFractionForScene,
  getScrollProgress,
  getTotalDuration,
} from "@/utils/introTimeline";
import { AmbientOrbCanvas } from "./AmbientOrbCanvas";
import { IntroSceneStages } from "./IntroSceneStages";

const TOTAL_DURATION = getTotalDuration();

/** Preferred readable landing offset within each chapter when clicking a chapter jump control. */
const CHAPTER_LANDING_PROGRESS: Record<number, number> = {
  0: 0.02, // My Profile — start of list
  1: 0.32, // Hasan T. — fully sharp identity reveal
  2: 0.35, // My Craft — crisp headline
  3: 0.16, // My Skills — first skill pair fully visible
  4: 0.24, // Client Reviews — first testimonial card fully visible
  5: 0.26, // My Services — first service deck card fully visible
  6: 0.28, // Engagements — all 3 bars crisp
  7: 0.62, // Let's Start — full unobstructed portrait & CTA card
};

export function SelfIntroApp() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const resolution = getSceneAtScrollProgress(scrollProgress);
  const { scene, sceneIndex, sceneProgress } = resolution;
  const elapsedTime = scrollProgress * TOTAL_DURATION;

  const getMaxScroll = useCallback(() => {
    if (typeof window === "undefined") return 0;
    const track = trackRef.current;
    if (track) {
      return Math.max(0, track.offsetHeight - window.innerHeight);
    }
    return Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
  }, []);

  const scrollToFraction = useCallback(
    (fraction: number, behavior: ScrollBehavior = "smooth") => {
      if (typeof window === "undefined") return;
      const safe = Math.max(0, Math.min(1, fraction));
      const maxScroll = getMaxScroll();
      const targetY = Math.round(safe * maxScroll);
      window.scrollTo({ top: targetY, behavior });
      if (behavior === "instant") {
        setScrollProgress(safe);
      }
    },
    [getMaxScroll]
  );

  // Scroll-driven synchronization via passive scroll + resize listeners (60fps rAF throttled)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const maxScroll = getMaxScroll();
      const next = getScrollProgress(window.scrollY, maxScroll);
      setScrollProgress((prev) => (Math.abs(prev - next) < 0.0002 ? prev : next));
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [getMaxScroll]);

  // Support optional deep-link query params (?scene=1..8&progress=0..1) on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const sceneParam = params.get("scene");
    const progressParam = params.get("progress");

    if (sceneParam) {
      const parsed = Number.parseInt(sceneParam, 10);
      if (
        Number.isFinite(parsed) &&
        parsed >= 1 &&
        parsed <= INTRO_SCENES.length
      ) {
        const idx = parsed - 1;
        const parsedFrac = progressParam
          ? Number.parseFloat(progressParam)
          : CHAPTER_LANDING_PROGRESS[idx] ?? 0.35;
        const safeFrac = Number.isFinite(parsedFrac)
          ? Math.max(0, Math.min(0.98, parsedFrac))
          : 0.35;
        const targetFraction = getScrollFractionForScene(idx, safeFrac);
        // Wait one layout frame so track height is measured accurately
        const id = window.requestAnimationFrame(() => {
          scrollToFraction(targetFraction, "instant");
        });
        return () => window.cancelAnimationFrame(id);
      }
    }
  }, [scrollToFraction]);

  const jumpToScene = useCallback(
    (index: number) => {
      const safe = Math.max(0, Math.min(INTRO_SCENES.length - 1, index));
      const within = CHAPTER_LANDING_PROGRESS[safe] ?? 0.3;
      const targetFraction = getScrollFractionForScene(safe, within);
      scrollToFraction(targetFraction, "smooth");
    },
    [scrollToFraction]
  );

  const handleBackToTop = useCallback(() => {
    scrollToFraction(0, "smooth");
  }, [scrollToFraction]);

  // Interactive tab handlers smooth-scroll straight to that item's readable stop
  const handleSelectSkillPair = useCallback(
    (idx: number) => {
      const count = SKILL_PAIRS.length;
      const within = (idx + 0.45) / count;
      scrollToFraction(getScrollFractionForScene(3, within), "smooth");
    },
    [scrollToFraction]
  );

  const handleSelectReview = useCallback(
    (idx: number) => {
      const count = INTRO_REVIEWS.length;
      const within = 0.16 + ((idx + 0.45) / count) * 0.84;
      scrollToFraction(getScrollFractionForScene(4, within), "smooth");
    },
    [scrollToFraction]
  );

  const handleSelectService = useCallback(
    (idx: number) => {
      const count = INTRO_SERVICES.length;
      const within = 0.18 + ((idx + 0.45) / count) * 0.82;
      scrollToFraction(getScrollFractionForScene(5, within), "smooth");
    },
    [scrollToFraction]
  );

  const handleSelectPackage = useCallback(
    (idx: number) => {
      const count = INTRO_PACKAGES.length;
      const within = 0.16 + ((idx + 0.45) / count) * 0.84;
      scrollToFraction(getScrollFractionForScene(6, within), "smooth");
    },
    [scrollToFraction]
  );

  // Number keys 1-8 jump cleanly to chapters while native arrows / PageDown / wheel scroll naturally
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key >= "1" && e.key <= String(INTRO_SCENES.length)) {
        jumpToScene(Number(e.key) - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpToScene]);

  const showScrollCue = scrollProgress < 0.035;
  const isAtEnd = sceneIndex === INTRO_SCENES.length - 1 && sceneProgress > 0.4;

  return (
    <div
      ref={trackRef}
      data-testid="self-intro-app"
      data-scene-id={scene.id}
      data-scroll-driven="true"
      className="relative w-full bg-[#080C15] text-white"
      style={{
        height: `${TOTAL_SCROLL_VH}vh`,
        fontFamily:
          '"Plus Jakarta Sans", var(--font-montserrat), system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Sticky full-viewport stage driven smoothly by window scroll */}
      <div className="sticky top-0 left-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-between">
        {/* Untouched animated atmospheric motion graphics canvas */}
        <AmbientOrbCanvas
          sceneId={scene.id}
          sceneProgress={sceneProgress}
          elapsedTime={elapsedTime}
        />

        {/* Top Bar (Clean 3-Zone Contract) */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark (scrolls back to top) */}
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Hasan T. — Scroll to start of introduction"
            className="flex items-center gap-2.5 text-white hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded-lg"
          >
            <span className="p-[2px] rounded-full bg-gradient-to-tr from-[#FFA012] via-[#FFD012] to-[#EC4899] shrink-0">
              <img
                src="/images/hasan.jpg"
                alt="Hasan Tareen"
                width={34}
                height={34}
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover object-top block"
              />
            </span>
            <span className="text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#FFD012]">
              Hasan T.
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Scroll Chapter Navigation (Desktop) */}
          <nav
            aria-label="Presentation chapters"
            className="hidden lg:flex items-center gap-5 text-xs font-medium text-white/80"
          >
            {[
              { idx: 0, label: "Profile", accent: "#FFA012" },
              { idx: 3, label: "Skills", accent: "#22C55E" },
              { idx: 4, label: "Reviews", accent: "#3B82F6" },
              { idx: 5, label: "Services", accent: "#A855F7" },
              { idx: 7, label: "Start", accent: "#EC4899" },
            ].map((nav) => {
              const isActive =
                sceneIndex === nav.idx ||
                (nav.idx === 0 && sceneIndex === 1) ||
                (nav.idx === 3 && sceneIndex === 2) ||
                (nav.idx === 5 && sceneIndex === 6);

              return (
                <button
                  key={nav.label}
                  type="button"
                  onClick={() => jumpToScene(nav.idx)}
                  className="py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded hover:text-white"
                  style={
                    isActive
                      ? {
                          color: nav.accent,
                          borderBottom: `2px solid ${nav.accent}`,
                        }
                      : undefined
                  }
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action back to Default Landing Page */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b0b12]/82 hover:bg-[#1a1409]/92 border border-[#FFA012]/50 backdrop-blur-md text-xs sm:text-sm font-semibold text-[#FFD012] shadow-[0_0_20px_rgba(255,160,18,0.16)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
            >
              Full Portfolio
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Main Scroll-Driven Kinetic Stage */}
        <main className="relative z-10 flex-1 w-full flex items-center justify-center py-3 sm:py-4 overflow-hidden">
          <IntroSceneStages
            sceneId={scene.id}
            sceneProgress={sceneProgress}
            onSelectReview={handleSelectReview}
            onSelectService={handleSelectService}
            onSelectPackage={handleSelectPackage}
            onSelectSkillPair={handleSelectSkillPair}
            onBackToTop={handleBackToTop}
          />
        </main>

        {/* Bottom Scroll Progress Strip (Zero Play/Pause Buttons) */}
        <footer className="relative z-20 w-full bg-gradient-to-t from-black/70 via-black/32 to-transparent pt-5 pb-4 sm:pb-5">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-8">
            {/* Gentle opening scroll cue — fades out automatically as user scrolls */}
            <div
              className={`flex items-center justify-center mb-2 transition-opacity duration-300 ${
                showScrollCue ? "opacity-100" : "opacity-0 pointer-events-none h-0 mb-0 overflow-hidden"
              }`}
              aria-hidden={!showScrollCue}
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0b0b12]/72 border border-[#FFA012]/35 text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#FFD012] backdrop-blur-sm">
                <span>Scroll to explore</span>
                <ChevronDown className="w-3.5 h-3.5 scroll-cue-float" />
              </span>
            </div>

            {/* 8-chapter interactive multicolor scroll progress bar */}
            <div
              role="group"
              aria-label="Scroll progress by chapter"
              className="grid grid-cols-8 gap-1.5 sm:gap-2 mb-2.5"
            >
              {INTRO_SCENES.map((ch, idx) => {
                const fill =
                  idx < sceneIndex
                    ? 100
                    : idx === sceneIndex
                    ? Math.round(sceneProgress * 100)
                    : 0;
                const isCurrent = idx === sceneIndex;

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    aria-label={`Scroll to chapter ${ch.chapterNumber}: ${ch.label}`}
                    title={`${ch.chapterNumber}. ${ch.label}`}
                    className="group py-1.5 flex flex-col gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded"
                  >
                    <span className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden block">
                      <span
                        className="block h-full rounded-full transition-[width] duration-75"
                        style={{
                          width: `${fill}%`,
                          background: isCurrent
                            ? `linear-gradient(90deg, ${ch.accent} 0%, #FFFFFF 100%)`
                            : ch.accent,
                          boxShadow: isCurrent
                            ? `0 0 10px ${ch.accent}`
                            : undefined,
                        }}
                      />
                    </span>
                    <span
                      className={`hidden md:block text-[11px] truncate text-left transition-colors ${
                        isCurrent
                          ? "font-semibold"
                          : "text-white/75 group-hover:text-white"
                      }`}
                      style={isCurrent ? { color: ch.accent } : undefined}
                    >
                      {ch.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Minimal Chapter Readout + Scroll Hint (No play buttons) */}
            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
              <span
                className="font-semibold truncate"
                style={{ color: scene.accent }}
              >
                {scene.chapterNumber}. {scene.label}
              </span>

              {isAtEnd ? (
                <button
                  type="button"
                  onClick={handleBackToTop}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD012] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  Back to Top
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-white/75 whitespace-nowrap">
                  <span>Scroll to continue</span>
                  <span aria-hidden="true" className="text-white/35">
                    ·
                  </span>
                  <span className="tabular-nums text-white/90 font-semibold">
                    {scene.chapterNumber} / 0{INTRO_SCENES.length}
                  </span>
                </span>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
