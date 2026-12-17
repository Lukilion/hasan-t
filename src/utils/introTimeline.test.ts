import test from "node:test";
import assert from "node:assert/strict";
import {
  INTRO_SCENES,
  PROFILE_SCROLL_ITEMS,
  SKILLS_INTRO_COPY,
  SERVICES_INTRO_LINES,
  REVIEWS_INTRO_HEADLINE,
  INTRO_REVIEWS,
  INTRO_SERVICES,
  INTRO_PACKAGES,
  getTotalDuration,
  getSceneStartTime,
  getSceneAtTime,
  clampTime,
  getNextSceneIndex,
  getPrevSceneIndex,
  formatTimecode,
  getActiveItemIndex,
  getScrollProgress,
  getSceneAtScrollProgress,
  getScrollFractionForScene,
} from "./introTimeline";

test("total duration equals sum of all 8 scene durations with snappy video pacing", () => {
  assert.equal(INTRO_SCENES.length, 8);
  const manualSum = Number(
    INTRO_SCENES.reduce((sum, s) => sum + s.duration, 0).toFixed(3)
  );
  assert.equal(getTotalDuration(), manualSum);
  assert.ok(getTotalDuration() >= 30 && getTotalDuration() <= 40);
  assert.ok(INTRO_SCENES[0].duration <= 3.0);
  assert.ok(INTRO_SCENES[6].duration <= 4.0);
});

test("getSceneAtTime resolves start, midpoints, transitions, and end accurately", () => {
  const start = getSceneAtTime(0);
  assert.equal(start.sceneIndex, 0);
  assert.equal(start.scene.id, "profile-scroll");
  assert.equal(start.sceneProgress, 0);

  const secondStart = getSceneStartTime(1);
  const second = getSceneAtTime(secondStart + 0.5);
  assert.equal(second.sceneIndex, 1);
  assert.equal(second.scene.id, "identity");
  assert.ok(second.sceneProgress > 0 && second.sceneProgress < 1);

  const end = getSceneAtTime(getTotalDuration() + 99);
  assert.equal(end.sceneIndex, INTRO_SCENES.length - 1);
  assert.equal(end.scene.id, "finale");
  assert.equal(end.sceneProgress, 1);
  assert.equal(end.overallProgress, 1);
});

test("clampTime handles negative, NaN, and overflow values", () => {
  assert.equal(clampTime(-5), 0);
  assert.equal(clampTime(Number.NaN), 0);
  assert.equal(clampTime(999), getTotalDuration());
});

test("next/prev scene indices stay within valid bounds", () => {
  assert.equal(getPrevSceneIndex(0), 0);
  assert.equal(getPrevSceneIndex(3), 2);
  assert.equal(getNextSceneIndex(0), 1);
  assert.equal(
    getNextSceneIndex(INTRO_SCENES.length - 1),
    INTRO_SCENES.length - 1
  );
});

test("formatTimecode formats mm:ss cleanly", () => {
  assert.equal(formatTimecode(0), "00:00");
  assert.equal(formatTimecode(9.8), "00:09");
  assert.equal(formatTimecode(47), "00:47");
  assert.equal(formatTimecode(65), "01:05");
});

test("getActiveItemIndex maps progress 0..1 to valid array indices", () => {
  assert.equal(getActiveItemIndex(0, 4), 0);
  assert.equal(getActiveItemIndex(0.49, 4), 1);
  assert.equal(getActiveItemIndex(0.75, 4), 3);
  assert.equal(getActiveItemIndex(1, 4), 3);
});

test("scroll progress helpers map scrollY cleanly across all 8 chapters", () => {
  assert.equal(getScrollProgress(0, 1000), 0);
  assert.equal(getScrollProgress(500, 1000), 0.5);
  assert.equal(getScrollProgress(1500, 1000), 1);
  assert.equal(getScrollProgress(-40, 1000), 0);
  assert.equal(getScrollProgress(100, 0), 0);

  const first = getSceneAtScrollProgress(0);
  assert.equal(first.sceneIndex, 0);
  assert.equal(first.scene.id, "profile-scroll");

  const last = getSceneAtScrollProgress(1);
  assert.equal(last.sceneIndex, INTRO_SCENES.length - 1);
  assert.equal(last.scene.id, "finale");
  assert.equal(last.sceneProgress, 1);

  for (let i = 0; i < INTRO_SCENES.length; i++) {
    const frac = getScrollFractionForScene(i, 0.5);
    const resolved = getSceneAtScrollProgress(frac);
    assert.equal(resolved.sceneIndex, i);
    assert.ok(
      resolved.sceneProgress >= 0.45 && resolved.sceneProgress <= 0.55,
      `Expected scene ${i} midpoint near 0.5, got ${resolved.sceneProgress}`
    );
  }
});

test("personalized copy uses first-person voice instead of second-person 'your' template text", () => {
  for (const item of PROFILE_SCROLL_ITEMS) {
    assert.ok(
      item.startsWith("my "),
      `Expected profile scroll item "${item}" to start with "my "`
    );
    assert.ok(
      !/\byour\b/i.test(item),
      `Profile item "${item}" should not contain "your"`
    );
  }
  assert.ok(!/\byou've\b/i.test(SKILLS_INTRO_COPY.headline));
  assert.ok(!/\byour\b/i.test(SERVICES_INTRO_LINES.join(" ")));
  assert.ok(!/\byour\b/i.test(REVIEWS_INTRO_HEADLINE));
  assert.ok(INTRO_REVIEWS.length >= 3);
  assert.ok(INTRO_SERVICES.length >= 3);
  assert.equal(INTRO_PACKAGES.length, 3);
});
