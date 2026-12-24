import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  applyMorphDissolve,
  createMorphDissolveUniforms,
  patchMaterialsWithDissolve,
} from '../shaders/morphDissolve';
import {
  clamp01,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  MORPH_BRIDGES,
  MORPH_FIELD_GLSL,
  smootherstep,
  smoothstep,
} from '../shaders/morphField';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

// Ch. 05 Systems (0.495-0.620) aligned with MORPH_BRIDGES[2] entry & MORPH_BRIDGES[3] exit
const ENTRY_BRIDGE = MORPH_BRIDGES[2]; // 0.470 -> 0.525 (modeB = 1: radial out)
const EXIT_BRIDGE = MORPH_BRIDGES[3]; // 0.595 -> 0.650 (modeA = 2: radial inward)

const UNFOLD_START = 0.478;
const UNFOLD_END = 0.520; // Settled before ENTRY_BRIDGE.dstP (0.521)
const HOLD_START = 0.512;
const HOLD_END = 0.598;
const VISIBLE_MIN = 0.465;
const VISIBLE_MAX = 0.655;

const VIA_COUNT = 64;
const CONDUIT_COUNT = 16;
const BRIDGE_CONDUIT_COUNT = 8;
const GULL_PIN_COUNT = 96;
const QUAD_NODE_COUNT = 32;

const _nodeBaseColor = new THREE.Color(0x282342);
const _nodeActiveColor = new THREE.Color(0x9b87f5);
const _nodePeakColor = new THREE.Color(0xddd6fe);
const _nodeTempColor = new THREE.Color();

interface Vec2 {
  x: number;
  z: number;
}

interface QuadNode {
  cx: number;
  cz: number;
  half: number;
  depth: number;
  points: Vec2[];
  children: QuadNode[] | null;
}

interface SmdInstanceSpec {
  x: number;
  z: number;
  baseY: number;
  scale: number;
  rotationY: number;
  phase: number;
  isComputePillar: boolean;
}

interface GullPinSpec {
  x: number;
  y: number;
  z: number;
  rotationY: number;
  scale: number;
  phase: number;
}

interface QuadNodeSpec {
  x: number;
  y: number;
  z: number;
  scale: number;
  phase: number;
  radialNorm: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Creates a chamfered octagonal 2D shape centered at the origin.
 */
function createOctagonShape(radius: number, chamferRatio = 0.36): THREE.Shape {
  const shape = new THREE.Shape();
  const c = radius * (1 - chamferRatio);
  const r = radius;

  shape.moveTo(-c, -r);
  shape.lineTo(c, -r);
  shape.lineTo(r, -c);
  shape.lineTo(r, c);
  shape.lineTo(c, r);
  shape.lineTo(-c, r);
  shape.lineTo(-r, c);
  shape.lineTo(-r, -c);
  shape.closePath();

  return shape;
}

/**
 * Creates a chamfered rectangular architectural cutout path for ExtrudeGeometry holes.
 */
function createChamferedRectPath(
  cx: number,
  cz: number,
  halfW: number,
  halfH: number,
  chamfer: number,
): THREE.Path {
  const path = new THREE.Path();
  const k = Math.min(chamfer, halfW * 0.45, halfH * 0.45);

  path.moveTo(cx - halfW + k, cz - halfH);
  path.lineTo(cx + halfW - k, cz - halfH);
  path.lineTo(cx + halfW, cz - halfH + k);
  path.lineTo(cx + halfW, cz + halfH - k);
  path.lineTo(cx + halfW - k, cz + halfH);
  path.lineTo(cx - halfW + k, cz + halfH);
  path.lineTo(cx - halfW, cz + halfH - k);
  path.lineTo(cx - halfW, cz - halfH + k);
  path.closePath();

  return path;
}

/**
 * Computes the wafer terrace surface height at world-local (x, z).
 */
function sampleWaferSurfaceY(x: number, z: number): number {
  if (insideOctagon(x, z, 1.26, 0.34)) return 0.302;
  if (insideOctagon(x, z, 2.26, 0.38)) return 0.21;
  return 0.095;
}

function insideOctagon(x: number, z: number, radius: number, chamferRatio = 0.36): boolean {
  const ax = Math.abs(x);
  const az = Math.abs(z);
  if (ax > radius || az > radius) return false;
  const limit = radius * (2 - chamferRatio);
  return ax + az <= limit;
}

/**
 * Precision stepped gull-wing FPGA / SIMD lead pin geometry extending along +X, foot bottom at y = 0.
 */
function createGullWingPinGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.028, 0.030);
  shape.lineTo(0.002, 0.030);
  shape.lineTo(0.016, 0.018);
  shape.lineTo(0.030, 0.002);
  shape.lineTo(0.088, 0.000);
  shape.lineTo(0.090, 0.012);
  shape.lineTo(0.042, 0.013);
  shape.lineTo(0.026, 0.030);
  shape.lineTo(0.010, 0.044);
  shape.lineTo(-0.028, 0.044);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.002,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.translate(0, 0, -0.011);
  return geo;
}

/**
 * Generates 96 precision gull-wing package pin transforms:
 * - 48 pins spanning the 4 outer wafer I/O cutout bays (12 per bay)
 * - 48 micro-pins ringing the central interposer perimeter (12 per side)
 */
function buildGullPinSpecs(): GullPinSpec[] {
  const specs: GullPinSpec[] = [];
  const perSide = 12;

  // 4 outer wafer I/O cutout bays centered at (±2.48, 0) and (0, ±2.48)
  // Each cutout spans ±0.52 cleanly along its long axis
  const baySides: {
    axisX: number;
    axisZ: number;
    normalX: number;
    normalZ: number;
    dist: number;
    rotY: number;
  }[] = [
    { axisX: 1, axisZ: 0, normalX: 0, normalZ: 1, dist: 2.34, rotY: -Math.PI * 0.5 },
    { axisX: 1, axisZ: 0, normalX: 0, normalZ: -1, dist: 2.34, rotY: Math.PI * 0.5 },
    { axisX: 0, axisZ: 1, normalX: 1, normalZ: 0, dist: 2.34, rotY: 0 },
    { axisX: 0, axisZ: 1, normalX: -1, normalZ: 0, dist: 2.34, rotY: Math.PI },
  ];

  for (let s = 0; s < baySides.length; s++) {
    const side = baySides[s];
    for (let i = 0; i < perSide; i++) {
      const t = (i / (perSide - 1)) * 2 - 1;
      const lateral = t * 0.48;
      specs.push({
        x: side.normalX * side.dist + side.axisX * lateral,
        y: 0.095,
        z: side.normalZ * side.dist + side.axisZ * lateral,
        rotationY: side.rotY,
        scale: 1.0,
        phase: (s * perSide + i) / 48,
      });
    }
  }

  // 48 interposer perimeter micro-pins (12 per cardinal straight edge of the octagon)
  // interposer octagon radius = 1.24, chamferRatio = 0.34 -> straight half-span = 0.8184
  const interposerSides: {
    axisX: number;
    axisZ: number;
    normalX: number;
    normalZ: number;
    dist: number;
    rotY: number;
  }[] = [
    { axisX: 1, axisZ: 0, normalX: 0, normalZ: 1, dist: 1.24, rotY: -Math.PI * 0.5 },
    { axisX: 1, axisZ: 0, normalX: 0, normalZ: -1, dist: 1.24, rotY: Math.PI * 0.5 },
    { axisX: 0, axisZ: 1, normalX: 1, normalZ: 0, dist: 1.24, rotY: 0 },
    { axisX: 0, axisZ: 1, normalX: -1, normalZ: 0, dist: 1.24, rotY: Math.PI },
  ];

  for (let s = 0; s < interposerSides.length; s++) {
    const side = interposerSides[s];
    for (let i = 0; i < perSide; i++) {
      const t = (i / (perSide - 1)) * 2 - 1;
      const lateral = t * 0.68;
      specs.push({
        x: side.normalX * side.dist + side.axisX * lateral,
        y: 0.21,
        z: side.normalZ * side.dist + side.axisZ * lateral,
        rotationY: side.rotY,
        scale: 0.78,
        phase: (s * perSide + i) / 48,
      });
    }
  }

  return specs.slice(0, GULL_PIN_COUNT);
}

/**
 * Deterministic Point Quadtree subdivision used for both the architectural spatial grid,
 * 64 precision SMD placements, and 32 leaf anchor nodes.
 */
function buildPointQuadtree(boundsHalf: number, maxDepth: number): {
  root: QuadNode;
  leaves: QuadNode[];
} {
  const seedPoints: Vec2[] = [];

  const sectorAngles = [
    0,
    Math.PI * 0.25,
    Math.PI * 0.5,
    Math.PI * 0.75,
    Math.PI,
    Math.PI * 1.25,
    Math.PI * 1.5,
    Math.PI * 1.75,
  ];
  for (let i = 0; i < sectorAngles.length; i++) {
    const a = sectorAngles[i];
    const radii = [1.38, 1.85, 2.38, 2.82];
    for (let j = 0; j < radii.length; j++) {
      const r = radii[j];
      const jitter = (((i * 7 + j * 13) % 5) - 2) * 0.04;
      seedPoints.push({
        x: Math.cos(a + jitter) * r,
        z: Math.sin(a + jitter) * r,
      });
    }
  }

  const diagSigns: [number, number][] = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  for (const [sx, sz] of diagSigns) {
    seedPoints.push({ x: sx * 1.48, z: sz * 1.12 });
    seedPoints.push({ x: sx * 1.12, z: sz * 1.48 });
    seedPoints.push({ x: sx * 1.92, z: sz * 1.62 });
    seedPoints.push({ x: sx * 1.62, z: sz * 1.92 });
    seedPoints.push({ x: sx * 2.25, z: sz * 0.68 });
    seedPoints.push({ x: sx * 0.68, z: sz * 2.25 });
  }

  function createNode(cx: number, cz: number, half: number, depth: number, pts: Vec2[]): QuadNode {
    const node: QuadNode = {
      cx,
      cz,
      half,
      depth,
      points: pts,
      children: null,
    };

    const distCenter = Math.hypot(cx, cz);
    const shouldSubdivide =
      depth < maxDepth &&
      (pts.length > 1 || (depth < 2 && distCenter < 2.6)) &&
      insideOctagon(cx, cz, boundsHalf * 1.08, 0.34);

    if (shouldSubdivide) {
      const childHalf = half * 0.5;
      const offsets: [number, number][] = [
        [-childHalf, -childHalf],
        [childHalf, -childHalf],
        [-childHalf, childHalf],
        [childHalf, childHalf],
      ];
      node.children = offsets.map(([ox, oz]) => {
        const ncx = cx + ox;
        const ncz = cz + oz;
        const childPts = pts.filter(
          (p) =>
            p.x >= ncx - childHalf &&
            p.x < ncx + childHalf &&
            p.z >= ncz - childHalf &&
            p.z < ncz + childHalf,
        );
        return createNode(ncx, ncz, childHalf, depth + 1, childPts);
      });
    }

    return node;
  }

  const root = createNode(0, 0, boundsHalf, 0, seedPoints);
  const leaves: QuadNode[] = [];

  function collectLeaves(node: QuadNode): void {
    if (!node.children) {
      leaves.push(node);
      return;
    }
    for (const child of node.children) {
      collectLeaves(child);
    }
  }
  collectLeaves(root);

  return { root, leaves };
}

function buildQuadtreeGridGeometry(root: QuadNode): THREE.BufferGeometry {
  const vertices: number[] = [];

  function addSegment(x1: number, z1: number, x2: number, z2: number): void {
    if (!insideOctagon(x1, z1, 3.05, 0.36) || !insideOctagon(x2, z2, 3.05, 0.36)) {
      return;
    }
    const midX = (x1 + x2) * 0.5;
    const midZ = (z1 + z2) * 0.5;
    if (Math.abs(midX) < 0.88 && Math.abs(midZ) < 0.88) {
      return;
    }
    const y1 = sampleWaferSurfaceY(x1, z1) + 0.016;
    const y2 = sampleWaferSurfaceY(x2, z2) + 0.016;
    vertices.push(x1, y1, z1, x2, y2, z2);
  }

  function traverse(node: QuadNode): void {
    if (node.children) {
      const h = node.half;
      addSegment(node.cx - h, node.cz, node.cx + h, node.cz);
      addSegment(node.cx, node.cz - h, node.cx, node.cz + h);
      for (const child of node.children) {
        traverse(child);
      }
    } else if (insideOctagon(node.cx, node.cz, 2.95, 0.36)) {
      const h = node.half;
      addSegment(node.cx - h, node.cz - h, node.cx + h, node.cz - h);
      addSegment(node.cx + h, node.cz - h, node.cx + h, node.cz + h);
    }
  }

  traverse(root);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function select64SmdLocations(leaves: QuadNode[]): SmdInstanceSpec[] {
  const candidates: SmdInstanceSpec[] = [];
  const seen = new Set<string>();

  const pushCandidate = (x: number, z: number, weight: number): void => {
    if (Math.abs(x) < 1.08 && Math.abs(z) < 1.08) return;
    if (!insideOctagon(x, z, 2.86, 0.36)) return;
    const key = `${Math.round(x * 10)}_${Math.round(z * 10)}`;
    if (seen.has(key)) return;
    seen.add(key);

    const radial = Math.hypot(x, z);
    const isComputePillar = radial < 2.05 && weight > 0.5;
    const angle = Math.atan2(z, x) + Math.PI;
    const phase = angle / (Math.PI * 2);
    const rotationY = Math.round(phase * 8) * (Math.PI * 0.25);

    candidates.push({
      x,
      z,
      baseY: sampleWaferSurfaceY(x, z) - 0.001,
      scale: isComputePillar ? 1.08 : 0.94,
      rotationY,
      phase,
      isComputePillar,
    });
  };

  for (const leaf of leaves) {
    if (leaf.points.length > 0) {
      pushCandidate(leaf.cx, leaf.cz, 1.0);
    }
  }
  for (const leaf of leaves) {
    pushCandidate(leaf.cx, leaf.cz, 0.6);
  }

  for (let ring = 0; ring < 3 && candidates.length < VIA_COUNT; ring++) {
    const r = 1.45 + ring * 0.58;
    const count = 24;
    for (let i = 0; i < count && candidates.length < VIA_COUNT; i++) {
      const angle = (i / count) * Math.PI * 2 + ring * 0.13;
      pushCandidate(Math.cos(angle) * r, Math.sin(angle) * r, ring === 0 ? 0.8 : 0.4);
    }
  }

  candidates.sort((a, b) => {
    const da = Math.hypot(a.x, a.z);
    const db = Math.hypot(b.x, b.z);
    if (Math.abs(da - db) > 0.02) return da - db;
    return Math.atan2(a.z, a.x) - Math.atan2(b.z, b.x);
  });

  return candidates.slice(0, VIA_COUNT);
}

/**
 * Selects 32 deterministic quadtree spatial leaf anchor nodes offset cleanly from the SMD grid.
 */
function select32QuadNodeLocations(leaves: QuadNode[]): QuadNodeSpec[] {
  const specs: QuadNodeSpec[] = [];
  const seen = new Set<string>();

  const pushNode = (x: number, z: number, scale: number): void => {
    if (Math.abs(x) < 1.18 && Math.abs(z) < 1.18) return;
    if (!insideOctagon(x, z, 2.88, 0.36)) return;
    // Skip the 4 corner aperture cutouts at (±1.22, ±1.22)
    if (Math.abs(Math.abs(x) - 1.22) < 0.28 && Math.abs(Math.abs(z) - 1.22) < 0.28) return;
    const key = `${Math.round(x * 6)}_${Math.round(z * 6)}`;
    if (seen.has(key)) return;
    seen.add(key);

    const radial = Math.hypot(x, z);
    const angle = Math.atan2(z, x) + Math.PI;
    specs.push({
      x,
      y: sampleWaferSurfaceY(x, z) + 0.001,
      z,
      scale,
      phase: angle / (Math.PI * 2),
      radialNorm: clamp01((radial - 1.25) / 1.7),
    });
  };

  for (const leaf of leaves) {
    if (specs.length >= QUAD_NODE_COUNT) break;
    // Place at leaf quadrant corner intersection to complement SMD centers
    const cornerX = leaf.cx + leaf.half * 0.52;
    const cornerZ = leaf.cz - leaf.half * 0.52;
    pushNode(cornerX, cornerZ, leaf.depth >= 3 ? 0.92 : 1.08);
  }

  for (let ring = 0; ring < 2 && specs.length < QUAD_NODE_COUNT; ring++) {
    const r = ring === 0 ? 1.72 : 2.52;
    const count = 16;
    for (let i = 0; i < count && specs.length < QUAD_NODE_COUNT; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.2 + Math.PI / 16;
      pushNode(Math.cos(a) * r, Math.sin(a) * r, ring === 0 ? 1.0 : 0.88);
    }
  }

  specs.sort((a, b) => a.phase - b.phase);
  return specs.slice(0, QUAD_NODE_COUNT);
}

/**
 * Generates 16 orthogonal + 45-degree chamfered lower-layer CatmullRomCurve3 pathways.
 */
function buildConduitPathways(): THREE.CatmullRomCurve3[] {
  const curves: THREE.CatmullRomCurve3[] = [];
  const maxConduitRadius = 2.72;

  const laneOffsets = [-0.26, -0.1, 0.1, 0.26];
  const rotations = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];

  for (let q = 0; q < 4; q++) {
    const theta = rotations[q];
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    const rotPoint = (lx: number, ly: number, lz: number): THREE.Vector3 => {
      const r = Math.hypot(lx, lz);
      let cx = lx;
      let cz = lz;
      if (r > maxConduitRadius) {
        const s = maxConduitRadius / r;
        cx *= s;
        cz *= s;
      }
      return new THREE.Vector3(cx * cosT - cz * sinT, ly, cx * sinT + cz * cosT);
    };

    for (let l = 0; l < laneOffsets.length; l++) {
      const u = laneOffsets[l];
      const sign = u >= 0 ? 1 : -1;
      const isOuter = Math.abs(u) > 0.18;
      const spread = isOuter ? 0.88 : 0.62;
      const outerReach = isOuter ? 2.42 : 2.44;

      const pts: THREE.Vector3[] = [
        rotPoint(u * 0.85, 0.315, 0.72),
        rotPoint(u * 0.92, 0.315, 1.06),
        rotPoint(u + sign * 0.12, 0.232, 1.32),
        rotPoint(u + sign * spread * 0.58, 0.222, 1.62),
        rotPoint(u + sign * spread * (isOuter ? 1.0 : 0.92), 0.222, 1.96),
        rotPoint(u + sign * spread * 1.04, 0.12, 2.24),
        rotPoint(u + sign * spread * 1.08, 0.112, outerReach),
      ];

      curves.push(new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.2));
    }
  }

  return curves;
}

/**
 * Generates 8 elevated upper-layer micro-bridge conduits (y = 0.34..0.44)
 * arcing gracefully in twin pairs across the 4 corner apertures at (±1.22, ±1.22).
 */
function buildBridgeConduitPathways(): THREE.CatmullRomCurve3[] {
  const curves: THREE.CatmullRomCurve3[] = [];
  const corners: [number, number][] = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ];
  const pairOffsets = [-0.075, 0.075];

  for (const [sx, sz] of corners) {
    // Unit tangent perpendicular to the radial corner diagonal
    const invSqrt2 = Math.SQRT1_2;
    const px = -sz * invSqrt2;
    const pz = sx * invSqrt2;

    for (const off of pairOffsets) {
      const ox = px * off;
      const oz = pz * off;
      const pts: THREE.Vector3[] = [
        new THREE.Vector3(sx * 0.93 + ox, 0.34, sz * 0.93 + oz),
        new THREE.Vector3(sx * 1.06 + ox, 0.405, sz * 1.06 + oz),
        new THREE.Vector3(sx * 1.22 + ox, 0.44, sz * 1.22 + oz),
        new THREE.Vector3(sx * 1.38 + ox, 0.405, sz * 1.38 + oz),
        new THREE.Vector3(sx * 1.54 + ox, 0.34, sz * 1.54 + oz),
      ];
      curves.push(new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.35));
    }
  }

  return curves;
}

const CONDUIT_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aDirection;
  attribute float aLayer;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying float vLayer;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vPhase = aPhase;
    vDirection = aDirection;
    vLayer = aLayer;

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPos = -mvPosition.xyz;
    vec3 rawNv = normalMatrix * normal;
    float nvLen = length(rawNv);
    vNormalView = nvLen > 0.0001 ? rawNv / nvLen : vec3(0.0, 1.0, 0.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CONDUIT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulseBoost;

  // Synchronized world-space morph dissolve uniforms
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying float vLayer;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vMorphWorldPos;

  ${MORPH_FIELD_GLSL}

  void main() {
    // Exact synchronized fracture cutoff shared with all solid wafer meshes
    float morphCliff = 0.0;
    if (uMorphAmount > 0.001) {
      if (uMorphAmount >= 0.999) discard;
      float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
      float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
      float mThreshold = mix(-0.26, 1.26, uMorphAmount);
      float mDiff = mField + mN * 0.24 - mThreshold;
      if (mDiff < 0.0) discard;
      morphCliff = 1.0 - smoothstep(0.0, max(uMorphEdgeWidth, 0.001), mDiff);
    }

    vec3 safeView = length(vViewPos) > 0.0001 ? normalize(vViewPos) : vec3(0.0, 0.0, 1.0);
    vec3 safeNorm = length(vNormalView) > 0.0001 ? normalize(vNormalView) : vec3(0.0, 1.0, 0.0);
    float ndotv = clamp(abs(dot(safeNorm, safeView)), 0.0, 1.0);
    float oneMinusNdotV = 1.0 - ndotv;
    float fresnel = oneMinusNdotV * oneMinusNdotV;

    // Muted bronze-amethyst / copper-violet optical fiber body
    vec3 copperVioletBody = vec3(0.48, 0.35, 0.46) * (0.42 + vLayer * 0.14);
    vec3 darkSheath = vec3(0.11, 0.085, 0.16);
    vec3 irisGlow = vec3(0.608, 0.529, 0.961);   // #9B87F5
    vec3 softPeak = vec3(0.867, 0.839, 0.996);   // #DDD6FE

    // Smooth scroll travel anchored to Ch.05 plateau + gentle time flow
    float layerSpeed = mix(1.0, 1.38, vLayer);
    float scrollTravel = (uProgress - 0.512) * 14.0 * layerSpeed;
    float timeDrift = uTime * (0.28 + vLayer * 0.12);
    float travel = (scrollTravel + timeDrift) * vDirection + vPhase;

    // Primary high-speed signal packet
    float packetCoord1 = fract(vUv.x * (2.0 + vLayer * 0.5) - travel);
    float dist1 = min(packetCoord1, 1.0 - packetCoord1);
    float packet1 = exp(-dist1 * dist1 * 76.0);

    // Secondary harmonic packet
    float packetCoord2 = fract(vUv.x * 3.0 - travel * 1.35 + 0.37);
    float dist2 = min(packetCoord2, 1.0 - packetCoord2);
    float packet2 = exp(-dist2 * dist2 * 112.0) * 0.62;

    float pulse = clamp(packet1 + packet2, 0.0, 1.18) * uPulseBoost;
    float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

    vec3 body = mix(darkSheath, copperVioletBody, 0.48 + fresnel * 0.52);
    vec3 packetTint = mix(irisGlow, softPeak, smoothstep(0.30, 0.94, packet1));
    vec3 color = mix(body, packetTint, clamp(pulse * 0.82, 0.0, 0.92));
    float packetPeak = packet1 * packet1;
    color = mix(color, softPeak, clamp(packetPeak * 0.58 * uPulseBoost, 0.0, 0.70));

    // Add glowing morph cliff energy right along the fracture frontier
    if (morphCliff > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliff * morphCliff) * (morphCliff * 2.4);
    }

    float alpha = (0.76 + pulse * 0.24 + fresnel * 0.16) * endFade * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;

export function createSiliconCircuitAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'SiliconCircuitAssembly';
  // Keep visible initially for GPU pre-warm shader compilation
  group.visible = true;

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const registerGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const registerMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };

  // Sub-groups for staggered unfolding choreography
  const waferGroup = new THREE.Group();
  const terraceGroup = new THREE.Group();
  const dieClusterGroup = new THREE.Group();
  const capGroup = new THREE.Group();
  const gridGroup = new THREE.Group();
  gridGroup.userData.skipMorphSample = true;
  gridGroup.userData.skipSurfaceSample = true;
  const conduitGroup = new THREE.Group();

  group.add(waferGroup, terraceGroup, dieClusterGroup, capGroup, gridGroup, conduitGroup);

  // Shared world-space morph dissolve uniforms for all meshes & conduits
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: ENTRY_BRIDGE.modeB,
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.04,
    direction: -1.0,
  });

  // ---------------------------------------------------------------------------
  // 1. Terraced Obsidian Wafer Base (Multi-stepped ExtrudeGeometry w/ cutouts)
  // ---------------------------------------------------------------------------
  const outerWaferShape = createOctagonShape(3.15, 0.36);
  outerWaferShape.holes.push(
    createChamferedRectPath(0, 2.48, 0.62, 0.16, 0.06),
    createChamferedRectPath(0, -2.48, 0.62, 0.16, 0.06),
    createChamferedRectPath(2.48, 0, 0.16, 0.62, 0.06),
    createChamferedRectPath(-2.48, 0, 0.16, 0.62, 0.06),
  );

  const outerWaferGeo = registerGeo(
    new THREE.ExtrudeGeometry(outerWaferShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 2,
      curveSegments: 1,
    }),
  );
  outerWaferGeo.rotateX(-Math.PI / 2);

  const waferMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x151526,
      metalness: 0.88,
      roughness: 0.38,
      bumpMap: textures.circuitBump,
      bumpScale: 0.012,
      emissive: new THREE.Color(0x141128),
      emissiveIntensity: 0.25,
    }),
  );

  const outerWaferMesh = new THREE.Mesh(outerWaferGeo, waferMaterial);
  outerWaferMesh.position.y = -0.06;
  waferGroup.add(outerWaferMesh);

  // Lower obsidian chassis apron for architectural depth
  const subChassisShape = createOctagonShape(3.26, 0.36);
  const subChassisGeo = registerGeo(
    new THREE.ExtrudeGeometry(subChassisShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    }),
  );
  subChassisGeo.rotateX(-Math.PI / 2);

  const subChassisMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x07070d,
      metalness: 0.9,
      roughness: 0.36,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.35, 0.35),
    }),
  );
  const subChassisMesh = new THREE.Mesh(subChassisGeo, subChassisMaterial);
  subChassisMesh.position.y = -0.16;
  waferGroup.add(subChassisMesh);

  // Mid-tier chamfered wafer terrace with architectural corner apertures
  const midTerraceShape = createOctagonShape(2.24, 0.38);
  midTerraceShape.holes.push(
    createChamferedRectPath(1.22, 1.22, 0.22, 0.22, 0.06),
    createChamferedRectPath(-1.22, 1.22, 0.22, 0.22, 0.06),
    createChamferedRectPath(-1.22, -1.22, 0.22, 0.22, 0.06),
    createChamferedRectPath(1.22, -1.22, 0.22, 0.22, 0.06),
  );

  const midTerraceGeo = registerGeo(
    new THREE.ExtrudeGeometry(midTerraceShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
    }),
  );
  midTerraceGeo.rotateX(-Math.PI / 2);

  const midTerraceMesh = new THREE.Mesh(midTerraceGeo, waferMaterial);
  midTerraceMesh.position.y = 0.095;
  terraceGroup.add(midTerraceMesh);

  // Smoked amethyst architectural perimeter inlay trim ring
  const trimShape = createOctagonShape(2.18, 0.38);
  trimShape.holes.push(createOctagonShape(2.11, 0.38));
  const trimGeo = registerGeo(
    new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.02,
      bevelEnabled: false,
    }),
  );
  trimGeo.rotateX(-Math.PI / 2);

  const trimMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x6e56cf,
      metalness: 0.72,
      roughness: 0.42,
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.38,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  const trimMesh = new THREE.Mesh(trimGeo, trimMaterial);
  trimMesh.position.y = 0.205;
  terraceGroup.add(trimMesh);

  // ---------------------------------------------------------------------------
  // 2. Raised Processor Die & Fresnel Crystalline Die-Cap
  // ---------------------------------------------------------------------------
  const interposerShape = createOctagonShape(1.24, 0.34);
  const interposerGeo = registerGeo(
    new THREE.ExtrudeGeometry(interposerShape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.022,
      bevelSegments: 2,
    }),
  );
  interposerGeo.rotateX(-Math.PI / 2);

  const interposerMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x111226,
      metalness: 0.88,
      roughness: 0.42,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.22, 0.22),
      bumpMap: textures.circuitBump,
      bumpScale: 0.01,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    }),
  );
  const interposerMesh = new THREE.Mesh(interposerGeo, interposerMaterial);
  interposerMesh.position.y = 0.17;
  interposerMesh.userData.morphSampleWeight = 1.8;
  dieClusterGroup.add(interposerMesh);

  // 4 Symmetric SIMD / Microservice Execution Die Tiles + Chamfered Metallic Step Trim
  const subDieOuter = new THREE.Shape(createChamferedRectPath(0, 0, 0.27, 0.27, 0.06).getPoints());
  const subDieGeo = registerGeo(
    new THREE.ExtrudeGeometry(subDieOuter, {
      depth: 0.085,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 2,
    }),
  );
  subDieGeo.rotateX(-Math.PI / 2);

  const subDieTrimOuter = new THREE.Shape(
    createChamferedRectPath(0, 0, 0.235, 0.235, 0.05).getPoints(),
  );
  subDieTrimOuter.holes.push(createChamferedRectPath(0, 0, 0.175, 0.175, 0.036));
  const subDieTrimGeo = registerGeo(
    new THREE.ExtrudeGeometry(subDieTrimOuter, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
    }),
  );
  subDieTrimGeo.rotateX(-Math.PI / 2);

  const subDieMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x1d1c34,
      metalness: 0.78,
      roughness: 0.22,
      envMapIntensity: 1.65,
      bumpMap: textures.circuitBump,
      bumpScale: 0.014,
      emissive: new THREE.Color(0x5240a8),
      emissiveIntensity: 0.22,
    }),
  );

  const dieStepTrimMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xa6a2c2,
      metalness: 0.92,
      roughness: 0.22,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.18,
    }),
  );

  const dieOffsets: [number, number][] = [
    [-0.36, -0.36],
    [0.36, -0.36],
    [-0.36, 0.36],
    [0.36, 0.36],
  ];
  for (const [dx, dz] of dieOffsets) {
    const dieMesh = new THREE.Mesh(subDieGeo, subDieMaterial);
    dieMesh.position.set(dx, 0.295, dz);
    dieMesh.userData.morphSampleWeight = 1.8;
    const dieTrimMesh = new THREE.Mesh(subDieTrimGeo, dieStepTrimMaterial);
    dieTrimMesh.position.set(dx, 0.396, dz);
    dieTrimMesh.userData.morphSampleWeight = 1.8;
    dieClusterGroup.add(dieMesh, dieTrimMesh);
  }

  // Central MMX Vector Router Core + Chamfered Metallic Step Trim
  const coreShape = createOctagonShape(0.24, 0.35);
  const coreGeo = registerGeo(
    new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 2,
    }),
  );
  coreGeo.rotateX(-Math.PI / 2);

  const coreTrimShape = createOctagonShape(0.205, 0.35);
  coreTrimShape.holes.push(createOctagonShape(0.135, 0.35));
  const coreTrimGeo = registerGeo(
    new THREE.ExtrudeGeometry(coreTrimShape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
    }),
  );
  coreTrimGeo.rotateX(-Math.PI / 2);

  const coreAccentMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x242242,
      metalness: 0.82,
      roughness: 0.24,
      bumpMap: textures.circuitBump,
      bumpScale: 0.016,
      emissive: new THREE.Color(0x7d6ae0),
      emissiveIntensity: 0.34,
    }),
  );
  const coreMesh = new THREE.Mesh(coreGeo, coreAccentMaterial);
  coreMesh.position.y = 0.295;
  coreMesh.userData.morphSampleWeight = 1.8;
  const coreTrimMesh = new THREE.Mesh(coreTrimGeo, dieStepTrimMaterial);
  coreTrimMesh.position.y = 0.411;
  coreTrimMesh.userData.morphSampleWeight = 1.8;
  dieClusterGroup.add(coreMesh, coreTrimMesh);

  // Fresnel Crystalline Die-Cap (stepped bevelSegments: 3 crown, NO transmission)
  const glassCapShape = createOctagonShape(0.935, 0.35);
  const glassCapGeo = registerGeo(
    new THREE.ExtrudeGeometry(glassCapShape, {
      depth: 0.056,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.024,
      bevelSegments: 3,
    }),
  );
  glassCapGeo.rotateX(-Math.PI / 2);

  const smokedGlassMaterial = registerMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x16132b,
      metalness: 0.08,
      roughness: 0.07,
      reflectivity: 0.94,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.65,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
    }),
  );

  const glassCapMesh = new THREE.Mesh(glassCapGeo, smokedGlassMaterial);
  glassCapMesh.position.y = 0.455;
  glassCapMesh.renderOrder = 2;
  capGroup.add(glassCapMesh);

  const capBezelOuter = createOctagonShape(1.03, 0.35);
  capBezelOuter.holes.push(createOctagonShape(0.965, 0.35));
  const capBezelGeo = registerGeo(
    new THREE.ExtrudeGeometry(capBezelOuter, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 1,
    }),
  );
  capBezelGeo.rotateX(-Math.PI / 2);

  const capBezelMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b355c,
      metalness: 0.86,
      roughness: 0.42,
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.16,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  const capBezelMesh = new THREE.Mesh(capBezelGeo, capBezelMaterial);
  capBezelMesh.position.y = 0.45;
  capGroup.add(capBezelMesh);

  // ---------------------------------------------------------------------------
  // 3. 96 Instanced Gull-Wing FPGA / SIMD Metallic Package Pins
  // ---------------------------------------------------------------------------
  const gullPinSpecs = buildGullPinSpecs();
  const gullPinGeo = registerGeo(createGullWingPinGeometry());
  const gullPinMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xb2aecb,
      metalness: 0.94,
      roughness: 0.22,
      envMapIntensity: 1.55,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.24, 0.24),
      emissive: new THREE.Color(0x4b3f7a),
      emissiveIntensity: 0.08,
    }),
  );
  const gullPinInstancedMesh = new THREE.InstancedMesh(gullPinGeo, gullPinMaterial, GULL_PIN_COUNT);
  gullPinInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  gullPinInstancedMesh.userData.morphSampleWeight = 1.8;
  dieClusterGroup.add(gullPinInstancedMesh);

  // ---------------------------------------------------------------------------
  // 4. 64 Instanced SMD Packages, 32 Quadtree Spatial Nodes & Spatial Grid
  // ---------------------------------------------------------------------------
  const { root: quadtreeRoot, leaves: quadtreeLeaves } = buildPointQuadtree(3.05, 4);
  const quadGridGeo = registerGeo(buildQuadtreeGridGeometry(quadtreeRoot));
  const quadGridMaterial = registerMat(
    new THREE.LineBasicMaterial({
      color: 0x6e56cf,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    }),
  );
  const quadGridLines = new THREE.LineSegments(quadGridGeo, quadGridMaterial);
  quadGridLines.userData.skipMorphSample = true;
  quadGridLines.userData.skipSurfaceSample = true;
  gridGroup.add(quadGridLines);

  const smdSpecs = select64SmdLocations(quadtreeLeaves);
  const smdBodyGeo = registerGeo(new THREE.BoxGeometry(0.072, 0.026, 0.044));
  smdBodyGeo.translate(0, 0.013, 0);

  const smdCapGeo = registerGeo(new THREE.BoxGeometry(0.082, 0.022, 0.036));
  smdCapGeo.translate(0, 0.011, 0);

  const smdBodyMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.26,
      roughness: 0.42,
      emissive: new THREE.Color(0x28214a),
      emissiveIntensity: 0.16,
    }),
  );

  const smdCapMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xb4b0c9,
      metalness: 0.92,
      roughness: 0.24,
      normalMap: textures.brushedNormal,
      roughnessMap: textures.brushedRoughness,
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.1,
    }),
  );

  const smdBodyInstancedMesh = new THREE.InstancedMesh(smdBodyGeo, smdBodyMaterial, VIA_COUNT);
  smdBodyInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const smdCapInstancedMesh = new THREE.InstancedMesh(smdCapGeo, smdCapMaterial, VIA_COUNT);
  smdCapInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const colorCeramicDark = new THREE.Color(0x1b1a2a);
  const colorCeramicSlate = new THREE.Color(0x28253d);
  const colorCeramicAmethyst = new THREE.Color(0x362f58);

  for (let i = 0; i < smdSpecs.length; i++) {
    const spec = smdSpecs[i];
    if (spec.isComputePillar) {
      _nodeTempColor.copy(colorCeramicSlate).lerp(colorCeramicAmethyst, (i % 5) * 0.2);
    } else {
      _nodeTempColor.copy(colorCeramicDark).lerp(colorCeramicSlate, (i % 4) * 0.22);
    }
    smdBodyInstancedMesh.setColorAt(i, _nodeTempColor);
  }
  if (smdBodyInstancedMesh.instanceColor) {
    smdBodyInstancedMesh.instanceColor.needsUpdate = true;
  }
  terraceGroup.add(smdBodyInstancedMesh, smdCapInstancedMesh);

  // 32 Instanced Quadtree Spatial Cell Nodes
  const quadNodeSpecs = select32QuadNodeLocations(quadtreeLeaves);
  const quadNodeShape = createOctagonShape(0.032, 0.36);
  const quadNodeGeo = registerGeo(
    new THREE.ExtrudeGeometry(quadNodeShape, {
      depth: 0.011,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 1,
    }),
  );
  quadNodeGeo.rotateX(-Math.PI / 2);

  const quadNodeMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.62,
      roughness: 0.28,
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.55,
    }),
  );
  const quadNodeInstancedMesh = new THREE.InstancedMesh(
    quadNodeGeo,
    quadNodeMaterial,
    QUAD_NODE_COUNT,
  );
  quadNodeInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const quadDummy = new THREE.Object3D();
  for (let i = 0; i < quadNodeSpecs.length; i++) {
    const spec = quadNodeSpecs[i];
    quadDummy.position.set(spec.x, spec.y, spec.z);
    quadDummy.rotation.set(0, Math.PI * 0.25, 0);
    quadDummy.scale.setScalar(spec.scale);
    quadDummy.updateMatrix();
    quadNodeInstancedMesh.setMatrixAt(i, quadDummy.matrix);
    quadNodeInstancedMesh.setColorAt(i, _nodeBaseColor);
  }
  quadNodeInstancedMesh.instanceMatrix.needsUpdate = true;
  if (quadNodeInstancedMesh.instanceColor) {
    quadNodeInstancedMesh.instanceColor.needsUpdate = true;
  }
  terraceGroup.add(quadNodeInstancedMesh);

  // ---------------------------------------------------------------------------
  // 5. Multi-Layer Copper-Violet Illuminated Bus Traces (16 wafer + 8 bridges)
  // ---------------------------------------------------------------------------
  const conduitCurves = buildConduitPathways();
  const bridgeCurves = buildBridgeConduitPathways();
  const conduitShaderMaterial = registerMat(
    new THREE.ShaderMaterial({
      vertexShader: CONDUIT_VERTEX_SHADER,
      fragmentShader: CONDUIT_FRAGMENT_SHADER,
      uniforms: {
        uProgress: { value: UNFOLD_START },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulseBoost: { value: 1.0 },
        // Synchronized shared morph dissolve uniform references
        uMorphAmount: dissolveUniforms.uMorphAmount,
        uMorphMode: dissolveUniforms.uMorphMode,
        uMorphCenter: dissolveUniforms.uMorphCenter,
        uMorphSpan: dissolveUniforms.uMorphSpan,
        uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
        uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
        uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
        uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
      },
      transparent: true,
      depthWrite: false,
    }),
  );

  const conduitCount = Math.min(CONDUIT_COUNT, conduitCurves.length);
  const bridgeCount = Math.min(BRIDGE_CONDUIT_COUNT, bridgeCurves.length);
  const totalPads = conduitCount + bridgeCount * 2;

  const viaPadGeo = registerGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.014, 12));
  viaPadGeo.translate(0, 0.007, 0);

  const viaPadMaterial = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8b4ce,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.45,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.25, 0.25),
      emissive: new THREE.Color(0x6e56cf),
      emissiveIntensity: 0.14,
    }),
  );

  const viaPadInstancedMesh = new THREE.InstancedMesh(viaPadGeo, viaPadMaterial, totalPads);
  const padDummy = new THREE.Object3D();
  const conduitPartGeos: THREE.BufferGeometry[] = [];
  let padIdx = 0;

  for (let i = 0; i < conduitCount; i++) {
    const isPrimary = i % 4 === 1 || i % 4 === 2;
    const radius = isPrimary ? 0.022 : 0.015;
    const curve = conduitCurves[i];
    const tubeGeo = new THREE.TubeGeometry(curve, 28, radius, 6, false);

    const vertCount = tubeGeo.getAttribute('position').count;
    const phase = (i / CONDUIT_COUNT) * 1.7 + (i % 2) * 0.35;
    const direction = i % 2 === 0 ? 1.0 : -1.0;

    tubeGeo.setAttribute('aPhase', new THREE.BufferAttribute(new Float32Array(vertCount).fill(phase), 1));
    tubeGeo.setAttribute('aDirection', new THREE.BufferAttribute(new Float32Array(vertCount).fill(direction), 1));
    tubeGeo.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(vertCount).fill(0.0), 1));
    conduitPartGeos.push(tubeGeo);

    const endPt = curve.getPoint(1);
    padDummy.position.set(endPt.x, sampleWaferSurfaceY(endPt.x, endPt.z) - 0.001, endPt.z);
    padDummy.rotation.set(0, 0, 0);
    padDummy.scale.set(1, 1, 1);
    padDummy.updateMatrix();
    viaPadInstancedMesh.setMatrixAt(padIdx++, padDummy.matrix);
  }

  for (let i = 0; i < bridgeCount; i++) {
    const curve = bridgeCurves[i];
    const tubeGeo = new THREE.TubeGeometry(curve, 22, 0.016, 6, false);

    const vertCount = tubeGeo.getAttribute('position').count;
    const phase = (i / BRIDGE_CONDUIT_COUNT) * 2.1 + 0.18;
    const direction = i % 2 === 0 ? 1.0 : -1.0;

    tubeGeo.setAttribute('aPhase', new THREE.BufferAttribute(new Float32Array(vertCount).fill(phase), 1));
    tubeGeo.setAttribute('aDirection', new THREE.BufferAttribute(new Float32Array(vertCount).fill(direction), 1));
    tubeGeo.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(vertCount).fill(1.0), 1));
    conduitPartGeos.push(tubeGeo);

    // Metallic riser stanchions seating both ends of each elevated micro-bridge into the terrace
    const startPt = curve.getPoint(0);
    const endPt = curve.getPoint(1);
    for (const pt of [startPt, endPt]) {
      const groundY = sampleWaferSurfaceY(pt.x, pt.z) - 0.002;
      const height = Math.max(0.02, pt.y - groundY);
      padDummy.position.set(pt.x, groundY, pt.z);
      padDummy.rotation.set(0, 0, 0);
      padDummy.scale.set(0.68, height / 0.014, 0.68);
      padDummy.updateMatrix();
      viaPadInstancedMesh.setMatrixAt(padIdx++, padDummy.matrix);
    }
  }

  if (conduitPartGeos.length > 0) {
    const mergedConduitGeo = registerGeo(mergeGeometries(conduitPartGeos, false));
    for (const partGeo of conduitPartGeos) {
      partGeo.dispose();
    }
    const mergedConduitMesh = new THREE.Mesh(mergedConduitGeo, conduitShaderMaterial);
    conduitGroup.add(mergedConduitMesh);
  }
  viaPadInstancedMesh.instanceMatrix.needsUpdate = true;
  waferGroup.add(viaPadInstancedMesh);

  // ---------------------------------------------------------------------------
  // 6. Morph Dissolve Lock + Chained Custom Shaders (NO overwrite conflicts!)
  // ---------------------------------------------------------------------------
  const solidEntries: {
    mat: THREE.MeshStandardMaterial;
    baseEmissive: number;
  }[] = [
    { mat: waferMaterial, baseEmissive: 0.25 },
    { mat: subChassisMaterial, baseEmissive: 0.0 },
    { mat: trimMaterial, baseEmissive: 0.38 },
    { mat: interposerMaterial, baseEmissive: 0.0 },
    { mat: subDieMaterial, baseEmissive: 0.22 },
    { mat: dieStepTrimMaterial, baseEmissive: 0.18 },
    { mat: coreAccentMaterial, baseEmissive: 0.34 },
    { mat: capBezelMaterial, baseEmissive: 0.16 },
    { mat: gullPinMaterial, baseEmissive: 0.08 },
    { mat: smdBodyMaterial, baseEmissive: 0.16 },
    { mat: smdCapMaterial, baseEmissive: 0.1 },
    { mat: quadNodeMaterial, baseEmissive: 0.55 },
    { mat: viaPadMaterial, baseEmissive: 0.14 },
  ];

  for (const entry of solidEntries) {
    entry.mat.transparent = false;
    entry.mat.depthWrite = true;
  }

  // Patch standard solid materials (excluding waferMaterial, which chains morph + radial clock wave)
  const plainSolidMaterials = solidEntries
    .map((s) => s.mat)
    .filter((mat) => mat !== waferMaterial);
  patchMaterialsWithDissolve(plainSolidMaterials, dissolveUniforms, 'silicon-v2');

  // Wafer material: applyMorphDissolve FIRST, then chain subtle radial clock wave inside one callback
  const waferClockUniforms = {
    uClockTime: { value: 0 },
    uClockBoost: { value: 0.85 },
  };
  applyMorphDissolve(waferMaterial, dissolveUniforms, 'silicon-wafer');
  const waferMorphCompile = waferMaterial.onBeforeCompile;
  waferMaterial.customProgramCacheKey = () => 'silicon-wafer-morph-v2';
  waferMaterial.onBeforeCompile = (shader, renderer) => {
    waferMorphCompile.call(waferMaterial, shader, renderer);
    shader.uniforms.uClockTime = waferClockUniforms.uClockTime;
    shader.uniforms.uClockBoost = waferClockUniforms.uClockBoost;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uClockTime;
        uniform float uClockBoost;
        `,
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        float waferR = length(vMorphWorldPos.xz - uMorphCenter.xz);
        float clockWave = sin(waferR * 4.4 - uClockTime * 2.15) * 0.5 + 0.5;
        float clockRing = clockWave * clockWave * clockWave;
        float waferFade = smoothstep(0.65, 1.35, waferR) * (1.0 - smoothstep(2.65, 3.4, waferR));
        totalEmissiveRadiance += mix(vec3(0.431, 0.337, 0.812), vec3(0.608, 0.529, 0.961), clockWave)
          * (clockRing * waferFade * 0.24 * uClockBoost);
        `,
      );
  };
  waferMaterial.needsUpdate = true;

  // Smoked crystalline glass cap: applyMorphDissolve FIRST, then chain Fresnel + etched micro-grid
  const glassCapUniforms = {
    uCapReveal: { value: 1.0 },
  };
  applyMorphDissolve(smokedGlassMaterial, dissolveUniforms, 'silicon-glass');
  const glassMorphCompile = smokedGlassMaterial.onBeforeCompile;
  smokedGlassMaterial.customProgramCacheKey = () => 'silicon-glass-morph-v2';
  smokedGlassMaterial.onBeforeCompile = (shader, renderer) => {
    glassMorphCompile.call(smokedGlassMaterial, shader, renderer);
    shader.uniforms.uCapReveal = glassCapUniforms.uCapReveal;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec3 vCapLocalPos;
        `,
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vCapLocalPos = position;
        `,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uCapReveal;
        varying vec3 vCapLocalPos;
        `,
      )
      .replace(
        '#include <opaque_fragment>',
        /* glsl */ `
        vec3 capSafeN = length(normal) > 0.0001 ? normalize(normal) : vec3(0.0, 1.0, 0.0);
        vec3 capSafeV = length(vViewPosition) > 0.0001 ? normalize(vViewPosition) : vec3(0.0, 0.0, 1.0);
        float capNdotV = clamp(abs(dot(capSafeN, capSafeV)), 0.0, 1.0);
        float capFresnel = pow(max(1.0 - capNdotV, 0.0001), 2.35);
        float capRim = pow(max(1.0 - capNdotV, 0.0001), 4.2);

        // Grazing-angle lithographic micro-grid etching locked to die-cap local coords
        vec2 gCell = abs(fract(vCapLocalPos.xz * 20.0) - 0.5);
        float gLine = smoothstep(0.42, 0.495, max(gCell.x, gCell.y));
        float etchMask = smoothstep(0.16, 0.72, capFresnel) * 0.34 * gLine;

        vec3 capSheen = mix(vec3(0.608, 0.529, 0.961), vec3(0.925, 0.918, 0.957), capRim);
        outgoingLight += capSheen * (capFresnel * 0.48 + capRim * 0.42 + etchMask);
        float baseAlpha = mix(0.26, 0.82, clamp(capFresnel * 1.15 + etchMask * 0.4, 0.0, 1.0));
        diffuseColor.a = clamp((baseAlpha + morphCliffFactor * 0.55) * uCapReveal, 0.0, 1.0);
        #include <opaque_fragment>
        `,
      );
  };
  smokedGlassMaterial.needsUpdate = true;

  // Reusable helper objects & cached state (zero per-frame allocations)
  const dummyObj = new THREE.Object3D();
  let lastDieReveal = -1;

  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const inRange = progress >= VISIBLE_MIN && progress <= VISIBLE_MAX;
    group.visible = inRange;
    if (!inRange) return;

    // Entry Bridge 2 (0.470 -> 0.525): radial out crystallize
    const entryMorphT = clamp01((progress - ENTRY_BRIDGE.pStart) / (ENTRY_BRIDGE.pEnd - ENTRY_BRIDGE.pStart));
    const entryAssemble = computeDissolveAmounts(entryMorphT).assembleB;

    // Exit Bridge 3 (0.595 -> 0.650): radial inward dissolve into OnlyChuds Triad
    const exitMorphT = clamp01((progress - EXIT_BRIDGE.pStart) / (EXIT_BRIDGE.pEnd - EXIT_BRIDGE.pStart));
    const exitDissolve = computeDissolveAmounts(exitMorphT).dissolveA;

    const enterSettle = smootherstep(ENTRY_BRIDGE.pStart, ENTRY_BRIDGE.pEnd, progress);
    const dieReveal = smoothstep(UNFOLD_START, UNFOLD_END, progress);
    const unfoldT = smootherstep(UNFOLD_START, UNFOLD_END, progress);
    const sweepT = clamp01((progress - HOLD_START) / (HOLD_END - HOLD_START));
    const exitEase = smootherstep(EXIT_BRIDGE.pStart, EXIT_BRIDGE.pEnd, progress);

    // Overall scale & responsive placement (keep solid architectural silhouette through morph bridges)
    const narrow = clamp01((1.6 - window.innerWidth / window.innerHeight) / 0.27);
    const baseScale = isMobile ? 0.52 : 0.73 - 0.12 * narrow;
    const entryScale = lerp(0.92, 1.0, enterSettle);
    const exitScale = lerp(1.0, 0.96, exitEase);
    const uniformScale = baseScale * entryScale * exitScale;
    group.scale.setScalar(uniformScale);

    const heroPosX = isMobile ? 0.0 : lerp(0.56, 0.78, unfoldT);
    const heroPosY = isMobile ? lerp(0.62, 0.56, unfoldT) : lerp(0.28, 0.42, unfoldT);
    const heroPosZ = lerp(-0.14, 0.0, enterSettle);
    const hoverY = Math.sin(time * 0.55) * 0.032 * unfoldT * (1.0 - exitEase);

    group.position.set(
      lerp(heroPosX, 0.0, exitEase * 0.35),
      lerp(heroPosY, isMobile ? 0.42 : 0.24, exitEase * 0.55) + hoverY,
      heroPosZ,
    );

    // Pointer parallax damped cleanly across morph bridges
    const parallaxDamp = computeMorphParallaxDamping(progress);
    const pointerGain = (pointer.active ? 1.0 : 0.45) * parallaxDamp;
    const pointerX = pointer.smoothX * pointerGain;
    const pointerY = pointer.smoothY * pointerGain;

    const pitchUnfold = lerp(0.22, 0.40, unfoldT);
    group.rotation.x = lerp(pitchUnfold, 0.30, exitEase) + pointerY * 0.09;

    const baseSweepYaw = lerp(-0.34, 0.44, sweepT) + Math.sin(time * 0.22) * 0.04;
    group.rotation.y = baseSweepYaw + pointerX * 0.14;
    group.rotation.z = lerp(0.03, 0.0, unfoldT) - pointerX * 0.03;

    // Staggered tier unfolding across 0.478-0.520
    const waferUnfold = smoothstep(UNFOLD_START, 0.506, progress);
    const terraceUnfold = smoothstep(UNFOLD_START, 0.514, progress);

    waferGroup.scale.y = lerp(0.55, 1.0, waferUnfold);
    terraceGroup.scale.y = lerp(0.42, 1.0, terraceUnfold);
    terraceGroup.position.y = lerp(-0.04, 0.0, terraceUnfold);

    dieClusterGroup.scale.y = lerp(0.46, 1.0, dieReveal);
    dieClusterGroup.position.y = lerp(-0.08, 0.0, dieReveal);

    capGroup.position.y = lerp(0.18, 0.0, dieReveal) + Math.sin(time * 0.9) * 0.008 * dieReveal;
    capGroup.scale.setScalar(lerp(0.92, 1.0, dieReveal));

    gridGroup.scale.setScalar(lerp(0.9, 1.0, terraceUnfold));
    conduitGroup.scale.y = lerp(0.45, 1.0, dieReveal);

    // Update 64 SMD packages & 96 gull-wing package pins only when dieReveal changes
    if (Math.abs(dieReveal - lastDieReveal) > 1e-4) {
      lastDieReveal = dieReveal;

      for (let i = 0; i < smdSpecs.length; i++) {
        const spec = smdSpecs[i];
        const smdStart = (i / VIA_COUNT) * 0.35;
        const smdUnfold = smoothstep(smdStart, 1.0, dieReveal);
        const s = spec.scale;
        const sy = s * Math.max(0.08, smdUnfold);

        dummyObj.position.set(spec.x, spec.baseY, spec.z);
        dummyObj.rotation.set(0, spec.rotationY, 0);
        dummyObj.scale.set(s, sy, s);
        dummyObj.updateMatrix();
        smdBodyInstancedMesh.setMatrixAt(i, dummyObj.matrix);
        smdCapInstancedMesh.setMatrixAt(i, dummyObj.matrix);
      }
      smdBodyInstancedMesh.instanceMatrix.needsUpdate = true;
      smdCapInstancedMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < gullPinSpecs.length; i++) {
        const pin = gullPinSpecs[i];
        const pinStart = pin.phase * 0.32;
        const pinUnfold = smoothstep(pinStart, 1.0, dieReveal);
        const s = pin.scale;
        const sy = s * Math.max(0.06, pinUnfold);

        dummyObj.position.set(pin.x, pin.y, pin.z);
        dummyObj.rotation.set(0, pin.rotationY, 0);
        dummyObj.scale.set(s, sy, s);
        dummyObj.updateMatrix();
        gullPinInstancedMesh.setMatrixAt(i, dummyObj.matrix);
      }
      gullPinInstancedMesh.instanceMatrix.needsUpdate = true;
    }

    // Harmonic pulse across the 32 quadtree spatial leaf nodes alongside grid sweep
    const nodeSweep = sweepT * 6.283185 + time * 1.15;
    for (let i = 0; i < quadNodeSpecs.length; i++) {
      const node = quadNodeSpecs[i];
      const wave = Math.sin(nodeSweep - node.phase * 6.283185 - node.radialNorm * 2.6) * 0.5 + 0.5;
      const pulse = wave * wave * wave;
      _nodeTempColor.copy(_nodeBaseColor).lerp(_nodeActiveColor, pulse * 0.85);
      if (pulse > 0.72) {
        _nodeTempColor.lerp(_nodePeakColor, (pulse - 0.72) * 2.2);
      }
      quadNodeInstancedMesh.setColorAt(i, _nodeTempColor);
    }
    if (quadNodeInstancedMesh.instanceColor) {
      quadNodeInstancedMesh.instanceColor.needsUpdate = true;
    }

    // Synchronized morph dissolve state across ALL solid meshes, glass cap, & conduits
    if (progress < 0.56) {
      dissolveUniforms.uMorphMode.value = ENTRY_BRIDGE.modeB;
      dissolveUniforms.uMorphAmount.value = 1.0 - entryAssemble;
      dissolveUniforms.uMorphDirection.value = -1.0;
    } else {
      dissolveUniforms.uMorphMode.value = EXIT_BRIDGE.modeA;
      dissolveUniforms.uMorphAmount.value = exitDissolve;
      dissolveUniforms.uMorphDirection.value = 1.0;
    }
    dissolveUniforms.uMorphCenter.value.copy(group.position);

    // Update wafer radial clock wave uniforms (no albedo dimming!)
    waferClockUniforms.uClockTime.value = time;
    waferClockUniforms.uClockBoost.value = 0.75 + 0.35 * Math.sin(sweepT * Math.PI);

    // Illuminated multi-layer conduits stay bright right up to the dissolve cliff
    const pulseBoost = lerp(0.75, 1.18, smoothstep(0.495, 0.535, progress));
    conduitShaderMaterial.uniforms.uProgress.value = progress;
    conduitShaderMaterial.uniforms.uTime.value = time;
    conduitShaderMaterial.uniforms.uOpacity.value = clamp01(dieReveal * 1.1);
    conduitShaderMaterial.uniforms.uPulseBoost.value = pulseBoost;
    conduitGroup.visible = dieReveal > 0.002 && dissolveUniforms.uMorphAmount.value < 0.999;

    // Hairline quadtree grid fades cleanly with bridge visibility so lines never float over void
    const bridgeVis = entryAssemble * (1.0 - exitDissolve);
    const gridOpacity = 0.25 * bridgeVis * terraceUnfold;
    gridGroup.visible = gridOpacity > 0.002;
    if (gridGroup.visible) {
      quadGridMaterial.opacity = gridOpacity;
    }

    // Crystalline glass cap preserves crisp center clarity & Fresnel sheen up to dissolve cliff
    glassCapUniforms.uCapReveal.value = lerp(0.55, 1.0, dieReveal);
    glassCapMesh.visible = dissolveUniforms.uMorphAmount.value < 0.999;

    // Full albedo & full envMapIntensity preserved right up to the dissolve cliff
    const emissiveBreath = 0.9 + 0.14 * Math.sin(time * 1.4);
    for (const entry of solidEntries) {
      if (entry.baseEmissive > 0) {
        entry.mat.emissiveIntensity = entry.baseEmissive * emissiveBreath;
      }
    }
  }

  function dispose(): void {
    for (const geo of geometries) {
      geo.dispose();
    }
    for (const mat of materials) {
      mat.dispose();
    }
    geometries.length = 0;
    materials.length = 0;
  }

  return {
    group,
    update,
    dispose,
  };
}
