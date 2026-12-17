"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LAZY_REVEAL_DEFAULTS,
  LazyRevealVariant,
  getLazyRevealStyle,
} from "@/utils/lazyRevealConfig";

interface LazyRevealProps {
  children: React.ReactNode;
  variant?: LazyRevealVariant;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
  className?: string;
}

/**
 * Standard IntersectionObserver + GPU-composited CSS transition reveal wrapper.
 * Starts unobtrusively hidden and smoothly transitions opacity & transform once
 * observed in the viewport (or immediately when prefers-reduced-motion is set).
 */
export function LazyReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  durationMs = LAZY_REVEAL_DEFAULTS.durationMs,
  distancePx = LAZY_REVEAL_DEFAULTS.distancePx,
  className = "",
}: LazyRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          // Ensure initial hidden state paints before transitioning into view
          rafId = window.requestAnimationFrame(() => {
            setIsVisible(true);
          });
          observer.disconnect();
        }
      },
      {
        threshold: LAZY_REVEAL_DEFAULTS.threshold,
        rootMargin: LAZY_REVEAL_DEFAULTS.rootMargin,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const revealStyle = getLazyRevealStyle({
    variant,
    isVisible,
    delayMs,
    durationMs,
    distancePx,
  });

  return (
    <div
      ref={ref}
      data-lazy-reveal={variant}
      data-revealed={isVisible ? "true" : "false"}
      className={className}
      style={revealStyle}
    >
      {children}
    </div>
  );
}

interface LazyFadeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Standard HTML lazy-loaded image (`loading="lazy"`, `decoding="async"`) with
 * a smooth 500ms ease-out opacity transition once decoded.
 */
export function LazyFadeImage({
  src,
  alt,
  width,
  height,
  className = "",
}: LazyFadeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-500 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
