import test from "node:test";
import assert from "node:assert/strict";
import {
  CUBE_FACES,
  clampPitch,
  computeFaceLighting,
  computeFaceRotation,
  detectFrontFaceIndex,
  shortestAngleDelta,
  transformNormal,
} from "./cubeMath";

test("CUBE_FACES defines all 6 faces spelling H-A-S-A-N plus portrait", () => {
  assert.equal(CUBE_FACES.length, 6);
  const letters = CUBE_FACES.slice(0, 5)
    .map((f) => f.letter)
    .join("");
  assert.equal(letters, "HASAN");
  assert.equal(CUBE_FACES[5].isPortrait, true);
});

test("each face target rotation places that exact face closest to the viewer", () => {
  for (const face of CUBE_FACES) {
    const detected = detectFrontFaceIndex(face.targetRx, face.targetRy);
    assert.equal(
      detected,
      face.id,
      `Expected face ${face.key} (id=${face.id}) to be front-most at (${face.targetRx}, ${face.targetRy})`
    );
  }
});

test("each face target rotation shows at least 3 faces with positive Z for true 3D volume", () => {
  for (const face of CUBE_FACES) {
    const visibleCount = CUBE_FACES.filter((candidate) => {
      const [, , nz] = transformNormal(
        candidate.normal,
        face.targetRx,
        face.targetRy
      );
      return nz > 0.04;
    }).length;
    assert.ok(
      visibleCount >= 3,
      `Expected >=3 visible faces for 3D depth on ${face.key}, got ${visibleCount}`
    );
  }
});

test("shortestAngleDelta avoids 270+ degree whip-spins", () => {
  // Going from face 3 (ry = -294) to face 4 (ry = -16) should rotate -82 deg, not +278 deg
  const delta = shortestAngleDelta(-294, -16);
  assert.equal(delta, -82);

  // Going from face 0 (ry = -24) to face 3 (ry = -294) should rotate +90 deg
  const backDelta = shortestAngleDelta(-24, -294);
  assert.equal(backDelta, 90);
});

test("computeFaceRotation produces continuous smooth rotation without jumping", () => {
  const fromLeft = { rx: -18, ry: -294 };
  const toTop = computeFaceRotation(fromLeft, 4);
  assert.equal(toTop.rx, -72);
  assert.equal(toTop.ry, -376);
  assert.equal(detectFrontFaceIndex(toTop.rx, toTop.ry), 4);
});

test("computeFaceLighting yields higher illumination for front/top faces than shadowed faces", () => {
  const lights = computeFaceLighting(-18, -24);
  assert.equal(lights.length, 6);
  // Front face (0) and top face (4) should be brighter than back face (2)
  assert.ok(lights[0] > lights[2], "Front face should be brighter than back face");
  assert.ok(lights[4] > lights[2], "Top face should be brighter than back face");
  for (const l of lights) {
    assert.ok(l >= 0.22 && l <= 1.0, `Lighting ${l} out of range`);
  }
});

test("clampPitch keeps vertical tilt within safe bounds", () => {
  assert.equal(clampPitch(120), 88);
  assert.equal(clampPitch(-120), -88);
  assert.equal(clampPitch(-18), -18);
});
