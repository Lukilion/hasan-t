"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  CUBE_FACES,
  clampPitch,
  computeFaceLighting,
  computeFaceRotation,
  detectFrontFaceIndex,
  type CubeRotation,
} from "@/utils/cubeMath";

export function HeroCube() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState<CubeRotation>({
    rx: CUBE_FACES[0].targetRx,
    ry: CUBE_FACES[0].targetRy,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const manualOverrideUntilRef = useRef(0);
  const rotationRef = useRef<CubeRotation>(rotation);
  rotationRef.current = rotation;

  // Respect prefers-reduced-motion on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setIsPaused(true);
    }
  }, []);

  const rotateToFace = useCallback((faceId: number, pauseAutoMs = 6000) => {
    const normalizedId = ((faceId % CUBE_FACES.length) + CUBE_FACES.length) % CUBE_FACES.length;
    if (pauseAutoMs > 0) {
      manualOverrideUntilRef.current = Date.now() + pauseAutoMs;
    }
    setActiveIndex(normalizedId);
    setRotation((prev) => computeFaceRotation(prev, normalizedId));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const cycle = setInterval(() => {
      if (Date.now() < manualOverrideUntilRef.current || draggingRef.current) {
        return;
      }
      setActiveIndex((prev) => {
        const next = (prev + 1) % CUBE_FACES.length;
        setRotation((currRot) => computeFaceRotation(currRot, next));
        return next;
      });
    }, 3200);
    return () => clearInterval(cycle);
  }, [isPaused]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    manualOverrideUntilRef.current = Date.now() + 6500;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };

    const nextRx = clampPitch(rotationRef.current.rx - dy * 0.5);
    const nextRy = rotationRef.current.ry + dx * 0.6;
    const nextRot = { rx: nextRx, ry: nextRy };
    rotationRef.current = nextRot;
    setRotation(nextRot);

    const frontIdx = detectFrontFaceIndex(nextRx, nextRy);
    setActiveIndex((prev) => (prev === frontIdx ? prev : frontIdx));
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    manualOverrideUntilRef.current = Date.now() + 5000;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rotateToFace(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotateToFace(activeIndex - 1);
    } else if (e.key === " ") {
      e.preventDefault();
      setIsPaused((prev) => !prev);
    }
  };

  const faceLights = useMemo(
    () => computeFaceLighting(rotation.rx, rotation.ry),
    [rotation.rx, rotation.ry]
  );

  const activeFace = CUBE_FACES[activeIndex];

  return (
    <div
      className="cube-scene-wrapper"
      data-testid="hero-cube"
      data-active-face={activeFace.key}
    >
      {/* Generous 3D Stage Container — prevents any 3D overlap with controls */}
      <div className="cube-stage">
        {/* Studio Backlight Glow */}
        <div
          aria-hidden="true"
          className={`cube-ambient-glow ${
            activeFace.isPortrait ? "glow-img" : "glow-letter"
          }`}
        />

        {/* Architectural Hairline Orbital Reticle */}
        <svg
          aria-hidden="true"
          className="cube-orbit-ring"
          viewBox="0 0 340 340"
          fill="none"
        >
          <circle
            cx="170"
            cy="170"
            r="154"
            stroke="rgba(255, 176, 46, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="170"
            cy="170"
            r="138"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
          />
          <line x1="170" y1="8" x2="170" y2="22" stroke="rgba(255, 176, 46, 0.38)" strokeWidth="1" />
          <line x1="170" y1="318" x2="170" y2="332" stroke="rgba(255, 176, 46, 0.38)" strokeWidth="1" />
          <line x1="8" y1="170" x2="22" y2="170" stroke="rgba(255, 176, 46, 0.38)" strokeWidth="1" />
          <line x1="318" y1="170" x2="332" y2="170" stroke="rgba(255, 176, 46, 0.38)" strokeWidth="1" />
        </svg>

        {/* Floating Wrapper + 3D Interactive Scene */}
        <div
          className={`cube-float-shell ${isDragging || isPaused ? "is-still" : ""}`}
        >
          <div
            role="region"
            aria-label="Interactive 3D portfolio cube. Drag or use arrow keys to rotate."
            tabIndex={0}
            className="cube-scene cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]/70 focus-visible:ring-offset-8 focus-visible:ring-offset-[#F7F7F7] dark:focus-visible:ring-offset-[#050505] rounded-2xl touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
          >
            <div
              className="cube"
              style={{
                transform: `translateZ(calc(var(--cube-half) * -1)) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                transition: isDragging
                  ? "none"
                  : "transform 1.05s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {CUBE_FACES.map((face, idx) => {
                const isActive = face.id === activeIndex;
                const light = faceLights[idx] ?? 0.5;
                // Map studio light intensity to subtle specular highlight & shadow scrim (rounded for deterministic SSR/client hydration)
                const sheenOpacity = Number(Math.max(0, (light - 0.32) * 0.42).toFixed(3));
                const shadeOpacity = Number(Math.max(0, (0.95 - light) * 0.62).toFixed(3));

                return (
                  <div
                    key={face.id}
                    className={`cube__face ${face.className} ${
                      isActive ? "face-active" : ""
                    }`}
                  >
                    {/* Directional studio lighting overlays (compositor-safe in preserve-3d) */}
                    <span
                      aria-hidden="true"
                      className="cube-face-sheen"
                      style={{ opacity: sheenOpacity }}
                    />
                    <span
                      aria-hidden="true"
                      className="cube-face-shade"
                      style={{ opacity: shadeOpacity }}
                    />

                    {face.isPortrait ? (
                      <div
                        className={`img-face-inner ${isActive ? "img-zoomed" : ""}`}
                      >
                        {!portraitFailed ? (
                          <img
                            src="/images/hasan.jpg"
                            alt="Hasan T. — Full-Stack Developer & CEO of Reliablz"
                            referrerPolicy="no-referrer"
                            draggable={false}
                            onError={() => setPortraitFailed(true)}
                            className={`cube-portrait ${
                              isActive ? "portrait-active" : ""
                            }`}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1912] to-[#0a090c] text-[#FFD012]">
                            <span className="cube-letter letter-active">HT</span>
                          </div>
                        )}
                        <div className="cube-portrait-scrim" />
                        <div className="cube-portrait-caption">
                          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white">
                            Hasan T.
                          </span>
                          <span className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#FFD012]">
                            CEO · Reliablz
                          </span>
                        </div>
                        <span aria-hidden="true" className="img-corner tl" />
                        <span aria-hidden="true" className="img-corner tr" />
                        <span aria-hidden="true" className="img-corner bl" />
                        <span aria-hidden="true" className="img-corner br" />
                      </div>
                    ) : (
                      <div className="cube-face-bezel">
                        <div className="cube-face-grid" aria-hidden="true" />
                        <div className="cube-face-header">
                          <span className="cube-face-index tabular-nums">
                            {face.indexCode}
                          </span>
                          <span className="cube-face-mark" aria-hidden="true" />
                        </div>

                        <div className="cube-letter-wrap">
                          {isActive && (
                            <span aria-hidden="true" className="letter-ring" />
                          )}
                          <span
                            className={`cube-letter ${
                              isActive ? "letter-active" : ""
                            }`}
                          >
                            {face.letter}
                          </span>
                        </div>

                        <div className="cube-face-footer">
                          <span className="cube-face-word">{face.title}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grounded Reflection Shadow Plane */}
        <div
          aria-hidden="true"
          className={`cube-ground-shadow ${
            isDragging || isPaused ? "is-still" : ""
          }`}
        />
      </div>

      {/* Clean Editorial Readout & Accessible Face Controls */}
      <div className="flex flex-col items-center gap-3.5 z-10 w-full max-w-sm px-2">
        <div className="flex items-center justify-center gap-2 text-center">
          <span className="face-label">
            {activeFace.shortLabel} · {activeFace.title}
          </span>
        </div>
        <p className="text-xs text-[#74767E] dark:text-neutral-400 tracking-wide -mt-2 text-center">
          {activeFace.subtitle}
        </p>

        <div
          role="group"
          aria-label="Select 3D cube face"
          className="flex items-center justify-center gap-0.5 sm:gap-1 p-1 rounded-xl bg-white/90 dark:bg-white/[0.03] border border-[#E4E5E7] dark:border-white/[0.08] shadow-sm dark:shadow-none max-w-full"
        >
          {CUBE_FACES.map((face) => {
            const isActive = activeIndex === face.id;
            return (
              <button
                key={face.id}
                type="button"
                onClick={() => rotateToFace(face.id)}
                aria-label={`Rotate to ${face.shortLabel} · ${face.title}`}
                aria-pressed={isActive}
                className={`min-w-[34px] sm:min-w-[38px] h-9 px-1.5 sm:px-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012] ${
                  isActive
                    ? "bg-[#FFA012]/18 dark:bg-[#FFA012]/20 text-[#9A4E00] dark:text-[#FFD012] border border-[#C87200]/45 dark:border-[#FFA012]/50 shadow-[0_0_12px_rgba(255,160,18,0.16)]"
                    : "text-[#62646A] dark:text-neutral-400 hover:text-[#222325] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.05] border border-transparent"
                }`}
              >
                {face.shortLabel}
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="w-px h-5 bg-[#E4E5E7] dark:bg-white/10 mx-0.5 shrink-0"
          />

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume cube rotation" : "Pause cube rotation"}
            aria-pressed={isPaused}
            title={isPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#62646A] dark:text-neutral-400 hover:text-[#B45309] dark:hover:text-[#FFD012] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA012]"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>

        <span className="text-[11px] text-[#74767E] dark:text-neutral-500 tracking-wide text-center">
          Drag cube to inspect or choose a face
        </span>
      </div>
    </div>
  );
}
