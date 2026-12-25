import * as THREE from 'three';
import {
  FAST_CURL_3D_GLSL,
  MORPH_BRIDGES,
  clamp01,
  getActiveBridge,
  smoothstep,
} from '../shaders/morphField';
import {
  pairAndStratifyBridgeSamples,
  sampleGroupSurfaceLocalWithNormals,
} from '../shaders/surfaceSampler';
import type {
  PointerState,
  SceneAssembly,
  StudioTextures,
  TransitionBridgeController,
} from '../types';

export type { TransitionBridgeController } from '../types';

const MAX_SHARDS = 1600;
const TIER1_SHARDS = 1050;
const MOBILE_SHARDS = 720;

const MAX_STREAKS = 900;
const TIER1_STREAKS = 550;
const MOBILE_STREAKS = 420;

const BRIDGE_COUNT = MORPH_BRIDGES.length;
const HORIZON_POOL_CUTOFF_P = 0.885;
const MIN_MORPH_SPAN = 2.6;
const MAX_MORPH_SPAN = 3.6;

const NEUTRAL_POINTER: PointerState = {
  x: 0,
  y: 0,
  smoothX: 0,
  smoothY: 0,
  active: false,
};

const PALETTE_OBSIDIAN = new THREE.Color('#1A1830');
const PALETTE_TITANIUM = new THREE.Color('#3C3A5C');
const PALETTE_AMETHYST = new THREE.Color('#6E56CF');
const PALETTE_SILVER = new THREE.Color('#B8B4D8');

interface BridgeInstancePair {
  readonly shardMesh: THREE.InstancedMesh;
  readonly streakMesh: THREE.InstancedMesh;
  readonly shardGeo: THREE.BufferGeometry;
  readonly streakGeo: THREE.BufferGeometry;
  readonly aPosA: THREE.InstancedBufferAttribute;
  readonly aNormA: THREE.InstancedBufferAttribute;
  readonly aPosB: THREE.InstancedBufferAttribute;
  readonly aNormB: THREE.InstancedBufferAttribute;
  readonly aPhase: THREE.InstancedBufferAttribute;
  readonly aSeed: THREE.InstancedBufferAttribute;
  srcCenterLocal: THREE.Vector3;
  dstCenterLocal: THREE.Vector3;
  srcSpan: number;
  dstSpan: number;
  captured: boolean;
}

interface SharedMorphUniforms {
  uSrcMatrix: { value: THREE.Matrix4 };
  uSrcNormalMat: { value: THREE.Matrix3 };
  uDstMatrix: { value: THREE.Matrix4 };
  uDstNormalMat: { value: THREE.Matrix3 };
  uMorphT: { value: number };
  uBridgeActive: { value: number };
  uTime: { value: number };
  uTorsion: { value: number };
  uRadialBurst: { value: number };
  uCurlAmp: { value: number };
  uPivotCenter: { value: THREE.Vector3 };
  uFlowAxis: { value: THREE.Vector3 };
  uPointer: { value: THREE.Vector2 };
  uShardScale: { value: number };
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getActiveShardCount(tier: number, isMobile: boolean): number {
  if (isMobile || tier >= 2) return MOBILE_SHARDS;
  if (tier >= 1) return TIER1_SHARDS;
  return MAX_SHARDS;
}

function getActiveStreakCount(tier: number, isMobile: boolean): number {
  if (isMobile || tier >= 2) return MOBILE_STREAKS;
  if (tier >= 1) return TIER1_STREAKS;
  return MAX_STREAKS;
}

function computeAssemblySpan(
  group: THREE.Object3D,
  box: THREE.Box3,
  size: THREE.Vector3
): number {
  box.setFromObject(group);
  if (box.isEmpty()) return 3.0;
  box.getSize(size);
  const halfDiag = size.length() * 0.5;
  if (!Number.isFinite(halfDiag) || halfDiag < 0.1) return 3.0;
  return Math.min(MAX_MORPH_SPAN, Math.max(MIN_MORPH_SPAN, halfDiag));
}

/**
 * Builds a watertight 12-triangle (36 non-indexed vertices) beveled rhombic architectural scale.
 * Local envelope: width X = 1.0, thickness Y = 0.24 (+0.155 dorsal / -0.085 ventral), length Z = 0.70.
 * Uses explicit outward-verified per-face normals and planar X/Z UVs for crisp PBR brushed maps.
 */
function createFacetedShardGeometry(): THREE.BufferGeometry {
  const pFront: readonly [number, number, number] = [0.0, 0.0, 0.35];
  const pRight: readonly [number, number, number] = [0.5, 0.0, -0.02];
  const pBack: readonly [number, number, number] = [0.0, 0.0, -0.35];
  const pLeft: readonly [number, number, number] = [-0.5, 0.0, -0.02];

  const dFore: readonly [number, number, number] = [0.0, 0.155, 0.12];
  const dAft: readonly [number, number, number] = [0.0, 0.125, -0.14];

  const vFore: readonly [number, number, number] = [0.0, -0.085, 0.11];
  const vAft: readonly [number, number, number] = [0.0, -0.068, -0.13];

  const tris: readonly [
    readonly [number, number, number],
    readonly [number, number, number],
    readonly [number, number, number],
  ][] = [
    // 6 dorsal facets (+Y hemisphere)
    [pFront, pRight, dFore],
    [pRight, dAft, dFore],
    [pRight, pBack, dAft],
    [pBack, pLeft, dAft],
    [pLeft, dFore, dAft],
    [pLeft, pFront, dFore],
    // 6 ventral facets (-Y hemisphere)
    [pRight, pFront, vFore],
    [vAft, pRight, vFore],
    [pBack, pRight, vAft],
    [pLeft, pBack, vAft],
    [vFore, pLeft, vAft],
    [pFront, pLeft, vFore],
  ];

  const positions = new Float32Array(tris.length * 9);
  const uvs = new Float32Array(tris.length * 6);

  const va = new THREE.Vector3();
  const vb = new THREE.Vector3();
  const vc = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const fn = new THREE.Vector3();
  const center = new THREE.Vector3();

  for (let i = 0; i < tris.length; i++) {
    const tri = tris[i];
    va.set(tri[0][0], tri[0][1], tri[0][2]);
    vb.set(tri[1][0], tri[1][1], tri[1][2]);
    vc.set(tri[2][0], tri[2][1], tri[2][2]);

    e1.subVectors(vb, va);
    e2.subVectors(vc, va);
    fn.crossVectors(e1, e2);
    center.addVectors(va, vb).add(vc).multiplyScalar(1 / 3);

    // Guarantee strictly outward CCW winding for baked per-face normals
    if (fn.dot(center) < 0) {
      const tmpX = vb.x;
      const tmpY = vb.y;
      const tmpZ = vb.z;
      vb.copy(vc);
      vc.set(tmpX, tmpY, tmpZ);
    }

    const pBase = i * 9;
    positions[pBase] = va.x;
    positions[pBase + 1] = va.y;
    positions[pBase + 2] = va.z;
    positions[pBase + 3] = vb.x;
    positions[pBase + 4] = vb.y;
    positions[pBase + 5] = vb.z;
    positions[pBase + 6] = vc.x;
    positions[pBase + 7] = vc.y;
    positions[pBase + 8] = vc.z;

    const uBase = i * 6;
    uvs[uBase] = va.x + 0.5;
    uvs[uBase + 1] = (va.z + 0.35) / 0.7;
    uvs[uBase + 2] = vb.x + 0.5;
    uvs[uBase + 3] = (vb.z + 0.35) / 0.7;
    uvs[uBase + 4] = vc.x + 0.5;
    uvs[uBase + 5] = (vc.z + 0.35) / 0.7;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Shared GLSL vertex trajectory evaluator used identically by both the PBR shard
 * assembly and the velocity-stretched micro-streak needles.
 * Zero pow(), zero normalize(0), zero unguarded divisions.
 */
const SHARED_MORPH_TRAJECTORY_GLSL = /* glsl */ `
${FAST_CURL_3D_GLSL}

attribute vec3 aPosA;
attribute vec3 aNormA;
attribute vec3 aPosB;
attribute vec3 aNormB;
attribute vec2 aPhase;
attribute vec4 aSeed;

uniform mat4 uSrcMatrix;
uniform mat3 uSrcNormalMat;
uniform mat4 uDstMatrix;
uniform mat3 uDstNormalMat;
uniform float uMorphT;
uniform float uBridgeActive;
uniform float uTime;
uniform float uTorsion;
uniform float uRadialBurst;
uniform float uCurlAmp;
uniform vec3 uPivotCenter;
uniform vec3 uFlowAxis;
uniform vec2 uPointer;
uniform float uShardScale;

vec3 safeNorm3(vec3 v, vec3 fallback) {
  float lenSq = dot(v, v);
  if (lenSq < 1e-8) return fallback;
  return v * inversesqrt(lenSq);
}

mat3 shardAxisAngle(vec3 axis, float angle) {
  vec3 a = safeNorm3(axis, vec3(0.0, 1.0, 0.0));
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;
  return mat3(
    oc * a.x * a.x + c,       oc * a.x * a.y + a.z * s, oc * a.z * a.x - a.y * s,
    oc * a.x * a.y - a.z * s, oc * a.y * a.y + c,       oc * a.y * a.z + a.x * s,
    oc * a.z * a.x + a.y * s, oc * a.y * a.z - a.x * s, oc * a.z * a.z + c
  );
}

mat3 shardBasisFromNormal(vec3 n, float twist) {
  vec3 up = safeNorm3(n, vec3(0.0, 1.0, 0.0));
  vec3 ref = abs(up.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  // Right-handed basis: det([right, up, fwd]) = +1 so baked normals stay strictly outward
  vec3 right = safeNorm3(cross(up, ref), vec3(1.0, 0.0, 0.0));
  vec3 fwd = safeNorm3(cross(right, up), vec3(0.0, 0.0, 1.0));
  float ct = cos(twist);
  float st = sin(twist);
  vec3 r2 = right * ct + fwd * st;
  vec3 f2 = -right * st + fwd * ct;
  return mat3(r2, up, f2);
}

struct MorphTrajectory {
  vec3 pos;
  vec3 worldNormA;
  vec3 worldNormB;
  float rawT;
  float flight;
  float ease;
  float arc;
};

MorphTrajectory evalMorphTrajectory(float morphT) {
  vec3 worldPosA = (uSrcMatrix * vec4(aPosA, 1.0)).xyz;
  vec3 worldNormA = safeNorm3(uSrcNormalMat * aNormA, vec3(0.0, 1.0, 0.0));
  vec3 worldPosB = (uDstMatrix * vec4(aPosB, 1.0)).xyz;
  vec3 worldNormB = safeNorm3(uDstNormalMat * aNormB, vec3(0.0, 1.0, 0.0));

  float phaseSpan = max(aPhase.y - aPhase.x, 0.001);
  float rawT = (morphT - aPhase.x) / phaseSpan;
  float flight = clamp(rawT, 0.0, 1.0);
  float ease = flight * flight * flight * (flight * (flight * 6.0 - 15.0) + 10.0);
  float arc = sin(ease * 3.14159265);

  vec3 basePos = mix(worldPosA, worldPosB, ease);

  vec3 safeAxis = safeNorm3(uFlowAxis, vec3(0.0, 1.0, 0.0));
  float twistAngle = uTorsion * arc * (0.65 + 0.35 * aSeed.z);
  vec3 relPivot = basePos - uPivotCenter;
  vec3 twistedPos = uPivotCenter + shardAxisAngle(safeAxis, twistAngle) * relPivot;

  vec3 radialDir = safeNorm3(twistedPos - uPivotCenter, worldNormA);
  float radialAmp = uRadialBurst * arc * (0.55 + 0.75 * aSeed.y);
  vec3 peelKick = worldNormA * (0.16 * smoothstep(0.0, 0.25, flight) * (1.0 - ease));

  vec3 curlOffset = fastCurl3D(basePos * 0.52 + vec3(uTime * 0.18), uTime) * (arc * uCurlAmp);
  vec3 pointerDrift = vec3(uPointer.x, uPointer.y, 0.0) * (arc * 0.16);

  MorphTrajectory res;
  res.pos = twistedPos + radialDir * radialAmp + peelKick + curlOffset + pointerDrift;
  res.worldNormA = worldNormA;
  res.worldNormB = worldNormB;
  res.rawT = rawT;
  res.flight = flight;
  res.ease = ease;
  res.arc = arc;
  return res;
}
`;

const STREAK_VERTEX_SHADER = /* glsl */ `
${SHARED_MORPH_TRAJECTORY_GLSL}

varying vec2 vUv;
varying float vStreakAlpha;
varying float vStreakHeat;

void main() {
  vUv = uv;

  float life =
    smoothstep(aPhase.x - 0.02, aPhase.x + 0.05, uMorphT) *
    (1.0 - smoothstep(aPhase.y - 0.05, aPhase.y + 0.02, uMorphT)) *
    uBridgeActive;

  MorphTrajectory cur = evalMorphTrajectory(uMorphT);

  float activeMask = life * cur.arc;
  if (activeMask <= 0.002) {
    vStreakAlpha = 0.0;
    vStreakHeat = 0.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  MorphTrajectory ahead = evalMorphTrajectory(min(uMorphT + 0.022, 1.0));
  MorphTrajectory trail = evalMorphTrajectory(clamp(uMorphT - 0.006, 0.0, 1.0));

  vec4 mvNow = modelViewMatrix * vec4(cur.pos, 1.0);
  vec4 mv1 = modelViewMatrix * vec4(ahead.pos, 1.0);
  vec4 mv0 = modelViewMatrix * vec4(trail.pos, 1.0);

  vec2 mvVel = mv1.xy - mv0.xy;
  float velLenSq = dot(mvVel, mvVel);
  vec2 dir = velLenSq > 1e-8 ? mvVel * inversesqrt(velLenSq) : vec2(0.0, 1.0);
  vec2 perp = vec2(dir.y, -dir.x);

  float speedFactor = clamp(sqrt(velLenSq) * 9.5, 0.0, 1.0);
  float streakLen = mix(0.08, 0.34, speedFactor) * (0.45 + 0.75 * cur.arc) * (0.75 + 0.50 * aSeed.y);
  float streakWidth = 0.010 * (0.85 + 0.35 * aSeed.x);

  mvNow.xy += dir * (position.y * streakLen) + perp * (position.x * streakWidth);
  gl_Position = projectionMatrix * mvNow;

  vStreakAlpha = clamp(activeMask * (0.38 + 0.42 * speedFactor), 0.0, 1.0);
  vStreakHeat = clamp(speedFactor * 0.65 + cur.arc * 0.35, 0.0, 1.0);
}
`;

const STREAK_FRAGMENT_SHADER = /* glsl */ `
varying vec2 vUv;
varying float vStreakAlpha;
varying float vStreakHeat;

void main() {
  float across = abs(vUv.x - 0.5) * 2.0;
  float core = exp(-across * across * 14.0);

  float tailFade = smoothstep(0.0, 0.82, vUv.y);
  float headCut = smoothstep(1.0, 0.90, vUv.y);
  float along = tailFade * headCut;

  // Linear-space palette: Smoked Amethyst -> Electric Iris -> Cool Mist Pearl
  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);
  vec3 pearl = vec3(0.840, 0.822, 0.905);

  vec3 color = vUv.y < 0.62
    ? mix(amethyst, iris, vUv.y / 0.62)
    : mix(iris, pearl, (vUv.y - 0.62) / 0.38);

  color = mix(color, pearl, smoothstep(0.72, 0.96, vUv.y) * (0.45 + 0.35 * vStreakHeat));

  float alpha = clamp(core * along * vStreakAlpha, 0.0, 1.0);
  gl_FragColor = vec4(color * core * along * 1.15, alpha);
}
`;

const PEDESTAL_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const PEDESTAL_FRAGMENT_SHADER = /* glsl */ `
uniform float uAlpha;
uniform float uMorphT;
uniform float uTime;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float angle = dot(p, p) > 1e-6 ? atan(p.y, p.x) : 0.0;

  float outerFeather = 1.0 - smoothstep(0.35, 1.0, r);
  float dRing1 = (r - 0.38 - 0.04 * sin(angle * 3.0 + uTime * 0.45 + uMorphT * 6.2831853)) * 6.5;
  float dRing2 = (r - 0.56 - 0.03 * cos(angle * 5.0 - uTime * 0.32)) * 8.0;
  float dPool = r * 2.4;

  float caustic = exp(-dRing1 * dRing1) * 0.72 + exp(-dRing2 * dRing2) * 0.42;
  float softPool = exp(-dPool * dPool) * 0.38;
  float harmonic = 0.76 + 0.24 * sin(angle * 2.0 + uTime * 0.6 + uMorphT * 3.14159265);

  vec3 indigo = vec3(0.015, 0.016, 0.048);
  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);

  vec3 col = mix(indigo, amethyst, clamp(softPool + caustic * 0.6, 0.0, 1.0));
  col = mix(col, iris, clamp(caustic * harmonic * 0.55, 0.0, 1.0));

  float alpha = clamp((caustic * 0.65 + softPool * 0.55) * outerFeather * harmonic * uAlpha, 0.0, 0.22);
  gl_FragColor = vec4(col * alpha * 2.6, alpha);
}
`;

const VERNIER_VERTEX_SHADER = /* glsl */ `
varying vec2 vRingPos;

void main() {
  vRingPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const VERNIER_FRAGMENT_SHADER = /* glsl */ `
#define TAU 6.28318530718

uniform float uAlpha;
uniform float uMorphT;
uniform float uTime;

varying vec2 vRingPos;

void main() {
  float r = length(vRingPos);
  float radial = clamp((r - 0.985) / 0.015, 0.0, 1.0);
  float band = sin(radial * 3.14159265);
  band = band * band;

  float theta = atan(vRingPos.y, vRingPos.x) + 3.14159265;
  // 6 precision-broken architectural meridian segments
  float segPhase = fract(theta / (TAU / 6.0));
  float segmentMask = smoothstep(0.06, 0.11, segPhase) * (1.0 - smoothstep(0.76, 0.81, segPhase));

  // Fine vernier graduation ticks along active segments
  float tickWave = abs(sin(theta * 36.0));
  float tickHighlight = 0.68 + 0.32 * smoothstep(0.84, 0.98, tickWave);

  float sweep = 0.58 + 0.42 * sin(theta * 2.0 - uTime * 0.85 + uMorphT * TAU);

  vec3 amethyst = vec3(0.156, 0.093, 0.624);
  vec3 iris = vec3(0.326, 0.242, 0.913);
  vec3 pearl = vec3(0.840, 0.822, 0.905);

  vec3 col = mix(amethyst, iris, sweep);
  col = mix(col, pearl, clamp(tickHighlight - 0.55, 0.0, 0.65));

  float alpha = clamp(band * segmentMask * tickHighlight * sweep * uAlpha, 0.0, 0.26);
  gl_FragColor = vec4(col * alpha * 2.4, alpha);
}
`;

function populateFallbackBridgeBuffers(
  pair: BridgeInstancePair,
  rand: () => number
): void {
  const posA = pair.aPosA.array as Float32Array;
  const normA = pair.aNormA.array as Float32Array;
  const posB = pair.aPosB.array as Float32Array;
  const normB = pair.aNormB.array as Float32Array;
  const phase = pair.aPhase.array as Float32Array;
  const seed = pair.aSeed.array as Float32Array;

  for (let i = 0; i < MAX_SHARDS; i++) {
    const u = rand() * 2 - 1;
    const theta = rand() * Math.PI * 2;
    const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));
    const nx = sinPhi * Math.cos(theta);
    const ny = u;
    const nz = sinPhi * Math.sin(theta);

    const o3 = i * 3;
    posA[o3] = nx;
    posA[o3 + 1] = ny;
    posA[o3 + 2] = nz;
    normA[o3] = nx;
    normA[o3 + 1] = ny;
    normA[o3 + 2] = nz;

    posB[o3] = nx;
    posB[o3 + 1] = ny;
    posB[o3 + 2] = nz;
    normB[o3] = nx;
    normB[o3 + 1] = ny;
    normB[o3 + 2] = nz;

    const o2 = i * 2;
    const birth = 0.02 + rand() * 0.45;
    phase[o2] = birth;
    phase[o2 + 1] = Math.min(0.985, birth + 0.36 + rand() * 0.14);

    const o4 = i * 4;
    seed[o4] = rand();
    seed[o4 + 1] = rand();
    seed[o4 + 2] = rand();
    seed[o4 + 3] = rand();
  }

  pair.aPosA.needsUpdate = true;
  pair.aNormA.needsUpdate = true;
  pair.aPosB.needsUpdate = true;
  pair.aNormB.needsUpdate = true;
  pair.aPhase.needsUpdate = true;
  pair.aSeed.needsUpdate = true;
}

/**
 * Creates the 100x PBR beveled micro-shard morph engine with 6 static pre-uploaded
 * bridge pairs, live local-to-world matrix locking, velocity-stretched micro-streaks,
 * dark studio pedestal caustic field, and precision segmented vernier meridian arc.
 */
export function createTransitionBridgeAssembly(
  textures: StudioTextures
): TransitionBridgeController {
  const group = new THREE.Group();
  group.name = 'TransitionBridgeAssembly';
  // Keep visible until first update so FilmEngine pre-warms all shared shader programs
  group.visible = true;

  const sharedUniforms: SharedMorphUniforms = {
    uSrcMatrix: { value: new THREE.Matrix4() },
    uSrcNormalMat: { value: new THREE.Matrix3() },
    uDstMatrix: { value: new THREE.Matrix4() },
    uDstNormalMat: { value: new THREE.Matrix3() },
    uMorphT: { value: 0 },
    uBridgeActive: { value: 0 },
    uTime: { value: 0 },
    uTorsion: { value: 0 },
    uRadialBurst: { value: 0 },
    uCurlAmp: { value: 0.45 },
    uPivotCenter: { value: new THREE.Vector3() },
    uFlowAxis: { value: new THREE.Vector3(0, 1, 0) },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uShardScale: { value: 1.0 },
  };

  // Single compiled PBR MeshStandardMaterial shared across all 6 shard meshes
  const shardMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.86,
    roughness: 0.22,
    envMapIntensity: 1.85,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    roughnessMap: textures.brushedRoughness,
    transparent: false,
    depthWrite: true,
    dithering: true,
  });

  shardMaterial.customProgramCacheKey = () => 'morph-pbr-shards-v1';
  shardMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uSrcMatrix = sharedUniforms.uSrcMatrix;
    shader.uniforms.uSrcNormalMat = sharedUniforms.uSrcNormalMat;
    shader.uniforms.uDstMatrix = sharedUniforms.uDstMatrix;
    shader.uniforms.uDstNormalMat = sharedUniforms.uDstNormalMat;
    shader.uniforms.uMorphT = sharedUniforms.uMorphT;
    shader.uniforms.uBridgeActive = sharedUniforms.uBridgeActive;
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uTorsion = sharedUniforms.uTorsion;
    shader.uniforms.uRadialBurst = sharedUniforms.uRadialBurst;
    shader.uniforms.uCurlAmp = sharedUniforms.uCurlAmp;
    shader.uniforms.uPivotCenter = sharedUniforms.uPivotCenter;
    shader.uniforms.uFlowAxis = sharedUniforms.uFlowAxis;
    shader.uniforms.uPointer = sharedUniforms.uPointer;
    shader.uniforms.uShardScale = sharedUniforms.uShardScale;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
#include <common>
${SHARED_MORPH_TRAJECTORY_GLSL}
varying float vShardHeat;
varying float vShardEdge;
varying float vShardSeed;
`
      )
      .replace(
        '#include <beginnormal_vertex>',
        /* glsl */ `
#include <beginnormal_vertex>
MorphTrajectory shardTraj = evalMorphTrajectory(uMorphT);
float shardLife =
  smoothstep(aPhase.x - 0.04, aPhase.x + 0.03, uMorphT) *
  (1.0 - smoothstep(aPhase.y - 0.03, aPhase.y + 0.04, uMorphT)) *
  uBridgeActive;

vec3 shardBlendNorm = safeNorm3(
  mix(shardTraj.worldNormA, shardTraj.worldNormB, shardTraj.ease),
  vec3(0.0, 1.0, 0.0)
);
mat3 shardAlign = shardBasisFromNormal(shardBlendNorm, aSeed.w * 6.2831853);
vec3 tumbleAxis = vec3(
  sin(aSeed.x * 19.31 + aSeed.z * 7.1),
  cos(aSeed.y * 13.73 - aSeed.w * 5.3),
  sin(aSeed.z * 23.17 + aSeed.x * 3.7)
);
float tumbleAngle = shardTraj.arc * (aSeed.y * 2.0 - 1.0) * 5.4;
mat3 shardRot = shardAxisAngle(tumbleAxis, tumbleAngle) * shardAlign;
objectNormal = shardRot * objectNormal;
`
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
#include <begin_vertex>
float shardSize = mix(0.048, 0.098, aSeed.x) * uShardScale * shardLife;
vec3 shardScaleVec = vec3(
  shardSize * (1.0 + 0.28 * shardTraj.arc),
  shardSize,
  shardSize * (1.0 + 0.16 * shardTraj.arc)
);
transformed = shardTraj.pos + shardRot * (transformed * shardScaleVec);

float dPeel = shardTraj.rawT * 6.0;
float dWeld = (shardTraj.rawT - 1.0) * 6.0;
vShardHeat = clamp(exp(-dPeel * dPeel) + exp(-dWeld * dWeld) + shardTraj.arc * 0.22, 0.0, 1.0) * shardLife;
vShardEdge = clamp(length(position.xz * vec2(1.9, 2.7)), 0.0, 1.0);
vShardSeed = aSeed.x;
`
      )
      .replace(
        '#include <project_vertex>',
        /* glsl */ `
#include <project_vertex>
if (shardLife <= 0.001) {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
#include <common>
varying float vShardHeat;
varying float vShardEdge;
varying float vShardSeed;
`
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
#include <emissivemap_fragment>
float rimMask = smoothstep(0.42, 0.96, vShardEdge);
vec3 irisGlow = vec3(0.326, 0.242, 0.913);
vec3 pearlGlow = vec3(0.840, 0.822, 0.905);
vec3 edgeColor = mix(irisGlow, pearlGlow, smoothstep(0.35, 0.95, vShardHeat));
totalEmissiveRadiance += edgeColor * (rimMask * vShardHeat * 1.75 * (0.85 + 0.30 * vShardSeed));
`
      );
  };

  // Single compiled ShaderMaterial shared across all 6 velocity-streak meshes
  const streakMaterial = new THREE.ShaderMaterial({
    uniforms: { ...sharedUniforms },
    vertexShader: STREAK_VERTEX_SHADER,
    fragmentShader: STREAK_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  // Bind live uniform wrapper references so single updates drive both materials
  Object.assign(streakMaterial.uniforms, sharedUniforms);

  // Shared static base geometries (GPU attributes shared across all 6 bridges)
  const baseShardGeo = createFacetedShardGeometry();
  const baseShardPos = baseShardGeo.getAttribute('position');
  const baseShardNorm = baseShardGeo.getAttribute('normal');
  const baseShardUv = baseShardGeo.getAttribute('uv');

  const baseStreakGeo = new THREE.PlaneGeometry(1, 1);
  const baseStreakPos = baseStreakGeo.getAttribute('position');
  const baseStreakNorm = baseStreakGeo.getAttribute('normal');
  const baseStreakUv = baseStreakGeo.getAttribute('uv');
  const baseStreakIndex = baseStreakGeo.getIndex();

  const identityMatrix = new THREE.Matrix4().identity();
  const bridgePairs: BridgeInstancePair[] = [];

  for (let b = 0; b < BRIDGE_COUNT; b++) {
    const rand = createMulberry32(0x52415a56 + b * 0x9e3779b1);

    const aPosA = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 3), 3);
    const aNormA = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 3), 3);
    const aPosB = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 3), 3);
    const aNormB = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 3), 3);
    const aPhase = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 2), 2);
    const aSeed = new THREE.InstancedBufferAttribute(new Float32Array(MAX_SHARDS * 4), 4);

    const shardGeo = new THREE.BufferGeometry();
    shardGeo.setAttribute('position', baseShardPos);
    shardGeo.setAttribute('normal', baseShardNorm);
    shardGeo.setAttribute('uv', baseShardUv);
    shardGeo.setAttribute('aPosA', aPosA);
    shardGeo.setAttribute('aNormA', aNormA);
    shardGeo.setAttribute('aPosB', aPosB);
    shardGeo.setAttribute('aNormB', aNormB);
    shardGeo.setAttribute('aPhase', aPhase);
    shardGeo.setAttribute('aSeed', aSeed);
    shardGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);

    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', baseStreakPos);
    streakGeo.setAttribute('normal', baseStreakNorm);
    streakGeo.setAttribute('uv', baseStreakUv);
    if (baseStreakIndex) streakGeo.setIndex(baseStreakIndex);
    // Share bridge b's exact pre-uploaded morph attributes with streaks
    streakGeo.setAttribute('aPosA', aPosA);
    streakGeo.setAttribute('aNormA', aNormA);
    streakGeo.setAttribute('aPosB', aPosB);
    streakGeo.setAttribute('aNormB', aNormB);
    streakGeo.setAttribute('aPhase', aPhase);
    streakGeo.setAttribute('aSeed', aSeed);
    streakGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);

    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMaterial, MAX_SHARDS);
    shardMesh.name = `TransitionBridgeShards_${b}`;
    shardMesh.frustumCulled = false;
    shardMesh.castShadow = false;
    shardMesh.receiveShadow = false;
    shardMesh.visible = true;

    const streakMesh = new THREE.InstancedMesh(streakGeo, streakMaterial, MAX_STREAKS);
    streakMesh.name = `TransitionBridgeStreaks_${b}`;
    streakMesh.frustumCulled = false;
    streakMesh.castShadow = false;
    streakMesh.receiveShadow = false;
    streakMesh.visible = true;

    // Initialize ALL instanceMatrix to Identity and ALL instanceColor BEFORE renderer.compile()
    for (let i = 0; i < MAX_SHARDS; i++) {
      shardMesh.setMatrixAt(i, identityMatrix);
      const r = rand();
      if (r < 0.5) {
        shardMesh.setColorAt(i, PALETTE_OBSIDIAN);
      } else if (r < 0.75) {
        shardMesh.setColorAt(i, PALETTE_TITANIUM);
      } else if (r < 0.9) {
        shardMesh.setColorAt(i, PALETTE_AMETHYST);
      } else {
        shardMesh.setColorAt(i, PALETTE_SILVER);
      }
    }
    shardMesh.instanceMatrix.needsUpdate = true;
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;

    for (let i = 0; i < MAX_STREAKS; i++) {
      streakMesh.setMatrixAt(i, identityMatrix);
    }
    streakMesh.instanceMatrix.needsUpdate = true;

    const pair: BridgeInstancePair = {
      shardMesh,
      streakMesh,
      shardGeo,
      streakGeo,
      aPosA,
      aNormA,
      aPosB,
      aNormB,
      aPhase,
      aSeed,
      srcCenterLocal: new THREE.Vector3(),
      dstCenterLocal: new THREE.Vector3(),
      srcSpan: 3.0,
      dstSpan: 3.0,
      captured: false,
    };

    populateFallbackBridgeBuffers(pair, rand);
    bridgePairs.push(pair);
    group.add(shardMesh);
    group.add(streakMesh);
  }

  // Dark studio pedestal caustic field (hidden above p = 0.885 for Horizon's pool)
  const pedestalGeo = new THREE.PlaneGeometry(14, 14);
  const pedestalMat = new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: 0 },
      uMorphT: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: PEDESTAL_VERTEX_SHADER,
    fragmentShader: PEDESTAL_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestalMesh.name = 'TransitionBridgePedestalCaustic';
  pedestalMesh.rotation.x = -Math.PI * 0.5;
  pedestalMesh.frustumCulled = false;
  pedestalMesh.visible = true;
  group.add(pedestalMesh);

  // Precision segmented vernier meridian arc tilted perpendicular to flowAxis
  const vernierGeo = new THREE.RingGeometry(0.985, 1.0, 72);
  const vernierMat = new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: 0 },
      uMorphT: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: VERNIER_VERTEX_SHADER,
    fragmentShader: VERNIER_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const vernierMesh = new THREE.Mesh(vernierGeo, vernierMat);
  vernierMesh.name = 'TransitionBridgeVernierArc';
  vernierMesh.frustumCulled = false;
  vernierMesh.visible = true;
  group.add(vernierMesh);

  // Pre-allocated scratch math objects (zero per-frame GC allocations)
  const scratchBox = new THREE.Box3();
  const scratchSize = new THREE.Vector3();
  const scratchSrcWorld = new THREE.Vector3();
  const scratchDstWorld = new THREE.Vector3();
  const scratchBlendedCenter = new THREE.Vector3();
  const scratchFlowAxis = new THREE.Vector3();
  const scratchZAxis = new THREE.Vector3(0, 0, 1);
  const scratchAxisQuat = new THREE.Quaternion();
  const scratchSpinQuat = new THREE.Quaternion();
  const savedVisibility: boolean[] = [];

  let sceneAssemblies: readonly SceneAssembly[] = [];
  let qualityTier = 0;

  function setQualityTier(tier: number): void {
    qualityTier = Number.isFinite(tier) ? Math.max(0, Math.floor(tier)) : 0;
  }

  function hideAll(): void {
    for (let i = 0; i < BRIDGE_COUNT; i++) {
      bridgePairs[i].shardMesh.visible = false;
      bridgePairs[i].streakMesh.visible = false;
    }
    pedestalMesh.visible = false;
    vernierMesh.visible = false;
  }

  function captureKeyframes(assemblies: readonly SceneAssembly[], isMobile: boolean): void {
    const steps = captureKeyframeSteps(assemblies, isMobile);
    while (!steps.next().done);
  }

  function* captureKeyframeSteps(
    assemblies: readonly SceneAssembly[],
    isMobile: boolean,
    only?: number
  ): Generator<void, void> {
    sceneAssemblies = assemblies;
    if (assemblies.length === 0) return;

    savedVisibility.length = assemblies.length;
    for (let i = 0; i < assemblies.length; i++) {
      savedVisibility[i] = assemblies[i]?.group.visible ?? false;
    }

    for (let b = 0; b < BRIDGE_COUNT; b++) {
      if (only !== undefined && b !== only) continue;
      const cfg = MORPH_BRIDGES[b];
      const pair = bridgePairs[b];
      const srcAssembly = assemblies[cfg.srcIndex];
      const dstAssembly = assemblies[cfg.dstIndex];

      if (!srcAssembly || !dstAssembly) {
        pair.captured = false;
        continue;
      }

      // Pose & sample source assembly in local space with world-space dissolve fields
      srcAssembly.group.visible = true;
      srcAssembly.update(cfg.srcP, 0, NEUTRAL_POINTER, isMobile);
      srcAssembly.group.updateMatrixWorld(true);
      const srcSpan = computeAssemblySpan(srcAssembly.group, scratchBox, scratchSize);
      const srcSample = sampleGroupSurfaceLocalWithNormals(
        srcAssembly.group,
        MAX_SHARDS,
        2000 + b * 2,
        cfg.modeA,
        srcSpan,
        0.95,
        true
      );

      yield;

      // Pose & sample destination assembly in local space with world-space dissolve fields
      dstAssembly.group.visible = true;
      dstAssembly.update(cfg.dstP, 0, NEUTRAL_POINTER, isMobile);
      dstAssembly.group.updateMatrixWorld(true);
      const dstSpan = computeAssemblySpan(dstAssembly.group, scratchBox, scratchSize);
      const dstSample = sampleGroupSurfaceLocalWithNormals(
        dstAssembly.group,
        MAX_SHARDS,
        2000 + b * 2 + 1,
        cfg.modeB,
        dstSpan,
        0.95,
        true
      );

      // ALWAYS pair & stratify at MAX_SHARDS so Weyl golden-ratio order covers 100% at any tier
      const paired = pairAndStratifyBridgeSamples(srcSample, dstSample, MAX_SHARDS);

      (pair.aPosA.array as Float32Array).set(paired.posA);
      (pair.aNormA.array as Float32Array).set(paired.normA);
      (pair.aPosB.array as Float32Array).set(paired.posB);
      (pair.aNormB.array as Float32Array).set(paired.normB);
      (pair.aPhase.array as Float32Array).set(paired.phase);

      pair.aPosA.needsUpdate = true;
      pair.aNormA.needsUpdate = true;
      pair.aPosB.needsUpdate = true;
      pair.aNormB.needsUpdate = true;
      pair.aPhase.needsUpdate = true;

      pair.srcCenterLocal.copy(srcSample.center);
      pair.dstCenterLocal.copy(dstSample.center);
      pair.srcSpan = srcSpan;
      pair.dstSpan = dstSpan;
      pair.captured = true;
      yield;
    }

    for (let i = 0; i < assemblies.length; i++) {
      if (assemblies[i]) assemblies[i].group.visible = savedVisibility[i];
    }
  }

  function update(
    progress: number,
    elapsedTime: number,
    pointer: PointerState,
    isMobile: boolean
  ): void {
    const p = clamp01(Number.isFinite(progress) ? progress : 0);
    const active = getActiveBridge(p);

    if (!active) {
      hideAll();
      group.visible = false;
      return;
    }

    const { bridge, localT } = active;
    const bridgeId = bridge.id;
    const pair = bridgePairs[bridgeId];
    const srcAssembly = sceneAssemblies[bridge.srcIndex];
    const dstAssembly = sceneAssemblies[bridge.dstIndex];

    if (!pair?.captured || !srcAssembly || !dstAssembly) {
      hideAll();
      group.visible = false;
      return;
    }

    const bridgeEnvelope =
      smoothstep(0.0, 0.08, localT) * (1.0 - smoothstep(0.92, 1.0, localT));

    if (bridgeEnvelope <= 0.002) {
      hideAll();
      group.visible = false;
      return;
    }

    group.visible = true;

    const activeShards = getActiveShardCount(qualityTier, isMobile);
    const activeStreaks = getActiveStreakCount(qualityTier, isMobile);

    for (let i = 0; i < BRIDGE_COUNT; i++) {
      const isActive = i === bridgeId;
      bridgePairs[i].shardMesh.visible = isActive;
      bridgePairs[i].streakMesh.visible = isActive;
    }

    pair.shardMesh.count = activeShards;
    pair.streakMesh.count = activeStreaks;

    // Live local-to-world matrix lock (zero allocations, zero stale positions)
    srcAssembly.group.updateWorldMatrix(true, false);
    dstAssembly.group.updateWorldMatrix(true, false);
    const srcWorldMat = srcAssembly.group.matrixWorld;
    const dstWorldMat = dstAssembly.group.matrixWorld;
    sharedUniforms.uSrcMatrix.value.copy(srcWorldMat);
    sharedUniforms.uSrcNormalMat.value.getNormalMatrix(srcWorldMat);
    sharedUniforms.uDstMatrix.value.copy(dstWorldMat);
    sharedUniforms.uDstNormalMat.value.getNormalMatrix(dstWorldMat);

    scratchSrcWorld.copy(pair.srcCenterLocal).applyMatrix4(srcWorldMat);
    scratchDstWorld.copy(pair.dstCenterLocal).applyMatrix4(dstWorldMat);
    sharedUniforms.uPivotCenter.value
      .addVectors(scratchSrcWorld, scratchDstWorld)
      .multiplyScalar(0.5);
    scratchBlendedCenter.lerpVectors(scratchSrcWorld, scratchDstWorld, localT);

    scratchFlowAxis.set(
      bridge.flowAxis[0],
      bridge.flowAxis[1],
      bridge.flowAxis[2]
    );
    if (scratchFlowAxis.lengthSq() > 1e-6) {
      scratchFlowAxis.normalize();
    } else {
      scratchFlowAxis.set(0, 1, 0);
    }

    sharedUniforms.uFlowAxis.value.copy(scratchFlowAxis);
    sharedUniforms.uMorphT.value = localT;
    sharedUniforms.uBridgeActive.value = bridgeEnvelope;
    sharedUniforms.uTime.value = elapsedTime;
    sharedUniforms.uTorsion.value = bridge.torsion;
    sharedUniforms.uRadialBurst.value = bridge.radialBurst;
    sharedUniforms.uCurlAmp.value = isMobile ? 0.36 : 0.46;
    sharedUniforms.uPointer.value.set(pointer.smoothX, pointer.smoothY);
    sharedUniforms.uShardScale.value = isMobile ? 1.7 : 1.6;

    // Dark studio pedestal caustic field (strictly hidden for Horizon's mirror pool)
    const showPedestal = p <= HORIZON_POOL_CUTOFF_P;
    pedestalMesh.visible = showPedestal;
    if (showPedestal) {
      const horizonFade = 1.0 - smoothstep(HORIZON_POOL_CUTOFF_P - 0.045, HORIZON_POOL_CUTOFF_P, p);
      pedestalMesh.position.set(
        scratchBlendedCenter.x,
        scratchBlendedCenter.y - 2.3,
        scratchBlendedCenter.z
      );
      pedestalMat.uniforms.uAlpha.value = Math.min(0.22, bridgeEnvelope * horizonFade * 0.22);
      pedestalMat.uniforms.uMorphT.value = localT;
      pedestalMat.uniforms.uTime.value = elapsedTime;
    }

    // Precision segmented vernier meridian arc perpendicular to flowAxis
    vernierMesh.visible = true;
    const avgSpan = 0.5 * (pair.srcSpan + pair.dstSpan);
    const arcRadius = Math.max(1.35, Math.min(3.15, avgSpan * (0.68 + 0.10 * Math.sin(localT * Math.PI))));
    vernierMesh.position.copy(scratchBlendedCenter);
    vernierMesh.scale.setScalar(arcRadius);
    scratchAxisQuat.setFromUnitVectors(scratchZAxis, scratchFlowAxis);
    scratchSpinQuat.setFromAxisAngle(scratchZAxis, elapsedTime * 0.12 + localT * Math.PI * 0.5);
    vernierMesh.quaternion.multiplyQuaternions(scratchAxisQuat, scratchSpinQuat);
    vernierMat.uniforms.uAlpha.value = Math.min(0.26, bridgeEnvelope * 0.26);
    vernierMat.uniforms.uMorphT.value = localT;
    vernierMat.uniforms.uTime.value = elapsedTime;
  }

  function dispose(): void {
    for (let i = 0; i < BRIDGE_COUNT; i++) {
      const pair = bridgePairs[i];
      pair.shardGeo.dispose();
      pair.streakGeo.dispose();
      pair.shardMesh.dispose();
      pair.streakMesh.dispose();
    }
    baseShardGeo.dispose();
    baseStreakGeo.dispose();
    shardMaterial.dispose();
    streakMaterial.dispose();
    pedestalGeo.dispose();
    pedestalMat.dispose();
    vernierGeo.dispose();
    vernierMat.dispose();
  }

  return {
    group,
    captureKeyframes,
    captureKeyframeSteps,
    update,
    setQualityTier,
    dispose,
  };
}
