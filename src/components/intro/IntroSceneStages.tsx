"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Mail,
  RotateCcw,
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

interface IntroSceneStagesProps {
  sceneId: IntroSceneId;
  sceneProgress: number;
  selectedReviewIndex: number | null;
  onSelectReview: (idx: number) => void;
  selectedServiceIndex: number | null;
  onSelectService: (idx: number) => void;
  selectedPackageIndex: number | null;
  onSelectPackage: (idx: number) => void;
  selectedSkillPairIndex: number | null;
  onSelectSkillPair: (idx: number) => void;
  onReplay: () => void;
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
  selectedReviewIndex,
  onSelectReview,
  selectedServiceIndex,
  onSelectService,
  selectedPackageIndex,
  onSelectPackage,
  selectedSkillPairIndex,
  onSelectSkillPair,
  onReplay,
}: IntroSceneStagesProps) {
  const p = Math.max(0, Math.min(1, sceneProgress));

  /* =========================================================================
     SCENE 1 — Opening Orbit & Rapid Depth-of-Field Profile List (00:00–00:02.8)
     ========================================================================= */
  if (sceneId === "profile-scroll") {
    const activeFloat = p * (PROFILE_SCROLL_ITEMS.length - 1);
    const activeIdx = Math.round(activeFloat);

    return (
      <div
        data-scene="profile-scroll"
        className="relative z-10 w-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center text-center select-none"
      >
        <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#FFD012] mb-5 font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
          Welcome to my interactive introduction
        </p>

        <div
          className="relative w-full h-[270px] sm:h-[320px] overflow-hidden flex items-center justify-center"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
          }}
        >
          <div
            className="flex flex-col items-start transition-transform duration-75 ease-out"
            style={{
              transform: `translateY(${(3.5 - activeFloat) * 56}px)`,
            }}
          >
            {PROFILE_SCROLL_ITEMS.map((item, idx) => {
              const dist = Math.abs(idx - activeFloat);
              const blurPx = Number(Math.min(5.5, dist * 1.55).toFixed(2));
              const opacity = Number(Math.max(0.24, 1 - dist * 0.24).toFixed(2));
              const scale = Number(Math.max(0.88, 1 - dist * 0.04).toFixed(3));
              const isFocus = idx === activeIdx;
              const accent =
                PROFILE_SCROLL_ACCENTS[idx % PROFILE_SCROLL_ACCENTS.length];

              return (
                <div
                  key={item}
                  className="h-[56px] flex items-center justify-start whitespace-nowrap"
                  style={{
                    filter: `blur(${blurPx}px)`,
                    opacity,
                    transform: `scale(${scale})`,
                    transformOrigin: "left center",
                  }}
                >
                  <span
                    className="text-3xl sm:text-5xl font-semibold tracking-tight transition-colors duration-100 drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]"
                    style={{
                      color: isFocus ? accent : "rgba(255,255,255,0.82)",
                    }}
                  >
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     SCENE 2 — Snappy Identity Reveal: Hasan T. (00:02.8–00:05.6)
     ========================================================================= */
  if (sceneId === "identity") {
    const enter = Math.min(1, p * 6.5);
    const titleBlur = Number(((1 - enter) * 10).toFixed(2));
    const titleScale = Number((0.92 + enter * 0.08).toFixed(3));

    return (
      <div
        data-scene="identity"
        className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center"
      >
        {/* Soft optical depth-of-field background typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none flex flex-col items-center justify-center absolute inset-0"
        >
          <span
            className="text-4xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-white/32 -translate-y-16 sm:-translate-y-24 transition-transform duration-150"
            style={{
              filter: "blur(4.5px)",
              transform: `translateY(${(-78 + p * 22).toFixed(1)}px)`,
            }}
          >
            {IDENTITY_DATA.country}
          </span>
          <span
            className="text-2xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white/24 translate-y-16 sm:translate-y-24 whitespace-nowrap"
            style={{
              filter: "blur(5.5px)",
              transform: `translateY(${(74 - p * 20).toFixed(1)}px)`,
            }}
          >
            {IDENTITY_DATA.backgroundKeywordsBottom}
          </span>
        </div>

        {/* Crisp foreground hero name in landing page gold/multicolor palette */}
        <div
          className="relative z-10 flex flex-col items-center gap-3.5"
          style={{
            filter: `blur(${titleBlur}px)`,
            transform: `scale(${titleScale})`,
            opacity: enter,
          }}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.24em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            Hi, I&apos;m {IDENTITY_DATA.fullName}
          </p>
          <h1 className="text-6xl sm:text-8xl md:text-[7.2rem] font-extrabold tracking-[-0.02em] leading-none text-[#FFA012] drop-shadow-[0_8px_36px_rgba(0,0,0,0.65)]">
            {IDENTITY_DATA.displayName}
          </h1>
          <p className="text-base sm:text-xl md:text-2xl font-semibold text-white max-w-xl text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]">
            Full-Stack Developer &amp;{" "}
            <span className="text-[#FFD012]">CEO, Reliablz</span>
          </p>
          <p className="text-xs sm:text-sm font-medium tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            <span className="text-white/90">{IDENTITY_DATA.city}</span>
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
        </div>
      </div>
    );
  }

  /* =========================================================================
     SCENE 3 — Fast Skills Intro Sweep (00:05.6–00:07.6)
     ========================================================================= */
  if (sceneId === "skills-intro") {
    const enter = Math.min(1, p * 5.8);
    const blur = Number(((1 - enter) * 12).toFixed(2));
    const slideX = Number(((1 - enter) * 26).toFixed(1));

    return (
      <div
        data-scene="skills-intro"
        className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center"
      >
        <h2
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.025em] text-white text-balance drop-shadow-[0_10px_34px_rgba(0,0,0,0.5)]"
          style={{
            filter: `blur(${blur}px)`,
            transform: `translateX(${slideX}px)`,
            opacity: enter,
          }}
        >
          I&apos;ve got the{" "}
          <span className="bg-gradient-to-r from-[#FFD012] via-[#4ADE80] to-[#38BDF8] bg-clip-text text-transparent">
            skills!
          </span>
        </h2>
        <p
          className="mt-4 text-sm sm:text-lg font-medium text-white/90 max-w-xl text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]"
          style={{ opacity: Math.min(1, Math.max(0, (p - 0.08) * 5.2)) }}
        >
          {SKILLS_INTRO_COPY.subline}
        </p>
      </div>
    );
  }

  /* =========================================================================
     SCENE 4 — Parabolic Light-Funnel Skills Showcase (00:07.6–00:12.1)
     ========================================================================= */
  if (sceneId === "skills-funnel") {
    const activePairIdx =
      selectedSkillPairIndex !== null
        ? selectedSkillPairIndex
        : getActiveItemIndex(p, SKILL_PAIRS.length);
    const pair = SKILL_PAIRS[activePairIdx] ?? SKILL_PAIRS[0];

    return (
      <div
        data-scene="skills-funnel"
        className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 h-full max-h-[560px] flex flex-col items-center justify-between gap-6"
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
          My Core Specialties
        </p>

        {/* Left & Right split typography flanking the untouched central parabolic funnel */}
        <div
          key={pair.shortLabel}
          className="intro-snap-in w-full grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-24 md:gap-40 items-center my-auto"
        >
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
              style={{ color: pair.leftAccent }}
            >
              0{activePairIdx * 2 + 1} · Specialty
            </span>
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.7)]"
              style={{ color: pair.leftAccent }}
            >
              {pair.left}
            </h3>
            <p className="mt-2 text-sm sm:text-base font-medium text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              {pair.leftSub}
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
              style={{ color: pair.rightAccent }}
            >
              0{activePairIdx * 2 + 2} · Specialty
            </span>
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.7)]"
              style={{ color: pair.rightAccent }}
            >
              {pair.right}
            </h3>
            <p className="mt-2 text-sm sm:text-base font-medium text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              {pair.rightSub}
            </p>
          </div>
        </div>

        {/* Interactive pair selector styled in landing-page obsidian + multicolor */}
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
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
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
      </div>
    );
  }

  /* =========================================================================
     SCENE 5 — Rave Reviews Intro + Multicolor Obsidian Review Ribbon
     ========================================================================= */
  if (sceneId === "reviews-showcase") {
    const showIntroCard = p < 0.2 && selectedReviewIndex === null;

    if (showIntroCard) {
      const enter = Math.min(1, p / 0.08);
      return (
        <div
          data-scene="reviews-intro"
          className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center"
        >
          <h2
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.025em] text-white text-balance drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            style={{
              opacity: enter,
              transform: `scale(${(0.94 + enter * 0.06).toFixed(3)})`,
            }}
          >
            And <span className="text-[#FFD012]">rave</span> client{" "}
            <span className="text-[#4ADE80]">reviews!</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base font-medium text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
            {REVIEWS_INTRO_HEADLINE ? "5.0 average across 113+ completed Upwork & Fiverr deliveries" : ""}
          </p>
        </div>
      );
    }

    const reviewPhase = Math.max(0, (p - 0.2) / 0.8);
    const activeReviewIdx =
      selectedReviewIndex !== null
        ? selectedReviewIndex
        : getActiveItemIndex(reviewPhase, INTRO_REVIEWS.length);
    const review = INTRO_REVIEWS[activeReviewIdx] ?? INTRO_REVIEWS[0];

    return (
      <div
        data-scene="reviews-showcase"
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-6"
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          Verified Client Feedback
        </p>

        {/* Wide pill review card with landing-page multicolor border & obsidian interior */}
        <div
          key={review.client}
          className="intro-snap-in w-full rounded-[44px] sm:rounded-[64px] p-[2px] shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
          style={{
            background: `linear-gradient(100deg, ${review.accent} 0%, #3B82F6 35%, #A855F7 68%, #EC4899 100%)`,
          }}
        >
          <div
            className="w-full rounded-[42px] sm:rounded-[62px] px-6 sm:px-12 py-7 sm:py-10 flex flex-col items-center text-center gap-5 bg-[#0b0b12]/92"
            style={{
              backdropFilter: "blur(16px)",
            }}
          >
            {/* Quote spotlight */}
            <blockquote className="text-xl sm:text-3xl md:text-[2.1rem] font-semibold leading-snug text-white max-w-2xl text-balance">
              &ldquo;{review.quote}&rdquo;
            </blockquote>

            {/* Client · Five 4-point stars · Country row */}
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
                  <FourPointStar key={starIdx} className="w-4 h-4 sm:w-5 sm:h-5" />
                ))}
              </div>

              <span className="text-white/90 font-medium whitespace-nowrap">
                {review.country}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/70">
              {review.project}
            </p>
          </div>
        </div>

        {/* Interactive multicolor review switcher */}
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
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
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
      </div>
    );
  }

  /* =========================================================================
     SCENE 6 — Kinetic Color-Block Services Deck (Landing-Page Multicolor)
     ========================================================================= */
  if (sceneId === "services-deck") {
    const showServicesIntro = p < 0.22 && selectedServiceIndex === null;

    if (showServicesIntro) {
      const slide = Math.min(1, p / 0.09);
      return (
        <div
          data-scene="services-intro"
          className="relative z-10 w-full max-w-4xl mx-auto px-6 flex items-center justify-center"
        >
          {/* Staggered multicolor block intro collage */}
          <div className="w-full max-w-2xl grid grid-cols-12 gap-2.5 sm:gap-3 items-center">
            <div className="col-span-4 sm:col-span-3 flex justify-end">
              <div
                className="w-20 h-20 sm:w-28 sm:h-28 overflow-hidden rounded-xl shadow-2xl border-2 border-[#FFA012]/65 bg-[#0b0b12]"
                style={{
                  transform: `translateX(${((1 - slide) * -32).toFixed(1)}px)`,
                  opacity: slide,
                }}
              >
                <img
                  src="/images/hasan.jpg"
                  alt="Hasan Tareen portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="col-span-8 sm:col-span-9 flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-10 sm:h-12 w-16 sm:w-24 rounded-full bg-gradient-to-r from-[#22C55E] to-[#06B6D4]"
                  aria-hidden="true"
                />
                <div
                  className="px-4 sm:px-6 py-2 rounded-lg bg-[#0b0b12]/90 border border-[#FFA012]/60 text-[#FFD012] text-3xl sm:text-5xl font-bold tracking-tight shadow-lg"
                  style={{
                    transform: `translateX(${((1 - slide) * 34).toFixed(1)}px)`,
                  }}
                >
                  {SERVICES_INTRO_LINES[0]}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div
                  className="px-4 sm:px-6 py-2 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#A855F7] text-white text-3xl sm:text-5xl font-bold tracking-tight shadow-lg"
                  style={{
                    transform: `translateX(${((1 - slide) * -26).toFixed(1)}px)`,
                  }}
                >
                  {SERVICES_INTRO_LINES[1]}
                </div>
                <div className="flex-1 h-11 sm:h-14 rounded-r-full bg-gradient-to-r from-[#0b0b12] via-[#A855F7] to-[#EC4899]" />
              </div>

              <div className="flex items-center gap-2.5">
                <div className="px-4 sm:px-6 py-2 rounded-lg bg-gradient-to-r from-[#FFA012] via-[#EC4899] to-[#A855F7] text-white text-3xl sm:text-5xl font-bold tracking-tight shadow-lg">
                  {SERVICES_INTRO_LINES[2]} {SERVICES_INTRO_LINES[3]}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const deckPhase = Math.max(0, (p - 0.22) / 0.78);
    const activeServiceIdx =
      selectedServiceIndex !== null
        ? selectedServiceIndex
        : getActiveItemIndex(deckPhase, INTRO_SERVICES.length);
    const service = INTRO_SERVICES[activeServiceIdx] ?? INTRO_SERVICES[0];

    return (
      <div
        data-scene="services-deck"
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5"
      >
        {/* Landing-page obsidian card with glowing multicolor accent hairline */}
        <div
          key={service.id}
          className="intro-snap-in relative w-full grid grid-cols-12 gap-0 shadow-[0_24px_65px_rgba(0,0,0,0.62)] overflow-hidden rounded-2xl bg-[#0b0b12]/94"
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
              <img
                src="/images/hasan.jpg"
                alt="Hasan Tareen"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-base sm:text-lg font-semibold leading-snug text-white">
                {service.headline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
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
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-white/95"
                >
                  <Check
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: service.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive multicolor service selector tabs */}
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
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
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
      </div>
    );
  }

  /* =========================================================================
     SCENE 7 — Snappy Staggered Multicolor Engagement Bars
     ========================================================================= */
  if (sceneId === "packages") {
    const activePkgIdx =
      selectedPackageIndex !== null
        ? selectedPackageIndex
        : getActiveItemIndex(p, INTRO_PACKAGES.length);
    const activePkg = INTRO_PACKAGES[activePkgIdx] ?? INTRO_PACKAGES[1];

    return (
      <div
        data-scene="packages"
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-6"
      >
        <div className="text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#FFD012] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            How We Can Work Together
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
            Flexible <span className="text-[#FFA012]">Engagement</span> Tiers
          </h2>
        </div>

        {/* Staggered obsidian + multicolor accent engagement bars */}
        <div className="w-full flex flex-col gap-3">
          {INTRO_PACKAGES.map((pkg, idx) => {
            const isSelected = idx === activePkgIdx;
            const staggerEnter = Math.min(
              1,
              Math.max(0, (p - idx * 0.045) * 8.5)
            );
            const offsetStyle =
              idx === 0
                ? "sm:ml-[18%]"
                : idx === 1
                ? "sm:ml-[8%]"
                : "sm:ml-0";

            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => onSelectPackage(idx)}
                className={`group relative overflow-hidden text-left w-full sm:w-auto ${offsetStyle} rounded-xl px-5 sm:px-7 py-4 sm:py-5 transition-all duration-150 cursor-pointer bg-[#0b0b12]/90 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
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
                  transform: `translateX(${((1 - staggerEnter) * -28).toFixed(
                    1
                  )}px)`,
                }}
              >
                {/* Left vertical multicolor glow bar */}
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
            );
          })}
        </div>

        {/* Selected tier summary */}
        <div
          key={activePkg.id}
          className="intro-snap-in w-full max-w-2xl rounded-xl bg-[#0b0b12]/90 backdrop-blur-md px-5 py-4 text-center shadow-[0_14px_38px_rgba(0,0,0,0.5)]"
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
      </div>
    );
  }

  /* =========================================================================
     SCENE 8 — Snappy Orbital Finale: "Ready?" -> "Let's Start!" -> Portrait Card
     ========================================================================= */
  const showReadyBeat = p < 0.17;
  const showStartBeat = p >= 0.17 && p < 0.34;

  if (showReadyBeat) {
    return (
      <div
        data-scene="finale-ready"
        className="intro-snap-in relative z-10 w-full max-w-4xl mx-auto px-6 flex items-center justify-center gap-8 sm:gap-20 text-center"
      >
        <span className="text-4xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
          Let&apos;s
        </span>
        <span
          aria-hidden="true"
          className="w-16 h-11 sm:w-24 sm:h-16 rounded-full shadow-[0_0_45px_rgba(255,160,18,0.55)]"
          style={{
            background:
              "linear-gradient(135deg, #FFA012 0%, #22C55E 35%, #3B82F6 68%, #EC4899 100%)",
          }}
        />
        <span className="text-4xl sm:text-6xl font-bold tracking-tight text-[#FFD012] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
          Ready?
        </span>
      </div>
    );
  }

  if (showStartBeat) {
    const beatP = Math.min(1, (p - 0.17) / 0.17);
    return (
      <div
        data-scene="finale-start"
        className="intro-snap-in relative z-10 w-full max-w-5xl mx-auto px-6 flex items-center justify-between sm:justify-center sm:gap-36 text-center"
      >
        <span
          className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
          style={{
            transform: `translateX(${((1 - beatP) * 20).toFixed(1)}px)`,
          }}
        >
          Let&apos;s
        </span>
        <span
          className="text-4xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#FFD012] via-[#FFA012] to-[#EC4899] bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
          style={{
            transform: `translateX(${((1 - beatP) * -20).toFixed(1)}px)`,
          }}
        >
          Start!
        </span>
      </div>
    );
  }

  // Final interactive client presentation end-card (0.34..1.0)
  return (
    <div
      data-scene="finale-cta"
      className="intro-snap-in relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center"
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

        {/* Left: Large, crisp, unobstructed studio portrait */}
        <div className="md:col-span-5 relative bg-transparent md:bg-[#11131d] flex items-center justify-center pt-6 px-6 md:p-0">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-full md:h-full md:min-h-[360px] rounded-2xl md:rounded-none overflow-hidden border border-[#FFA012]/35 md:border-0 md:border-r md:border-white/12 bg-[#161822] shadow-lg md:shadow-none">
            <img
              src="/images/hasan.jpg"
              alt="Hasan Tareen (Hasan T.) portrait"
              width={640}
              height={640}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_18%] block"
            />
          </div>
        </div>

        {/* Right: Clear CTA & direct client actions in landing-page multicolor theme */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center text-center md:text-left">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#4ADE80]">
            Ready When You Are
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-white text-balance">
            Let&apos;s Build Something{" "}
            <span className="text-[#FFD012]">Reliable.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-300 text-balance">
            I&apos;m <strong className="text-white font-semibold">Hasan Tareen (Hasan T.)</strong>{" "}
            — Full-Stack Developer, Technical SEO Architect &amp;{" "}
            <span className="text-[#FFA012] font-medium">CEO of Reliablz</span>.
            Explore my complete portfolio or start your next project directly.
          </p>

          {/* Primary & Secondary Actions */}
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

          {/* Clean unboxed external profile links + Replay */}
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
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 text-[#FFD012] hover:text-white font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Intro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
