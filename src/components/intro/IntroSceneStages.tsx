"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Check,
  ExternalLink,
  Mail,
} from "lucide-react";
import {
  FINALE_LINKS,
  IDENTITY_DATA,
  INTRO_PACKAGES,
  INTRO_REVIEWS,
  INTRO_SERVICES,
  IntroSceneId,
  PROFILE_SCROLL_ACCENTS,
  PROFILE_SCROLL_ITEMS,
  REVIEWS_INTRO_HEADLINE,
  SERVICES_INTRO_LINES,
  SKILL_PAIRS,
  SKILLS_INTRO_COPY,
  getActiveItemIndex,
} from "@/utils/introTimeline";
import { getStaggerDelay } from "@/utils/lazyRevealConfig";
import { LazyFadeImage, LazyReveal } from "./LazyReveal";

interface IntroSceneStagesProps {
  sceneId: IntroSceneId;
  sceneProgress: number;
  onSelectReview: (idx: number) => void;
  onSelectService: (idx: number) => void;
  onSelectPackage: (idx: number) => void;
  onSelectSkillPair: (idx: number) => void;
  onBackToTop: () => void;
}

function FourPointStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export function IntroSceneStages({
  sceneId,
  sceneProgress,
  onSelectReview,
  onSelectService,
  onSelectPackage,
  onSelectSkillPair,
  onBackToTop,
}: IntroSceneStagesProps) {
  const p = Math.max(0, Math.min(1, sceneProgress));

  /* =========================================================================
     SCENE 1 — Scroll-Driven Depth-of-Field Profile List with Lazy Reveal
     ========================================================================= */
  if (sceneId === "profile-scroll") {
    const activeFloat = p * (PROFILE_SCROLL_ITEMS.length - 1);
    const activeIdx = Math.round(activeFloat);

    return (
      <div
        data-scene="profile-scroll"
        className="relative z-10 w-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center text-center select-none"
      >
        <LazyReveal variant="fade-down" delayMs={getStaggerDelay(0)}>
          <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#FFD012] mb-5 font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            Welcome to my interactive introduction
          </p>
        </LazyReveal>

        <LazyReveal
          variant="fade-up"
          delayMs={getStaggerDelay(1)}
          className="w-full"
        >
          <div
            className="relative w-full h-[270px] sm:h-[320px] overflow-hidden flex items-center justify-center"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
            }}
          >
            <div
              className="flex flex-col items-start transition-transform duration-150 ease-out"
              style={{
                transform: `translateY(${(3.5 - activeFloat) * 56}px)`,
              }}
            >
              {PROFILE_SCROLL_ITEMS.map((item, idx) => {
                const dist = Math.abs(idx - activeFloat);
                const isFocus = idx === activeIdx;
                const blurPx = isFocus
                  ? 0
                  : Number(Math.min(3.5, dist * 1.15).toFixed(2));
                const opacity = isFocus
                  ? 1
                  : Number(Math.max(0.34, 1 - dist * 0.22).toFixed(2));
                const scale = Number(
                  Math.max(0.9, 1 - dist * 0.035).toFixed(3)
                );
                const accent =
                  PROFILE_SCROLL_ACCENTS[idx % PROFILE_SCROLL_ACCENTS.length];

                return (
                  <div
                    key={item}
                    className="h-[56px] flex items-center justify-start whitespace-nowrap transition-opacity duration-200 ease-out"
                    style={{
                      filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                      opacity,
                      transform: `scale(${scale})`,
                      transformOrigin: "left center",
                    }}
                  >
                    <span
                      className="text-3xl sm:text-5xl font-semibold tracking-tight transition-colors duration-200 ease-out drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]"
                      style={{
                        color: isFocus ? accent : "rgba(255,255,255,0.85)",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 2 — Staggered Lazy-Reveal Identity: Hasan T.
     ========================================================================= */
  if (sceneId === "identity") {
    const driftY = Number(((0.5 - p) * 16).toFixed(1));

    return (
      <div
        data-scene="identity"
        className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center"
      >
        {/* Subtle scroll-parallax background typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none flex flex-col items-center justify-center absolute inset-0"
        >
          <span
            className="text-4xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-white/28 transition-transform duration-200 ease-out"
            style={{
              filter: "blur(4px)",
              transform: `translateY(${(-84 + p * 34).toFixed(1)}px)`,
            }}
          >
            {IDENTITY_DATA.country}
          </span>
          <span
            className="text-2xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white/22 whitespace-nowrap transition-transform duration-200 ease-out"
            style={{
              filter: "blur(4.5px)",
              transform: `translateY(${(82 - p * 32).toFixed(1)}px)`,
            }}
          >
            {IDENTITY_DATA.backgroundKeywordsBottom}
          </span>
        </div>

        {/* Staggered lazy-reveal foreground hero identity */}
        <div
          className="relative z-10 flex flex-col items-center gap-3.5 transition-transform duration-200 ease-out"
          style={{ transform: `translateY(${driftY}px)` }}
        >
          <LazyReveal variant="fade-up" delayMs={getStaggerDelay(0)}>
            <p className="text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              Hi, I&apos;m {IDENTITY_DATA.fullName}
            </p>
          </LazyReveal>

          <LazyReveal variant="zoom-in" delayMs={getStaggerDelay(1)}>
            <h1 className="text-6xl sm:text-8xl md:text-[7.2rem] font-extrabold tracking-[-0.02em] leading-none text-[#FFA012] drop-shadow-[0_8px_36px_rgba(0,0,0,0.7)]">
              {IDENTITY_DATA.displayName}
            </h1>
          </LazyReveal>

          <LazyReveal variant="fade-up" delayMs={getStaggerDelay(2)}>
            <p className="text-base sm:text-xl md:text-2xl font-semibold text-white max-w-xl text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]">
              Full-Stack Developer &amp;{" "}
              <span className="text-[#FFD012]">CEO, Reliablz</span>
            </p>
          </LazyReveal>

          <LazyReveal variant="fade-up" delayMs={getStaggerDelay(3)}>
            <p className="text-xs sm:text-sm font-medium tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              <span className="text-white/95">{IDENTITY_DATA.city}</span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-[#4ADE80]">Top Rated on Upwork</span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-[#38BDF8]">Level 2 on Fiverr</span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-[#FFD012]">100% Job Success</span>
            </p>
          </LazyReveal>
        </div>
      </div>
    );
  }

  /* =========================================================================
     SCENE 3 — Staggered Lazy-Reveal Skills Intro
     ========================================================================= */
  if (sceneId === "skills-intro") {
    const slideY = Number(((0.5 - p) * 14).toFixed(1));

    return (
      <div
        data-scene="skills-intro"
        className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center transition-transform duration-200 ease-out"
        style={{ transform: `translateY(${slideY}px)` }}
      >
        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(0)}>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.025em] text-white text-balance drop-shadow-[0_10px_34px_rgba(0,0,0,0.55)]">
            I&apos;ve got the{" "}
            <span className="bg-gradient-to-r from-[#FFD012] via-[#4ADE80] to-[#38BDF8] bg-clip-text text-transparent">
              skills!
            </span>
          </h2>
        </LazyReveal>

        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(1)}>
          <p className="mt-4 text-sm sm:text-lg font-medium text-white/95 max-w-xl text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            {SKILLS_INTRO_COPY.subline}
          </p>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 4 — Parabolic Light-Funnel Skills Showcase (Directional Lazy Reveal)
     ========================================================================= */
  if (sceneId === "skills-funnel") {
    const activePairIdx = getActiveItemIndex(p, SKILL_PAIRS.length);
    const pair = SKILL_PAIRS[activePairIdx] ?? SKILL_PAIRS[0];

    return (
      <div
        data-scene="skills-funnel"
        className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 h-full max-h-[540px] flex flex-col items-center justify-between gap-6"
      >
        <LazyReveal variant="fade-down" delayMs={getStaggerDelay(0)}>
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            My Core Specialties
          </p>
        </LazyReveal>

        {/* Left & Right split typography flanking the untouched central parabolic funnel */}
        <div
          key={pair.shortLabel}
          className="w-full grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-24 md:gap-40 items-center my-auto"
        >
          <LazyReveal
            variant="fade-right"
            delayMs={getStaggerDelay(0)}
            className="flex flex-col items-center sm:items-start text-center sm:text-left"
          >
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
              style={{ color: pair.leftAccent }}
            >
              0{activePairIdx * 2 + 1} · Specialty
            </span>
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]"
              style={{ color: pair.leftAccent }}
            >
              {pair.left}
            </h3>
            <p className="mt-2 text-sm sm:text-base font-medium text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              {pair.leftSub}
            </p>
          </LazyReveal>

          <LazyReveal
            variant="fade-left"
            delayMs={getStaggerDelay(1)}
            className="flex flex-col items-center sm:items-end text-center sm:text-right"
          >
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
              style={{ color: pair.rightAccent }}
            >
              0{activePairIdx * 2 + 2} · Specialty
            </span>
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]"
              style={{ color: pair.rightAccent }}
            >
              {pair.right}
            </h3>
            <p className="mt-2 text-sm sm:text-base font-medium text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              {pair.rightSub}
            </p>
          </LazyReveal>
        </div>

        {/* Interactive pair selector */}
        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(2)}>
          <div
            role="tablist"
            aria-label="Core skill sets"
            className="flex flex-wrap items-center justify-center gap-1.5 bg-[#0b0b12]/82 backdrop-blur-md border border-white/15 rounded-xl p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
          >
            {SKILL_PAIRS.map((item, idx) => {
              const isActive = idx === activePairIdx;
              return (
                <button
                  key={item.left}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectSkillPair(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ease-out cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                    isActive
                      ? "text-[#0b0b12]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(90deg, ${item.leftAccent}, ${item.rightAccent})`,
                          boxShadow: `0 0 18px ${item.leftAccent}55`,
                        }
                      : undefined
                  }
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 5 — Rave Reviews Intro + Lazy-Revealed Client Testimonial Cards
     ========================================================================= */
  if (sceneId === "reviews-showcase") {
    const showIntroCard = p < 0.16;

    if (showIntroCard) {
      return (
        <div
          data-scene="reviews-intro"
          className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center"
        >
          <LazyReveal variant="zoom-in" delayMs={getStaggerDelay(0)}>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.025em] text-white text-balance drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              And <span className="text-[#FFD012]">rave</span> client{" "}
              <span className="text-[#4ADE80]">reviews!</span>
            </h2>
          </LazyReveal>
          <LazyReveal variant="fade-up" delayMs={getStaggerDelay(1)}>
            <p className="mt-4 text-sm sm:text-base font-medium text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              {REVIEWS_INTRO_HEADLINE
                ? "5.0 average across 113+ completed Upwork & Fiverr deliveries"
                : ""}
            </p>
          </LazyReveal>
        </div>
      );
    }

    const reviewPhase = Math.max(0, (p - 0.16) / 0.84);
    const activeReviewIdx = getActiveItemIndex(
      reviewPhase,
      INTRO_REVIEWS.length
    );
    const review = INTRO_REVIEWS[activeReviewIdx] ?? INTRO_REVIEWS[0];

    return (
      <div
        data-scene="reviews-showcase"
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-6"
      >
        <LazyReveal variant="fade-down" delayMs={getStaggerDelay(0)}>
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            Verified Client Feedback
          </p>
        </LazyReveal>

        {/* Wide pill review card with standard lazy zoom-in reveal */}
        <LazyReveal
          key={review.client}
          variant="zoom-in"
          delayMs={getStaggerDelay(0)}
          className="w-full"
        >
          <div
            className="w-full rounded-[44px] sm:rounded-[64px] p-[2px] shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
            style={{
              background: `linear-gradient(100deg, ${review.accent} 0%, #3B82F6 35%, #A855F7 68%, #EC4899 100%)`,
            }}
          >
            <div
              className="w-full rounded-[42px] sm:rounded-[62px] px-6 sm:px-12 py-7 sm:py-10 flex flex-col items-center text-center gap-5 bg-[#0b0b12]/94"
              style={{
                backdropFilter: "blur(14px)",
              }}
            >
              <blockquote className="text-xl sm:text-3xl md:text-[2.1rem] font-semibold leading-snug text-white max-w-2xl text-balance">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <div className="w-full pt-4 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm sm:text-base">
                <span
                  className="font-bold whitespace-nowrap"
                  style={{ color: review.accent }}
                >
                  {review.client}
                </span>

                <div
                  aria-label={`${review.rating} out of 5 stars`}
                  className="flex items-center gap-2 text-[#FFD012]"
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <FourPointStar
                      key={starIdx}
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    />
                  ))}
                </div>

                <span className="text-white/90 font-medium whitespace-nowrap">
                  {review.country}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/75">
                {review.project}
              </p>
            </div>
          </div>
        </LazyReveal>

        {/* Interactive multicolor review switcher */}
        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(1)}>
          <div
            role="tablist"
            aria-label="Client testimonials"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {INTRO_REVIEWS.map((item, idx) => {
              const isActive = idx === activeReviewIdx;
              return (
                <button
                  key={item.client}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectReview(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ease-out cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                    isActive
                      ? "text-[#0b0b12]"
                      : "bg-[#0b0b12]/80 text-white/80 hover:bg-[#0b0b12] hover:text-white border border-white/15"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: item.accent,
                          boxShadow: `0 0 18px ${item.accent}60`,
                        }
                      : undefined
                  }
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 6 — Services Intro + Lazy-Revealed Service Deck Cards
     ========================================================================= */
  if (sceneId === "services-deck") {
    const showServicesIntro = p < 0.18;

    if (showServicesIntro) {
      return (
        <div
          data-scene="services-intro"
          className="relative z-10 w-full max-w-4xl mx-auto px-6 flex items-center justify-center"
        >
          <div className="w-full max-w-2xl grid grid-cols-12 gap-2.5 sm:gap-3 items-center">
            <LazyReveal
              variant="fade-right"
              delayMs={getStaggerDelay(0)}
              className="col-span-4 sm:col-span-3 flex justify-end"
            >
              <div className="w-20 h-20 sm:w-28 sm:h-28 overflow-hidden rounded-xl shadow-2xl border-2 border-[#FFA012]/65 bg-[#0b0b12]">
                <LazyFadeImage
                  src="/images/hasan.jpg"
                  alt="Hasan Tareen portrait"
                  width={112}
                  height={112}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </LazyReveal>

            <div className="col-span-8 sm:col-span-9 flex flex-col gap-2">
              <LazyReveal
                variant="fade-left"
                delayMs={getStaggerDelay(1)}
                className="flex items-center gap-2.5"
              >
                <span
                  className="inline-block h-10 sm:h-12 w-16 sm:w-24 rounded-full bg-gradient-to-r from-[#22C55E] to-[#06B6D4]"
                  aria-hidden="true"
                />
                <div className="px-4 sm:px-6 py-2 rounded-lg bg-[#0b0b12]/92 border border-[#FFA012]/60 text-[#FFD012] text-3xl sm:text-5xl font-bold tracking-tight shadow-lg">
                  {SERVICES_INTRO_LINES[0]}
                </div>
              </LazyReveal>

              <LazyReveal
                variant="fade-right"
                delayMs={getStaggerDelay(2)}
                className="flex items-center gap-2.5"
              >
                <div className="px-4 sm:px-6 py-2 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#A855F7] text-white text-3xl sm:text-5xl font-bold tracking-tight shadow-lg">
                  {SERVICES_INTRO_LINES[1]}
                </div>
                <div className="flex-1 h-11 sm:h-14 rounded-r-full bg-gradient-to-r from-[#0b0b12] via-[#A855F7] to-[#EC4899]" />
              </LazyReveal>

              <LazyReveal
                variant="fade-up"
                delayMs={getStaggerDelay(3)}
                className="flex items-center gap-2.5"
              >
                <div className="px-4 sm:px-6 py-2 rounded-lg bg-gradient-to-r from-[#FFA012] via-[#EC4899] to-[#A855F7] text-white text-3xl sm:text-5xl font-bold tracking-tight shadow-lg">
                  {SERVICES_INTRO_LINES[2]} {SERVICES_INTRO_LINES[3]}
                </div>
              </LazyReveal>
            </div>
          </div>
        </div>
      );
    }

    const deckPhase = Math.max(0, (p - 0.18) / 0.82);
    const activeServiceIdx = getActiveItemIndex(
      deckPhase,
      INTRO_SERVICES.length
    );
    const service = INTRO_SERVICES[activeServiceIdx] ?? INTRO_SERVICES[0];

    return (
      <div
        data-scene="services-deck"
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5"
      >
        <LazyReveal
          key={service.id}
          variant="fade-up"
          delayMs={getStaggerDelay(0)}
          className="w-full"
        >
          <div
            className="relative w-full grid grid-cols-12 gap-0 shadow-[0_24px_65px_rgba(0,0,0,0.62)] overflow-hidden rounded-2xl bg-[#0b0b12]/95"
            style={{
              border: `1px solid ${service.accent}55`,
            }}
          >
            {/* Signature top glowing hairline bar */}
            <div
              className="col-span-12 h-[2.5px]"
              style={{
                background: `linear-gradient(90deg, transparent, ${service.accent} 30%, ${service.secondaryAccent} 70%, transparent)`,
                boxShadow: `0 0 16px ${service.accent}`,
              }}
            />

            {/* Top-left Service Title Block */}
            <div className="col-span-12 md:col-span-7 px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02]">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: service.accent }}
              >
                {service.category}
              </h2>
              <span
                className="text-xs font-semibold tracking-wider uppercase whitespace-nowrap px-2.5 py-1 rounded-md"
                style={{
                  backgroundColor: `${service.accent}1E`,
                  color: service.accent,
                  border: `1px solid ${service.accent}45`,
                }}
              >
                0{activeServiceIdx + 1} / 0{INTRO_SERVICES.length}
              </span>
            </div>

            {/* Top-right Live Proof Block */}
            <div className="hidden md:flex md:col-span-5 items-center justify-between px-6 py-4 border-b md:border-l border-white/10 bg-white/[0.03]">
              <span className="text-xs font-semibold tracking-wider uppercase text-white/65">
                Live Proof
              </span>
              <a
                href={service.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap"
                style={{ color: service.secondaryAccent }}
              >
                {service.proofDomain}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Left Portrait + Brief Block */}
            <div className="col-span-12 md:col-span-7 p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start">
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden rounded-xl bg-[#13141f]"
                style={{
                  border: `1.5px solid ${service.accent}60`,
                }}
              >
                <LazyFadeImage
                  src="/images/hasan.jpg"
                  alt="Hasan Tareen"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-base sm:text-lg font-semibold leading-snug text-white">
                  {service.headline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-200">
                  {service.description}
                </p>
                <a
                  href={service.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex md:hidden items-center gap-1.5 text-xs font-semibold hover:underline"
                  style={{ color: service.secondaryAccent }}
                >
                  Live: {service.proofDomain}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Deliverables Checklist Block */}
            <div
              className="col-span-12 md:col-span-5 p-5 sm:p-6 flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/10"
              style={{
                background: `linear-gradient(145deg, ${service.accent}18 0%, ${service.secondaryAccent}12 100%)`,
              }}
            >
              <p
                className="text-xs font-bold tracking-[0.18em] uppercase mb-3"
                style={{ color: service.secondaryAccent }}
              >
                What You Get
              </p>
              <ul className="space-y-2">
                {service.deliverables.map((item, idx) => (
                  <li key={item}>
                    <LazyReveal
                      variant="fade-left"
                      delayMs={getStaggerDelay(idx + 1, 60)}
                      durationMs={480}
                      distancePx={14}
                      className="flex items-start gap-2.5 text-sm font-medium text-white/95"
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: service.accent }}
                      />
                      <span>{item}</span>
                    </LazyReveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </LazyReveal>

        {/* Interactive multicolor service selector tabs */}
        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(1)}>
          <div
            role="tablist"
            aria-label="Service tracks"
            className="flex flex-wrap items-center justify-center gap-2 bg-[#0b0b12]/82 backdrop-blur-md border border-white/15 rounded-xl p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          >
            {INTRO_SERVICES.map((item, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectService(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ease-out cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                    isActive
                      ? "text-[#0b0b12]"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(90deg, ${item.accent}, ${item.secondaryAccent})`,
                          boxShadow: `0 0 18px ${item.accent}55`,
                        }
                      : undefined
                  }
                >
                  {item.category}
                </button>
              );
            })}
          </div>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 7 — Staggered Lazy-Revealed Engagement Tiers
     ========================================================================= */
  if (sceneId === "packages") {
    const tierPhase = Math.max(0, (p - 0.12) / 0.88);
    const activePkgIdx = getActiveItemIndex(tierPhase, INTRO_PACKAGES.length);
    const activePkg = INTRO_PACKAGES[activePkgIdx] ?? INTRO_PACKAGES[0];

    return (
      <div
        data-scene="packages"
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 sm:gap-6"
      >
        <LazyReveal variant="fade-up" delayMs={getStaggerDelay(0)}>
          <div className="text-center">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              How We Can Work Together
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
              Flexible <span className="text-[#FFA012]">Engagement</span> Tiers
            </h2>
          </div>
        </LazyReveal>

        {/* Staggered lazy-revealed obsidian + multicolor engagement bars */}
        <div className="w-full flex flex-col gap-3">
          {INTRO_PACKAGES.map((pkg, idx) => {
            const isSelected = idx === activePkgIdx;
            const offsetStyle =
              idx === 0
                ? "sm:ml-[18%]"
                : idx === 1
                ? "sm:ml-[8%]"
                : "sm:ml-0";

            return (
              <LazyReveal
                key={pkg.id}
                variant="fade-right"
                delayMs={getStaggerDelay(idx + 1)}
                className={`w-full sm:w-auto ${offsetStyle}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPackage(idx)}
                  className={`group relative overflow-hidden text-left w-full rounded-xl px-5 sm:px-7 py-4 sm:py-5 transition-all duration-300 ease-out cursor-pointer bg-[#0b0b12]/92 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                    isSelected
                      ? "scale-[1.015]"
                      : "opacity-85 hover:opacity-100"
                  }`}
                  style={{
                    border: `1.5px solid ${
                      isSelected ? pkg.accent : `${pkg.accent}48`
                    }`,
                    boxShadow: isSelected
                      ? `0 16px 45px rgba(0,0,0,0.55), 0 0 24px ${pkg.accent}30`
                      : "0 10px 28px rgba(0,0,0,0.4)",
                    maxWidth: `${pkg.barWidthPercent}%`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 inset-y-0 w-1.5"
                    style={{
                      background: `linear-gradient(180deg, ${pkg.accent}, ${pkg.secondaryAccent})`,
                    }}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pl-2">
                    <div className="flex items-baseline gap-3 sm:gap-5">
                      <span
                        className="text-lg sm:text-2xl font-bold whitespace-nowrap"
                        style={{ color: pkg.accent }}
                      >
                        {pkg.tier}
                      </span>
                      <span className="text-sm sm:text-lg font-semibold text-white">
                        {pkg.title}
                      </span>
                    </div>
                    <span
                      className="text-xs sm:text-sm font-semibold whitespace-nowrap"
                      style={{ color: pkg.secondaryAccent }}
                    >
                      {pkg.turnaround}
                    </span>
                  </div>
                </button>
              </LazyReveal>
            );
          })}
        </div>

        {/* Selected tier summary */}
        <LazyReveal
          key={activePkg.id}
          variant="fade-up"
          delayMs={getStaggerDelay(0)}
          durationMs={480}
          distancePx={16}
          className="w-full max-w-2xl"
        >
          <div
            className="w-full rounded-xl bg-[#0b0b12]/92 backdrop-blur-md px-5 py-4 text-center shadow-[0_14px_38px_rgba(0,0,0,0.5)]"
            style={{
              border: `1px solid ${activePkg.accent}50`,
            }}
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: activePkg.accent }}
            >
              {activePkg.tier} · {activePkg.tag}
            </p>
            <p className="mt-1.5 text-sm sm:text-base text-gray-200">
              {activePkg.summary}
            </p>
          </div>
        </LazyReveal>
      </div>
    );
  }

  /* =========================================================================
     SCENE 8 — Orbital Finale: Lazy-Revealed Beats + Split Portrait CTA Card
     ========================================================================= */
  const showReadyBeat = p < 0.14;
  const showStartBeat = p >= 0.14 && p < 0.28;

  if (showReadyBeat) {
    return (
      <div
        data-scene="finale-ready"
        className="relative z-10 w-full max-w-4xl mx-auto px-6 flex items-center justify-center gap-8 sm:gap-20 text-center"
      >
        <LazyReveal variant="fade-right" delayMs={getStaggerDelay(0)}>
          <span className="text-4xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
            Let&apos;s
          </span>
        </LazyReveal>
        <LazyReveal variant="zoom-in" delayMs={getStaggerDelay(1)}>
          <span
            aria-hidden="true"
            className="block w-16 h-11 sm:w-24 sm:h-16 rounded-full shadow-[0_0_45px_rgba(255,160,18,0.55)]"
            style={{
              background:
                "linear-gradient(135deg, #FFA012 0%, #22C55E 35%, #3B82F6 68%, #EC4899 100%)",
            }}
          />
        </LazyReveal>
        <LazyReveal variant="fade-left" delayMs={getStaggerDelay(2)}>
          <span className="text-4xl sm:text-6xl font-bold tracking-tight text-[#FFD012] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
            Ready?
          </span>
        </LazyReveal>
      </div>
    );
  }

  if (showStartBeat) {
    return (
      <div
        data-scene="finale-start"
        className="relative z-10 w-full max-w-5xl mx-auto px-6 flex items-center justify-between sm:justify-center sm:gap-36 text-center"
      >
        <LazyReveal variant="fade-right" delayMs={getStaggerDelay(0)}>
          <span className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
            Let&apos;s
          </span>
        </LazyReveal>
        <LazyReveal variant="fade-left" delayMs={getStaggerDelay(1)}>
          <span className="text-4xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#FFD012] via-[#FFA012] to-[#EC4899] bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
            Start!
          </span>
        </LazyReveal>
      </div>
    );
  }

  // Final interactive client presentation end-card with staggered lazy reveals
  return (
    <div
      data-scene="finale-cta"
      className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center"
    >
      <LazyReveal
        variant="zoom-in"
        delayMs={getStaggerDelay(0)}
        className="w-full"
      >
        <div className="relative w-full rounded-2xl bg-[#0b0b12]/95 border border-[#FFA012]/38 overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.68)] grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Landing-page multicolor top glowing hairline */}
          <div
            aria-hidden="true"
            className="md:col-span-12 h-[2.5px] w-full"
            style={{
              background:
                "linear-gradient(90deg, #FFA012 0%, #22C55E 26%, #3B82F6 52%, #A855F7 76%, #EC4899 100%)",
            }}
          />

          {/* Left: Large, crisp, unobstructed studio portrait with lazy fade-in */}
          <div className="md:col-span-5 relative bg-transparent md:bg-[#11131d] flex items-center justify-center pt-6 px-6 md:p-0">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-full md:h-full md:min-h-[360px] rounded-2xl md:rounded-none overflow-hidden border border-[#FFA012]/35 md:border-0 md:border-r md:border-white/12 bg-[#161822] shadow-lg md:shadow-none">
              <LazyFadeImage
                src="/images/hasan.jpg"
                alt="Hasan Tareen (Hasan T.) portrait"
                width={640}
                height={640}
                className="w-full h-full object-cover object-[50%_18%] block"
              />
            </div>
          </div>

          {/* Right: Clear CTA & direct client actions with standard staggered reveal */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center text-center md:text-left">
            <LazyReveal variant="fade-up" delayMs={getStaggerDelay(1)}>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#4ADE80]">
                Ready When You Are
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-white text-balance">
                Let&apos;s Build Something{" "}
                <span className="text-[#FFD012]">Reliable.</span>
              </h2>
            </LazyReveal>

            <LazyReveal variant="fade-up" delayMs={getStaggerDelay(2)}>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-300 text-balance">
                I&apos;m{" "}
                <strong className="text-white font-semibold">
                  Hasan Tareen (Hasan T.)
                </strong>{" "}
                — Full-Stack Developer, Technical SEO Architect &amp;{" "}
                <span className="text-[#FFA012] font-medium">
                  CEO of Reliablz
                </span>
                . Explore my complete portfolio or start your next project
                directly.
              </p>
            </LazyReveal>

            {/* Primary & Secondary Actions */}
            <LazyReveal variant="fade-up" delayMs={getStaggerDelay(3)}>
              <div className="mt-6 flex flex-col sm:flex-row items-center md:items-start gap-3">
                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FFA012] to-[#FFD012] text-[#0b0b12] font-bold text-sm sm:text-base hover:brightness-110 shadow-[0_0_24px_rgba(255,160,18,0.3)] transition whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Explore Full Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={FINALE_LINKS.reliablzContact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white font-semibold text-sm sm:text-base hover:brightness-110 shadow-[0_0_24px_rgba(168,85,247,0.3)] transition whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Start a Project
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </LazyReveal>

            {/* Clean unboxed external profile links + Back to Top */}
            <LazyReveal variant="fade-up" delayMs={getStaggerDelay(4)}>
              <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2.5 text-xs sm:text-sm">
                <a
                  href={FINALE_LINKS.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4ADE80] hover:underline whitespace-nowrap font-medium"
                >
                  Upwork (Top Rated)
                </a>
                <a
                  href={FINALE_LINKS.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1DBF73] hover:underline whitespace-nowrap font-medium"
                >
                  Fiverr (Level 2)
                </a>
                <a
                  href={FINALE_LINKS.email}
                  className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline whitespace-nowrap font-medium"
                >
                  <Mail className="w-3.5 h-3.5" />
                  contact@reliablzz.com
                </a>
                <button
                  type="button"
                  onClick={onBackToTop}
                  className="inline-flex items-center gap-1.5 text-[#FFD012] hover:text-white font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  Back to Top
                </button>
              </div>
            </LazyReveal>
          </div>
        </div>
      </LazyReveal>
    </div>
  );
}
