"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AchievementCardData } from "@/data/types";
import {
  buildConcaveSlots,
  DESKTOP_CONCAVE_CONFIG,
  getFocusedItemIndex,
  getTargetPositionForItem,
  MOBILE_CONCAVE_CONFIG,
  TABLET_CONCAVE_CONFIG,
} from "@/utils/achievementCarouselMath";
import { buildDisclosurePanelId } from "@/utils/disclosure";
import { SectionHeading } from "./SectionHeading";
import { CollapsiblePanel, DropdownIconButton } from "./ThinLineDisclosure";

type ViewportMode = "desktop" | "tablet" | "mobile";

const CARD_SIZES: Record<
  ViewportMode,
  { width: number; height: number; perspective: number; stageHeight: number }
> = {
  desktop: { width: 214, height: 298, perspective: 920, stageHeight: 430 },
  tablet: { width: 196, height: 274, perspective: 860, stageHeight: 380 },
  mobile: { width: 184, height: 262, perspective: 760, stageHeight: 344 },
};

const DRAG_PIXELS_PER_SLOT = 215;

export function AchievementsBento({
  topCards,
  bottomCards = [],
}: {
  topCards: AchievementCardData[];
  bottomCards?: AchievementCardData[];
}) {
  const achievements = useMemo(
    () => [...topCards, ...bottomCards],
    [topCards, bottomCards]
  );
  const count = achievements.length;

  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");
  const [renderPos, setRenderPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Refs for buttery 60fps spring/drag physics without redundant re-renders at rest
  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  const wheelCooldownRef = useRef(0);

  // Detect responsive viewport mode for calibrated cylinder radius & card dimensions
  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewportMode("mobile");
      } else if (w < 1100) {
        setViewportMode("tablet");
      } else {
        setViewportMode("desktop");
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Respect prefers-reduced-motion for gentle auto-glide
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setIsPaused(true);
    }
  }, []);

  const stopAnimationLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const startAnimationLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      if (!dragStateRef.current.active && Math.abs(diff) < 0.0015) {
        currentPosRef.current = targetPosRef.current;
        setRenderPos(currentPosRef.current);
        rafIdRef.current = null;
        return;
      }

      // Smooth critically damped ease-out toward target slot
      const lerpFactor = dragStateRef.current.active ? 0.36 : 0.14;
      currentPosRef.current += diff * lerpFactor;
      setRenderPos(currentPosRef.current);
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => stopAnimationLoop();
  }, [stopAnimationLoop]);

  const animateToPosition = useCallback(
    (nextTarget: number) => {
      targetPosRef.current = nextTarget;
      startAnimationLoop();
    },
    [startAnimationLoop]
  );

  const stepCarousel = useCallback(
    (delta: number) => {
      const next = Math.round(targetPosRef.current) + delta;
      animateToPosition(next);
    },
    [animateToPosition]
  );

  const centeredSingle = viewportMode === "mobile";

  const focusItem = useCallback(
    (itemIndex: number, openDetails = false) => {
      const nextPos = getTargetPositionForItem(
        targetPosRef.current,
        itemIndex,
        count,
        centeredSingle
      );
      animateToPosition(nextPos);
      if (openDetails) {
        setDetailsOpen(true);
      }
    },
    [animateToPosition, centeredSingle, count]
  );

  // Gentle auto-glide across achievements (pauses on hover, drag, or user pause)
  useEffect(() => {
    if (isPaused || isHovering || isDragging || count <= 1) return;
    const id = window.setInterval(() => {
      stepCarousel(1);
    }, 4500);
    return () => window.clearInterval(id);
  }, [count, isDragging, isHovering, isPaused, stepCarousel]);

  // Pointer drag handlers for tactile horizontal gliding
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest("button[data-carousel-control='true']")) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startPos: currentPosRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer id
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const now = performance.now();
    const dxTotal = e.clientX - drag.startX;
    if (Math.abs(dxTotal) > 6) {
      drag.moved = true;
    }

    const dt = Math.max(8, now - drag.lastTime);
    const dxStep = e.clientX - drag.lastX;
    drag.velocity = dxStep / dt; // px/ms
    drag.lastX = e.clientX;
    drag.lastTime = now;

    // Dragging left moves carousel forward (+slot)
    const nextPos = drag.startPos - dxTotal / DRAG_PIXELS_PER_SLOT;
    targetPosRef.current = nextPos;
    currentPosRef.current = nextPos;
    setRenderPos(nextPos);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    setIsDragging(false);

    if (drag.pointerId !== null) {
      try {
        e.currentTarget.releasePointerCapture(drag.pointerId);
      } catch {
        // Ignore if capture already released
      }
    }

    if (drag.moved) {
      // Project brief inertial fling and snap cleanly to nearest integer card slot
      const momentumSlots = Math.max(
        -1.5,
        Math.min(1.5, (-drag.velocity * 140) / DRAG_PIXELS_PER_SLOT)
      );
      const snapped = Math.round(currentPosRef.current + momentumSlots);
      animateToPosition(snapped);
    }
  };

  // Horizontal trackpad/wheel gesture support without hijacking normal vertical scrolling
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) {
      return;
    }
    const now = performance.now();
    if (now - wheelCooldownRef.current < 260) return;
    wheelCooldownRef.current = now;
    stepCarousel(e.deltaX > 0 ? 1 : -1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCarousel(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCarousel(-1);
    }
  };

  const config =
    viewportMode === "mobile"
      ? MOBILE_CONCAVE_CONFIG
      : viewportMode === "tablet"
        ? TABLET_CONCAVE_CONFIG
        : DESKTOP_CONCAVE_CONFIG;

  const size = CARD_SIZES[viewportMode];

  const slots = useMemo(
    () => buildConcaveSlots(renderPos, count, config, centeredSingle),
    [renderPos, count, config, centeredSingle]
  );

  const focusedIndex = getFocusedItemIndex(renderPos, count, centeredSingle);
  const focusedItem = achievements[focusedIndex] ?? achievements[0];
  const detailPanelId = buildDisclosurePanelId(
    "achievement-carousel-detail",
    focusedItem?.category ?? "overview"
  );

  if (count === 0) return null;

  return (
    <section
      id="achievements"
      aria-label="Verified Achievements Carousel"
      className="relative w-full py-12 sm:py-16 overflow-x-clip"
    >
      {/* Top Heading + Centered Action Pill Row (matches reference silhouette) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <SectionHeading
          highlight="VERIFIED"
          rest="ACHIEVEMENTS"
          subtitle="Proven client delivery metrics across Upwork, Fiverr, GitHub, and the Reliablz ecosystem."
        />

        <div className="flex items-center justify-center gap-3 -mt-3 mb-6 sm:mb-8">
          <button
            type="button"
            data-carousel-control="true"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous achievement"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#DADBDD] dark:border-white/14 bg-white/90 dark:bg-white/[0.04] text-[#222325] dark:text-white/80 hover:border-[#9D25A3]/55 dark:hover:border-[#E46CE7]/55 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full border border-[#DADBDD] dark:border-white/14 bg-white/95 dark:bg-white/[0.05] text-xs sm:text-sm font-semibold text-[#222325] dark:text-white shadow-[0_6px_24px_rgba(89,11,103,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] hover:border-[#9D25A3]/55 dark:hover:border-[#E46CE7]/55 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
          >
            <span>See Verified Work</span>
            <span className="w-8 h-8 rounded-full brand-gradient-fill text-white flex items-center justify-center shadow-[0_0_16px_rgba(228,108,231,0.45)] group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </a>

          <button
            type="button"
            data-carousel-control="true"
            onClick={() => stepCarousel(1)}
            aria-label="Next achievement"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#DADBDD] dark:border-white/14 bg-white/90 dark:bg-white/[0.04] text-[#222325] dark:text-white/80 hover:border-[#9D25A3]/55 dark:hover:border-[#E46CE7]/55 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            data-carousel-control="true"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume carousel motion" : "Pause carousel motion"}
            aria-pressed={isPaused}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#DADBDD] dark:border-white/14 bg-white/90 dark:bg-white/[0.04] text-[#74767E] dark:text-white/65 hover:border-[#9D25A3]/55 dark:hover:border-[#E46CE7]/55 hover:text-[#7E1885] dark:hover:text-[#E46CE7] transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Bleed 3D Concave Cylindrical Carousel Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Six verified portfolio achievements — drag horizontally or use arrow keys to rotate"
        tabIndex={0}
        data-testid="achievements-carousel-stage"
        data-focused-index={focusedIndex}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`relative w-full overflow-hidden select-none touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]/60 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          height: `${size.stageHeight}px`,
        }}
      >
        {/* Subtle left/right edge atmospheric fade for infinite wrap continuity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-40"
          style={{
            background:
              "linear-gradient(90deg, var(--brand-bg) 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-40"
          style={{
            background:
              "linear-gradient(270deg, var(--brand-bg) 0%, transparent 100%)",
          }}
        />

        {/* 3D Perspective Inner Cylinder */}
        <div
          className="relative w-full h-full"
          style={{
            perspective: `${size.perspective}px`,
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {slots.map((slot) => {
            const item = achievements[slot.itemIndex];
            const isFocused = slot.itemIndex === focusedIndex;
            const imgFailed = failedImages[item.category];
            const numberLabel = String(slot.itemIndex + 1).padStart(2, "0");

            return (
              <button
                key={slot.virtualIndex}
                type="button"
                aria-label={`#${numberLabel} ${item.category}: ${item.metric}`}
                aria-current={isFocused ? "true" : undefined}
                onClick={() => {
                  if (dragStateRef.current.moved) return;
                  if (isFocused) {
                    setDetailsOpen((prev) => !prev);
                  } else {
                    focusItem(slot.itemIndex, true);
                  }
                }}
                className="concave-achievement-card group absolute left-1/2 top-1/2 text-left rounded-[26px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7]"
                style={{
                  width: `${size.width}px`,
                  height: `${size.height}px`,
                  marginLeft: `${-size.width / 2}px`,
                  marginTop: `${-size.height / 2}px`,
                  transform: `translate3d(${slot.translateX.toFixed(2)}px, 0px, ${slot.translateZ.toFixed(2)}px) rotateY(${slot.rotateY.toFixed(2)}deg)`,
                  opacity: slot.opacity,
                  zIndex: slot.zIndex,
                  pointerEvents: slot.opacity > 0.12 ? "auto" : "none",
                  border: isFocused
                    ? `1.5px solid ${item.accent}B0`
                    : `1px solid ${item.accent}42`,
                  boxShadow: isFocused
                    ? `0 22px 46px rgba(0,0,0,0.48), 0 0 28px ${item.accent}36`
                    : "0 18px 38px rgba(0,0,0,0.34)",
                }}
              >
                {/* Resilient Gradient Fallback Backdrop (Zero-Broken-Image Policy) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 50% 28%, ${item.accent}38 0%, #15111c 52%, #09080d 100%)`,
                  }}
                />

                {/* Full-Bleed Editorial Studio Artwork */}
                {item.image && !imgFailed && (
                  <img
                    src={item.image}
                    alt={`${item.category} — ${item.metric}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [item.category]: true,
                      }))
                    }
                    className="absolute inset-0 w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {/* Measured High-Contrast Scrim for WCAG AA Legibility in Dark & Light Modes */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,8,14,0.52) 0%, rgba(8,8,14,0.14) 36%, rgba(8,8,14,0.72) 70%, rgba(6,6,11,0.95) 100%)",
                  }}
                />

                {/* Top luminous accent rim */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.accent}CC 35%, ${item.accent} 50%, ${item.accent}CC 65%, transparent)`,
                  }}
                />

                {/* Foreground Editorial Content */}
                <div className="relative z-10 h-full w-full p-4 sm:p-5 flex flex-col justify-between">
                  {/* Top Row: Editorial Index + Platform Icon */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-white/80 tabular-nums">
                      <span style={{ color: item.accent }}>#</span>
                      {numberLabel}
                    </span>
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-md"
                      style={{
                        background: "rgba(10, 10, 16, 0.68)",
                        border: `1px solid ${item.accent}66`,
                        boxShadow: `0 0 14px ${item.accent}28`,
                      }}
                    >
                      <img
                        src={item.icon}
                        alt=""
                        draggable={false}
                        className="w-4 h-4 select-none"
                      />
                    </div>
                  </div>

                  {/* Bottom Metric Lockup */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                      {item.category}
                    </span>
                    <span
                      className="section-title text-2xl sm:text-[26px] font-black leading-[1.08] tracking-wide text-white"
                      style={{
                        textShadow: `0 2px 18px ${item.accent}55`,
                      }}
                    >
                      {item.metric}
                    </span>
                    <div
                      aria-hidden="true"
                      className="mt-1 h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-16"
                      style={{
                        background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom 6-Item Numbered Achievement Strip (mirrors #01..#04 strip in reference) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mt-5 sm:mt-6">
        <div
          role="tablist"
          aria-label="Select one of 6 verified achievements"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-4"
        >
          {achievements.map((item, idx) => {
            const isActive = idx === focusedIndex;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={item.category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => focusItem(idx, true)}
                className={`group relative flex flex-col items-center text-center py-2.5 px-2 rounded-xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E46CE7] ${
                  isActive
                    ? "bg-[#9D25A3]/[0.08] dark:bg-[#E46CE7]/[0.08]"
                    : "hover:bg-black/[0.03] dark:hover:bg-white/[0.03]"
                }`}
              >
                <span className="font-mono text-xs font-bold tracking-wider tabular-nums text-[#222325] dark:text-white">
                  <span className="text-[#9D25A3] dark:text-[#E46CE7]">#</span>
                  {num}
                </span>
                <span
                  className={`mt-1 text-xs sm:text-[13px] font-bold tracking-tight transition-colors ${
                    isActive
                      ? "text-[#7E1885] dark:text-[#E46CE7]"
                      : "text-[#222325] dark:text-white/90 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
                  }`}
                >
                  {item.metric}
                </span>
                <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#74767E] dark:text-white/45 line-clamp-1">
                  {item.category}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-2 h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-10 brand-gradient-fill opacity-100"
                      : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-60 bg-[#9D25A3] dark:bg-[#E46CE7]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Minimal Thin-Line Collapsible Proof Note for Active Achievement */}
        {focusedItem && (
          <div className="max-w-2xl mx-auto mt-5 pt-4 border-t border-[#E4E5E7] dark:border-white/10">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs font-bold text-[#9D25A3] dark:text-[#E46CE7] tabular-nums shrink-0">
                  #{String(focusedIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#222325] dark:text-white truncate">
                  {focusedItem.category}
                </span>
                <span aria-hidden="true" className="text-[#74767E] dark:text-white/30">
                  ·
                </span>
                <span
                  className="text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
                  style={{ color: focusedItem.accent }}
                >
                  {focusedItem.metric}
                </span>
              </div>
              <DropdownIconButton
                isOpen={detailsOpen}
                onClick={() => setDetailsOpen((prev) => !prev)}
                controls={detailPanelId}
                label={`Toggle verified details for ${focusedItem.category}`}
                size="sm"
                accentColor="#E46CE7"
                iconClassName="text-[#74767E] dark:text-white/55 group-hover:text-[#7E1885] dark:group-hover:text-[#E46CE7]"
              />
            </div>

            <CollapsiblePanel id={detailPanelId} isOpen={detailsOpen}>
              <p className="pt-3 text-xs sm:text-sm text-[#52545B] dark:text-gray-300 leading-relaxed">
                {focusedItem.description}
              </p>
            </CollapsiblePanel>
          </div>
        )}
      </div>
    </section>
  );
}
