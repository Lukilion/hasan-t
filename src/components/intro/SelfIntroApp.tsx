"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  INTRO_SCENES,
  clampTime,
  formatTimecode,
  getNextSceneIndex,
  getPrevSceneIndex,
  getSceneAtTime,
  getSceneStartTime,
  getTotalDuration,
} from "@/utils/introTimeline";
import { IntroAudioEngine } from "@/utils/introAudio";
import { AmbientOrbCanvas } from "./AmbientOrbCanvas";
import { IntroSceneStages } from "./IntroSceneStages";

const TOTAL_DURATION = getTotalDuration();

export function SelfIntroApp() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Interactive overrides when user clicks a specific review, service, package, or skill pair
  const [selectedReviewIndex, setSelectedReviewIndex] = useState<number | null>(
    null
  );
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<
    number | null
  >(null);
  const [selectedPackageIndex, setSelectedPackageIndex] = useState<
    number | null
  >(null);
  const [selectedSkillPairIndex, setSelectedSkillPairIndex] = useState<
    number | null
  >(null);

  const audioRef = useRef<IntroAudioEngine | null>(null);
  const lastSceneIdxRef = useRef<number>(0);

  const resolution = getSceneAtTime(currentTime);
  const { scene, sceneIndex, sceneProgress } = resolution;

  const clearInteractiveOverrides = useCallback(() => {
    setSelectedReviewIndex(null);
    setSelectedServiceIndex(null);
    setSelectedPackageIndex(null);
    setSelectedSkillPairIndex(null);
  }, []);

  // Optional query params (?scene=1..8&paused=1&progress=0..1) applied client-side after mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const sceneParam = params.get("scene");
    const pausedParam = params.get("paused");
    const progressParam = params.get("progress");

    if (sceneParam) {
      const parsed = Number.parseInt(sceneParam, 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= INTRO_SCENES.length) {
        const idx = parsed - 1;
        const base = getSceneStartTime(idx);
        const dur = INTRO_SCENES[idx].duration;
        const frac = progressParam ? Number.parseFloat(progressParam) : 0.35;
        const safeFrac = Number.isFinite(frac)
          ? Math.max(0, Math.min(0.95, frac))
          : 0.35;
        setCurrentTime(clampTime(base + dur * safeFrac));
      }
    }

    if (pausedParam === "1" || pausedParam === "true") {
      setIsPlaying(false);
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsPlaying(false);
    }
  }, []);

  // Playback animation loop
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // Trigger gentle scene transition chime when audio is enabled
  useEffect(() => {
    if (sceneIndex !== lastSceneIdxRef.current) {
      lastSceneIdxRef.current = sceneIndex;
      clearInteractiveOverrides();
      if (soundEnabled && audioRef.current) {
        audioRef.current.triggerSceneChime(sceneIndex);
      }
    }
  }, [sceneIndex, soundEnabled, clearInteractiveOverrides]);

  // Dispose audio engine on unmount
  useEffect(() => {
    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  const jumpToScene = useCallback(
    (index: number, keepPlaying?: boolean) => {
      const safe = Math.max(0, Math.min(INTRO_SCENES.length - 1, index));
      clearInteractiveOverrides();
      setCurrentTime(getSceneStartTime(safe));
      if (keepPlaying !== undefined) {
        setIsPlaying(keepPlaying);
      }
    },
    [clearInteractiveOverrides]
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && currentTime >= TOTAL_DURATION - 0.05) {
        clearInteractiveOverrides();
        setCurrentTime(0);
      }
      return !prev;
    });
  }, [currentTime, clearInteractiveOverrides]);

  const handleReplay = useCallback(() => {
    clearInteractiveOverrides();
    setCurrentTime(0);
    setIsPlaying(true);
  }, [clearInteractiveOverrides]);

  const handlePrev = useCallback(() => {
    const prevIdx = getPrevSceneIndex(sceneIndex);
    jumpToScene(prevIdx);
  }, [sceneIndex, jumpToScene]);

  const handleNext = useCallback(() => {
    const nextIdx = getNextSceneIndex(sceneIndex);
    jumpToScene(nextIdx);
  }, [sceneIndex, jumpToScene]);

  const handleToggleSound = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new IntroAudioEngine();
    }
    setSoundEnabled((prev) => {
      if (!prev) {
        const started = audioRef.current?.start() ?? false;
        if (started) {
          audioRef.current?.triggerSceneChime(sceneIndex);
        }
        return started;
      }
      audioRef.current?.stop();
      return false;
    });
  }, [sceneIndex]);

  // Keyboard shortcuts: Space, ArrowLeft/Right, 1-8, M, R
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "r" || e.key === "R") {
        handleReplay();
      } else if (e.key === "m" || e.key === "M") {
        handleToggleSound();
      } else if (e.key >= "1" && e.key <= String(INTRO_SCENES.length)) {
        jumpToScene(Number(e.key) - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    handleTogglePlay,
    handleNext,
    handlePrev,
    handleReplay,
    handleToggleSound,
    jumpToScene,
  ]);

  const handleSelectReview = useCallback((idx: number) => {
    setIsPlaying(false);
    setSelectedReviewIndex(idx);
  }, []);

  const handleSelectService = useCallback((idx: number) => {
    setIsPlaying(false);
    setSelectedServiceIndex(idx);
  }, []);

  const handleSelectPackage = useCallback((idx: number) => {
    setIsPlaying(false);
    setSelectedPackageIndex(idx);
  }, []);

  const handleSelectSkillPair = useCallback((idx: number) => {
    setIsPlaying(false);
    setSelectedSkillPairIndex(idx);
  }, []);

  return (
    <div
      data-testid="self-intro-app"
      data-scene-id={scene.id}
      data-playing={isPlaying ? "true" : "false"}
      className="relative w-full min-h-[100dvh] h-[100dvh] overflow-hidden bg-[#080C15] text-white flex flex-col justify-between"
      style={{
        fontFamily:
          '"Plus Jakarta Sans", var(--font-montserrat), system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Full-viewport atmospheric motion graphics canvas */}
      <AmbientOrbCanvas
        sceneId={scene.id}
        sceneProgress={sceneProgress}
        elapsedTime={currentTime}
      />

      {/* Top Bar (Clean 3-Zone Contract) */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Hasan T. — Replay self-intro presentation"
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

        {/* Zone 2: Clean Single-Line Chapter Navigation (Desktop) */}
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

      {/* Main Kinetic Stage */}
      <main className="relative z-10 flex-1 w-full flex items-center justify-center py-4 overflow-y-auto">
        <IntroSceneStages
          sceneId={scene.id}
          sceneProgress={sceneProgress}
          selectedReviewIndex={selectedReviewIndex}
          onSelectReview={handleSelectReview}
          selectedServiceIndex={selectedServiceIndex}
          onSelectService={handleSelectService}
          selectedPackageIndex={selectedPackageIndex}
          onSelectPackage={handleSelectPackage}
          selectedSkillPairIndex={selectedSkillPairIndex}
          onSelectSkillPair={handleSelectSkillPair}
          onReplay={handleReplay}
        />
      </main>

      {/* Bottom Cinema Scrub & Transport Bar with measured legibility scrim */}
      <footer className="relative z-20 w-full bg-gradient-to-t from-black/68 via-black/32 to-transparent pt-6 pb-4 sm:pb-5">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-8">
          {/* 8-chapter interactive multicolor scrubber bar */}
          <div
            role="group"
            aria-label="Chapter timeline"
            className="grid grid-cols-8 gap-1.5 sm:gap-2 mb-3"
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
                  aria-label={`Jump to chapter ${ch.chapterNumber}: ${ch.label}`}
                  title={`${ch.chapterNumber}. ${ch.label}`}
                  className="group py-2 flex flex-col gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] rounded"
                >
                  <span className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden block">
                    <span
                      className="block h-full rounded-full transition-[width] duration-75"
                      style={{
                        width: `${fill}%`,
                        background: isCurrent
                          ? `linear-gradient(90deg, ${ch.accent} 0%, #FFFFFF 100%)`
                          : ch.accent,
                        boxShadow: isCurrent ? `0 0 10px ${ch.accent}` : undefined,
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

          {/* Transport Controls Row */}
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Left: Current Chapter Label & Timecode */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5 min-w-0 flex-1 text-xs sm:text-sm text-white/80">
              <span
                className="font-semibold truncate"
                style={{ color: scene.accent }}
              >
                {scene.chapterNumber}. {scene.label}
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-white/35"
              >
                ·
              </span>
              <span className="tabular-nums text-[11px] sm:text-sm text-white/75 whitespace-nowrap">
                {formatTimecode(currentTime)} / {formatTimecode(TOTAL_DURATION)}
              </span>
            </div>

            {/* Right: Play/Pause, Prev/Next, Replay, Sound */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                disabled={sceneIndex === 0}
                aria-label="Previous chapter"
                title="Previous chapter (Left Arrow)"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-[#0b0b12]/78 hover:bg-[#0b0b12]/95 border border-white/18 hover:border-[#3B82F6]/70 flex items-center justify-center text-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={
                  isPlaying ? "Pause presentation" : "Play presentation"
                }
                title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#FFA012] to-[#FFD012] text-[#0b0b12] hover:brightness-110 shadow-[0_0_18px_rgba(255,160,18,0.45)] flex items-center justify-center transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={sceneIndex === INTRO_SCENES.length - 1}
                aria-label="Next chapter"
                title="Next chapter (Right Arrow)"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-[#0b0b12]/78 hover:bg-[#0b0b12]/95 border border-white/18 hover:border-[#22C55E]/70 flex items-center justify-center text-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay from start"
                title="Replay (R)"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-[#0b0b12]/78 hover:bg-[#0b0b12]/95 border border-white/18 hover:border-[#A855F7]/70 flex items-center justify-center text-[#C084FC] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={
                  soundEnabled
                    ? "Mute ambient soundtrack"
                    : "Play ambient soundtrack"
                }
                aria-pressed={soundEnabled}
                title={
                  soundEnabled ? "Mute soundtrack (M)" : "Play soundtrack (M)"
                }
                className={`w-10 h-10 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                  soundEnabled
                    ? "bg-[#EC4899]/25 border-[#EC4899]/70 text-[#F472B6]"
                    : "bg-[#0b0b12]/78 hover:bg-[#0b0b12]/95 border-white/18 hover:border-[#EC4899]/60 text-white/80"
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
