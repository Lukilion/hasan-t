import type { CSSProperties } from "react";

export type LazyRevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in"
  | "fade";

/** Industry-standard animation, transition, and IntersectionObserver defaults. */
export const LAZY_REVEAL_DEFAULTS = {
  durationMs: 600,
  staggerMs: 90,
  maxStaggerMs: 450,
  distancePx: 24,
  zoomInitialScale: 0.96,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px",
} as const;

export function getStaggerDelay(
  stepIndex: number,
  staggerMs: number = LAZY_REVEAL_DEFAULTS.staggerMs
): number {
  if (!Number.isFinite(stepIndex) || stepIndex <= 0) return 0;
  return Math.min(
    LAZY_REVEAL_DEFAULTS.maxStaggerMs,
    Math.round(stepIndex * staggerMs)
  );
}

export function getHiddenTransform(
  variant: LazyRevealVariant,
  distancePx: number = LAZY_REVEAL_DEFAULTS.distancePx
): string {
  switch (variant) {
    case "fade-up":
      return `translate3d(0, ${distancePx}px, 0)`;
    case "fade-down":
      return `translate3d(0, -${distancePx}px, 0)`;
    case "fade-left":
      return `translate3d(${distancePx}px, 0, 0)`;
    case "fade-right":
      return `translate3d(-${distancePx}px, 0, 0)`;
    case "zoom-in":
      return `translate3d(0, 12px, 0) scale(${LAZY_REVEAL_DEFAULTS.zoomInitialScale})`;
    case "fade":
    default:
      return "translate3d(0, 0, 0)";
  }
}

export function getLazyRevealStyle({
  variant = "fade-up",
  isVisible,
  delayMs = 0,
  durationMs = LAZY_REVEAL_DEFAULTS.durationMs,
  distancePx = LAZY_REVEAL_DEFAULTS.distancePx,
}: {
  variant?: LazyRevealVariant;
  isVisible: boolean;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
}): CSSProperties {
  const safeDelay = Math.max(0, Math.round(delayMs));
  const safeDuration = Math.max(150, Math.round(durationMs));

  return {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? "translate3d(0, 0, 0) scale(1)"
      : getHiddenTransform(variant, distancePx),
    transitionProperty: "opacity, transform",
    transitionDuration: `${safeDuration}ms`,
    transitionTimingFunction: LAZY_REVEAL_DEFAULTS.easing,
    transitionDelay: `${safeDelay}ms`,
    willChange: isVisible ? "auto" : "opacity, transform",
  };
}
