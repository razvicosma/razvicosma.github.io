import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createMorphDissolveUniforms, patchMaterialsWithDissolve } from '../shaders/morphDissolve';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const ENTRY_START = 0.595;
const UNFOLD_START = 0.608;
const HOLD_START = 0.656;
const HOLD_END = 0.706;
const EXIT_END = 0.768;
const VISIBLE_MIN = 0.592;
const VISIBLE_MAX = 0.772;

const _ambientEnterColor = new THREE.Color('#120F24');
const _ambientExitColor = new THREE.Color('#0B0B19');

const VIA_COUNT = 64;
const CONDUIT_COUNT = 16;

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

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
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
  if (insideOctagon(x, z, 2.26, 0.38)) return 0.210;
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
 * Deterministic Point Quadtree subdivision used for both the architectural spatial grid
 * and the 64 precision via / compute pillar placements.
 */
function buildPointQuadtree(boundsHalf: number, maxDepth: number): {
  root: QuadNode;
  leaves: QuadNode[];
} {
  const seedPoints: Vec2[] = [];

  // Golden-angle + architectural 8-sector distribution outside central die cap
  const sectorAngles = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI, Math.PI * 1.25, Math.PI * 1.5, Math.PI * 1.75];
  for (let i = 0; i < sectorAngles.length; i++) {
    const a = sectorAngles[i];
    const radii = [1.38, 1.85, 2.38, 2.82];
    for (let j = 0; j < radii.length; j++) {
      const r = radii[j];
      const jitter = ((i * 7 + j * 13) % 5 - 2) * 0.04;
      seedPoints.push({
        x: Math.cos(a + jitter) * r,
        z: Math.sin(a + jitter) * r,
      });
    }
  }

  // Secondary micro-clusters in the 4 diagonal compute quadrants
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
    // Skip lines cutting directly underneath the raised smoked-glass die cap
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
      // Split crosshairs
      addSegment(node.cx - h, node.cz, node.cx + h, node.cz);
      addSegment(node.cx, node.cz - h, node.cx, node.cz + h);
      for (const child of node.children) {
        traverse(child);
      }
    } else if (insideOctagon(node.cx, node.cz, 2.95, 0.36)) {
      // Subtle leaf perimeter accent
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
    // Keep outside central die cap (|x| < 1.08 && |z| < 1.08) and inside outer wafer
    if (Math.abs(x) < 1.08 && Math.abs(z) < 1.08) return;
    if (!insideOctagon(x, z, 2.86, 0.36)) return;
    const key = `${Math.round(x * 10)}_${Math.round(z * 10)}`;
    if (seen.has(key)) return;
    seen.add(key);

    const radial = Math.hypot(x, z);
    const isComputePillar = radial < 2.05 && weight > 0.5;
    const angle = Math.atan2(z, x) + Math.PI;
    const phase = angle / (Math.PI * 2);
    // Snap SMD packages to clean 45-degree wafer/die axes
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

  // First pass: quadtree leaf centers with active points
  for (const leaf of leaves) {
    if (leaf.points.length > 0) {
      pushCandidate(leaf.cx, leaf.cz, 1.0);
    }
  }

  // Second pass: remaining quadtree leaf centers
  for (const leaf of leaves) {
    pushCandidate(leaf.cx, leaf.cz, 0.6);
  }

  // Third pass: architectural oct-ring precision via terminals to guarantee >= 64
  for (let ring = 0; ring < 3 && candidates.length < VIA_COUNT; ring++) {
    const r = 1.45 + ring * 0.58;
    const count = 24;
    for (let i = 0; i < count && candidates.length < VIA_COUNT; i++) {
      const angle = (i / count) * Math.PI * 2 + ring * 0.13;
      pushCandidate(Math.cos(angle) * r, Math.sin(angle) * r, ring === 0 ? 0.8 : 0.4);
    }
  }

  // Sort deterministically by radial distance then angle, take exact 64
  candidates.sort((a, b) => {
    const da = Math.hypot(a.x, a.z);
    const db = Math.hypot(b.x, b.z);
    if (Math.abs(da - db) > 0.02) return da - db;
    return Math.atan2(a.z, a.x) - Math.atan2(b.z, b.x);
  });

  return candidates.slice(0, VIA_COUNT);
}

/**
 * Generates 16 orthogonal + 45-degree chamfered CatmullRomCurve3 pathways across the wafer tiers.
 */
function buildConduitPathways(): THREE.CatmullRomCurve3[] {
  const curves: THREE.CatmullRomCurve3[] = [];
  const maxConduitRadius = 2.72;

  // 4 cardinal directions, each carrying 4 sculpted lanes (outer pair + inner pair)
  const laneOffsets = [-0.26, -0.10, 0.10, 0.26];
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
      // Outer pair fans out to +/-1.22; inner pair flanks outside the |x| <= 0.655 I/O pocket
      const spread = isOuter ? 0.88 : 0.62;
      const outerReach = isOuter ? 2.42 : 2.44;

      // Orthogonal exit from die interposer -> 45 deg chamfer across mid terrace -> outer wafer via
      const pts: THREE.Vector3[] = [
        rotPoint(u * 0.85, 0.315, 0.72),
        rotPoint(u * 0.92, 0.315, 1.06),
        rotPoint(u + sign * 0.12, 0.232, 1.32),
        rotPoint(u + sign * spread * 0.58, 0.222, 1.62),
        rotPoint(u + sign * spread * (isOuter ? 1.0 : 0.92), 0.222, 1.96),
        rotPoint(u + sign * spread * 1.04, 0.120, 2.24),
        rotPoint(u + sign * spread * 1.08, 0.112, outerReach),
      ];

      curves.push(new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.2));
    }
  }

  return curves;
}

const CONDUIT_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aDirection;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vPhase = aPhase;
    vDirection = aDirection;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CONDUIT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulseBoost;

  varying vec2 vUv;
  varying float vPhase;
  varying float vDirection;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float ndotv = clamp(abs(dot(normalize(vNormalView), viewDir)), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0), 2.2);

    // Base smoked-obsidian glass optical fiber body
    vec3 baseColor = vec3(0.086, 0.075, 0.165);
    vec3 amethystRim = vec3(0.431, 0.337, 0.812);
    vec3 irisGlow = vec3(0.608, 0.529, 0.961);
    vec3 violetPeak = vec3(0.769, 0.710, 0.992); // #C4B5FD
    vec3 softPeak = vec3(0.867, 0.839, 0.996);   // #DDD6FE

    // Travel coordinate driven smoothly by scroll progress + subtle ambient time drift
    float scrollTravel = (uProgress - 0.610) * 14.5;
    float timeDrift = uTime * 0.26;
    float travel = (scrollTravel + timeDrift) * vDirection + vPhase;

    // Primary high-speed signal packet
    float packetCoord1 = fract(vUv.x * 2.0 - travel);
    float dist1 = min(packetCoord1, 1.0 - packetCoord1);
    float packet1 = exp(-dist1 * dist1 * 72.0);

    // Secondary harmonic packet for distributed routing rhythm
    float packetCoord2 = fract(vUv.x * 3.0 - travel * 1.35 + 0.37);
    float dist2 = min(packetCoord2, 1.0 - packetCoord2);
    float packet2 = exp(-dist2 * dist2 * 110.0) * 0.65;

    float pulse = clamp(packet1 + packet2, 0.0, 1.15) * uPulseBoost;

    // Subtle endpoint attenuation so conduits seat cleanly into interposer & vias
    float endFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

    vec3 body = baseColor + amethystRim * (0.28 + fresnel * 0.50);
    vec3 signal = mix(irisGlow, violetPeak, smoothstep(0.35, 0.95, packet1));
    vec3 peakTint = mix(violetPeak, softPeak, 0.45);
    vec3 color = mix(body, signal, clamp(pulse * 0.72, 0.0, 0.88));
    color = mix(color, peakTint, clamp(pow(max(packet1, 0.0), 2.2) * 0.55 * uPulseBoost, 0.0, 0.65));

    float alpha = (0.72 + pulse * 0.28 + fresnel * 0.18) * endFade * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;

export function createSiliconCircuitAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'SiliconCircuitAssembly';
  group.visible = false;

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
  const conduitGroup = new THREE.Group();

  group.add(waferGroup, terraceGroup, dieClusterGroup, capGroup, gridGroup, conduitGroup);

  // ---------------------------------------------------------------------------
  // 1. Terraced Obsidian Wafer Base (Multi-stepped ExtrudeGeometry w/ cutouts)
  // ---------------------------------------------------------------------------
  const outerWaferShape = createOctagonShape(3.15, 0.36);
  // Four rectilinear chamfered architectural cutouts in outer wafer perimeter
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

  // Smoked amethyst architectural perimeter inlay trim ring (cleanly inset inside terrace flat top)
  const trimShape = createOctagonShape(2.18, 0.38);
  const trimHole = createOctagonShape(2.11, 0.38);
  trimShape.holes.push(trimHole);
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
  // 2. Raised Processor Die & Smoked-Glass Cap (VHDL MMX SIMD + Microservices)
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
  dieClusterGroup.add(interposerMesh);

  // 4 Symmetric SIMD / Microservice Execution Die Tiles + Chamfered Metallic Step Trim
  const subDieShape = createChamferedRectPath(0, 0, 0.27, 0.27, 0.06);
  const subDieOuter = new THREE.Shape(subDieShape.getPoints());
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

  const subDieTrimOuter = new THREE.Shape(createChamferedRectPath(0, 0, 0.235, 0.235, 0.05).getPoints());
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
      emissiveIntensity: 0.16,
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
      emissiveIntensity: 0.14,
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
    const dieTrimMesh = new THREE.Mesh(subDieTrimGeo, dieStepTrimMaterial);
    dieTrimMesh.position.set(dx, 0.396, dz);
    dieClusterGroup.add(dieMesh, dieTrimMesh);
  }

  // Central MMX Vector Router Core + Chamfered Metallic Step Trim
  const coreShape = createOctagonShape(0.24, 0.35);
  const coreGeo = registerGeo(
    new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.10,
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
      emissiveIntensity: 0.28,
    }),
  );
  const coreMesh = new THREE.Mesh(coreGeo, coreAccentMaterial);
  coreMesh.position.y = 0.295;
  const coreTrimMesh = new THREE.Mesh(coreTrimGeo, dieStepTrimMaterial);
  coreTrimMesh.position.y = 0.411;
  dieClusterGroup.add(coreMesh, coreTrimMesh);

  // Smoked-Glass Architectural Cap + Metallic Retaining Bezel (non-intersecting inner collar)
  const glassCapShape = createOctagonShape(0.935, 0.35);
  const glassCapGeo = registerGeo(
    new THREE.ExtrudeGeometry(glassCapShape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 2,
    }),
  );
  glassCapGeo.rotateX(-Math.PI / 2);

  const smokedGlassMaterial = registerMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1c1738,
      metalness: 0.12,
      roughness: 0.09,
      reflectivity: 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    }),
  );

  const glassCapMesh = new THREE.Mesh(glassCapGeo, smokedGlassMaterial);
  glassCapMesh.position.y = 0.455;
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
  // 3. 64 Instanced Precision SMD Packages & Point-Quadtree Spatial Grid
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
  gridGroup.add(quadGridLines);

  const smdSpecs = select64SmdLocations(quadtreeLeaves);
  // Low-profile architectural SMD resistor/capacitor body seated flush at y = 0
  const smdBodyGeo = registerGeo(new THREE.BoxGeometry(0.072, 0.026, 0.044));
  smdBodyGeo.translate(0, 0.013, 0);

  // Brushed titanium solder end-cap bands extending cleanly beyond ceramic ends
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
  const tempColor = new THREE.Color();

  for (let i = 0; i < smdSpecs.length; i++) {
    const spec = smdSpecs[i];
    if (spec.isComputePillar) {
      tempColor.copy(colorCeramicSlate).lerp(colorCeramicAmethyst, (i % 5) * 0.2);
    } else {
      tempColor.copy(colorCeramicDark).lerp(colorCeramicSlate, (i % 4) * 0.22);
    }
    smdBodyInstancedMesh.setColorAt(i, tempColor);
  }
  if (smdBodyInstancedMesh.instanceColor) {
    smdBodyInstancedMesh.instanceColor.needsUpdate = true;
  }
  terraceGroup.add(smdBodyInstancedMesh, smdCapInstancedMesh);

  // ---------------------------------------------------------------------------
  // 4. 16 Sculpted Optical Bus Conduits (Custom GLSL Pulse Shader)
  // ---------------------------------------------------------------------------
  const conduitCurves = buildConduitPathways();
  const conduitShaderMaterial = registerMat(
    new THREE.ShaderMaterial({
      vertexShader: CONDUIT_VERTEX_SHADER,
      fragmentShader: CONDUIT_FRAGMENT_SHADER,
      uniforms: {
        uProgress: { value: UNFOLD_START },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulseBoost: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
    }),
  );

  const conduitCount = Math.min(CONDUIT_COUNT, conduitCurves.length);
  const viaPadGeo = registerGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 12));
  viaPadGeo.translate(0, 0.006, 0);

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

  const viaPadInstancedMesh = new THREE.InstancedMesh(viaPadGeo, viaPadMaterial, conduitCount);
  const padDummy = new THREE.Object3D();
  const conduitPartGeos: THREE.BufferGeometry[] = [];

  for (let i = 0; i < conduitCount; i++) {
    const isPrimary = i % 4 === 1 || i % 4 === 2;
    const radius = isPrimary ? 0.022 : 0.015;
    const curve = conduitCurves[i];
    const tubeGeo = new THREE.TubeGeometry(curve, 28, radius, 6, false);

    const vertCount = tubeGeo.getAttribute('position').count;
    const phase = (i / CONDUIT_COUNT) * 1.7 + (i % 2) * 0.35;
    const direction = i % 2 === 0 ? 1.0 : -1.0;

    const phaseAttr = new Float32Array(vertCount).fill(phase);
    const dirAttr = new Float32Array(vertCount).fill(direction);
    tubeGeo.setAttribute('aPhase', new THREE.BufferAttribute(phaseAttr, 1));
    tubeGeo.setAttribute('aDirection', new THREE.BufferAttribute(dirAttr, 1));
    conduitPartGeos.push(tubeGeo);

    const endPt = curve.getPoint(1);
    padDummy.position.set(endPt.x, sampleWaferSurfaceY(endPt.x, endPt.z) - 0.001, endPt.z);
    padDummy.rotation.set(0, 0, 0);
    padDummy.scale.set(1, 1, 1);
    padDummy.updateMatrix();
    viaPadInstancedMesh.setMatrixAt(i, padDummy.matrix);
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

  // Reusable helper objects & cached state (zero per-frame allocations)
  const dummyObj = new THREE.Object3D();
  let lastDieReveal = -1;

  const solidMaterials: {
    mat: THREE.MeshStandardMaterial;
    baseEmissive: number;
    baseColor: THREE.Color;
    baseEnvMapIntensity: number;
  }[] = [
    { mat: waferMaterial, baseEmissive: 0.25 },
    { mat: subChassisMaterial, baseEmissive: 0.0 },
    { mat: trimMaterial, baseEmissive: 0.38 },
    { mat: interposerMaterial, baseEmissive: 0.0 },
    { mat: subDieMaterial, baseEmissive: 0.16 },
    { mat: dieStepTrimMaterial, baseEmissive: 0.14 },
    { mat: coreAccentMaterial, baseEmissive: 0.28 },
    { mat: capBezelMaterial, baseEmissive: 0.16 },
    { mat: smdBodyMaterial, baseEmissive: 0.16 },
    { mat: smdCapMaterial, baseEmissive: 0.1 },
    { mat: viaPadMaterial, baseEmissive: 0.14 },
  ].map((entry) => {
    entry.mat.transparent = false;
    entry.mat.depthWrite = true;
    return {
      ...entry,
      baseColor: entry.mat.color.clone(),
      baseEnvMapIntensity: entry.mat.envMapIntensity,
    };
  });

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 1,
    span: 2.4,
    noiseScale: 1.7,
    edgeWidth: 0.095,
  });
  patchMaterialsWithDissolve(
    solidMaterials.map((s) => s.mat),
    dissolveUniforms,
    'silicon-v1',
  );

  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const inRange = progress >= VISIBLE_MIN && progress <= VISIBLE_MAX;
    if (!inRange) {
      group.visible = false;
      return;
    }

    // Choreography phases:
    // 0.595-0.656: progressive assembly reveal & unfold from flattened Chronometer Ring plane
    // 0.656-0.706: architectural hover & sweep as pulses illuminate pathways
    // 0.706-0.768: flatten into wide plinth & dim as Gallery Column ascends through center
    const enterFade = smootherstep(ENTRY_START, 0.640, progress);
    const dieReveal = smoothstep(UNFOLD_START, HOLD_START, progress);
    const unfoldT = smootherstep(UNFOLD_START, HOLD_START, progress);
    const sweepT = clamp01((progress - HOLD_START) / (HOLD_END - HOLD_START));
    const exitT = smootherstep(HOLD_END, EXIT_END, progress);

    const visibilityFactor = enterFade * (1.0 - exitT);
    const isVisible = visibilityFactor > 0.002;
    group.visible = isVisible;
    if (!isVisible) return;

    // Overall scale & responsive placement (desktop copy-anchor clearance vs mobile upper band)
    // Entry morphs smoothly without dot-pop; exit flattens into an anisotropic plinth while color-lerping into obsidian fog
    const baseScale = isMobile ? 0.52 : 0.78;
    const entryScale = lerp(0.62, 1.0, enterFade);
    const unfoldRadial = lerp(0.84, 1.0, unfoldT);
    const baseUniformScale = baseScale * entryScale * unfoldRadial;
    const scaleX = baseUniformScale * lerp(1.0, 1.14, exitT);
    const scaleY = baseUniformScale * lerp(1.0, 0.12, exitT);
    const scaleZ = baseUniformScale * lerp(1.0, 1.14, exitT);
    group.scale.set(scaleX, scaleY, scaleZ);

    const enterPosX = isMobile ? 0.0 : lerp(0.42, 0.86, unfoldT);
    const enterPosY = isMobile ? lerp(0.64, 0.56, unfoldT) : lerp(0.18, 0.42, unfoldT);
    const enterPosZ = lerp(-0.20, 0.0, enterFade);
    const hoverY = Math.sin(time * 0.55) * 0.035 * unfoldT * (1.0 - exitT);
    const exitPosY = isMobile ? -0.45 : -0.65;

    group.position.set(
      lerp(enterPosX, 0.0, exitT),
      lerp(enterPosY, exitPosY, exitT) + hoverY,
      lerp(enterPosZ, 0.0, exitT),
    );

    // Architectural axonometric tilt & slow sweep rotation + pointer responsiveness
    const pointerX = pointer.active ? pointer.smoothX : pointer.smoothX * 0.45;
    const pointerY = pointer.active ? pointer.smoothY : pointer.smoothY * 0.45;

    const pitchUnfold = lerp(0.08, 0.40, unfoldT);
    const pitchExit = lerp(pitchUnfold, 0.10, exitT);
    group.rotation.x = pitchExit + pointerY * 0.09;

    const baseSweepYaw = lerp(-0.34, 0.44, sweepT) + Math.sin(time * 0.22) * 0.04;
    group.rotation.y = baseSweepYaw + pointerX * 0.14;
    group.rotation.z = lerp(0.04, 0.0, unfoldT) - pointerX * 0.03;

    // Staggered tier unfolding driven smoothly across 0.608-0.656
    const waferUnfold = smoothstep(UNFOLD_START, 0.642, progress);
    const terraceUnfold = smoothstep(UNFOLD_START, 0.648, progress);
    const dieUnfold = dieReveal;
    const capUnfold = dieReveal;

    waferGroup.scale.y = lerp(0.18, 1.0, waferUnfold);
    terraceGroup.scale.y = lerp(0.15, 1.0, terraceUnfold);
    terraceGroup.position.y = lerp(-0.06, 0.0, terraceUnfold);

    dieClusterGroup.scale.y = lerp(0.22, 1.0, dieUnfold);
    dieClusterGroup.position.y = lerp(-0.12, 0.0, dieUnfold);

    capGroup.position.y = lerp(0.24, 0.0, capUnfold) + Math.sin(time * 0.9) * 0.008 * capUnfold;
    capGroup.scale.setScalar(lerp(0.88, 1.0, capUnfold));

    gridGroup.scale.setScalar(lerp(0.85, 1.0, terraceUnfold));
    conduitGroup.scale.y = lerp(0.25, 1.0, dieReveal);

    // Update 64 Instanced Architectural SMD Packages & Brushed Titanium End-Caps only when dieReveal changes
    if (Math.abs(dieReveal - lastDieReveal) > 1e-4) {
      lastDieReveal = dieReveal;
      for (let i = 0; i < smdSpecs.length; i++) {
        const spec = smdSpecs[i];
        const smdStart = (i / VIA_COUNT) * 0.35;
        const smdUnfold = smoothstep(smdStart, 1.0, dieReveal);
        const s = spec.scale;
        const sy = s * Math.max(0.05, smdUnfold);

        dummyObj.position.set(spec.x, spec.baseY, spec.z);
        dummyObj.rotation.set(0, spec.rotationY, 0);
        dummyObj.scale.set(s, sy, s);
        dummyObj.updateMatrix();
        smdBodyInstancedMesh.setMatrixAt(i, dummyObj.matrix);
        smdCapInstancedMesh.setMatrixAt(i, dummyObj.matrix);
      }
      smdBodyInstancedMesh.instanceMatrix.needsUpdate = true;
      smdCapInstancedMesh.instanceMatrix.needsUpdate = true;
    }

    // Update Material Dimming, Visibility Gating & Emissive Energy
    const traceAlpha = visibilityFactor * dieReveal;
    conduitGroup.visible = traceAlpha > 0.002;
    if (conduitGroup.visible) {
      const pulseBoost = lerp(0.65, 1.12, smoothstep(0.620, 0.665, progress)) * (1.0 - exitT * 0.85);
      conduitShaderMaterial.uniforms.uProgress.value = progress;
      conduitShaderMaterial.uniforms.uTime.value = time;
      conduitShaderMaterial.uniforms.uOpacity.value = traceAlpha;
      conduitShaderMaterial.uniforms.uPulseBoost.value = pulseBoost;
    }

    const gridOpacity = 0.25 * visibilityFactor * terraceUnfold;
    gridGroup.visible = gridOpacity > 0.002;
    if (gridGroup.visible) {
      quadGridMaterial.opacity = gridOpacity;
    }

    const glassOpacity = 0.62 * visibilityFactor * capUnfold;
    glassCapMesh.visible = glassOpacity > 0.002;
    if (glassCapMesh.visible) {
      smokedGlassMaterial.opacity = glassOpacity;
    }

    const pulseMod = visibilityFactor * (0.85 + 0.15 * Math.sin(time * 1.4));
    for (const entry of solidMaterials) {
      entry.mat.color.copy(_ambientEnterColor).lerp(entry.baseColor, enterFade);
      if (exitT > 0) {
        entry.mat.color.lerp(_ambientExitColor, exitT);
      }
      entry.mat.envMapIntensity = entry.baseEnvMapIntensity * visibilityFactor;
      if (entry.baseEmissive > 0) {
        entry.mat.emissiveIntensity = entry.baseEmissive * pulseMod;
      }
    }

    if (progress < 0.68) {
      dissolveUniforms.uMorphMode.value = 1;
      dissolveUniforms.uMorphAmount.value = 1.0 - enterFade;
    } else {
      dissolveUniforms.uMorphMode.value = 2;
      dissolveUniforms.uMorphAmount.value = exitT;
    }
    dissolveUniforms.uMorphCenter.value.copy(group.position);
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
