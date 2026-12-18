export interface ConcaveCarouselConfig {
  /** Radius of the virtual inner cylinder in pixels */
  radius: number;
  /** Angular spacing per card slot in degrees */
  stepDeg: number;
  /** Depth recess at the center of the arc (negative Z pushes center away from camera) */
  baseZ: number;
  /** Maximum angular distance before cards fade out cleanly at viewport edges */
  fadeStartOffset: number;
  fadeEndOffset: number;
}

export interface ConcaveSlotGeometry {
  virtualIndex: number;
  itemIndex: number;
  /** Continuous signed distance from the symmetrical arc center */
  offset: number;
  /** Horizontal displacement along the inner cylinder wall (px) */
  translateX: number;
  /** Depth displacement along the inner cylinder wall (px; larger |offset| moves closer to viewer) */
  translateZ: number;
  /** Inward Y rotation in degrees (left cards positive, right cards negative) */
  rotateY: number;
  /** Edge opacity falloff so wrapping cards glide in smoothly */
  opacity: number;
  /** Stacking priority: outer closer cards sit naturally above deeper center cards */
  zIndex: number;
}

export const DESKTOP_CONCAVE_CONFIG: ConcaveCarouselConfig = {
  radius: 710,
  stepDeg: 18.6,
  baseZ: -210,
  fadeStartOffset: 3.05,
  fadeEndOffset: 3.95,
};

export const TABLET_CONCAVE_CONFIG: ConcaveCarouselConfig = {
  radius: 610,
  stepDeg: 20.2,
  baseZ: -175,
  fadeStartOffset: 2.35,
  fadeEndOffset: 3.25,
};

export const MOBILE_CONCAVE_CONFIG: ConcaveCarouselConfig = {
  radius: 475,
  stepDeg: 25.5,
  baseZ: -130,
  fadeStartOffset: 1.55,
  fadeEndOffset: 2.35,
};

export function wrapIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/**
 * Computes the shortest signed delta on a modular carousel ring so jumping from
 * card #06 to card #01 glides smoothly by +1 instead of whipping backward by -5.
 */
export function shortestCarouselDelta(
  currentPosition: number,
  targetModIndex: number,
  count: number
): number {
  if (count <= 0) return 0;
  const currentMod = wrapIndex(Math.round(currentPosition), count);
  const targetMod = wrapIndex(targetModIndex, count);
  let delta = targetMod - currentMod;
  const half = count / 2;
  if (delta > half) delta -= count;
  if (delta < -half) delta += count;
  return Math.round(currentPosition) + delta - currentPosition;
}

/**
 * Computes 3D concave cylindrical coordinates for a card at a signed continuous offset `offset`.
 * On the inside of a cylinder:
 * - Center (`offset = 0`) is recessed (`z = baseZ`), projecting smaller.
 * - Outer cards (`|offset| > 0`) curve toward the viewer (`z` increases) and angle inward
 *   (`rotateY = -theta`), naturally producing the sweeping bow-tie curved gallery silhouette.
 */
export function computeConcaveCardPose(
  offset: number,
  config: ConcaveCarouselConfig = DESKTOP_CONCAVE_CONFIG
): Pick<
  ConcaveSlotGeometry,
  "translateX" | "translateZ" | "rotateY" | "opacity" | "zIndex"
> {
  const thetaDeg = offset * config.stepDeg;
  const clampedDeg = Math.max(-74, Math.min(74, thetaDeg));
  const thetaRad = (clampedDeg * Math.PI) / 180;

  const translateX = config.radius * Math.sin(thetaRad);
  const translateZ = config.baseZ + config.radius * (1 - Math.cos(thetaRad));
  const rotateY = clampedDeg === 0 ? 0 : -clampedDeg;

  const absOffset = Math.abs(offset);
  let opacity = 1;
  if (absOffset > config.fadeStartOffset) {
    const span = Math.max(0.01, config.fadeEndOffset - config.fadeStartOffset);
    opacity = Math.max(0, 1 - (absOffset - config.fadeStartOffset) / span);
  }

  // Outer cards sit closer in Z so they naturally layer higher when viewed in perspective
  const zIndex = Math.round(20 + absOffset * 10);

  return {
    translateX,
    translateZ,
    rotateY,
    opacity,
    zIndex,
  };
}

/**
 * Generates the visible virtual slots for a continuous `scrollPosition` across `count` items.
 * - Desktop (`centeredSingle = false`): places 6 unique items symmetrically across
 *   [-2.5, -1.5, -0.5, +0.5, +1.5, +2.5] with edge wrap buffers at ±3.5 so all 6 achievements
 *   are simultaneously visible with zero duplication inside the main gallery arc.
 * - Mobile (`centeredSingle = true`): centers the active card directly at offset 0 with
 *   angled flanking cards at ±1 and ±2.
 */
export function buildConcaveSlots(
  scrollPosition: number,
  count: number,
  config: ConcaveCarouselConfig = DESKTOP_CONCAVE_CONFIG,
  centeredSingle = false
): ConcaveSlotGeometry[] {
  if (count <= 0) return [];

  const base = Math.floor(scrollPosition);
  const frac = scrollPosition - base;

  const slotRange = centeredSingle
    ? [-2, -1, 0, 1, 2, 3]
    : [-3, -2, -1, 0, 1, 2, 3, 4];

  return slotRange.map((s) => {
    const offset = centeredSingle ? s - frac : s - 0.5 - frac;
    // At scrollPosition = 0 on desktop, slots s = -2..3 map directly to items 0..5 in exact order
    const virtualIndex = centeredSingle ? base + s : base + s + 2;
    const itemIndex = wrapIndex(virtualIndex, count);
    const pose = computeConcaveCardPose(offset, config);

    return {
      virtualIndex,
      itemIndex,
      offset,
      ...pose,
    };
  });
}

/**
 * Computes the continuous target scrollPosition that brings `itemIndex` into the focal slot
 * using the shortest path around the infinite ring.
 */
export function getTargetPositionForItem(
  currentPosition: number,
  itemIndex: number,
  count: number,
  centeredSingle = false
): number {
  if (count <= 0) return 0;
  // On desktop, the center-left focal slot is s = 0 (virtualIndex = base + 2 => itemIndex = (base + 2) % count)
  // So base = itemIndex - 2 brings itemIndex to offset -0.5.
  // On mobile, centeredSingle places base at offset 0 => base = itemIndex.
  const targetBaseMod = centeredSingle
    ? wrapIndex(itemIndex, count)
    : wrapIndex(itemIndex - 2, count);

  return currentPosition + shortestCarouselDelta(currentPosition, targetBaseMod, count);
}

/**
 * Resolves which item index is currently in the focal position for a given scrollPosition.
 */
export function getFocusedItemIndex(
  scrollPosition: number,
  count: number,
  centeredSingle = false
): number {
  if (count <= 0) return 0;
  const snapped = Math.round(scrollPosition);
  return centeredSingle
    ? wrapIndex(snapped, count)
    : wrapIndex(snapped + 2, count);
}
