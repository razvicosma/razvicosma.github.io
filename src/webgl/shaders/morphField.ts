import { TRANSITION_WIDTH } from '../../data/scenes';

/**
 * Single-source-of-truth morph math, 6-bridge choreography registry, and
 * bit-identical GLSL / CPU field evaluation utilities.
 */

export interface MorphBridgeSpec {
  readonly id: number;
  readonly pStart: number;
  readonly pPeak: number;
  readonly pEnd: number;
  readonly srcIndex: number;
  readonly dstIndex: number;
  readonly srcP: number;
  readonly dstP: number;
  readonly modeA: number;
  readonly modeB: number;
  readonly torsion: number;
  readonly radialBurst: number;
  readonly flowAxis: readonly [number, number, number];
}

/**
 * Six morph bridges connecting the 7 persistent 3D assemblies:
 * [0: Monolith, 1: Chronometer, 2: OctVolume, 3: Silicon, 4: OnlyChudsCore, 5: Gallery, 6: Horizon]
 */
export const MORPH_BRIDGES: readonly MorphBridgeSpec[] = [
  {
    id: 0,
    pStart: 0.205,
    pPeak: 0.232,
    pEnd: 0.260,
    srcIndex: 0,
    dstIndex: 1,
    srcP: 0.207,
    dstP: 0.256,
    modeA: 0,
    modeB: 2,
    torsion: 2.15,
    radialBurst: 0.30,
    flowAxis: [0, 0, 1],
  },
  {
    id: 1,
    pStart: 0.345,
    pPeak: 0.372,
    pEnd: 0.400,
    srcIndex: 1,
    dstIndex: 2,
    srcP: 0.347,
    dstP: 0.396,
    modeA: 1,
    modeB: 2,
    torsion: 1.75,
    radialBurst: 0.32,
    flowAxis: [0, 1, 0],
  },
  {
    id: 2,
    pStart: 0.470,
    pPeak: 0.497,
    pEnd: 0.525,
    srcIndex: 2,
    dstIndex: 3,
    srcP: 0.472,
    dstP: 0.521,
    modeA: 1,
    modeB: 1,
    torsion: -1.65,
    radialBurst: 0.38,
    flowAxis: [0, 1, 0],
  },
  {
    id: 3,
    pStart: 0.595,
    pPeak: 0.622,
    pEnd: 0.650,
    srcIndex: 3,
    dstIndex: 4,
    srcP: 0.597,
    dstP: 0.646,
    modeA: 2,
    modeB: 2,
    torsion: 2.25,
    radialBurst: 0.36,
    flowAxis: [0, 1, 0],
  },
  {
    id: 4,
    pStart: 0.730,
    pPeak: 0.757,
    pEnd: 0.785,
    srcIndex: 4,
    dstIndex: 5,
    srcP: 0.732,
    dstP: 0.781,
    modeA: 1,
    modeB: 0,
    torsion: -2.10,
    radialBurst: 0.30,
    flowAxis: [0, 1, 0],
  },
  {
    id: 5,
    pStart: 0.865,
    pPeak: 0.892,
    pEnd: 0.922,
    srcIndex: 5,
    dstIndex: 6,
    srcP: 0.867,
    dstP: 0.918,
    modeA: 4,
    modeB: 3,
    torsion: 1.10,
    radialBurst: 0.24,
    flowAxis: [0, 0, 1],
  },
] as const;

/**
 * Shared GLSL ES 3.00 morph noise and dissolve scalar field evaluator.
 * - `morphHash31(vec3 p)`: hash returning `[0.0, 1.0)`.
 * - `morphNoise3(vec3 p)`: smooth trilinear value noise returning `[-0.5, 0.5]`.
 * - `evalMorphField(vec3 p, vec3 center, float span, float mode)`:
 *     0: Y bottom -> top
 *     1: radial outward
 *     2: radial inward
 *     3: |x| center -> out
 *     4: Y top -> bottom
 *     5: Z sweep
 * Zero `pow()` calls. Every division guarded by `max(span, 0.1)`.
 */
export const MORPH_FIELD_GLSL = /* glsl */ `
float morphHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float morphNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = morphHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = morphHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = morphHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = morphHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = morphHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = morphHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = morphHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = morphHash31(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);

  return mix(nxy0, nxy1, u.z) - 0.5;
}

float evalMorphField(vec3 p, vec3 center, float span, float mode) {
  vec3 d = p - center;
  float safeSpan = max(span, 0.1);
  if (mode < 0.5) {
    return clamp((d.y / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  }
  if (mode < 1.5) {
    return clamp(length(d) / safeSpan, 0.0, 1.0);
  }
  if (mode < 2.5) {
    return clamp(1.0 - length(d) / safeSpan, 0.0, 1.0);
  }
  if (mode < 3.5) {
    return clamp(abs(d.x) / safeSpan, 0.0, 1.0);
  }
  if (mode < 4.5) {
    return clamp(0.5 - (d.y / safeSpan) * 0.5, 0.0, 1.0);
  }
  return clamp((d.z / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
}
`;

/**
 * Strictly divergence-free analytic 2-octave off-axis trig curl (~16 ALU ops).
 * Each component omits its own coordinate so dvx/dx = dvy/dy = dvz/dz = 0 identically.
 * Zero `pow()`, zero `normalize(0)`, zero divisions.
 */
export const FAST_CURL_3D_GLSL = /* glsl */ `
vec3 fastCurl3D(vec3 p, float t) {
  vec3 q1 = p * 1.13;
  vec3 q2 = p * 2.27 + vec3(1.7, -2.3, 0.9);
  float t1 = t * 0.85;
  float t2 = t * -1.35;

  vec3 c1 = vec3(
    sin(q1.y + 0.71 * q1.z + t1) + cos(0.63 * q1.z - q1.y + t1 * 0.7),
    sin(q1.z + 0.67 * q1.x - t1) + cos(0.59 * q1.x - q1.z - t1 * 0.8),
    sin(q1.x + 0.73 * q1.y + t1 * 0.9) + cos(0.61 * q1.y - q1.x + t1)
  );

  vec3 c2 = vec3(
    cos(q2.y - 0.83 * q2.z + t2) - sin(0.57 * q2.z + q2.y - t2 * 0.6),
    cos(q2.z - 0.79 * q2.x - t2) - sin(0.53 * q2.x + q2.z + t2 * 0.7),
    cos(q2.x - 0.89 * q2.y + t2 * 0.8) - sin(0.61 * q2.y + q2.x - t2)
  );

  return (c1 + c2 * 0.45) * 0.52;
}
`;

export function clamp01(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

export function smoothstep(e0: number, e1: number, x: number): number {
  const denom = e1 - e0;
  if (denom === 0) return x >= e1 ? 1 : 0;
  const t = clamp01((x - e0) / denom);
  return t * t * (3 - 2 * t);
}

export function smootherstep(e0: number, e1: number, x: number): number {
  const denom = e1 - e0;
  if (denom === 0) return x >= e1 ? 1 : 0;
  const t = clamp01((x - e0) / denom);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function fract(v: number): number {
  return v - Math.floor(v);
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Bit-identical TypeScript CPU mirror of GLSL `morphHash31(vec3)`.
 */
export function morphHash31CPU(x: number, y: number, z: number): number {
  let px = fract(x * 0.1031);
  let py = fract(y * 0.1031);
  let pz = fract(z * 0.1031);
  const d = px * (py + 33.33) + py * (pz + 33.33) + pz * (px + 33.33);
  px += d;
  py += d;
  pz += d;
  return fract((px + py) * pz);
}

/**
 * Bit-identical TypeScript CPU mirror of GLSL `morphNoise3(vec3)`.
 * Returns values in `[-0.5, 0.5]`.
 */
export function morphNoise3CPU(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);

  const fx = fract(x);
  const fy = fract(y);
  const fz = fract(z);

  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const n000 = morphHash31CPU(ix, iy, iz);
  const n100 = morphHash31CPU(ix + 1, iy, iz);
  const n010 = morphHash31CPU(ix, iy + 1, iz);
  const n110 = morphHash31CPU(ix + 1, iy + 1, iz);
  const n001 = morphHash31CPU(ix, iy, iz + 1);
  const n101 = morphHash31CPU(ix + 1, iy, iz + 1);
  const n011 = morphHash31CPU(ix, iy + 1, iz + 1);
  const n111 = morphHash31CPU(ix + 1, iy + 1, iz + 1);

  const nx00 = mix(n000, n100, ux);
  const nx10 = mix(n010, n110, ux);
  const nx01 = mix(n001, n101, ux);
  const nx11 = mix(n011, n111, ux);

  const nxy0 = mix(nx00, nx10, uy);
  const nxy1 = mix(nx01, nx11, uy);

  return mix(nxy0, nxy1, uz) - 0.5;
}

/**
 * Bit-identical TypeScript CPU mirror of GLSL `evalMorphField(vec3, vec3, float, float)`.
 */
export function evalMorphFieldCPU(
  px: number,
  py: number,
  pz: number,
  cx: number,
  cy: number,
  cz: number,
  span: number,
  mode: number,
): number {
  const dx = px - cx;
  const dy = py - cy;
  const dz = pz - cz;
  const safeSpan = span > 0.1 ? span : 0.1;

  if (mode < 0.5) {
    return clamp01((dy / safeSpan) * 0.5 + 0.5);
  }
  if (mode < 1.5) {
    return clamp01(Math.hypot(dx, dy, dz) / safeSpan);
  }
  if (mode < 2.5) {
    return clamp01(1 - Math.hypot(dx, dy, dz) / safeSpan);
  }
  if (mode < 3.5) {
    return clamp01(Math.abs(dx) / safeSpan);
  }
  if (mode < 4.5) {
    return clamp01(0.5 - (dy / safeSpan) * 0.5);
  }
  return clamp01((dz / safeSpan) * 0.5 + 0.5);
}

/**
 * Gaussian sum across all `MORPH_BRIDGES` transition centers (`width = 0.019`).
 */
export function computeTransitionEnergy(p: number): number {
  const w = TRANSITION_WIDTH;
  let energy = 0;
  for (let i = 0; i < MORPH_BRIDGES.length; i++) {
    const d = (p - MORPH_BRIDGES[i].pPeak) / w;
    energy += Math.exp(-d * d);
  }
  return clamp01(energy);
}

/**
 * Returns the currently active morph bridge and normalized local progress `localT` in `[0, 1]`,
 * or `null` when `p` lies outside every bridge window.
 */
export function getActiveBridge(
  p: number,
): { bridge: MorphBridgeSpec; localT: number } | null {
  for (let i = 0; i < MORPH_BRIDGES.length; i++) {
    const bridge = MORPH_BRIDGES[i];
    if (p >= bridge.pStart && p <= bridge.pEnd) {
      const span = Math.max(bridge.pEnd - bridge.pStart, 1e-6);
      return {
        bridge,
        localT: clamp01((p - bridge.pStart) / span),
      };
    }
  }
  return null;
}

/**
 * Returns `1.0` on focus plateaus and smoothly damps to `0.0` across
 * `[pStart - 0.008, pEnd + 0.008]` for every bridge.
 */
export function computeMorphParallaxDamping(p: number): number {
  const pad = 0.008;
  const ramp = 0.012;
  let damping = 1;
  for (let i = 0; i < MORPH_BRIDGES.length; i++) {
    const bridge = MORPH_BRIDGES[i];
    const zeroStart = bridge.pStart - pad;
    const zeroEnd = bridge.pEnd + pad;
    const fadeInZero = 1 - smootherstep(zeroStart - ramp, zeroStart, p);
    const fadeOutZero = smootherstep(zeroEnd, zeroEnd + ramp, p);
    const bridgeDamping = p < zeroStart ? fadeInZero : p > zeroEnd ? fadeOutZero : 0;
    if (bridgeDamping < damping) {
      damping = bridgeDamping;
    }
  }
  return damping;
}

/**
 * Computes overlapping dissolve/assemble amounts for a normalized bridge progress `morphT`.
 */
export function computeDissolveAmounts(
  morphT: number,
): { dissolveA: number; assembleB: number } {
  return {
    dissolveA: smootherstep(0.0, 0.58, morphT),
    assembleB: smootherstep(0.42, 1.0, morphT),
  };
}
