import test from "node:test";
import assert from "node:assert/strict";
import {
  LAZY_REVEAL_DEFAULTS,
  getHiddenTransform,
  getLazyRevealStyle,
  getStaggerDelay,
} from "./lazyRevealConfig";

test("LAZY_REVEAL_DEFAULTS exposes standard easing, timing, distance, and observer threshold", () => {
  assert.equal(LAZY_REVEAL_DEFAULTS.durationMs, 600);
  assert.equal(LAZY_REVEAL_DEFAULTS.staggerMs, 90);
  assert.equal(LAZY_REVEAL_DEFAULTS.distancePx, 24);
  assert.equal(LAZY_REVEAL_DEFAULTS.threshold, 0.12);
  assert.equal(LAZY_REVEAL_DEFAULTS.easing, "cubic-bezier(0.22, 1, 0.36, 1)");
  assert.equal(LAZY_REVEAL_DEFAULTS.rootMargin, "0px 0px -40px 0px");
});

test("getStaggerDelay computes predictable stagger delays with a safe upper cap", () => {
  assert.equal(getStaggerDelay(0), 0);
  assert.equal(getStaggerDelay(-2), 0);
  assert.equal(getStaggerDelay(1), 90);
  assert.equal(getStaggerDelay(3), 270);
  assert.equal(getStaggerDelay(20), LAZY_REVEAL_DEFAULTS.maxStaggerMs);
});

test("getHiddenTransform returns GPU-composited 3D transforms per variant", () => {
  assert.equal(getHiddenTransform("fade-up"), "translate3d(0, 24px, 0)");
  assert.equal(getHiddenTransform("fade-down"), "translate3d(0, -24px, 0)");
  assert.equal(getHiddenTransform("fade-left"), "translate3d(24px, 0, 0)");
  assert.equal(getHiddenTransform("fade-right"), "translate3d(-24px, 0, 0)");
  assert.equal(
    getHiddenTransform("zoom-in"),
    "translate3d(0, 12px, 0) scale(0.96)"
  );
  assert.equal(getHiddenTransform("fade"), "translate3d(0, 0, 0)");
});

test("getLazyRevealStyle transitions cleanly between hidden and revealed states", () => {
  const hidden = getLazyRevealStyle({
    variant: "fade-up",
    isVisible: false,
    delayMs: 180,
  });
  assert.equal(hidden.opacity, 0);
  assert.equal(hidden.transform, "translate3d(0, 24px, 0)");
  assert.equal(hidden.transitionProperty, "opacity, transform");
  assert.equal(hidden.transitionDuration, "600ms");
  assert.equal(hidden.transitionTimingFunction, LAZY_REVEAL_DEFAULTS.easing);
  assert.equal(hidden.transitionDelay, "180ms");
  assert.equal(hidden.willChange, "opacity, transform");

  const visible = getLazyRevealStyle({
    variant: "fade-up",
    isVisible: true,
    delayMs: 180,
  });
  assert.equal(visible.opacity, 1);
  assert.equal(visible.transform, "translate3d(0, 0, 0) scale(1)");
  assert.equal(visible.willChange, "auto");
});
