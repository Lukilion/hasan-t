import test from "node:test";
import assert from "node:assert/strict";
import {
  buildConcaveSlots,
  computeConcaveCardPose,
  DESKTOP_CONCAVE_CONFIG,
  getFocusedItemIndex,
  getTargetPositionForItem,
  MOBILE_CONCAVE_CONFIG,
  shortestCarouselDelta,
  wrapIndex,
} from "./achievementCarouselMath";

test("wrapIndex wraps negative and overflowing indices cleanly", () => {
  assert.equal(wrapIndex(0, 6), 0);
  assert.equal(wrapIndex(6, 6), 0);
  assert.equal(wrapIndex(-1, 6), 5);
  assert.equal(wrapIndex(-7, 6), 5);
  assert.equal(wrapIndex(14, 6), 2);
});

test("computeConcaveCardPose creates a symmetric inward-curving concave cylinder arc", () => {
  const center = computeConcaveCardPose(0, DESKTOP_CONCAVE_CONFIG);
  const leftNear = computeConcaveCardPose(-1.5, DESKTOP_CONCAVE_CONFIG);
  const rightNear = computeConcaveCardPose(1.5, DESKTOP_CONCAVE_CONFIG);
  const leftOuter = computeConcaveCardPose(-2.5, DESKTOP_CONCAVE_CONFIG);
  const rightOuter = computeConcaveCardPose(2.5, DESKTOP_CONCAVE_CONFIG);

  // Center sits deepest (most negative Z) and faces straight ahead
  assert.equal(center.translateX, 0);
  assert.equal(center.rotateY, 0);
  assert.ok(center.translateZ < leftNear.translateZ);
  assert.ok(leftNear.translateZ < leftOuter.translateZ);

  // Left and right sides are perfectly symmetric
  assert.ok(Math.abs(leftOuter.translateX + rightOuter.translateX) < 1e-6);
  assert.ok(Math.abs(leftOuter.translateZ - rightOuter.translateZ) < 1e-6);
  assert.ok(Math.abs(leftOuter.rotateY + rightOuter.rotateY) < 1e-6);

  // Left cards angle inward (+rotateY), right cards angle inward (-rotateY)
  assert.ok(leftNear.rotateY > 0);
  assert.ok(leftOuter.rotateY > leftNear.rotateY);
  assert.ok(rightNear.rotateY < 0);
  assert.ok(rightOuter.rotateY < rightNear.rotateY);
});

test("buildConcaveSlots displays all 6 unique achievements symmetrically on desktop at position 0", () => {
  const slots = buildConcaveSlots(0, 6, DESKTOP_CONCAVE_CONFIG, false);
  const mainVisible = slots.filter((slot) => Math.abs(slot.offset) <= 2.5);

  assert.equal(mainVisible.length, 6);
  assert.deepEqual(
    mainVisible.map((s) => s.itemIndex),
    [0, 1, 2, 3, 4, 5]
  );
  assert.deepEqual(
    mainVisible.map((s) => s.offset),
    [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]
  );
  // Every main card is fully opaque
  for (const card of mainVisible) {
    assert.equal(card.opacity, 1);
  }
});

test("buildConcaveSlots keeps stable virtualIndex identity across integer crossings", () => {
  const before = buildConcaveSlots(0.98, 6, DESKTOP_CONCAVE_CONFIG, false);
  const after = buildConcaveSlots(1.02, 6, DESKTOP_CONCAVE_CONFIG, false);

  const trackedBefore = before.find((s) => s.virtualIndex === 3);
  const trackedAfter = after.find((s) => s.virtualIndex === 3);

  assert.ok(trackedBefore && trackedAfter);
  assert.equal(trackedBefore.itemIndex, trackedAfter.itemIndex);
  assert.ok(Math.abs(trackedBefore.offset - trackedAfter.offset - 0.04) < 1e-6);
});

test("shortestCarouselDelta takes shortest modular path around the 6-card ring", () => {
  assert.equal(shortestCarouselDelta(0, 1, 6), 1);
  assert.equal(shortestCarouselDelta(0, 5, 6), -1);
  assert.equal(shortestCarouselDelta(5, 0, 6), 1);
  assert.equal(shortestCarouselDelta(-1, 0, 6), 1);
});

test("getTargetPositionForItem and getFocusedItemIndex round-trip cleanly on desktop and mobile", () => {
  for (let i = 0; i < 6; i++) {
    const desktopPos = getTargetPositionForItem(0, i, 6, false);
    assert.equal(getFocusedItemIndex(desktopPos, 6, false), i);

    const mobilePos = getTargetPositionForItem(0, i, 6, true);
    assert.equal(getFocusedItemIndex(mobilePos, 6, true), i);

    const mobileSlots = buildConcaveSlots(mobilePos, 6, MOBILE_CONCAVE_CONFIG, true);
    const centerCard = mobileSlots.find((s) => Math.abs(s.offset) < 1e-6);
    assert.ok(centerCard);
    assert.equal(centerCard.itemIndex, i);
  }
});

test("cylinder arc spacing exceeds card width across desktop and mobile configs so cards never overlap", () => {
  const desktopArc =
    DESKTOP_CONCAVE_CONFIG.radius * ((DESKTOP_CONCAVE_CONFIG.stepDeg * Math.PI) / 180);
  const mobileArc =
    MOBILE_CONCAVE_CONFIG.radius * ((MOBILE_CONCAVE_CONFIG.stepDeg * Math.PI) / 180);

  assert.ok(desktopArc > 214 + 12, `Expected desktop arc (${desktopArc}) > card width + gap`);
  assert.ok(mobileArc > 184 + 16, `Expected mobile arc (${mobileArc}) > card width + gap`);
});
