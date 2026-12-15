export type CubeFaceKey = "front" | "right" | "back" | "left" | "top" | "bottom";

export interface CubeFaceConfig {
  id: number;
  key: CubeFaceKey;
  className: string;
  indexCode: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  letter?: string;
  isPortrait?: boolean;
  targetRx: number;
  targetRy: number;
  normal: readonly [number, number, number];
}

export interface CubeRotation {
  rx: number;
  ry: number;
}

/**
 * Six-face configuration spelling H-A-S-A-N plus the CEO Reliablz portrait face.
 * Resting angles use a three-quarter 3D perspective so adjacent beveled faces
 * remain visible, giving the cube unmistakable architectural depth.
 */
export const CUBE_FACES: readonly CubeFaceConfig[] = [
  {
    id: 0,
    key: "front",
    className: "cube__face--front",
    indexCode: "01",
    shortLabel: "H",
    title: "HASAN",
    subtitle: "Full-Stack Developer",
    letter: "H",
    targetRx: -18,
    targetRy: -24,
    normal: [0, 0, 1],
  },
  {
    id: 1,
    key: "right",
    className: "cube__face--right",
    indexCode: "02",
    shortLabel: "A",
    title: "ARCHITECT",
    subtitle: "Web & Cloud Systems",
    letter: "A",
    targetRx: -18,
    targetRy: -114,
    normal: [1, 0, 0],
  },
  {
    id: 2,
    key: "back",
    className: "cube__face--back",
    indexCode: "03",
    shortLabel: "S",
    title: "SYSTEMS",
    subtitle: "Next.js & WordPress",
    letter: "S",
    targetRx: -18,
    targetRy: -204,
    normal: [0, 0, -1],
  },
  {
    id: 3,
    key: "left",
    className: "cube__face--left",
    indexCode: "04",
    shortLabel: "A",
    title: "AUTOMATION",
    subtitle: "SEO & Growth Engines",
    letter: "A",
    targetRx: -18,
    targetRy: -294,
    normal: [-1, 0, 0],
  },
  {
    id: 4,
    key: "top",
    className: "cube__face--top",
    indexCode: "05",
    shortLabel: "N",
    title: "NEXT-GEN",
    subtitle: "SaaS & Marketplaces",
    letter: "N",
    targetRx: -72,
    targetRy: -16,
    normal: [0, -1, 0],
  },
  {
    id: 5,
    key: "bottom",
    className: "cube__face--bottom",
    indexCode: "06",
    shortLabel: "CEO",
    title: "RELIABLZ",
    subtitle: "Founder & CEO",
    isPortrait: true,
    targetRx: 72,
    targetRy: -10,
    normal: [0, 1, 0],
  },
];

const DEG_TO_RAD = Math.PI / 180;

/**
 * Normalizes the angular delta between current and target degrees to (-180, 180]
 * so rotating between any two cube faces takes the shortest smooth path without
 * jarring multi-turn whip-spins.
 */
export function shortestAngleDelta(currentDeg: number, targetDeg: number): number {
  let delta = ((targetDeg - currentDeg) % 360 + 540) % 360 - 180;
  if (delta <= -180) {
    delta += 360;
  }
  return delta;
}

/**
 * Computes the continuous target rotation for a chosen face starting from the
 * current rotation, using shortest-path Y interpolation.
 */
export function computeFaceRotation(
  current: CubeRotation,
  faceId: number
): CubeRotation {
  const face = CUBE_FACES[faceId] ?? CUBE_FACES[0];
  const deltaY = shortestAngleDelta(current.ry, face.targetRy);
  return {
    rx: face.targetRx,
    ry: current.ry + deltaY,
  };
}

/**
 * Applies CSS `rotateX(rx) rotateY(ry)` to a 3D unit normal vector.
 * CSS evaluates transforms right-to-left: rotateY first, then rotateX.
 */
export function transformNormal(
  normal: readonly [number, number, number],
  rxDeg: number,
  ryDeg: number
): [number, number, number] {
  const radX = rxDeg * DEG_TO_RAD;
  const radY = ryDeg * DEG_TO_RAD;
  const cosY = Math.cos(radY);
  const sinY = Math.sin(radY);
  const cosX = Math.cos(radX);
  const sinX = Math.sin(radX);

  const [x, y, z] = normal;

  // Step 1: Rotate around Y
  const x1 = x * cosY + z * sinY;
  const y1 = y;
  const z1 = -x * sinY + z * cosY;

  // Step 2: Rotate around X (CSS +Y points downward, +Z toward viewer)
  const x2 = x1;
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;

  return [x2, y2, z2];
}

/**
 * Returns the index of the face whose transformed normal points most directly
 * toward the viewer (+Z axis).
 */
export function detectFrontFaceIndex(rxDeg: number, ryDeg: number): number {
  let bestId = 0;
  let bestZ = -Infinity;

  for (const face of CUBE_FACES) {
    const [, , nz] = transformNormal(face.normal, rxDeg, ryDeg);
    if (nz > bestZ) {
      bestZ = nz;
      bestId = face.id;
    }
  }

  return bestId;
}

/**
 * Computes a studio directional lighting value in [0.22, 1.0] for each face
 * given the cube's current orientation, creating realistic 3D shading across
 * front, top, and side faces.
 */
export function computeFaceLighting(rxDeg: number, ryDeg: number): number[] {
  // Warm key light positioned top-left-front (in CSS coords: -X left, -Y up, +Z front)
  const lx = -0.32;
  const ly = -0.44;
  const lz = 0.84;
  const invLen = 1 / Math.hypot(lx, ly, lz);
  const keyX = lx * invLen;
  const keyY = ly * invLen;
  const keyZ = lz * invLen;

  return CUBE_FACES.map((face) => {
    const [nx, ny, nz] = transformNormal(face.normal, rxDeg, ryDeg);
    const dot = nx * keyX + ny * keyY + nz * keyZ;
    const clamped = Math.max(0, Math.min(1, (dot + 0.25) / 1.25));
    return Number((0.28 + clamped * 0.72).toFixed(3));
  });
}

/**
 * Clamps vertical pitch during pointer drag so the cube never flips upside down.
 */
export function clampPitch(rxDeg: number): number {
  return Math.max(-88, Math.min(88, rxDeg));
}
