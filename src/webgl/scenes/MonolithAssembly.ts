import * as THREE from 'three';
import { CURL_NOISE_GLSL, SIMPLEX_3D_GLSL } from '../shaders/noise';
import {
  createMorphDissolveUniforms,
  patchMaterialsWithDissolve,
} from '../shaders/morphDissolve';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const PARTICLE_COUNT = 2400;
const LAMELLA_COUNT = 18;
const SPARSE_OCT_Z: readonly number[] = [-1.36, -0.768, -0.059, 0.650, 1.36];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/** Deterministic PRNG so particle distribution is identical across reloads. */
function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Assign clean world-unit scaled UVs so brushed maps never squash or smear across bevels. */
function normalizeGeometryUVs(geometry: THREE.BufferGeometry): void {
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  if (!pos || !uv) return;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    uv.setXY(i, (x + z) * 0.25, y * 0.25);
  }
  uv.needsUpdate = true;
}

/**
 * Build a sculpted half-shell profile in the XY plane with proper CCW winding
 * for either the right (+1) or left (-1) side so normals always face outward.
 */
function createShellShape(side: 1 | -1): THREE.Shape {
  // Coordinates defined for the right shell (+X), inner seam near x = 0.03
  const rawPts: ReadonlyArray<[number, number]> = [
    [0.03, -1.78],
    [0.34, -1.78],
    [0.54, -1.56],
    [0.54, -0.96],
    [0.46, -0.82],
    [0.46, -0.46],
    [0.56, -0.32],
    [0.56, 0.34],
    [0.46, 0.48],
    [0.46, 0.84],
    [0.54, 0.98],
    [0.54, 1.54],
    [0.24, 1.78],
    [0.03, 1.78],
    // Inner architectural aperture & stepped mating seam
    [0.03, 0.88],
    [0.18, 0.72],
    [0.18, -0.72],
    [0.03, -0.88],
  ];

  const pts =
    side === 1
      ? rawPts
      : rawPts
          .slice()
          .reverse()
          .map(([x, y]): [number, number] => [-x, y]);

  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  return shape;
}

function createShellGeometry(side: 1 | -1): THREE.ExtrudeGeometry {
  const shape = createShellShape(side);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.085,
    bevelSegments: 2,
    curveSegments: 8,
  });
  // Center along Z and scale Y to ~3.80 units total height including bevels
  geometry.translate(0, 0, -0.23);
  geometry.computeBoundingBox();
  if (geometry.boundingBox) {
    const height = geometry.boundingBox.max.y - geometry.boundingBox.min.y;
    if (height > 0) {
      const targetHeight = 3.8;
      const scaleY = targetHeight / height;
      geometry.scale(1, scaleY, 1);
    }
  }
  normalizeGeometryUVs(geometry);
  return geometry;
}

function createHexCoreGeometry(): THREE.ExtrudeGeometry {
  const radius = 0.36;
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 2.32,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.065,
    bevelSegments: 3,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -1.16);
  geometry.rotateX(Math.PI / 2);
  return geometry;
}

function createSteppedRingGeometry(
  innerR: number,
  outerR: number,
  halfHeight: number,
  hasGroove: boolean
): THREE.LatheGeometry {
  const midR = innerR + (outerR - innerR) * 0.55;
  const bevel = Math.min(0.025, halfHeight * 0.32);

  const profile: THREE.Vector2[] = [
    new THREE.Vector2(innerR + bevel, -halfHeight),
    new THREE.Vector2(midR, -halfHeight),
    new THREE.Vector2(midR, -halfHeight * 0.62),
    new THREE.Vector2(outerR - bevel, -halfHeight * 0.62),
    new THREE.Vector2(outerR, -halfHeight * 0.62 + bevel),
  ];

  const lipOut = outerR + 0.014;
  const lipChamfer = 0.008;

  if (hasGroove) {
    profile.push(
      new THREE.Vector2(outerR, -halfHeight * 0.24),
      new THREE.Vector2(outerR - 0.032, -halfHeight * 0.15),
      new THREE.Vector2(outerR - 0.032, halfHeight * 0.15),
      new THREE.Vector2(outerR, halfHeight * 0.24)
    );
  } else {
    profile.push(
      new THREE.Vector2(outerR, -halfHeight * 0.22),
      new THREE.Vector2(lipOut, -halfHeight * 0.22 + lipChamfer),
      new THREE.Vector2(lipOut, halfHeight * 0.22 - lipChamfer),
      new THREE.Vector2(outerR, halfHeight * 0.22)
    );
  }

  profile.push(
    new THREE.Vector2(outerR, halfHeight * 0.62 - bevel),
    new THREE.Vector2(outerR - bevel, halfHeight * 0.62),
    new THREE.Vector2(midR, halfHeight * 0.62),
    new THREE.Vector2(midR, halfHeight),
    new THREE.Vector2(innerR + bevel, halfHeight),
    new THREE.Vector2(innerR, halfHeight - bevel),
    new THREE.Vector2(innerR, -halfHeight + bevel),
    new THREE.Vector2(innerR + bevel, -halfHeight)
  );

  const geometry = new THREE.LatheGeometry(profile, 40);
  normalizeGeometryUVs(geometry);
  return geometry;
}

function createLamellaGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.2, -0.075);
  shape.lineTo(0.16, -0.075);
  shape.lineTo(0.23, -0.02);
  shape.lineTo(0.23, 0.02);
  shape.lineTo(0.16, 0.075);
  shape.lineTo(-0.2, 0.075);
  shape.lineTo(-0.24, 0.032);
  shape.lineTo(-0.24, -0.032);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.008,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -0.011);
  geometry.rotateX(Math.PI / 2);
  normalizeGeometryUVs(geometry);
  return geometry;
}

interface FacetSource {
  geometry: THREE.BufferGeometry;
  baseMatrix: THREE.Matrix4;
  explodeOffset: THREE.Vector3;
  weight: number;
}

interface SampledTriangle {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  cx: number;
  cy: number;
  cz: number;
  nx: number;
  ny: number;
  nz: number;
  ex: number;
  ey: number;
  ez: number;
  cumArea: number;
}

function buildFacetParticleGeometry(
  sources: FacetSource[],
  count: number
): THREE.BufferGeometry {
  const triangles: SampledTriangle[] = [];
  let totalArea = 0;

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (const src of sources) {
    const pos = src.geometry.attributes.position;
    if (!pos) continue;
    const idx = src.geometry.index;
    const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);

    for (let t = 0; t < triCount; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

      vA.fromBufferAttribute(pos, i0).applyMatrix4(src.baseMatrix);
      vB.fromBufferAttribute(pos, i1).applyMatrix4(src.baseMatrix);
      vC.fromBufferAttribute(pos, i2).applyMatrix4(src.baseMatrix);

      e1.subVectors(vB, vA);
      e2.subVectors(vC, vA);
      normal.crossVectors(e1, e2);
      const area = normal.length() * 0.5 * src.weight;
      if (area <= 1e-7) continue;

      normal.normalize();
      totalArea += area;
      triangles.push({
        ax: vA.x,
        ay: vA.y,
        az: vA.z,
        bx: vB.x,
        by: vB.y,
        bz: vB.z,
        cx: vC.x,
        cy: vC.y,
        cz: vC.z,
        nx: normal.x,
        ny: normal.y,
        nz: normal.z,
        ex: src.explodeOffset.x,
        ey: src.explodeOffset.y,
        ez: src.explodeOffset.z,
        cumArea: totalArea,
      });
    }
  }

  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const explodeOffsets = new Float32Array(count * 3);
  const targets = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);

  const rand = createMulberry32(0x9b87f5);
  const octPoint = new THREE.Vector3();
  const octEntryEuler = new THREE.Euler(0.35, -0.46, 0, 'XYZ');

  for (let i = 0; i < count; i++) {
    const r = rand() * totalArea;
    let lo = 0;
    let hi = triangles.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (triangles[mid].cumArea < r) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    const tri = triangles[lo];

    // Uniform barycentric sampling over the triangle facet
    let u = rand();
    let v = rand();
    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }
    const w = 1 - u - v;

    const i3 = i * 3;
    positions[i3] = w * tri.ax + u * tri.bx + v * tri.cx;
    positions[i3 + 1] = w * tri.ay + u * tri.by + v * tri.cy;
    positions[i3 + 2] = w * tri.az + u * tri.bz + v * tri.cz;

    normals[i3] = tri.nx;
    normals[i3 + 1] = tri.ny;
    normals[i3 + 2] = tri.nz;

    explodeOffsets[i3] = tri.ex;
    explodeOffsets[i3 + 1] = tri.ey;
    explodeOffsets[i3 + 2] = tri.ez;

    // Target coordinates on the 5 incoming sparse OCT slices in Scene 3,
    // pre-rotated by OCT entry tilt (rotX = 0.35, rotY = -0.46) in world-aligned group space
    const sliceIdx = Math.floor(rand() * SPARSE_OCT_Z.length);
    const lz = SPARSE_OCT_Z[sliceIdx];
    const lx = (rand() - 0.5) * 3.9;
    const octU = lx / 4.2 + 0.5;
    const c = octU - 0.5;
    const c2 = c * c;
    const upperBand =
      0.25 + 0.34 * c2 - 0.11 * Math.exp(-c2 / 0.011) + 0.025 * Math.sin(lx * 2.4 + lz * 0.7);
    const du1 = octU - 0.435;
    const du2 = octU - 0.515;
    const du3 = octU - 0.595;
    const drusen =
      0.095 * Math.exp(-(du1 * du1) / 0.0012) +
      0.135 * Math.exp(-(du2 * du2) / 0.0016) +
      0.075 * Math.exp(-(du3 * du3) / 0.0010);
    const lowerBand = -0.24 + 0.28 * c2 + drusen + 0.02 * Math.cos(lx * 2.1 - lz * 0.6);

    const bandPick = rand();
    let rawY: number;
    if (bandPick < 0.42) {
      rawY = upperBand + (rand() + rand() - 1) * 0.07;
    } else if (bandPick < 0.84) {
      rawY = lowerBand + (rand() + rand() - 1) * 0.07;
    } else {
      rawY = lowerBand - 0.08 + rand() * (upperBand - lowerBand + 0.16);
    }
    const ly = Math.max(-0.58, Math.min(0.58, rawY));

    octPoint.set(lx, ly, lz).applyEuler(octEntryEuler);

    targets[i3] = octPoint.x;
    targets[i3 + 1] = octPoint.y;
    targets[i3 + 2] = octPoint.z;

    seeds[i3] = rand();
    seeds[i3 + 1] = rand();
    seeds[i3 + 2] = rand();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('aExplodeOffset', new THREE.BufferAttribute(explodeOffsets, 3));
  geo.setAttribute('aTarget', new THREE.BufferAttribute(targets, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geo.computeBoundingSphere();
  return geo;
}

const DISSOLVE_VERTEX_SHADER = /* glsl */ `
  ${SIMPLEX_3D_GLSL}
  ${CURL_NOISE_GLSL}

  attribute vec3 aNormal;
  attribute vec3 aExplodeOffset;
  attribute vec3 aTarget;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uExplode;
  uniform float uDissolve;
  uniform float uFade;
  uniform float uPixelRatio;
  uniform float uPivotYaw;
  uniform float uPivotPitch;
  uniform float uPivotY;
  uniform vec3 uTargetOffset;
  uniform float uTargetScale;

  varying float vColorMix;
  varying float vAlpha;
  varying float vSpeed;

  vec3 applyPivotRotation(vec3 v, float yaw, float pitch) {
    float cy = cos(yaw);
    float sy = sin(yaw);
    vec3 yRot = vec3(
      v.x * cy + v.z * sy,
      v.y,
      -v.x * sy + v.z * cy
    );
    float cp = cos(pitch);
    float sp = sin(pitch);
    return vec3(
      yRot.x,
      yRot.y * cp - yRot.z * sp,
      yRot.y * sp + yRot.z * cp
    );
  }

  void main() {
    float stagger = aSeed.x * 0.16;
    float localT = clamp((uDissolve - stagger) / 0.84, 0.0, 1.0);
    float easeT = localT * localT * (3.0 - 2.0 * localT);

    vec3 facetPos = applyPivotRotation(position + aExplodeOffset * uExplode, uPivotYaw, uPivotPitch);
    facetPos.y += uPivotY;
    vec3 facetNormal = applyPivotRotation(aNormal, uPivotYaw, uPivotPitch);

    // Tight normal release + divergence-free 3D curl noise fluid filaments into Scene 3
    float arc = sin(easeT * 3.14159265);
    vec3 curl = curlNoise(facetPos * 0.75 + vec3(uTime * 0.25)) * arc * 0.42;

    vec3 releasedPos = facetPos + facetNormal * (0.05 + 0.12 * aSeed.z) * arc + curl;
    vec3 targetPos = uTargetOffset + aTarget * uTargetScale;
    float morphT = smoothstep(0.06, 0.92, easeT);
    vec3 pos = mix(releasedPos, targetPos, morphT);

    // Subtle harmonic drift as particles settle into the OCT volume
    pos.y += sin(uTime * 1.4 + aSeed.x * 12.0) * 0.02 * morphT;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(14.0, 24.0, aSeed.y) * (1.0 + 0.15 * arc);
    float distScale = 1.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(baseSize * distScale * min(uPixelRatio, 1.5), 2.0, 6.2);

    vColorMix = clamp(morphT * 0.82 + aSeed.z * 0.22, 0.0, 1.0);
    float spark = 0.76 + 0.24 * sin(uTime * 2.6 + aSeed.y * 20.0);
    vAlpha = uFade * spark * smoothstep(0.0, 0.18, uDissolve + 0.04);
    vSpeed = arc;
  }
`;

const DISSOLVE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uParticleTex;

  varying float vColorMix;
  varying float vAlpha;
  varying float vSpeed;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    vec3 electricIris = vec3(0.608, 0.529, 0.961);
    vec3 coolMistPearl = vec3(0.925, 0.918, 0.957);
    vec3 color = mix(electricIris, coolMistPearl, vColorMix) + vSpeed * 0.35 * coolMistPearl;

    float alpha = min(sprite.a * vAlpha * 1.15, 1.0);

    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

export function createMonolithAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'MonolithAssembly';

  const pivotGroup = new THREE.Group();
  pivotGroup.name = 'MonolithPivot';
  group.add(pivotGroup);

  const solidGroup = new THREE.Group();
  solidGroup.name = 'MonolithSolids';
  pivotGroup.add(solidGroup);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // 1. Outer Chamfered Obsidian Monolith Shells (left & right split armor)
  const shellGeoRight = createShellGeometry(1);
  const shellGeoLeft = createShellGeometry(-1);
  geometries.push(shellGeoRight, shellGeoLeft);

  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0x26243d,
    emissive: new THREE.Color('#131126'),
    emissiveIntensity: 0.22,
    metalness: 0.74,
    roughness: 0.28,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.20, 0.20),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.6,
    transparent: true,
    opacity: 1,
    depthWrite: true,
  });
  materials.push(shellMaterial);

  const shellRight = new THREE.Mesh(shellGeoRight, shellMaterial);
  shellRight.name = 'MonolithShellRight';
  const shellLeft = new THREE.Mesh(shellGeoLeft, shellMaterial);
  shellLeft.name = 'MonolithShellLeft';
  solidGroup.add(shellLeft, shellRight);

  // 2. Smoked-Amethyst Optical Glass Core + Internal Optical Filament (single-pass translucent PBR)
  const hexCoreGeo = createHexCoreGeometry();
  geometries.push(hexCoreGeo);

  const glassCoreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x513fa0,
    emissive: new THREE.Color('#2a1f58'),
    emissiveIntensity: 0.32,
    roughness: 0.12,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.9,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  materials.push(glassCoreMaterial);

  const glassCore = new THREE.Mesh(hexCoreGeo, glassCoreMaterial);
  glassCore.name = 'OpticalGlassCore';
  glassCore.renderOrder = 2;
  solidGroup.add(glassCore);

  const filamentGeo = new THREE.CylinderGeometry(0.025, 0.025, 2.75, 16);
  geometries.push(filamentGeo);

  const filamentMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9B87F5'),
    emissive: new THREE.Color('#9B87F5'),
    emissiveIntensity: 0.95,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 1,
    depthWrite: true,
  });
  materials.push(filamentMaterial);

  const opticalFilament = new THREE.Mesh(filamentGeo, filamentMaterial);
  opticalFilament.name = 'OpticalCoreFilament';
  opticalFilament.renderOrder = 1;
  glassCore.add(opticalFilament);

  // 3. Precision-Lathed Titanium Calibration Rings (3 pure sculpted concentric rings, shared top/bottom geo)
  const ringTopGeo = createSteppedRingGeometry(0.45, 0.62, 0.11, false);
  const ringMidGeo = createSteppedRingGeometry(0.49, 0.74, 0.15, true);
  geometries.push(ringTopGeo, ringMidGeo);

  const ringMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2b2844'),
    metalness: 0.86,
    roughness: 0.28,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.12, 0.12),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.3,
    transparent: true,
    opacity: 1,
    depthWrite: true,
  });
  materials.push(ringMaterial);

  function buildCalibrationRing(
    name: string,
    geometry: THREE.LatheGeometry,
    baseY: number
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, ringMaterial);
    mesh.name = name;
    mesh.position.y = baseY;
    solidGroup.add(mesh);
    return mesh;
  }

  const ringTop = buildCalibrationRing('CalibrationRingTop', ringTopGeo, 0.76);
  const ringMid = buildCalibrationRing('CalibrationRingMid', ringMidGeo, 0.0);
  const ringBot = buildCalibrationRing('CalibrationRingBottom', ringTopGeo, -0.76);

  // 4. Instanced Signal Lamellae (18 sleek dark-metallic + iris-rimmed optical wafers)
  const lamellaGeo = createLamellaGeometry();
  geometries.push(lamellaGeo);

  const lamellaMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x2b2848,
    metalness: 0.85,
    roughness: 0.18,
    emissive: new THREE.Color('#6E56CF'),
    emissiveIntensity: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.14,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.08, 0.08),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.65,
    transparent: true,
    opacity: 1,
    depthWrite: true,
  });
  materials.push(lamellaMaterial);

  const lamellaeMesh = new THREE.InstancedMesh(lamellaGeo, lamellaMaterial, LAMELLA_COUNT);
  lamellaeMesh.name = 'SignalLamellae';
  lamellaeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  solidGroup.add(lamellaeMesh);

  // Patch solid + smoked-amethyst glass materials with synchronized Y-sweep morph dissolve
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 0,
    span: 2.8,
    noiseScale: 1.55,
    edgeWidth: 0.10,
  });
  patchMaterialsWithDissolve(
    [shellMaterial, glassCoreMaterial, filamentMaterial, ringMaterial, lamellaMaterial],
    dissolveUniforms,
    'monolith-v1'
  );

  // Precomputed static lookup tables for the 18 lamellae
  const lamellaNormIdx = new Float32Array(LAMELLA_COUNT);
  const lamellaCosFan = new Float32Array(LAMELLA_COUNT);
  const lamellaSinFan = new Float32Array(LAMELLA_COUNT);
  const lamellaYRest = new Float32Array(LAMELLA_COUNT);
  const lamellaYExplode = new Float32Array(LAMELLA_COUNT);
  const lamellaFanYaw = new Float32Array(LAMELLA_COUNT);
  const lamellaRestYawBase = new Float32Array(LAMELLA_COUNT);

  for (let i = 0; i < LAMELLA_COUNT; i++) {
    const norm = i / (LAMELLA_COUNT - 1) - 0.5;
    const fanAngle = (i / LAMELLA_COUNT) * Math.PI * 2 + 0.35;
    lamellaNormIdx[i] = norm;
    lamellaCosFan[i] = Math.cos(fanAngle);
    lamellaSinFan[i] = Math.sin(fanAngle);
    lamellaYRest[i] = norm * 1.64;
    lamellaYExplode[i] = norm * 2.42;
    lamellaFanYaw[i] = -fanAngle + Math.PI * 0.5;
    lamellaRestYawBase[i] = norm * 0.32;
  }

  // 5. Dissolve Particle Cloud (2,400 facet-bound points -> Scene 3 OCT bounds)
  const identityMat = new THREE.Matrix4();
  const topRingMat = new THREE.Matrix4().makeTranslation(0, 0.76, 0);
  const botRingMat = new THREE.Matrix4().makeTranslation(0, -0.76, 0);

  const facetSources: FacetSource[] = [
    {
      geometry: shellGeoLeft,
      baseMatrix: identityMat,
      explodeOffset: new THREE.Vector3(-1.085, 0, 0.24),
      weight: 1.0,
    },
    {
      geometry: shellGeoRight,
      baseMatrix: identityMat,
      explodeOffset: new THREE.Vector3(1.085, 0, 0.24),
      weight: 1.0,
    },
    {
      geometry: hexCoreGeo,
      baseMatrix: identityMat,
      explodeOffset: new THREE.Vector3(0, 0.06, -0.28),
      weight: 1.25,
    },
    {
      geometry: ringTopGeo,
      baseMatrix: topRingMat,
      explodeOffset: new THREE.Vector3(0, 0.58, 0),
      weight: 1.15,
    },
    {
      geometry: ringMidGeo,
      baseMatrix: identityMat,
      explodeOffset: new THREE.Vector3(0, 0, 0),
      weight: 1.2,
    },
    {
      geometry: ringTopGeo,
      baseMatrix: botRingMat,
      explodeOffset: new THREE.Vector3(0, -0.58, 0),
      weight: 1.15,
    },
  ];

  // Include representative lamellae slices in the facet cloud
  for (let i = 0; i < LAMELLA_COUNT; i += 3) {
    const t = lamellaNormIdx[i];
    const baseMatrix = new THREE.Matrix4().makeTranslation(0, lamellaYRest[i], 0);
    facetSources.push({
      geometry: lamellaGeo,
      baseMatrix,
      explodeOffset: new THREE.Vector3(
        lamellaCosFan[i] * 1.05,
        t * 0.78,
        lamellaSinFan[i] * 1.05
      ),
      weight: 0.85,
    });
  }

  const particleGeo = buildFacetParticleGeometry(facetSources, PARTICLE_COUNT);
  geometries.push(particleGeo);

  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uParticleTex: { value: textures.particle },
      uTime: { value: 0 },
      uExplode: { value: 0 },
      uDissolve: { value: 0 },
      uFade: { value: 0 },
      uPixelRatio: {
        value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
      },
      uPivotYaw: { value: 0 },
      uPivotPitch: { value: 0 },
      uPivotY: { value: 0 },
      uTargetOffset: { value: new THREE.Vector3() },
      uTargetScale: { value: 1 },
    },
    vertexShader: DISSOLVE_VERTEX_SHADER,
    fragmentShader: DISSOLVE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  materials.push(particleMaterial);

  const dissolvePoints = new THREE.Points(particleGeo, particleMaterial);
  dissolvePoints.name = 'MonolithDissolveCloud';
  dissolvePoints.frustumCulled = false;
  group.add(dissolvePoints);

  // Pre-allocated scratch object & cached state for zero-GC updates
  const lamellaDummy = new THREE.Object3D();
  let lastTime = Number.NaN;
  let lastExplodeT = Number.NaN;
  let lastIsMobile: boolean | null = null;

  function update(
    progress: number,
    time: number,
    pointer: PointerState,
    isMobile: boolean
  ): void {
    const p = clamp01(progress);

    if (p > 0.35) {
      group.visible = false;
      return;
    }
    group.visible = true;

    // Scene 2 radial/vertical deconstruction & 180-degree rotation (p in [0.11, 0.225])
    const explodeT = smootherstep(0.11, 0.225, p);

    if (isMobile !== lastIsMobile) {
      particleGeo.setDrawRange(0, isMobile ? 1600 : PARTICLE_COUNT);
    }

    // Desktop: generous top/bottom headroom clearing SCROLL TO EXPLORE;
    // Mobile: high & scaled down cleanly so exploded shells clear the 2x2 Scene 2 pillar grid
    if (isMobile) {
      group.position.set(0, 0.92 + 0.14 * explodeT, 0);
      group.scale.setScalar(0.72 - 0.18 * explodeT);
      lastIsMobile = true;
    } else if (lastIsMobile !== false) {
      group.position.set(0, 0.06, 0);
      group.scale.setScalar(0.90);
      lastIsMobile = false;
    }

    // Early core + filament fade (0.245-0.285) before shells/rings dissolve
    const coreFade = 1.0 - smootherstep(0.245, 0.285, p);
    // Transition dissolve into OCT volume stream (p in [0.255, 0.335])
    const dissolveT = smootherstep(0.255, 0.335, p);
    const solidFade = 1.0 - smootherstep(0.255, 0.315, p);

    dissolveUniforms.uMorphAmount.value = smootherstep(0.250, 0.312, p);
    dissolveUniforms.uMorphCenter.value.copy(group.position);

    // Scene 1 breathing float + pointer-tracked parallax tilt
    const breathAmp = 1.0 - 0.7 * dissolveT;
    pivotGroup.position.y = Math.sin(time * 0.85) * 0.055 * breathAmp;

    const pointerMix = pointer.active ? 1.0 : 0.35;
    const tiltAtten = 1.0 - 0.55 * explodeT;
    const pointerYaw = pointer.smoothX * 0.22 * pointerMix * tiltAtten;
    const pointerPitch = pointer.smoothY * 0.14 * pointerMix * tiltAtten;

    const baseYaw = 0.24;
    const earlyYaw = baseYaw + 0.35 * smoothstep(0.0, 0.12, p);
    const scrollYaw = earlyYaw * (1.0 - explodeT) + Math.PI * explodeT;

    pivotGroup.rotation.y =
      scrollYaw + pointerYaw + Math.sin(time * 0.42) * 0.04 * (1.0 - explodeT);
    pivotGroup.rotation.x =
      pointerPitch + Math.cos(time * 0.38) * 0.025 * (1.0 - explodeT);

    // Fade solid strata cleanly as particles take over
    const solidVisible = solidFade > 0.004;
    solidGroup.visible = solidVisible;

    if (solidVisible) {
      const solidScale = 0.88 + 0.12 * solidFade;
      solidGroup.scale.setScalar(solidScale);

      // Only toggle depthWrite (gl.depthMask) — never flip .transparent or .needsUpdate
      const solidDepthWrite = solidFade >= 0.995;
      shellMaterial.depthWrite = solidDepthWrite;
      ringMaterial.depthWrite = solidDepthWrite;
      lamellaMaterial.depthWrite = solidDepthWrite;

      shellMaterial.opacity = solidFade;
      shellMaterial.emissiveIntensity = 0.22 * solidFade;
      ringMaterial.opacity = solidFade;
      lamellaMaterial.opacity = solidFade;
      lamellaMaterial.emissiveIntensity = 0.08 * solidFade;

      // Single-pass smoked-amethyst optical glass core; fade opacity, emissive & scale cleanly
      const coreVisible = coreFade > 0.004;
      glassCore.visible = coreVisible;
      if (coreVisible) {
        glassCore.scale.setScalar(Math.max(0.001, coreFade));
        glassCoreMaterial.opacity = 0.72 * coreFade;
        glassCoreMaterial.emissiveIntensity = 0.32 * coreFade;
        filamentMaterial.depthWrite = coreFade >= 0.995;
        filamentMaterial.opacity = coreFade;
        filamentMaterial.emissiveIntensity = 0.95 * coreFade;
      }

      // Stratum 1: Outer chamfered shells split radially (capped at 1.10 for 1440x900 framing)
      const shellSpreadX = 0.015 + 1.085 * explodeT;
      const shellOffsetZ = 0.24 * explodeT;
      shellLeft.position.set(-shellSpreadX, 0, shellOffsetZ);
      shellLeft.rotation.z = 0.08 * explodeT;
      shellRight.position.set(shellSpreadX, 0, shellOffsetZ);
      shellRight.rotation.z = -0.08 * explodeT;

      // Stratum 2: Smoked-amethyst hexagonal glass core steps proud toward viewer at PI
      glassCore.position.set(0, 0.06 * explodeT, -0.28 * explodeT);
      glassCore.rotation.y = -0.45 * explodeT + time * 0.12;

      // Stratum 3: 3 precision-lathed calibration rings telescope vertically & gimbal-tilt
      ringTop.position.y = 0.76 + 0.58 * explodeT;
      ringTop.scale.setScalar(1.0 + 0.14 * explodeT);
      ringTop.rotation.set(0.22 * explodeT, time * 0.18, -0.14 * explodeT);

      ringMid.position.y = 0;
      ringMid.scale.setScalar(1.0 + 0.2 * explodeT);
      ringMid.rotation.set(-0.18 * explodeT, -time * 0.14, 0.16 * explodeT);

      ringBot.position.y = -0.76 - 0.58 * explodeT;
      ringBot.scale.setScalar(1.0 + 0.14 * explodeT);
      ringBot.rotation.set(0.22 * explodeT, time * 0.16, 0.14 * explodeT);

      // Stratum 4: 18 instanced optical lamellae fan outward helically (radius capped at 1.05)
      const lamellaeDirty =
        Math.abs(time - lastTime) >= 1e-5 || Math.abs(explodeT - lastExplodeT) >= 1e-5;
      if (lamellaeDirty) {
        const lamellaRadius = 1.05 * explodeT;
        const bladeScale = 1.0 + 0.22 * explodeT;
        const lamellaBreathAmp = 0.014 * (1.0 - explodeT * 0.5);
        const timeBreath = time * 1.4;
        const timeYaw = time * 0.7;
        const rotXExplode = 0.10 * explodeT;
        const rotZExplode = 0.26 * explodeT;

        for (let i = 0; i < LAMELLA_COUNT; i++) {
          const cosFan = lamellaCosFan[i];
          const sinFan = lamellaSinFan[i];
          const yRest = lamellaYRest[i];
          const yBreath = Math.sin(timeBreath + i * 0.45) * lamellaBreathAmp;

          lamellaDummy.position.set(
            cosFan * lamellaRadius,
            yRest + (lamellaYExplode[i] - yRest) * explodeT + yBreath,
            sinFan * lamellaRadius
          );

          const restYaw = lamellaRestYawBase[i] + Math.sin(timeYaw + i * 0.25) * 0.04;
          lamellaDummy.rotation.set(
            0.18 + rotXExplode * cosFan,
            restYaw + (lamellaFanYaw[i] - restYaw) * explodeT,
            rotZExplode * sinFan
          );

          lamellaDummy.scale.set(bladeScale, 1.0, bladeScale);
          lamellaDummy.updateMatrix();
          lamellaeMesh.setMatrixAt(i, lamellaDummy.matrix);
        }
        lamellaeMesh.instanceMatrix.needsUpdate = true;
        lastTime = time;
        lastExplodeT = explodeT;
      }
    }

    // Dissolve particle envelope: ignites around p = 0.245, streams through 0.335, fades by 0.345
    const fadeIn = smoothstep(0.245, 0.275, p);
    const fadeOut = 1.0 - smoothstep(0.315, 0.345, p);
    const particleFade = fadeIn * fadeOut;

    dissolvePoints.visible = particleFade > 0.004;
    if (dissolvePoints.visible) {
      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      if (particleMaterial.uniforms.uPixelRatio.value !== dpr) {
        particleMaterial.uniforms.uPixelRatio.value = dpr;
      }
      const monoScale = group.scale.x || 1;
      const octAnchorX = isMobile ? 0 : 0.28;
      const octAnchorY = isMobile ? 0.68 : 0.32;
      const octScale = isMobile ? 0.50 : 0.86;

      particleMaterial.uniforms.uTime.value = time;
      particleMaterial.uniforms.uExplode.value = explodeT;
      particleMaterial.uniforms.uDissolve.value = dissolveT;
      particleMaterial.uniforms.uFade.value = particleFade;
      particleMaterial.uniforms.uPivotYaw.value = pivotGroup.rotation.y;
      particleMaterial.uniforms.uPivotPitch.value = pivotGroup.rotation.x;
      particleMaterial.uniforms.uPivotY.value = pivotGroup.position.y;
      particleMaterial.uniforms.uTargetOffset.value.set(
        (octAnchorX - group.position.x) / monoScale,
        (octAnchorY - group.position.y) / monoScale,
        -group.position.z / monoScale
      );
      particleMaterial.uniforms.uTargetScale.value = octScale / monoScale;
    }
  }

  function dispose(): void {
    for (const geo of geometries) {
      geo.dispose();
    }
    for (const mat of materials) {
      mat.dispose();
    }
  }

  return {
    group,
    update,
    dispose,
  };
}
