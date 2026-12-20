/**
 * Pure anatomical elevation math for the 3D OCT macular retina sculpture.
 * Zero Three.js dependencies and zero per-frame allocations via `evaluateRetinalStrataInto`.
 */

export const RETINA_DIMS = {
  WIDTH: 4.4,
  DEPTH: 2.75,
  HALF_WIDTH: 2.2,
  HALF_DEPTH: 1.375,
  BASE_BOTTOM_Y: -0.72,
  RPE_THICKNESS: 0.075,
} as const;

export interface DrusenCluster {
  readonly x: number;
  readonly z: number;
  readonly amp: number;
  readonly sx: number;
  readonly sz: number;
  readonly sharpness: number;
}

export interface RetinalStrata {
  bottomY: number;
  bruchY: number;
  rpeY: number;
  ezY: number;
  onlY: number;
  topY: number;
  drusenAmp: number;
}

const INV_HALF_WIDTH = 1 / RETINA_DIMS.HALF_WIDTH;
const INV_HALF_DEPTH = 1 / RETINA_DIMS.HALF_DEPTH;
const RPE_BASELINE_OFFSET = 0.055;
const RPE_TOP_CLEARANCE = 0.18;
const EZ_RPE_OFFSET = 0.085;
const ONL_RPE_OFFSET = 0.24;

/**
 * 24 deterministic clustered drusen nodules inside x ∈ [-1.75, 1.75], z ∈ [-1.05, 1.05]:
 * - Twin macular peak pair near the central foveal rim
 * - Prominent central/paracentral steep narrow cones & buttes
 * - Confluent diagonal ridge of overlapping mounds
 * - Secondary mid-peripheral mounds and border micro-nodules
 */
export const DRUSEN_CLUSTERS: readonly DrusenCluster[] = [
  // Twin macular peak pair
  { x: -0.22, z: 0.14, amp: 0.28, sx: 0.13, sz: 0.12, sharpness: 1.48 },
  { x: 0.16, z: 0.08, amp: 0.26, sx: 0.12, sz: 0.13, sharpness: 1.52 },

  // Central / paracentral steep narrow cones & buttes
  { x: -0.04, z: -0.28, amp: 0.31, sx: 0.14, sz: 0.13, sharpness: 1.60 },
  { x: 0.44, z: 0.28, amp: 0.27, sx: 0.15, sz: 0.13, sharpness: 1.38 },
  { x: -0.52, z: -0.10, amp: 0.25, sx: 0.14, sz: 0.15, sharpness: 1.32 },
  { x: 0.28, z: -0.44, amp: 0.22, sx: 0.13, sz: 0.12, sharpness: 1.55 },
  { x: -0.38, z: 0.48, amp: 0.21, sx: 0.15, sz: 0.13, sharpness: 1.28 },
  { x: 0.02, z: 0.56, amp: 0.17, sx: 0.16, sz: 0.14, sharpness: 1.22 },

  // Confluent diagonal ridge of overlapping mounds (lower-left -> upper-right)
  { x: -1.04, z: 0.44, amp: 0.22, sx: 0.22, sz: 0.18, sharpness: 1.18 },
  { x: -0.76, z: 0.24, amp: 0.24, sx: 0.21, sz: 0.17, sharpness: 1.22 },
  { x: -0.58, z: 0.56, amp: 0.19, sx: 0.20, sz: 0.16, sharpness: 1.25 },
  { x: 0.68, z: -0.26, amp: 0.29, sx: 0.19, sz: 0.16, sharpness: 1.35 },
  { x: 0.96, z: -0.44, amp: 0.23, sx: 0.21, sz: 0.17, sharpness: 1.20 },

  // Secondary paracentral / mid-peripheral mounds
  { x: 0.84, z: 0.46, amp: 0.20, sx: 0.16, sz: 0.14, sharpness: 1.36 },
  { x: -0.88, z: -0.46, amp: 0.23, sx: 0.17, sz: 0.15, sharpness: 1.40 },
  { x: -1.26, z: -0.14, amp: 0.16, sx: 0.19, sz: 0.17, sharpness: 1.18 },
  { x: 1.24, z: 0.16, amp: 0.18, sx: 0.17, sz: 0.15, sharpness: 1.30 },
  { x: 0.54, z: 0.82, amp: 0.14, sx: 0.20, sz: 0.22, sharpness: 1.16 },

  // Peripheral micro-nodules fading gently near borders
  { x: -1.58, z: 0.26, amp: 0.09, sx: 0.16, sz: 0.15, sharpness: 1.24 },
  { x: -1.48, z: -0.68, amp: 0.08, sx: 0.18, sz: 0.16, sharpness: 1.18 },
  { x: -0.42, z: -0.86, amp: 0.11, sx: 0.17, sz: 0.14, sharpness: 1.26 },
  { x: 1.44, z: -0.64, amp: 0.10, sx: 0.17, sz: 0.15, sharpness: 1.22 },
  { x: 1.62, z: 0.52, amp: 0.07, sx: 0.16, sz: 0.15, sharpness: 1.15 },
  { x: -0.94, z: 0.90, amp: 0.10, sx: 0.22, sz: 0.24, sharpness: 1.17 },
];

const CLUSTER_COUNT = DRUSEN_CLUSTERS.length;

function clampUnit(value: number): number {
  if (value < -1.25) return -1.25;
  if (value > 1.25) return 1.25;
  return value;
}

/**
 * Top internal limiting membrane (ILM) surface:
 * strong concave parabolic bowl across X, slight nasal/right-side rise,
 * gentle Z cup, shallow central foveal pit, and subtle nerve-fiber folds.
 */
export function evaluateTopIlmHeight(x: number, z: number): number {
  const nx = x * INV_HALF_WIDTH;
  const nz = z * INV_HALF_DEPTH;
  const nx2 = nx * nx;
  const nz2 = nz * nz;

  const fovealPit = -0.11 * Math.exp(-(nx2 / 0.14 + nz2 / 0.22));
  const nflFolds =
    0.011 * Math.sin(x * 3.1 + z * 1.6) * Math.cos(z * 2.4 - x * 0.9) +
    0.007 * Math.sin(x * 6.3 - z * 3.8);

  return 0.26 + 0.56 * nx2 + 0.16 * nx + 0.08 * nz2 + fovealPit + nflFolds;
}

/**
 * Straighter dark choroidal bottom floor so the upper bowl curvature reads clearly.
 */
export function evaluateBottomChoroidHeight(x: number, z: number): number {
  const nx = x * INV_HALF_WIDTH;
  const nz = z * INV_HALF_DEPTH;

  return -0.70 + 0.12 * nx * nx + 0.02 * nz * nz + 0.02 * nx;
}

/**
 * Smooth anatomical Bruch's membrane baseline inside the lower third of the slab.
 */
export function evaluateBruchHeight(x: number, z: number): number {
  const nx = x * INV_HALF_WIDTH;
  const nz = z * INV_HALF_DEPTH;

  return -0.38 + 0.16 * nx * nx + 0.03 * nz * nz + 0.035 * nx;
}

/**
 * Raw clustered drusen elevation plus subtle organic segmented RPE floor roughness.
 */
function evaluateRawDrusenOffset(x: number, z: number): number {
  let sum = 0;

  for (let i = 0; i < CLUSTER_COUNT; i++) {
    const c = DRUSEN_CLUSTERS[i];
    const dx = (x - c.x) / c.sx;
    const dz = (z - c.z) / c.sz;
    const r2 = dx * dx + dz * dz;

    if (r2 < 14) {
      const shaped = Math.pow(Math.max(r2, 0), c.sharpness);
      if (shaped < 20) {
        sum += c.amp * Math.exp(-shaped);
      }
    }
  }

  // Subtle organic segmented floor micro-roughness (non-negative, ~0..0.026)
  const microA = Math.sin(x * 5.2 + z * 3.7) * Math.cos(z * 4.9 - x * 2.1);
  const microB = Math.sin(x * 9.8 - z * 7.4) * 0.5 + 0.5;
  const floorRoughness = 0.009 * (microA * 0.5 + 0.5) + 0.007 * microB;

  // Softly ease roughness toward the outermost rim while preserving front-wall undulation
  const nx = clampUnit(x * INV_HALF_WIDTH);
  const nz = clampUnit(z * INV_HALF_DEPTH);
  const rimFade = Math.max(0.45, 1 - 0.35 * nx * nx * nz * nz);

  const raw = sum + floorRoughness * rimFade;
  return raw > 0 ? raw : 0;
}

/**
 * Clamped drusen offset above Bruch's membrane + baseline offset,
 * guaranteed to keep `rpeY <= topY - 0.18` with zero ILM clipping.
 */
export function evaluateDrusenOffset(x: number, z: number): number {
  const maxOffset =
    evaluateTopIlmHeight(x, z) - RPE_TOP_CLEARANCE - (evaluateBruchHeight(x, z) + RPE_BASELINE_OFFSET);
  if (maxOffset <= 0) return 0;

  const raw = evaluateRawDrusenOffset(x, z);
  return raw < maxOffset ? raw : maxOffset;
}

/**
 * Segmented RPE elevation clamped strictly below `topY - 0.18`.
 */
export function evaluateRpeHeight(x: number, z: number): number {
  const topY = evaluateTopIlmHeight(x, z);
  const bruchY = evaluateBruchHeight(x, z);
  const candidate = bruchY + RPE_BASELINE_OFFSET + evaluateRawDrusenOffset(x, z);
  const limit = topY - RPE_TOP_CLEARANCE;

  return candidate < limit ? candidate : limit;
}

/**
 * Zero-allocation strata evaluator writing directly into `out`.
 */
export function evaluateRetinalStrataInto(x: number, z: number, out: RetinalStrata): RetinalStrata {
  const topY = evaluateTopIlmHeight(x, z);
  const bottomY = evaluateBottomChoroidHeight(x, z);
  const bruchY = evaluateBruchHeight(x, z);
  const baseline = bruchY + RPE_BASELINE_OFFSET;
  const limit = topY - RPE_TOP_CLEARANCE;
  const candidate = baseline + evaluateRawDrusenOffset(x, z);
  const rpeY = candidate < limit ? candidate : limit;

  out.bottomY = bottomY;
  out.bruchY = bruchY;
  out.rpeY = rpeY;
  out.ezY = Math.min(rpeY + EZ_RPE_OFFSET, topY - 0.08);
  out.onlY = Math.min(rpeY + ONL_RPE_OFFSET, topY - 0.04);
  out.topY = topY;
  out.drusenAmp = rpeY - baseline;

  return out;
}

/**
 * Allocating convenience wrapper around `evaluateRetinalStrataInto`.
 */
export function evaluateRetinalStrata(x: number, z: number): RetinalStrata {
  return evaluateRetinalStrataInto(x, z, {
    bottomY: 0,
    bruchY: 0,
    rpeY: 0,
    ezY: 0,
    onlY: 0,
    topY: 0,
    drusenAmp: 0,
  });
}
