import { ALUMINIUM_PRICE } from '../../data/aluminiumPrice';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type {
  InteractiveOnlyChudsAssembly,
  PointerState,
  StudioTextures,
} from '../types';
import {
  MORPH_BRIDGES,
  MORPH_FIELD_GLSL,
  clamp01,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  smootherstep,
  smoothstep,
} from '../shaders/morphField';
import {
  applyMorphDissolve,
  createMorphDissolveUniforms,
} from '../shaders/morphDissolve';

const TWO_PI = Math.PI * 2;
const POD_COUNT = 3;
const VERNIER_COUNT = 36;
const SATELLITE_COUNT = 18;
const SATS_PER_TRACK = 6;
const ARC_SEGMENTS = 28;
const ARC_RADIAL_SEGMENTS = 6;
const ARC_RADIUS = 0.013;
const REF_POD_RADIUS = 1.32;
const CORE_SPOKE_RADIUS = 0.68;
const ORBIT_RADII = [1.24, 1.58, 2.20] as const;
const ORBIT_TILTS: readonly [number, number, number][] = [
  [0.42, 0.0, 0.28],
  [-0.58, 1.05, -0.34],
  [0.26, -0.85, 0.68],
];
const ORBIT_SPEEDS = [0.58, -0.41, 0.29] as const;
const ORBIT_LINE_SEGMENTS = 88;
const TRIAD_ANGLES = [0, (TWO_PI / 3), (2 * TWO_PI / 3)] as const;
const POD_BASE_PHASE = 0.34;
const EQUATORIAL_TILT_X = 0.24;
const EQUATORIAL_TILT_Z = -0.14;

const CRYSTAL_PROGRAM_CACHE_KEY = 'onlychuds-crystal-fresnel-morph-v1';

/**
 * Normalize a geometry so `mergeGeometries` always succeeds with
 * consistent non-indexed `position`, `normal`, and `uv` attributes.
 */
function normalizeForMerge(raw: THREE.BufferGeometry): THREE.BufferGeometry {
  const geo = raw.index ? raw.toNonIndexed() : raw.clone();
  if (!geo.getAttribute('normal')) {
    geo.computeVertexNormals();
  }
  const posAttr = geo.getAttribute('position');
  if (!geo.getAttribute('uv')) {
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(posAttr.count * 2), 2));
  }
  for (const attrName of Object.keys(geo.attributes)) {
    if (attrName !== 'position' && attrName !== 'normal' && attrName !== 'uv') {
      geo.deleteAttribute(attrName);
    }
  }
  raw.dispose();
  return geo;
}

function mergeNormalized(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = parts.map((p) => normalizeForMerge(p));
  const merged = mergeGeometries(normalized, false);
  for (const g of normalized) {
    g.dispose();
  }
  if (!merged) {
    throw new Error('OnlyChudsCoreAssembly: mergeGeometries returned null');
  }
  return merged;
}

/**
 * Build the machined octahedron exo-cage: 12 hexagonal chamfered edge struts
 * plus 6 beveled hexagonal ferrule end-caps at the octahedron vertices.
 */
function buildExoCageGeometry(radius: number): THREE.BufferGeometry {
  const verts: THREE.Vector3[] = [
    new THREE.Vector3(radius, 0, 0),
    new THREE.Vector3(-radius, 0, 0),
    new THREE.Vector3(0, radius, 0),
    new THREE.Vector3(0, -radius, 0),
    new THREE.Vector3(0, 0, radius),
    new THREE.Vector3(0, 0, -radius),
  ];

  const edges: readonly [number, number][] = [
    [2, 0], [2, 1], [2, 4], [2, 5],
    [3, 0], [3, 1], [3, 4], [3, 5],
    [0, 4], [4, 1], [1, 5], [5, 0],
  ];

  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const parts: THREE.BufferGeometry[] = [];

  // 12 hexagonal chamfered struts
  for (let i = 0; i < edges.length; i++) {
    const [ia, ib] = edges[i];
    const a = verts[ia];
    const b = verts[ib];
    dir.subVectors(b, a);
    const len = dir.length();
    dir.normalize();
    mid.addVectors(a, b).multiplyScalar(0.5);
    quat.setFromUnitVectors(up, dir);

    const strut = new THREE.CylinderGeometry(0.022, 0.022, len * 0.94, 6, 1, false);
    strut.applyQuaternion(quat);
    strut.translate(mid.x, mid.y, mid.z);
    parts.push(strut);
  }

  // 6 truncated beveled vertex end-caps
  const capProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.002, -0.022),
    new THREE.Vector2(0.068, -0.022),
    new THREE.Vector2(0.074, -0.008),
    new THREE.Vector2(0.056, 0.022),
    new THREE.Vector2(0.036, 0.038),
    new THREE.Vector2(0.002, 0.038),
  ];

  for (let i = 0; i < verts.length; i++) {
    const v = verts[i];
    dir.copy(v).normalize();
    quat.setFromUnitVectors(up, dir);

    const cap = new THREE.LatheGeometry(capProfile, 6);
    cap.applyQuaternion(quat);
    cap.translate(v.x, v.y, v.z);
    parts.push(cap);
  }

  return mergeNormalized(parts);
}

/**
 * Build armored chevron cowling oriented with its concave cradle facing -Z (inward toward core).
 * Envelope: wingspan ~1.16 (X), height ~0.66 (Y), radial depth ~0.40 (Z).
 */
function buildPodCowlingGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  // XY profile mapped by rotateX(-Math.PI/2) so +Y -> -Z (inward) and -Y -> +Z (outward).
  // Concave cradle face lies near +Y (becomes inward -Z).
  shape.moveTo(-0.56, 0.14);
  shape.lineTo(-0.34, 0.19);
  shape.lineTo(-0.18, 0.08);
  shape.lineTo(0.18, 0.08);
  shape.lineTo(0.34, 0.19);
  shape.lineTo(0.56, 0.14);
  shape.lineTo(0.50, -0.06);
  shape.lineTo(0.24, -0.18);
  shape.lineTo(0.0, -0.21);
  shape.lineTo(-0.24, -0.18);
  shape.lineTo(-0.50, -0.06);
  shape.closePath();

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 1,
  };

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  // Rotate so shape +Y (concave cradle + cheek jaws) points along -Z toward core center
  geo.rotateX(-Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build machined platinum-lavender spine clasp hugging the outer ridge and flanks of each pod.
 */
function buildPodClaspGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // Central dorsal spine bar running vertically over the pod's outer crest
  const spineShape = new THREE.Shape();
  spineShape.moveTo(-0.075, -0.235);
  spineShape.lineTo(0.075, -0.235);
  spineShape.lineTo(0.058, 0.245);
  spineShape.lineTo(-0.058, 0.245);
  spineShape.closePath();

  const spineBar = new THREE.ExtrudeGeometry(spineShape, {
    depth: 0.66,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 1,
  });
  spineBar.center();
  spineBar.rotateX(-Math.PI * 0.5);
  // Shift slightly toward outer crest (+Z)
  spineBar.translate(0, 0, 0.04);
  parts.push(spineBar);

  // Twin lateral shoulder retention collars
  for (const side of [-1, 1] as const) {
    const collar = new THREE.BoxGeometry(0.11, 0.14, 0.34);
    collar.translate(side * 0.33, 0.0, 0.01);
    parts.push(collar);

    const upperLip = new THREE.BoxGeometry(0.24, 0.045, 0.24);
    upperLip.rotateZ(side * -0.18);
    upperLip.translate(side * 0.21, 0.31, 0.03);
    parts.push(upperLip);

    const lowerLip = new THREE.BoxGeometry(0.24, 0.045, 0.24);
    lowerLip.rotateZ(side * 0.18);
    lowerLip.translate(side * 0.21, -0.31, 0.03);
    parts.push(lowerLip);
  }

  return mergeNormalized(parts);
}

/**
 * Build the recessed optical prism lens sitting inside the pod's inward concave cradle (-Z).
 */
function buildPodCoreGeometry(): THREE.BufferGeometry {
  const geo = new THREE.OctahedronGeometry(0.135, 0);
  geo.scale(0.88, 1.48, 0.72);
  geo.translate(0, 0, -0.095);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build the 3 merged 104-degree beveled equatorial ring sectors (16-degree gaps at 0, 120, 240 deg).
 */
function buildSplitEquatorialRingGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(1.86, -0.038),
    new THREE.Vector2(1.885, -0.056),
    new THREE.Vector2(2.035, -0.056),
    new THREE.Vector2(2.06, -0.034),
    new THREE.Vector2(2.06, -0.012),
    new THREE.Vector2(2.035, -0.008),
    new THREE.Vector2(2.035, 0.008),
    new THREE.Vector2(2.06, 0.012),
    new THREE.Vector2(2.06, 0.034),
    new THREE.Vector2(2.035, 0.056),
    new THREE.Vector2(1.885, 0.056),
    new THREE.Vector2(1.86, 0.038),
    new THREE.Vector2(1.86, -0.038),
  ];

  const sectorAngle = (104 * Math.PI) / 180;
  const gapAngle = (16 * Math.PI) / 180;
  const parts: THREE.BufferGeometry[] = [];

  for (let i = 0; i < 3; i++) {
    const startAngle = i * (TWO_PI / 3) + gapAngle * 0.5;
    const sector = new THREE.LatheGeometry(profile, 28, startAngle, sectorAngle);
    parts.push(sector);
  }

  return mergeNormalized(parts);
}

/**
 * Build a chamfered equatorial vernier azimuth index tick.
 */
function buildVernierTickGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.011, -0.058);
  shape.lineTo(0.011, -0.058);
  shape.lineTo(0.016, 0.035);
  shape.lineTo(0.0, 0.068);
  shape.lineTo(-0.016, 0.035);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.044,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.center();
  // Orient pointer tip toward -Z (radially inward)
  geo.rotateX(-Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build 6 geodesic consensus signal arcs merged into 1 geometry with custom `aArcId` attribute:
 * - Arc IDs 0, 1, 2: peer-to-peer curved arcs between pods (0-1, 1-2, 2-0)
 * - Arc IDs 3, 4, 5: radial pod-to-core audit spokes (pod i -> core surface)
 */
function buildSignalArcsGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // Peer-to-peer arcs (IDs 0, 1, 2)
  for (let i = 0; i < POD_COUNT; i++) {
    const next = (i + 1) % POD_COUNT;
    const a0 = TRIAD_ANGLES[i];
    const a1 = TRIAD_ANGLES[next];
    const midAngle = a0 + Math.PI / 3;

    const p0 = new THREE.Vector3(Math.sin(a0) * REF_POD_RADIUS, 0, Math.cos(a0) * REF_POD_RADIUS);
    const p3 = new THREE.Vector3(Math.sin(a1) * REF_POD_RADIUS, 0, Math.cos(a1) * REF_POD_RADIUS);
    const arcLift = i === 1 ? -0.34 : 0.34;
    const p1 = new THREE.Vector3(
      Math.sin(a0 + 0.65) * (REF_POD_RADIUS * 1.12),
      arcLift * 0.72,
      Math.cos(a0 + 0.65) * (REF_POD_RADIUS * 1.12),
    );
    const p2 = new THREE.Vector3(
      Math.sin(midAngle + 0.40) * (REF_POD_RADIUS * 1.12),
      arcLift * 0.72,
      Math.cos(midAngle + 0.40) * (REF_POD_RADIUS * 1.12),
    );

    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const tube = new THREE.TubeGeometry(curve, ARC_SEGMENTS, ARC_RADIUS, ARC_RADIAL_SEGMENTS, false);
    const nonIdx = tube.toNonIndexed();
    tube.dispose();

    const count = nonIdx.getAttribute('position').count;
    const arcIdAttr = new Float32Array(count);
    arcIdAttr.fill(i);
    nonIdx.setAttribute('aArcId', new THREE.BufferAttribute(arcIdAttr, 1));
    parts.push(nonIdx);
  }

  // Radial pod-to-core audit spokes (IDs 3, 4, 5)
  for (let i = 0; i < POD_COUNT; i++) {
    const angle = TRIAD_ANGLES[i];
    const sx = Math.sin(angle);
    const sz = Math.cos(angle);

    // uv.x = 0 starts at pod anchor, uv.x = 1 terminates cleanly at the central crystal surface
    const p0 = new THREE.Vector3(sx * REF_POD_RADIUS, 0, sz * REF_POD_RADIUS);
    const p1 = new THREE.Vector3(sx * (REF_POD_RADIUS * 0.76), 0.14 * (i - 1), sz * (REF_POD_RADIUS * 0.76));
    const p2 = new THREE.Vector3(sx * (CORE_SPOKE_RADIUS * 1.06), 0.05 * (i - 1), sz * (CORE_SPOKE_RADIUS * 1.06));
    const p3 = new THREE.Vector3(sx * CORE_SPOKE_RADIUS, 0, sz * CORE_SPOKE_RADIUS);

    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const tube = new THREE.TubeGeometry(curve, ARC_SEGMENTS, ARC_RADIUS, ARC_RADIAL_SEGMENTS, false);
    const nonIdx = tube.toNonIndexed();
    tube.dispose();

    const count = nonIdx.getAttribute('position').count;
    const arcIdAttr = new Float32Array(count);
    arcIdAttr.fill(3 + i);
    nonIdx.setAttribute('aArcId', new THREE.BufferAttribute(arcIdAttr, 1));
    parts.push(nonIdx);
  }

  // Keep position, normal, uv, and aArcId
  const merged = mergeGeometries(parts, false);
  for (const g of parts) {
    g.dispose();
  }
  if (!merged) {
    throw new Error('OnlyChudsCoreAssembly: signal arcs mergeGeometries failed');
  }
  return merged;
}

/**
 * Build 3 inclined Keplerian orbital hairline tracks as a single LineSegments BufferGeometry.
 */
function buildOrbitTracksGeometry(): THREE.BufferGeometry {
  const totalVertices = ORBIT_RADII.length * ORBIT_LINE_SEGMENTS * 2;
  const positions = new Float32Array(totalVertices * 3);
  const euler = new THREE.Euler();
  const quat = new THREE.Quaternion();
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();

  let offset = 0;
  for (let t = 0; t < ORBIT_RADII.length; t++) {
    const r = ORBIT_RADII[t];
    const [tx, ty, tz] = ORBIT_TILTS[t];
    euler.set(tx, ty, tz, 'YXZ');
    quat.setFromEuler(euler);

    for (let s = 0; s < ORBIT_LINE_SEGMENTS; s++) {
      const a0 = (s / ORBIT_LINE_SEGMENTS) * TWO_PI;
      const a1 = ((s + 1) / ORBIT_LINE_SEGMENTS) * TWO_PI;

      pA.set(Math.cos(a0) * r, 0, Math.sin(a0) * r).applyQuaternion(quat);
      pB.set(Math.cos(a1) * r, 0, Math.sin(a1) * r).applyQuaternion(quat);

      positions[offset++] = pA.x;
      positions[offset++] = pA.y;
      positions[offset++] = pA.z;
      positions[offset++] = pB.x;
      positions[offset++] = pB.y;
      positions[offset++] = pB.z;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geo;
}

/**
 * Patch the semi-translucent consensus crystal with Fresnel chromatic rim dispersion
 * and world-space morph dissolve v2 in ONE unified `onBeforeCompile` pass.
 * Zero `pow()` calls, zero `transmission`.
 */
function applyCrystalFresnelAndMorph(
  material: THREE.MeshPhysicalMaterial,
  uniforms: ReturnType<typeof createMorphDissolveUniforms>,
  crystalPulseUniform: { value: number },
): void {
  material.customProgramCacheKey = () => CRYSTAL_PROGRAM_CACHE_KEY;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMorphAmount = uniforms.uMorphAmount;
    shader.uniforms.uMorphMode = uniforms.uMorphMode;
    shader.uniforms.uMorphCenter = uniforms.uMorphCenter;
    shader.uniforms.uMorphSpan = uniforms.uMorphSpan;
    shader.uniforms.uMorphNoiseScale = uniforms.uMorphNoiseScale;
    shader.uniforms.uMorphEdgeWidth = uniforms.uMorphEdgeWidth;
    shader.uniforms.uMorphEdgeColor = uniforms.uMorphEdgeColor;
    shader.uniforms.uMorphCoreColor = uniforms.uMorphCoreColor;
    shader.uniforms.uMorphPeelAmp = uniforms.uMorphPeelAmp;
    shader.uniforms.uMorphSwirlAmp = uniforms.uMorphSwirlAmp;
    shader.uniforms.uMorphPeelBand = uniforms.uMorphPeelBand;
    shader.uniforms.uMorphDirection = uniforms.uMorphDirection;
    shader.uniforms.uCrystalPulse = crystalPulseUniform;

    const sharedUniforms = /* glsl */ `
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
uniform float uMorphPeelAmp;
uniform float uMorphSwirlAmp;
uniform float uMorphPeelBand;
uniform float uMorphDirection;
uniform float uCrystalPulse;
varying vec3 vMorphWorldPos;
${MORPH_FIELD_GLSL}
`;

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${sharedUniforms}`)
      .replace(
        '#include <beginnormal_vertex>',
        /* glsl */ `
#include <beginnormal_vertex>
vec4 crystalRestWp = modelMatrix * vec4(position, 1.0);
vMorphWorldPos = crystalRestWp.xyz;

float cPeelW = 0.0;
float cRand = 0.5;
vec3 cSafeN = vec3(0.0, 1.0, 0.0);
vec3 cSwirl = vec3(1.0, 0.0, 0.0);

if (uMorphAmount > 0.001 && uMorphAmount < 0.999 && uMorphPeelAmp > 0.0001) {
  float mField = evalMorphField(crystalRestWp.xyz, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(crystalRestWp.xyz * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  float peelProx = 1.0 - smoothstep(0.0, max(uMorphPeelBand, 0.05), max(mDiff, 0.0));
  float morphEnv = smoothstep(0.0, 0.08, uMorphAmount) * (1.0 - smoothstep(0.92, 1.0, uMorphAmount));
  cPeelW = peelProx * peelProx * morphEnv;
  cRand = morphHash31(floor(crystalRestWp.xyz * uMorphNoiseScale * 2.2));

  float nLen = length(objectNormal);
  cSafeN = nLen > 0.0001 ? objectNormal / nLen : vec3(0.0, 1.0, 0.0);
  vec3 refAxis = abs(cSafeN.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 swRaw = cross(cSafeN, refAxis);
  float swLen = length(swRaw);
  cSwirl = swLen > 0.0001 ? swRaw / swLen : vec3(1.0, 0.0, 0.0);
}
`,
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
#include <begin_vertex>
if (cPeelW > 0.0001) {
  transformed += cSafeN * (cPeelW * uMorphPeelAmp * (0.55 + 0.85 * cRand))
    + cSwirl * (cPeelW * uMorphSwirlAmp * (cRand * 2.0 - 1.0) * uMorphDirection);
}
`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${sharedUniforms}`)
      .replace(
        '#include <clipping_planes_fragment>',
        /* glsl */ `
#include <clipping_planes_fragment>
float morphCliffFactor = 0.0;
float morphCrackFactor = 0.0;
if (uMorphAmount > 0.001) {
  if (uMorphAmount >= 0.999) discard;
  float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  if (mDiff < 0.0) discard;
  float edgeW = max(uMorphEdgeWidth, 0.001);
  morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
  float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * uMorphNoiseScale * 3.6) * 2.0);
  morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
}
`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
#include <emissivemap_fragment>
float vLen = length(vViewPosition);
vec3 cViewDir = vLen > 0.0001 ? vViewPosition / vLen : vec3(0.0, 0.0, 1.0);
float nDotV = clamp(abs(dot(normal, cViewDir)), 0.0, 1.0);
float om = 1.0 - nDotV;
float fres2 = om * om;
float fres4 = fres2 * fres2;

// Chromatic smoked-violet Fresnel dispersion (iris -> soft glow -> mist pearl rim)
vec3 rimIris = vec3(0.608, 0.529, 0.961);
vec3 rimGlow = vec3(0.769, 0.710, 0.992);
vec3 rimPearl = vec3(0.925, 0.918, 0.957);
vec3 dispRim = mix(rimIris, rimGlow, fres2);
dispRim = mix(dispRim, rimPearl, fres4);
totalEmissiveRadiance += dispRim * (fres2 * (0.42 + 0.34 * uCrystalPulse) + fres4 * 0.65);
diffuseColor.a = clamp(diffuseColor.a + fres2 * 0.16, 0.0, 0.96);

if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.0)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`,
      );
  };

  material.needsUpdate = true;
}

const PRICE_RADIUS = 1.64;
const PRICE_HEIGHT = 0.46;
const PRICE_SWEEP = TWO_PI * 0.93;

/** The price series as an upright band around the core: height is the price, angle is time. */
function buildPriceBandGeometry(): THREE.BufferGeometry {
  const n = ALUMINIUM_PRICE.length;
  const position = new Float32Array(n * 6);
  const band = new Float32Array(n * 6); // time 0..1, height in the band 0..1, band height
  const index: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const angle = t * PRICE_SWEEP;
    const x = Math.sin(angle) * PRICE_RADIUS;
    const z = Math.cos(angle) * PRICE_RADIUS;
    const h = 0.05 + (ALUMINIUM_PRICE[i] / 999) * PRICE_HEIGHT;
    position.set([x, 0, z, x, h, z], i * 6);
    band.set([t, 0, h, t, 1, h], i * 6);
    if (i > 0) index.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geo.setAttribute('aBand', new THREE.BufferAttribute(band, 3));
  geo.setIndex(index);
  return geo;
}

export function createOnlyChudsCoreAssembly(
  textures: StudioTextures,
): InteractiveOnlyChudsAssembly {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };

  const entryBridge = MORPH_BRIDGES[3]; // 0.595 - 0.650, modeB: 2 (radial in)
  const exitBridge = MORPH_BRIDGES[4];  // 0.730 - 0.785, modeA: 1 (radial out)

  // Shared dissolve uniforms (mode/amount/direction/center updated per frame)
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: entryBridge.modeB,
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.04,
    edgeColor: '#9B87F5',
    coreColor: '#ECEAF4',
    peelAmp: 0.13,
    swirlAmp: 0.085,
    peelBand: 0.18,
    direction: -1.0,
  });

  // Dedicated vernier uniforms sharing the exact `morph-dissolve-v2` program cache key
  const vernierDissolveUniforms = createMorphDissolveUniforms({
    mode: entryBridge.modeB,
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.04,
    edgeColor: '#9B87F5',
    coreColor: '#ECEAF4',
    peelAmp: 0.06,
    swirlAmp: 0.04,
    peelBand: 0.14,
    direction: -1.0,
  });

  const crystalPulseUniform = { value: 0.0 };

  const root = new THREE.Group();
  root.name = 'OnlyChudsCoreAssembly';
  // Keep visible initially so pre-warm compiles every shader program
  root.visible = true;

  // Parallax + slight heroic tilt group
  const pivotGroup = new THREE.Group();
  pivotGroup.name = 'OnlyChudsPivot';
  root.add(pivotGroup);

  // Rotating triad group carrying pods + geodesic consensus arcs
  const triadGroup = new THREE.Group();
  triadGroup.name = 'OnlyChudsTriad';
  pivotGroup.add(triadGroup);

  // Tilted equatorial telemetry group carrying split ring + 36 vernier ticks
  const eqRingGroup = new THREE.Group();
  eqRingGroup.name = 'OnlyChudsEquatorialRing';
  eqRingGroup.rotation.set(EQUATORIAL_TILT_X, 0, EQUATORIAL_TILT_Z);
  pivotGroup.add(eqRingGroup);

  // ---------------------------------------------------------------------------
  // 1. Faceted Crystal Consensus Octahedron (Draw Call 1)
  // ---------------------------------------------------------------------------
  const crystalGeo = trackGeo(new THREE.OctahedronGeometry(0.70, 0));
  crystalGeo.computeVertexNormals();

  const crystalMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x3A2B7A,
      emissive: new THREE.Color('#5B43C4'),
      emissiveIntensity: 0.26,
      roughness: 0.09,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 2.0,
      opacity: 0.78,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    }),
  );
  applyCrystalFresnelAndMorph(crystalMat, dissolveUniforms, crystalPulseUniform);

  const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
  crystalMesh.name = 'ConsensusCrystalOctahedron';
  crystalMesh.renderOrder = 2;
  crystalMesh.userData.morphSampleWeight = 1.6;
  pivotGroup.add(crystalMesh);

  // ---------------------------------------------------------------------------
  // 2. Machined Octahedron Exo-Cage (Draw Call 2)
  // ---------------------------------------------------------------------------
  const exoCageGeo = trackGeo(buildExoCageGeometry(0.745));
  const exoCageMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x201E35,
        metalness: 0.92,
        roughness: 0.28,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.18, 0.18),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.75,
      }),
      dissolveUniforms,
    ),
  );
  const exoCageMesh = new THREE.Mesh(exoCageGeo, exoCageMat);
  exoCageMesh.name = 'MachinedExoCage';
  exoCageMesh.userData.morphSampleWeight = 2.0;
  pivotGroup.add(exoCageMesh);

  // ---------------------------------------------------------------------------
  // 3. Inner Luminous Decision Seed (Draw Call 3)
  // ---------------------------------------------------------------------------
  const seedGeo = trackGeo(new THREE.IcosahedronGeometry(0.24, 0));
  seedGeo.computeVertexNormals();
  const seedMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#C4B5FD'),
        emissive: new THREE.Color('#9B87F5'),
        emissiveIntensity: 0.85,
        metalness: 0.28,
        roughness: 0.16,
      }),
      dissolveUniforms,
    ),
  );
  const seedMesh = new THREE.Mesh(seedGeo, seedMat);
  seedMesh.name = 'DecisionSeedCore';
  seedMesh.renderOrder = 1;
  pivotGroup.add(seedMesh);

  // ---------------------------------------------------------------------------
  // 4. 3x Triad Orbital Pods — Armored Chevron Cowlings (Draw Call 4)
  // ---------------------------------------------------------------------------
  const podCowlingGeo = trackGeo(buildPodCowlingGeometry());
  const podCowlingMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x3b3961,
        metalness: 0.90,
        roughness: 0.28,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.16, 0.16),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.75,
      }),
      dissolveUniforms,
    ),
  );
  const podCowlings = new THREE.InstancedMesh(podCowlingGeo, podCowlingMat, POD_COUNT);
  podCowlings.name = 'TriadPodCowlings';
  podCowlings.userData.morphSampleWeight = 2.2;
  triadGroup.add(podCowlings);

  // ---------------------------------------------------------------------------
  // 5. 3x Triad Orbital Pods — Machined Spine Clasps (Draw Call 5)
  // ---------------------------------------------------------------------------
  const podClaspGeo = trackGeo(buildPodClaspGeometry());
  const podClaspMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xB4B0CF,
        metalness: 0.94,
        roughness: 0.20,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.12, 0.12),
        envMapIntensity: 1.9,
      }),
      dissolveUniforms,
    ),
  );
  const podClasps = new THREE.InstancedMesh(podClaspGeo, podClaspMat, POD_COUNT);
  podClasps.name = 'TriadPodClasps';
  podClasps.userData.morphSampleWeight = 1.8;
  triadGroup.add(podClasps);

  // ---------------------------------------------------------------------------
  // 6. 3x Triad Orbital Pods — Optical Agent Cores (Draw Call 6)
  // ---------------------------------------------------------------------------
  const podCoreGeo = trackGeo(buildPodCoreGeometry());
  const podCoreMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: new THREE.Color('#6E56CF'),
        emissiveIntensity: 0.85,
        metalness: 0.2,
        roughness: 0.15,
      }),
      dissolveUniforms,
    ),
  );
  const podCores = new THREE.InstancedMesh(podCoreGeo, podCoreMat, POD_COUNT);
  podCores.name = 'TriadPodOpticalCores';

  // ---------------------------------------------------------------------------
  // 7. 6x Geodesic Consensus Signal Arcs (Draw Call 7)
  // ---------------------------------------------------------------------------
  const signalArcsGeo = trackGeo(buildSignalArcsGeometry());
  const arcUniforms = {
    uTime: { value: 0.0 },
    uPodRadius: { value: 1.46 },
    uRefRadius: { value: REF_POD_RADIUS },
    uNodeWeights: { value: new THREE.Vector3(0.45, 0.45, 0.45) },
    uConsensusLock: { value: 0.0 },
    uMorphAmount: dissolveUniforms.uMorphAmount,
    uMorphMode: dissolveUniforms.uMorphMode,
    uMorphCenter: dissolveUniforms.uMorphCenter,
    uMorphSpan: dissolveUniforms.uMorphSpan,
    uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
    uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
    uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
  };

  const signalArcsMat = trackMat(
    new THREE.ShaderMaterial({
      uniforms: arcUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
attribute float aArcId;
uniform float uPodRadius;
uniform float uRefRadius;
varying vec2 vUv;
varying float vArcId;
varying vec3 vArcWorldPos;

void main() {
  vUv = uv;
  vArcId = aArcId;

  float safeRef = max(uRefRadius, 0.1);
  float podScale = uPodRadius / safeRef;
  vec3 pos = position;

  if (aArcId < 2.5) {
    // Peer-to-peer arcs scale smoothly with triad radius
    pos.xz *= podScale;
    pos.y *= mix(0.85, 1.12, clamp(podScale - 0.6, 0.0, 1.0));
  } else {
    // Radial spokes stay anchored at the crystal surface (uv.x = 1) and follow pod (uv.x = 0)
    float radBlend = mix(podScale, 1.0, clamp(uv.x, 0.0, 1.0));
    pos.xz *= radBlend;
  }

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vArcWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,
      fragmentShader: /* glsl */ `
uniform float uTime;
uniform vec3 uNodeWeights;
uniform float uConsensusLock;
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;

varying vec2 vUv;
varying float vArcId;
varying vec3 vArcWorldPos;

${MORPH_FIELD_GLSL}

float arcNodeWeight(float id) {
  if (id < 0.5) return max(uNodeWeights.x, uNodeWeights.y);
  if (id < 1.5) return max(uNodeWeights.y, uNodeWeights.z);
  if (id < 2.5) return max(uNodeWeights.z, uNodeWeights.x);
  if (id < 3.5) return uNodeWeights.x;
  if (id < 4.5) return uNodeWeights.y;
  return uNodeWeights.z;
}

void main() {
  float morphFade = 1.0;
  float morphGlow = 0.0;
  if (uMorphAmount > 0.001) {
    if (uMorphAmount >= 0.999) discard;
    float mField = evalMorphField(vArcWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
    float mN = morphNoise3(vArcWorldPos * uMorphNoiseScale);
    float mThreshold = mix(-0.26, 1.26, uMorphAmount);
    float mDiff = mField + mN * 0.24 - mThreshold;
    if (mDiff < 0.0) discard;
    morphFade = smoothstep(0.0, 0.14, mDiff);
    morphGlow = (1.0 - smoothstep(0.0, 0.10, mDiff)) * 0.8;
  }

  float w = clamp(arcNodeWeight(vArcId) + uConsensusLock * 0.45, 0.0, 1.0);
  float phaseOffset = vArcId * 0.37;
  float speed = 0.42 + w * 0.36 + uConsensusLock * 0.24;

  // Bi-directional Gaussian verification packets (zero pow() calls)
  float f1 = fract(vUv.x - uTime * speed + phaseOffset);
  float f2 = fract(vUv.x + uTime * (speed * 0.86) - phaseOffset * 0.7);
  float d1 = min(f1, 1.0 - f1) * 6.5;
  float d2 = min(f2, 1.0 - f2) * 7.2;
  float pkt1 = exp(-d1 * d1);
  float pkt2 = exp(-d2 * d2);
  float pulse = clamp(pkt1 + pkt2 * 0.88, 0.0, 1.35);

  // Subtle fade near endpoints so arcs blend seamlessly into crystal/pod lenses
  float endCap = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x));

  vec3 irisCol = vec3(0.608, 0.529, 0.961);   // #9B87F5
  vec3 pearlCol = vec3(0.925, 0.918, 0.957);  // #ECEAF4
  vec3 col = mix(irisCol, pearlCol, clamp(pulse * 0.65 + uConsensusLock * 0.2, 0.0, 1.0));
  col += mix(uMorphEdgeColor, uMorphCoreColor, 0.5) * morphGlow;

  float baseLine = 0.16 + w * 0.22;
  float alpha = (baseLine + pulse * (0.58 + w * 0.48)) * endCap * morphFade;
  gl_FragColor = vec4(col * (0.85 + pulse * 0.75 + w * 0.35), clamp(alpha, 0.0, 1.0));
}
`,
    }),
  );

  const signalArcsMesh = new THREE.Mesh(signalArcsGeo, signalArcsMat);
  signalArcsMesh.name = 'ConsensusSignalArcs';
  signalArcsMesh.renderOrder = 3;
  signalArcsMesh.userData.skipMorphSample = true;
  signalArcsMesh.userData.skipSurfaceSample = true;
  triadGroup.add(signalArcsMesh);

  // ---------------------------------------------------------------------------
  // 8. Split Equatorial Telemetry Ring (Draw Call 8)
  // ---------------------------------------------------------------------------
  const eqRingGeo = trackGeo(buildSplitEquatorialRingGeometry());
  const eqRingMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x1E1D34,
        metalness: 0.92,
        roughness: 0.28,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.16, 0.16),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.75,
      }),
      dissolveUniforms,
    ),
  );
  const eqRingMesh = new THREE.Mesh(eqRingGeo, eqRingMat);
  eqRingMesh.name = 'SplitEquatorialRing';
  eqRingMesh.userData.morphSampleWeight = 1.8;
  eqRingGroup.add(eqRingMesh);

  // ---------------------------------------------------------------------------
  // 9. 36x Equatorial Vernier Azimuth Ticks (Draw Call 9)
  // ---------------------------------------------------------------------------
  const vernierGeo = trackGeo(buildVernierTickGeometry());
  const vernierMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.90,
        roughness: 0.24,
        emissive: new THREE.Color('#6E56CF'),
        emissiveIntensity: 0.32,
      }),
      vernierDissolveUniforms,
    ),
  );
  const vernierTicks = new THREE.InstancedMesh(vernierGeo, vernierMat, VERNIER_COUNT);
  vernierTicks.name = 'EquatorialVernierTicks';
  eqRingGroup.add(vernierTicks);

  // ---------------------------------------------------------------------------
  // 10. 18x Micro-Prism Agent Satellites (Draw Call 10)
  // ---------------------------------------------------------------------------
  const satGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
  satGeo.scale(0.65, 1.85, 0.65);
  // Rotate so elongated axis leads forward along local +Z velocity direction
  satGeo.rotateX(Math.PI * 0.5);
  satGeo.computeVertexNormals();

  const satMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.86,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.9,
        emissive: new THREE.Color('#6E56CF'),
        emissiveIntensity: 0.24,
      }),
      dissolveUniforms,
    ),
  );
  const satellites = new THREE.InstancedMesh(satGeo, satMat, SATELLITE_COUNT);
  satellites.name = 'AgentMicroSatellites';
  pivotGroup.add(satellites);

  // ---------------------------------------------------------------------------
  // 11. 3x Orbital Track Hairlines (Draw Call 11)
  // ---------------------------------------------------------------------------
  const orbitLinesGeo = trackGeo(buildOrbitTracksGeometry());
  const orbitLinesMat = trackMat(
    new THREE.LineBasicMaterial({
      color: new THREE.Color('#6E56CF'),
      opacity: 0.16,
      transparent: true,
      depthWrite: false,
    }),
  );
  const orbitLines = new THREE.LineSegments(orbitLinesGeo, orbitLinesMat);
  orbitLines.name = 'KeplerianOrbitHairlines';
  orbitLines.userData.skipMorphSample = true;
  orbitLines.userData.skipSurfaceSample = true;
  pivotGroup.add(orbitLines);

  // ---------------------------------------------------------------------------
  // 12. Price band: the synthetic aluminium market the 1st-place bot traded
  // ---------------------------------------------------------------------------
  const priceUniforms = { uReveal: { value: 0 }, uOpacity: { value: 0 } };
  const priceMesh = new THREE.Mesh(
    trackGeo(buildPriceBandGeometry()),
    trackMat(
      new THREE.ShaderMaterial({
        name: 'OnlyChudsPriceBand',
        uniforms: priceUniforms,
        vertexShader: /* glsl */ `
          attribute vec3 aBand;
          varying vec3 vBand;
          void main() {
            vBand = aBand;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uReveal;
          uniform float uOpacity;
          varying vec3 vBand;
          void main() {
            if (vBand.x > uReveal) discard;
            float below = (1.0 - vBand.y) * vBand.z;
            float px = max(fwidth(below), 0.0001);
            float line = 1.0 - smoothstep(0.012, 0.012 + px * 1.5, below);
            float head = exp(-(uReveal - vBand.x) * 60.0) * step(uReveal, 0.999);
            float fill = 0.05 + 0.24 * vBand.y * vBand.y;
            vec3 color = mix(vec3(0.27, 0.19, 0.72), vec3(0.80, 0.74, 1.0), line);
            gl_FragColor = vec4(color * (1.0 + head * 0.5), (max(line * 0.95, fill) + head * 0.25) * uOpacity);
          }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    ),
  );
  priceMesh.name = 'AluminiumPriceBand';
  priceMesh.userData.skipMorphSample = true;
  priceMesh.userData.skipSurfaceSample = true;
  priceMesh.renderOrder = 6;
  eqRingGroup.add(priceMesh);

  // Add podCores after podCowlings/Clasps for clean depth ordering
  triadGroup.add(podCores);

  // ---------------------------------------------------------------------------
  // Pre-allocated scratch math & colors (zero per-frame allocations)
  // ---------------------------------------------------------------------------
  const scratchMat = new THREE.Matrix4();
  const scratchPos = new THREE.Vector3();
  const scratchTarget = new THREE.Vector3();
  const scratchQuat = new THREE.Quaternion();
  const scratchScale = new THREE.Vector3(1, 1, 1);
  const scratchColor = new THREE.Color();
  const scratchEuler = new THREE.Euler();
  const scratchLookMat = new THREE.Matrix4();
  const scratchVel = new THREE.Vector3();
  const scratchUp = new THREE.Vector3(0, 1, 0);

  const trackQuats: THREE.Quaternion[] = ORBIT_TILTS.map(([tx, ty, tz]) => {
    scratchEuler.set(tx, ty, tz, 'YXZ');
    return new THREE.Quaternion().setFromEuler(scratchEuler);
  });

  const colCoreIdle = new THREE.Color('#3B3166');
  const colCoreIris = new THREE.Color('#9B87F5');
  const colCoreGlow = new THREE.Color('#C4B5FD');
  const colCorePearl = new THREE.Color('#ECEAF4');
  const colVernierBase = new THREE.Color('#4B4670');
  const colVernierMajor = new THREE.Color('#8A79D6');
  const colVernierPin = new THREE.Color('#C4B5FD');
  const colSatBase = new THREE.Color('#342F5C');
  const colSatIris = new THREE.Color('#9B87F5');
  const colSatPearl = new THREE.Color('#ECEAF4');

  const nodeWeights = new Float32Array([0.35, 0.35, 0.35]);
  const nodeTargets = new Float32Array([0.35, 0.35, 0.35]);

  let hoveredNodeIndex = -1;

  // ---------------------------------------------------------------------------
  // Populate all InstancedMesh matrices & instanceColors immediately at init
  // (Ensures USE_INSTANCING_COLOR compiles cleanly and no zero scales exist)
  // ---------------------------------------------------------------------------
  for (let i = 0; i < POD_COUNT; i++) {
    const a = TRIAD_ANGLES[i];
    scratchPos.set(Math.sin(a) * REF_POD_RADIUS, 0, Math.cos(a) * REF_POD_RADIUS);
    scratchTarget.set(0, 0, 0);
    // Matrix lookAt points local -Z toward target (0, 0, 0) for camera-like orientation
    scratchLookMat.lookAt(scratchPos, scratchTarget, scratchUp);
    scratchQuat.setFromRotationMatrix(scratchLookMat);
    scratchScale.set(1, 1, 1);
    scratchMat.compose(scratchPos, scratchQuat, scratchScale);

    podCowlings.setMatrixAt(i, scratchMat);
    podClasps.setMatrixAt(i, scratchMat);
    podCores.setMatrixAt(i, scratchMat);

    scratchColor.copy(colCoreIris);
    podCores.setColorAt(i, scratchColor);
  }
  podCowlings.instanceMatrix.needsUpdate = true;
  podClasps.instanceMatrix.needsUpdate = true;
  podCores.instanceMatrix.needsUpdate = true;
  if (podCores.instanceColor) podCores.instanceColor.needsUpdate = true;

  for (let i = 0; i < VERNIER_COUNT; i++) {
    const angle = (i / VERNIER_COUNT) * TWO_PI;
    const isPrimaryPin = i === 0 || i === 12 || i === 24;
    const isMajor = i % 3 === 0;
    const tickRadius = isPrimaryPin ? 1.805 : 1.828;

    scratchPos.set(Math.sin(angle) * tickRadius, 0, Math.cos(angle) * tickRadius);
    scratchTarget.set(0, 0, 0);
    scratchLookMat.lookAt(scratchPos, scratchTarget, scratchUp);
    scratchQuat.setFromRotationMatrix(scratchLookMat);

    const lenScale = isPrimaryPin ? 1.48 : isMajor ? 1.15 : 0.78;
    const widthScale = isPrimaryPin ? 1.32 : isMajor ? 1.0 : 0.82;
    scratchScale.set(widthScale, isPrimaryPin ? 1.25 : 0.92, lenScale);
    scratchMat.compose(scratchPos, scratchQuat, scratchScale);
    vernierTicks.setMatrixAt(i, scratchMat);

    vernierTicks.setColorAt(
      i,
      isPrimaryPin ? colVernierPin : isMajor ? colVernierMajor : colVernierBase,
    );
  }
  vernierTicks.instanceMatrix.needsUpdate = true;
  if (vernierTicks.instanceColor) vernierTicks.instanceColor.needsUpdate = true;

  for (let i = 0; i < SATELLITE_COUNT; i++) {
    const trackIdx = Math.floor(i / SATS_PER_TRACK);
    const localIdx = i % SATS_PER_TRACK;
    const radius = ORBIT_RADII[trackIdx];
    const angle = (localIdx / SATS_PER_TRACK) * TWO_PI;
    const tq = trackQuats[trackIdx];

    scratchPos.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius).applyQuaternion(tq);
    const sign = ORBIT_SPEEDS[trackIdx] >= 0 ? 1 : -1;
    scratchVel.set(-Math.sin(angle) * sign, 0, Math.cos(angle) * sign).applyQuaternion(tq).normalize();
    scratchTarget.copy(scratchPos).add(scratchVel);

    scratchLookMat.lookAt(scratchTarget, scratchPos, scratchUp);
    scratchQuat.setFromRotationMatrix(scratchLookMat);
    const satScale = localIdx % 3 === 0 ? 1.16 : 0.88;
    scratchScale.set(satScale, satScale, satScale);
    scratchMat.compose(scratchPos, scratchQuat, scratchScale);
    satellites.setMatrixAt(i, scratchMat);

    const col = localIdx === 0 ? colSatPearl : localIdx % 2 === 0 ? colSatIris : colSatBase;
    satellites.setColorAt(i, col);
  }
  satellites.instanceMatrix.needsUpdate = true;
  if (satellites.instanceColor) satellites.instanceColor.needsUpdate = true;

  // Initial framing defaults (updated every frame by update())
  root.scale.setScalar(0.88);
  root.position.set(1.03, 0.2, 0);

  // ---------------------------------------------------------------------------
  // Helper to sync morph uniforms onto both dissolve uniform blocks
  // ---------------------------------------------------------------------------
  function syncMorphUniforms(
    amount: number,
    mode: number,
    direction: number,
    cx: number,
    cy: number,
    cz: number,
  ): void {
    dissolveUniforms.uMorphAmount.value = amount;
    dissolveUniforms.uMorphMode.value = mode;
    dissolveUniforms.uMorphDirection.value = direction;
    dissolveUniforms.uMorphCenter.value.set(cx, cy, cz);

    vernierDissolveUniforms.uMorphAmount.value = amount;
    vernierDissolveUniforms.uMorphMode.value = mode;
    vernierDissolveUniforms.uMorphDirection.value = direction;
    vernierDissolveUniforms.uMorphCenter.value.set(cx, cy, cz);
  }

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------
  function setHoveredNode(index: number): void {
    hoveredNodeIndex = index >= 0 && index < POD_COUNT ? index : -1;
  }

  function update(
    progress: number,
    time: number,
    pointer: PointerState,
    isMobile: boolean,
  ): void {
    const p = clamp01(progress);
    const inRange = p >= 0.590 && p <= 0.790;
    root.visible = inRange;
    if (!inRange) {
      return;
    }

    // Framing
    if (isMobile) {
      root.scale.setScalar(0.56);
      root.position.set(0, 0.62, 0);
    } else {
      // Keep the ring clear of the text, also on squarer windows.
      const narrow = clamp01((1.6 - window.innerWidth / window.innerHeight) / 0.27);
      root.scale.setScalar(0.88 - 0.06 * narrow);
      root.position.set(1.03 + 0.42 * narrow, 0.16, 0);
    }

    // Morph bridge dissolve / assemble evaluation
    let morphAmount = 0.0;
    let morphMode = entryBridge.modeB;
    let morphDirection = -1.0;

    if (p <= entryBridge.pEnd) {
      const morphT = clamp01(
        (p - entryBridge.pStart) / Math.max(entryBridge.pEnd - entryBridge.pStart, 1e-6),
      );
      morphAmount = 1.0 - computeDissolveAmounts(morphT).assembleB;
      morphMode = entryBridge.modeB; // 2: radial in
      morphDirection = -1.0;
    } else if (p >= exitBridge.pStart) {
      const morphT = clamp01(
        (p - exitBridge.pStart) / Math.max(exitBridge.pEnd - exitBridge.pStart, 1e-6),
      );
      morphAmount = computeDissolveAmounts(morphT).dissolveA;
      morphMode = exitBridge.modeA; // 1: radial out
      morphDirection = 1.0;
    }

    syncMorphUniforms(
      morphAmount,
      morphMode,
      morphDirection,
      root.position.x,
      root.position.y,
      root.position.z,
    );

    // Damped pointer parallax
    const damping = computeMorphParallaxDamping(p);
    const px = pointer.active ? pointer.smoothX : 0;
    const py = pointer.active ? pointer.smoothY : 0;
    pivotGroup.rotation.y = px * 0.24 * damping;
    pivotGroup.rotation.x = 0.14 - py * 0.16 * damping;

    // Continuous C2 scroll choreography for orbital convergence
    // Entry (0.595 -> 0.650): 2.18 -> 1.46
    // Plateau (0.648 -> 0.718): 1.46 -> 1.12 (tight equilateral consensus lock)
    // Exit (0.730 -> 0.785): 1.12 -> 1.72 (bloom outward)
    const entryEase = smootherstep(entryBridge.pStart, entryBridge.pEnd, p);
    const lockEase = smootherstep(0.648, 0.718, p);
    const exitEase = smootherstep(exitBridge.pStart, exitBridge.pEnd, p);

    let podRadius = 2.18 + (1.46 - 2.18) * entryEase;
    podRadius += (1.12 - 1.46) * lockEase;
    podRadius += (1.72 - 1.12) * exitEase;

    // Consensus lock intensity across late plateau
    const plateauLock =
      smoothstep(0.706, 0.728, p) * (1.0 - smoothstep(0.742, 0.770, p));

    // Sequential node highlighting: 0 -> 1 -> 2 -> ALL (overridden when hoveredNodeIndex >= 0)
    if (hoveredNodeIndex >= 0) {
      for (let i = 0; i < POD_COUNT; i++) {
        nodeTargets[i] = i === hoveredNodeIndex ? 1.0 : 0.14;
      }
    } else {
      const n0Window =
        smoothstep(0.636, 0.648, p) * (1.0 - smoothstep(0.664, 0.674, p));
      const n1Window =
        smoothstep(0.662, 0.672, p) * (1.0 - smoothstep(0.688, 0.698, p));
      const n2Window =
        smoothstep(0.686, 0.696, p) * (1.0 - smoothstep(0.712, 0.722, p));
      const allWindow = smoothstep(0.706, 0.726, p);

      nodeTargets[0] = Math.max(0.24, Math.max(n0Window, allWindow));
      nodeTargets[1] = Math.max(0.24, Math.max(n1Window, allWindow));
      nodeTargets[2] = Math.max(0.24, Math.max(n2Window, allWindow));
    }

    for (let i = 0; i < POD_COUNT; i++) {
      nodeWeights[i] += (nodeTargets[i] - nodeWeights[i]) * 0.14;
    }

    // Core crystal & exo-cage gentle counter-rotation
    const hoverBoost = hoveredNodeIndex >= 0 ? 0.25 : 0.0;
    crystalPulseUniform.value = clamp01(plateauLock + hoverBoost);
    crystalMesh.rotation.y = time * 0.22 + p * 2.1;
    crystalMesh.rotation.z = Math.sin(time * 0.45) * 0.06;
    exoCageMesh.rotation.y = crystalMesh.rotation.y;
    exoCageMesh.rotation.z = crystalMesh.rotation.z;

    // Inner luminous decision seed counter-rotating & pulsing brightly on lock
    seedMesh.rotation.y = -time * 0.72 - p * 3.8;
    seedMesh.rotation.x = time * 0.48;
    const seedBreath = 1.0 + plateauLock * 0.14 + Math.sin(time * 2.8) * 0.03;
    seedMesh.scale.setScalar(seedBreath);
    seedMat.emissiveIntensity =
      0.85 + plateauLock * 0.60 + Math.sin(time * 3.2) * 0.04;

    // Triad orbital spin: spirals in on entry, settles majestically on plateau
    const entrySpiral = (1.0 - entryEase) * -1.45;
    const exitSpin = exitEase * 0.85;
    triadGroup.rotation.y = POD_BASE_PHASE + entrySpiral + (p - 0.65) * 2.4 + exitSpin + time * 0.12;
    triadGroup.rotation.x = Math.sin(time * 0.38) * 0.05;

    // Update 3 triad pods (cowlings, clasps, optical agent cores)
    for (let i = 0; i < POD_COUNT; i++) {
      const a = TRIAD_ANGLES[i];
      const bobY = Math.sin(time * 1.15 + i * (TWO_PI / 3)) * 0.055 * (1.0 - plateauLock * 0.45);
      scratchPos.set(Math.sin(a) * podRadius, bobY, Math.cos(a) * podRadius);
      scratchTarget.set(0, bobY * 0.25, 0);

      scratchLookMat.lookAt(scratchPos, scratchTarget, scratchUp);
      scratchQuat.setFromRotationMatrix(scratchLookMat);

      const activeW = nodeWeights[i];
      const podScale = 0.96 + activeW * 0.06;
      scratchScale.set(podScale, podScale, podScale);
      scratchMat.compose(scratchPos, scratchQuat, scratchScale);

      podCowlings.setMatrixAt(i, scratchMat);
      podClasps.setMatrixAt(i, scratchMat);
      podCores.setMatrixAt(i, scratchMat);

      // Pulse optical agent core from muted iris -> electric iris -> soft violet glow / pearl
      if (activeW > 0.65) {
        const hi = (activeW - 0.65) / 0.35;
        scratchColor.copy(colCoreGlow).lerp(colCorePearl, hi * 0.55);
      } else {
        scratchColor.copy(colCoreIdle).lerp(colCoreIris, clamp01(activeW / 0.65));
      }
      podCores.setColorAt(i, scratchColor);
    }
    podCowlings.instanceMatrix.needsUpdate = true;
    podClasps.instanceMatrix.needsUpdate = true;
    podCores.instanceMatrix.needsUpdate = true;
    if (podCores.instanceColor) podCores.instanceColor.needsUpdate = true;

    podCoreMat.emissiveIntensity = 0.85 + plateauLock * 0.32 + hoverBoost * 0.45;

    // Update geodesic consensus signal arcs uniforms
    arcUniforms.uTime.value = time;
    arcUniforms.uPodRadius.value = podRadius;
    arcUniforms.uNodeWeights.value.set(nodeWeights[0], nodeWeights[1], nodeWeights[2]);
    arcUniforms.uConsensusLock.value = plateauLock;

    // Equatorial telemetry ring slow precision counter-rotation
    eqRingGroup.rotation.x = EQUATORIAL_TILT_X + Math.sin(time * 0.31) * 0.03;
    eqRingGroup.rotation.z = EQUATORIAL_TILT_Z + Math.cos(time * 0.27) * 0.02;
    eqRingGroup.rotation.y = -time * 0.16 - p * 1.4;

    // Update 18 micro-prism agent satellites along 3 inclined Keplerian tracks
    for (let i = 0; i < SATELLITE_COUNT; i++) {
      const trackIdx = Math.floor(i / SATS_PER_TRACK);
      const localIdx = i % SATS_PER_TRACK;
      const radius = ORBIT_RADII[trackIdx];
      const speed = ORBIT_SPEEDS[trackIdx];
      const sign = speed >= 0 ? 1 : -1;
      const angle = (localIdx / SATS_PER_TRACK) * TWO_PI + time * speed + p * (2.6 * sign);
      const tq = trackQuats[trackIdx];

      scratchPos.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius).applyQuaternion(tq);
      scratchVel.set(-Math.sin(angle) * sign, 0, Math.cos(angle) * sign).applyQuaternion(tq).normalize();
      scratchTarget.copy(scratchPos).add(scratchVel);

      scratchLookMat.lookAt(scratchTarget, scratchPos, scratchUp);
      scratchQuat.setFromRotationMatrix(scratchLookMat);

      const satScale = (localIdx % 3 === 0 ? 1.16 : 0.88) * (1.0 + plateauLock * 0.10);
      scratchScale.set(satScale, satScale, satScale);
      scratchMat.compose(scratchPos, scratchQuat, scratchScale);
      satellites.setMatrixAt(i, scratchMat);
    }
    satellites.instanceMatrix.needsUpdate = true;

    // Fade hairline orbit tracks cleanly with morph amount
    priceUniforms.uReveal.value = 0.02 + 0.98 * smoothstep(0.640, 0.700, p);
    priceUniforms.uOpacity.value = 1.0 - smoothstep(0.0, 0.6, morphAmount);
    priceMesh.visible = priceUniforms.uOpacity.value > 0.002;

    orbitLinesMat.opacity = 0.16 * (1.0 - smoothstep(0.0, 0.85, morphAmount));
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
    group: root,
    setHoveredNode,
    update,
    dispose,
  };
}
