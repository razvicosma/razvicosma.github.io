import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import { SIMPLEX_3D_GLSL, CURL_NOISE_GLSL } from '../shaders/noise';
import { createMorphDissolveUniforms, applyMorphDissolve } from '../shaders/morphDissolve';
import {
  MORPH_BRIDGES,
  MORPH_FIELD_GLSL,
  clamp01,
  smoothstep,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
} from '../shaders/morphField';

const ENTRY_BRIDGE = MORPH_BRIDGES[1]; // 0.345 -> 0.400 (Chronometer -> OctVolume, modeB = 2 radial in)
const EXIT_BRIDGE = MORPH_BRIDGES[2];  // 0.470 -> 0.525 (OctVolume -> Silicon, modeA = 1 radial out)

const VISIBLE_MIN_P = 0.340;
const VISIBLE_MAX_P = 0.530;

const SLICE_COUNT = 24;
const SPARSE_SLICE_COUNT = 5;
const MOBILE_SLICE_COUNT = 16;

// Reordered so the 5 sparse anchor slices occupy slots 0..4, followed by 11 evenly
// interleaved slices in slots 5..15 (mobile count = 16), and the remaining 8 in slots 16..23.
const SLICE_ORDER: readonly number[] = [
  0, 5, 11, 17, 23,
  2, 3, 6, 8, 9, 12, 14, 15, 18, 20, 21,
  1, 4, 7, 10, 13, 16, 19, 22,
];

const VOLUME_WIDTH = 4.2;
const VOLUME_HEIGHT = 1.52;
const VOLUME_DEPTH = 2.8;
const SLICE_Z_SPAN = 2.72;
const BRUCH_DATUM_Y = -0.25;
const CORNER_OFFSET = 0.045;
const SCAN_Z_AMPLITUDE = 1.28;
const SCAN_SPEED = 0.52;

const MOTE_COUNT = 260;

interface DrusenPeak {
  x: number;
  z: number;
  amp: number;
  sx: number;
  sz: number;
}

const DRUSEN_PEAKS: readonly DrusenPeak[] = [
  { x: 0.06, z: 0.08, amp: 0.54, sx: 0.42, sz: 0.36 },
  { x: -0.68, z: -0.26, amp: 0.40, sx: 0.36, sz: 0.32 },
  { x: 0.74, z: -0.18, amp: 0.36, sx: 0.34, sz: 0.30 },
  { x: -0.28, z: 0.56, amp: 0.30, sx: 0.30, sz: 0.28 },
  { x: 0.52, z: 0.52, amp: 0.24, sx: 0.28, sz: 0.25 },
  { x: -1.18, z: 0.22, amp: 0.20, sx: 0.32, sz: 0.28 },
  { x: 1.24, z: -0.52, amp: 0.17, sx: 0.28, sz: 0.24 },
];

interface SliceSlotMeta {
  physIdx: number;
  normIdx: number;
  isSparse: boolean;
  isOuter: boolean;
  baseZ: number;
  sparseRiseAmp: number;
  stagger: number;
}

function easeOutCubic(x: number): number {
  const t = clamp01(x);
  return 1 - (1 - t) * (1 - t) * (1 - t);
}

function deterministicRand(seed: number): number {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function evaluateDrusenHeight(x: number, z: number): number {
  let y = -0.24 + 0.042 * Math.cos(x * 0.85) * Math.cos(z * 1.05);

  for (let i = 0; i < DRUSEN_PEAKS.length; i++) {
    const peak = DRUSEN_PEAKS[i];
    const dx = x - peak.x;
    const dz = z - peak.z;
    const r2 = (dx * dx) / (2 * peak.sx * peak.sx) + (dz * dz) / (2 * peak.sz * peak.sz);
    y += peak.amp * Math.exp(-r2);
  }

  y += 0.012 * Math.sin(x * 4.8 + z * 3.1) * Math.cos(z * 5.2 - x * 2.1);
  return y;
}

function createCornerBracketGeometry(): THREE.ExtrudeGeometry {
  const arm = 0.22;
  const thick = 0.015;
  const chamfer = 0.018;

  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(arm, 0);
  shape.lineTo(arm, -thick);
  shape.lineTo(thick, -thick);
  shape.lineTo(thick, -arm);
  shape.lineTo(0, -arm);
  shape.lineTo(0, -chamfer);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.015,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0025,
    bevelSegments: 2,
  });
  geometry.translate(0, 0, -0.0075);
  return geometry;
}

function createCaliperLinesGeometry(): THREE.BufferGeometry {
  const hx = VOLUME_WIDTH * 0.5 + CORNER_OFFSET;
  const hy = VOLUME_HEIGHT * 0.5 + CORNER_OFFSET;
  const hz = VOLUME_DEPTH * 0.5 + CORNER_OFFSET;
  const tick = 0.18;

  const positions: number[] = [];
  const signs = [-1, 1];
  for (const sx of signs) {
    for (const sy of signs) {
      for (const sz of signs) {
        const cx = sx * hx;
        const cy = sy * hy;
        const cz = sz * hz;

        positions.push(cx, cy, cz, cx, cy, cz - sz * tick);
        positions.push(cx, cy, cz, cx - sx * (tick * 0.45), cy, cz);
        positions.push(cx, cy, cz, cx, cy - sy * (tick * 0.45), cz);
      }
    }
  }

  positions.push(-hx, -hy, -hz, -hx, -hy, hz);
  positions.push(hx, -hy, -hz, hx, -hy, hz);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

function createApexStemMergedGeometry(): THREE.BufferGeometry {
  // Fine vertical plumb hairline spanning local y in [0, 1]
  const stemRaw = new THREE.CylinderGeometry(0.0055, 0.0055, 1.0, 6, 1);
  stemRaw.translate(0, 0.5, 0);
  const stemGeo = stemRaw.toNonIndexed();
  stemRaw.dispose();

  const stemVerts = stemGeo.attributes.position.count;
  const stemIsRing = new Float32Array(stemVerts);
  stemGeo.setAttribute('aIsRing', new THREE.BufferAttribute(stemIsRing, 1));

  // Chamfered octagonal optical target ring centered at local y = 1.0
  const ringRaw = new THREE.TorusGeometry(0.048, 0.009, 4, 8);
  ringRaw.rotateX(-Math.PI / 2);
  ringRaw.translate(0, 1.0, 0);
  const ringGeo = ringRaw.toNonIndexed();
  ringRaw.dispose();

  const ringVerts = ringGeo.attributes.position.count;
  const ringIsRing = new Float32Array(ringVerts);
  ringIsRing.fill(1.0);
  ringGeo.setAttribute('aIsRing', new THREE.BufferAttribute(ringIsRing, 1));

  const merged = mergeGeometries([stemGeo, ringGeo], false);
  stemGeo.dispose();
  ringGeo.dispose();

  if (!merged) {
    throw new Error('OctVolumeAssembly: failed to merge drusen apex stem geometry');
  }

  return merged;
}

const SHARED_MORPH_DISSOLVE_UNIFORMS_GLSL = /* glsl */ `
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${MORPH_FIELD_GLSL}
`;

const SHARED_MORPH_DISSOLVE_EVAL_GLSL = /* glsl */ `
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
`;

const SAFE_NORMALIZE_GLSL = /* glsl */ `
  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 0.0, 1.0);
  }
`;

const SLICE_VERTEX_SHADER = /* glsl */ `
  attribute float aSliceAlpha;
  attribute float aSliceIndex;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying float vSliceZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;
    vAlpha = aSliceAlpha;
    vSliceIndex = aSliceIndex;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 transformedNormal = normal;
    float sliceZLocal = 0.0;

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      transformedNormal = mat3(instanceMatrix) * transformedNormal;
      sliceZLocal = instanceMatrix[3].z;
    #endif

    vSliceZ = sliceZLocal;

    vec4 worldPos = modelMatrix * localPos;
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * transformedNormal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SLICE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uScanZ;
  ${SHARED_MORPH_DISSOLVE_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying float vSliceZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    if (vAlpha <= 0.003) discard;
    ${SHARED_MORPH_DISSOLVE_EVAL_GLSL}

    bool isSparse = vIsSparse > 0.5;

    // 3D-coherent macula envelope so drusen domes peak cleanly through central slices
    // and flatten peripherally across the stack
    float sliceDx = (vSliceIndex - 0.5) * 2.15;
    float maculaEnv = exp(-(sliceDx * sliceDx) * 1.45);
    float uvCenterDx = (vUv.x - 0.5) * 2.4;
    float radialArch = exp(-(uvCenterDx * uvCenterDx) * 1.25);
    float drusenUvShift = maculaEnv * radialArch * 0.048;

    vec2 sampleUv = vec2(
      clamp(vUv.x + (vSliceIndex - 0.5) * 0.015, 0.0, 1.0),
      clamp(vUv.y + drusenUvShift, 0.0, 1.0)
    );

    vec4 tex = texture2D(uOctMap, sampleUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.02, 0.34, luma) * 1.45;
    float scanSignal = clamp(tex.a * scanBand, 0.0, 1.0);

    // Live B-scan sweeping laser plane proximity flash
    float scanProx = 1.0 - smoothstep(0.0, 0.16, abs(vSliceZ - uScanZ));
    float scanFlash = scanProx * scanProx;

    // Architectural smoked-obsidian glass pane
    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float g = 1.0 - clamp(ndotv, 0.0, 1.0);
    float grazing = g * g * sqrt(max(g, 0.0001));

    vec3 glassBase = vec3(0.0549, 0.0588, 0.1216);  // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);   // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4

    // Crisp perimeter architectural frame
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.007, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.012, edgeY);
    float border = max(borderX, borderY);
    float borderAlpha = (isSparse ? 0.48 : 0.15) + scanFlash * 0.48;

    // Subtle internal measurement crosshair tick mark along slice center
    float centerLine = (1.0 - smoothstep(0.0, 0.003, abs(vUv.x - 0.5))) * (isSparse ? 0.18 : 0.06);

    vec3 scanTint = mix(tex.rgb * 1.25, mix(iris, pearl, smoothstep(0.28, 0.85, luma)), 0.38);
    vec3 sliceColor = mix(glassBase, amethyst, grazing * 0.45);
    sliceColor = mix(sliceColor, scanTint, scanSignal);

    // Live laser interrogation flash in crisp Cool Mist Pearl #ECEAF4
    vec3 edgeRim = mix(mix(amethyst, violetGlow, 0.55), pearl, clamp(scanFlash * 0.95 + morphCliffFactor * 0.35, 0.0, 1.0));
    sliceColor += edgeRim * border * ((isSparse ? 0.62 : 0.22) + scanFlash * 0.85);
    sliceColor += pearl * scanFlash * (scanSignal * 0.55 + 0.08);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    // Gentle back-face dimming for clean double-sided depth hierarchy
    float facingDim = gl_FrontFacing ? 1.0 : 0.65;
    sliceColor *= facingDim;

    // Fracture cliff & stress-crack glow locked identically to solid PBR parts
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      vec3 cliffGlow = mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.05);
      sliceColor += cliffGlow;
    }

    float glassAlpha = (isSparse ? 0.058 : 0.030) + grazing * (isSparse ? 0.072 : 0.038);
    float scanAlphaWeight = isSparse ? 0.84 : 0.46;
    float finalAlpha = clamp(
      glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25 + scanFlash * 0.16,
      0.0,
      0.94
    );
    finalAlpha = clamp(finalAlpha + morphCliffFactor * 0.55 + morphCrackFactor * 0.22, 0.0, 0.98);
    finalAlpha *= vAlpha * (gl_FrontFacing ? 1.0 : 0.86);

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`;

const RPE_VERTEX_SHADER = /* glsl */ `
  attribute float aElevation;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;
    vElevation = aElevation;
    vLocalPos = position;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * normal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const RPE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uScanZ;
  ${SHARED_MORPH_DISSOLVE_UNIFORMS_GLSL}

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    ${SHARED_MORPH_DISSOLVE_EVAL_GLSL}

    // Scroll-driven ResUNet reconstruction scanline sweep across X in [-2.28, +2.28]
    float scanX = mix(-2.28, 2.28, uReveal);
    float distToScan = vLocalPos.x - scanX;
    float revealed = 1.0 - smoothstep(-0.04, 0.16, distToScan);
    float dScan = distToScan / 0.032;
    float scanWave = exp(-(dScan * dScan)) * smoothstep(0.005, 0.04, uReveal) * (1.0 - smoothstep(0.95, 0.998, uReveal));

    // Faint structural topology wireframe visible before reconstruction scan completes
    float preRevealBase = 0.22;

    // Live traveling Z-axis tomographic ridge line driven by B-scan laser plane
    float dzScan = (vLocalPos.z - uScanZ) / 0.042;
    float liveRidge = exp(-(dzScan * dzScan));
    float dzBand = (vLocalPos.z - uScanZ) / 0.16;
    float liveBand = exp(-(dzBand * dzBand));

    // Palette (Obsidian, Midnight Indigo & Smoked Violet)
    vec3 indigo = vec3(0.05490, 0.05882, 0.12157);     // #0E0F1F
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176);   // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Fresnel rim glow
    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float f = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = f * f * sqrt(max(f, 0.0001));

    // Crisp hypsometric iso-elevation contours via screen-space derivatives
    float majorCoord = vElevation * 12.0;
    float majorFw = max(fwidth(majorCoord), 0.0005);
    float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / majorFw;
    float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

    float minorCoord = vElevation * 36.0;
    float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / (majorFw * 3.0);
    float minorLine = (1.0 - smoothstep(0.0, 1.1, minorDist)) * 0.48;

    // Fine coordinate mesh grid
    vec2 gridUv = vUv * vec2(28.0, 18.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.18, min(gridDist.x, gridDist.y));

    // Hypsometric depth shading: #0E0F1F -> #6E56CF -> #9B87F5 -> #ECEAF4
    vec3 surfaceColor = mix(indigo, amethyst * 0.85, smoothstep(0.08, 0.52, vElevation));
    surfaceColor = mix(surfaceColor, iris, smoothstep(0.46, 0.82, vElevation) * 0.65);
    surfaceColor = mix(surfaceColor, pearl, smoothstep(0.80, 1.0, vElevation) * 0.42);

    // Smoked-amethyst Fresnel rim
    surfaceColor += amethyst * fresnel * 0.90;
    surfaceColor += iris * (fresnel * fresnel) * 0.34;

    // Topographic contours & coordinate grid
    surfaceColor += amethyst * gridLine * 0.14;
    surfaceColor = mix(surfaceColor, iris, minorLine * 0.62);
    surfaceColor = mix(surfaceColor, violetGlow, majorLine * 0.88);
    surfaceColor = mix(surfaceColor, pearl, majorLine * smoothstep(0.72, 1.0, vElevation) * 0.55);

    // Gentle crest pulse along drusen peaks
    float peakPulse = 0.055 * sin(uTime * 1.4 - vElevation * 6.0) * smoothstep(0.55, 0.95, vElevation);
    surfaceColor += violetGlow * max(peakPulse, 0.0);

    // Reconstruction X-axis scanline leading edge
    surfaceColor += mix(iris, pearl, 0.45) * scanWave * 0.92;

    // Live traveling Z-axis tomographic ridge line & soft band illumination
    surfaceColor += violetGlow * liveBand * (0.24 + majorLine * 0.42 + smoothstep(0.45, 0.95, vElevation) * 0.35);
    surfaceColor += pearl * liveRidge * (0.95 + majorLine * 0.65);

    if (!gl_FrontFacing) {
      surfaceColor *= 0.62;
    }

    // Shared fracture cliff & stress-crack radiance
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      surfaceColor += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    float edgeFade = smoothstep(0.0, 0.04, vUv.x)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.x)
                   * smoothstep(0.0, 0.04, vUv.y)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.y);

    float revealedFactor = mix(preRevealBase, 1.0, revealed);
    float surfaceAlpha = 0.58 + fresnel * 0.32 + majorLine * 0.38 + minorLine * 0.18 + gridLine * 0.08;
    float alpha = surfaceAlpha * revealedFactor + scanWave * 0.62 + liveRidge * 0.42 + liveBand * 0.12;
    alpha = clamp(alpha + morphCliffFactor * 0.55 + morphCrackFactor * 0.25, 0.0, 0.98);
    alpha *= edgeFade * (gl_FrontFacing ? 1.0 : 0.78);

    gl_FragColor = vec4(surfaceColor, alpha);
  }
`;

const BRUCH_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const BRUCH_FRAGMENT_SHADER = /* glsl */ `
  uniform float uScanZ;
  ${SHARED_MORPH_DISSOLVE_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    ${SHARED_MORPH_DISSOLVE_EVAL_GLSL}

    vec2 centered = (vUv - 0.5) * 2.0;
    float radialDist = length(centered);
    float radialFade = 1.0 - smoothstep(0.45, 1.02, radialDist);

    vec2 gridUv = vUv * vec2(24.0, 16.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.15, min(gridDist.x, gridDist.y));

    vec2 majorUv = vUv * vec2(6.0, 4.0);
    vec2 majorDist = abs(fract(majorUv - 0.5) - 0.5) / max(fwidth(majorUv), vec2(0.0005));
    float majorLine = 1.0 - smoothstep(0.0, 1.35, min(majorDist.x, majorDist.y));

    // Subtle live B-scan ground trace line across Bruch's Membrane
    float dz = (vLocalPos.z - uScanZ) / 0.032;
    float scanTrace = exp(-(dz * dz));

    vec3 indigo = vec3(0.0549, 0.0588, 0.1216);      // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);    // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD

    vec3 color = mix(indigo, amethyst, gridLine * 0.42 + majorLine * 0.36);
    color += iris * majorLine * 0.25;
    color += violetGlow * scanTrace * 0.65;

    if (morphCliffFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 1.9);
    }

    float alpha = (0.045 + gridLine * 0.12 + majorLine * 0.14 + scanTrace * 0.26) * radialFade;
    alpha = clamp(alpha + morphCliffFactor * 0.3, 0.0, 0.52);

    gl_FragColor = vec4(color, alpha);
  }
`;

const SCAN_PLANE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCAN_PLANE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.003) discard;

    vec2 edge = min(vUv, 1.0 - vUv);
    vec2 fw = max(fwidth(vUv), vec2(0.0005));

    // Razor laser perimeter frame
    float frameX = 1.0 - smoothstep(0.0, 1.75, edge.x / fw.x);
    float frameY = 1.0 - smoothstep(0.0, 1.75, edge.y / fw.y);
    float perimeter = max(frameX, frameY);

    // Subtle soft inner optical glow hugging the perimeter laser frame
    float innerHaloX = 1.0 - smoothstep(0.0, 0.032, edge.x);
    float innerHaloY = 1.0 - smoothstep(0.0, 0.032, edge.y);
    float innerHalo = max(innerHaloX, innerHaloY);

    // Crisp corner bracket ticks on the interrogation frame
    float cornerX = 1.0 - smoothstep(0.06, 0.08, edge.x);
    float cornerY = 1.0 - smoothstep(0.10, 0.13, edge.y);
    float cornerTick = perimeter * max(cornerX * (1.0 - smoothstep(0.0, 0.004, edge.y)),
                                       cornerY * (1.0 - smoothstep(0.0, 0.003, edge.x)));

    // Subtle optical scanline micro-grain inside the sheet
    float microLine = 0.5 + 0.5 * sin(vUv.y * 120.0);
    float sheetAlpha = 0.038 + innerHalo * 0.065 + microLine * 0.012;
    sheetAlpha = min(sheetAlpha, 0.14);

    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);       // #ECEAF4

    vec3 color = mix(iris, violetGlow, innerHalo * 0.72 + 0.25);
    color = mix(color, pearl, clamp(perimeter * 0.85 + cornerTick * 0.5, 0.0, 1.0));

    float alpha = clamp(sheetAlpha + perimeter * 0.78 + cornerTick * 0.2, 0.0, 0.92) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

const APEX_STEM_VERTEX_SHADER = /* glsl */ `
  attribute float aIsRing;
  attribute float aStemHeight;
  attribute float aPeakZ;

  varying float vIsRing;
  varying float vStemFrac;
  varying float vPeakZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vIsRing = aIsRing;
    vPeakZ = aPeakZ;

    vec3 instOrigin = vec3(0.0);
    #ifdef USE_INSTANCING
      instOrigin = instanceMatrix[3].xyz;
    #endif

    // Keep chamfered octagonal ring strictly undistorted while stem stretches exactly to peakY + 0.12
    vec3 localP;
    if (aIsRing < 0.5) {
      localP = vec3(position.x, position.y * aStemHeight, position.z);
    } else {
      localP = vec3(position.x, aStemHeight + (position.y - 1.0), position.z);
    }

    vStemFrac = clamp(localP.y / max(aStemHeight, 0.001), 0.0, 1.0);

    vec4 worldPos = modelMatrix * vec4(instOrigin + localP, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec4 mvPosition = viewMatrix * worldPos;
    vViewNormal = safeNormalize(normalMatrix * normal);
    vViewDir = safeNormalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const APEX_STEM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uScanZ;
  ${SHARED_MORPH_DISSOLVE_UNIFORMS_GLSL}

  varying float vIsRing;
  varying float vStemFrac;
  varying float vPeakZ;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    ${SHARED_MORPH_DISSOLVE_EVAL_GLSL}

    float dzPeak = abs(vPeakZ - uScanZ);
    float scanHit = 1.0 - smoothstep(0.0, 0.24, dzPeak);
    float scanPulse = scanHit * scanHit;

    float ndotv = abs(dot(safeNormalize(vViewNormal), safeNormalize(vViewDir)));
    float rim = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = rim * rim;

    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);    // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);        // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);  // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);       // #ECEAF4

    vec3 stemColor = mix(amethyst, iris, smoothstep(0.1, 0.95, vStemFrac));
    vec3 ringColor = mix(violetGlow, pearl, 0.42 + fresnel * 0.45);
    vec3 color = mix(stemColor, ringColor, step(0.5, vIsRing));

    color = mix(color, pearl, scanPulse * 0.88);
    color += violetGlow * scanPulse * (vIsRing > 0.5 ? 0.55 : 0.28);

    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    float baseAlpha = vIsRing > 0.5 ? 0.92 : (0.30 + vStemFrac * 0.56);
    float alpha = clamp(baseAlpha + scanPulse * 0.25 + morphCliffFactor * 0.4, 0.0, 0.98);

    gl_FragColor = vec4(color, alpha);
  }
`;

const MOTE_VERTEX_SHADER = /* glsl */ `
  ${SIMPLEX_3D_GLSL}
  ${CURL_NOISE_GLSL}
  attribute float aSeed;
  attribute float aScale;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uDisperse;
  uniform float uExitSpread;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;
    float phase = aSeed * 6.2831853;
    pos.x += sin(uTime * 0.32 + phase) * 0.08;
    pos.y += cos(uTime * 0.27 + phase * 1.37) * 0.05;
    pos.z += sin(uTime * 0.24 + phase * 0.81) * 0.08;

    // Gentle radial coalescence on entry (Bridge 1)
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.55,
      cos(phase * 2.3) * 1.15,
      sin(phase * 4.7) * 1.35
    );
    pos += cloudOffset * uDisperse;

    // Subtle outward curl drift on exit (Bridge 2)
    vec3 exitDrift = curlNoise(pos * 0.6 + vec3(uTime * 0.22)) * (0.55 + aSeed * 0.45);
    float rLen = length(pos);
    vec3 radialDir = rLen > 0.0001 ? pos / rLen : vec3(0.0, 1.0, 0.0);
    pos += (radialDir * 0.9 + exitDrift) * uExitSpread;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);
    vAlpha = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
  }
`;

const MOTE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.18;

    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;

export function createOctVolumeAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'OctVolumeAssembly';
  // Keep visible initially so startup renderer.compile() pre-warms all shaders cleanly
  group.visible = true;

  const volumeRoot = new THREE.Group();
  group.add(volumeRoot);

  // Shared world-space morph dissolve uniforms locked across solid PBR + custom GLSL shaders
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: ENTRY_BRIDGE.modeB,
    span: 2.65,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    direction: -1.0,
  });

  // ---------------------------------------------------------------------------
  // 1. 24 Architectural Glass OCT Cross-Section Slices (split inner vs outer
  //    for smart surface sampling) + 10 Sparse Anchor Rails
  // ---------------------------------------------------------------------------
  const sliceSlots: SliceSlotMeta[] = [];
  const innerSlotList: SliceSlotMeta[] = [];
  const outerSlotList: SliceSlotMeta[] = [];

  for (let slot = 0; slot < SLICE_COUNT; slot++) {
    const physIdx = SLICE_ORDER[slot];
    const normIdx = physIdx / (SLICE_COUNT - 1);
    const isSparse = slot < SPARSE_SLICE_COUNT;
    const isOuter = Math.abs(normIdx - 0.5) > 0.32;
    const meta: SliceSlotMeta = {
      physIdx,
      normIdx,
      isSparse,
      isOuter,
      baseZ: -SLICE_Z_SPAN * 0.5 + normIdx * SLICE_Z_SPAN,
      sparseRiseAmp: isSparse ? 0.16 * Math.sin(physIdx * 1.9) : 0.0,
      stagger: isSparse ? 0.0 : normIdx * 0.028,
    };
    sliceSlots.push(meta);
    if (isOuter) {
      outerSlotList.push(meta);
    } else {
      innerSlotList.push(meta);
    }
  }

  function buildSliceBatch(list: SliceSlotMeta[]) {
    const count = list.length;
    const geo = new THREE.PlaneGeometry(VOLUME_WIDTH, VOLUME_HEIGHT);
    const alphas = new Float32Array(count);
    const indices = new Float32Array(count);
    const sparseFlags = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      indices[i] = list[i].normIdx;
      sparseFlags[i] = list[i].isSparse ? 1.0 : 0.0;
      alphas[i] = 1.0;
    }

    const alphaAttr = new THREE.InstancedBufferAttribute(alphas, 1);
    alphaAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aSliceAlpha', alphaAttr);
    geo.setAttribute('aSliceIndex', new THREE.InstancedBufferAttribute(indices, 1));
    geo.setAttribute('aIsSparse', new THREE.InstancedBufferAttribute(sparseFlags, 1));

    return { geo, alphas, alphaAttr };
  }

  const sliceMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uOctMap: { value: textures.octSlice },
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uMorphAmount: dissolveUniforms.uMorphAmount,
      uMorphMode: dissolveUniforms.uMorphMode,
      uMorphCenter: dissolveUniforms.uMorphCenter,
      uMorphSpan: dissolveUniforms.uMorphSpan,
      uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
      uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
      uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
      uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
    },
    vertexShader: SLICE_VERTEX_SHADER,
    fragmentShader: SLICE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const innerBatch = buildSliceBatch(innerSlotList);
  const innerSliceMesh = new THREE.InstancedMesh(innerBatch.geo, sliceMaterial, innerSlotList.length);
  innerSliceMesh.name = 'OctInnerSlices';
  innerSliceMesh.frustumCulled = false;
  innerSliceMesh.renderOrder = 2;
  innerSliceMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  innerSliceMesh.userData.morphSampleWeight = 0.15;

  const outerBatch = buildSliceBatch(outerSlotList);
  const outerSliceMesh = new THREE.InstancedMesh(outerBatch.geo, sliceMaterial, outerSlotList.length);
  outerSliceMesh.name = 'OctOuterSlices';
  outerSliceMesh.frustumCulled = false;
  outerSliceMesh.renderOrder = 2;
  outerSliceMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  outerSliceMesh.userData.skipMorphSample = true;
  outerSliceMesh.userData.skipSurfaceSample = true;

  volumeRoot.add(innerSliceMesh, outerSliceMesh);

  // Track slot->(batch, index) lookup without allocating inside update()
  const slotTargetBatch = new Uint8Array(SLICE_COUNT); // 0 = inner, 1 = outer
  const slotLocalIdx = new Uint16Array(SLICE_COUNT);
  {
    let ii = 0;
    let oi = 0;
    for (let slot = 0; slot < SLICE_COUNT; slot++) {
      if (sliceSlots[slot].isOuter) {
        slotTargetBatch[slot] = 1;
        slotLocalIdx[slot] = oi++;
      } else {
        slotTargetBatch[slot] = 0;
        slotLocalIdx[slot] = ii++;
      }
    }
  }

  const railGeo = new THREE.BoxGeometry(VOLUME_WIDTH + 0.02, 0.014, 0.018);
  const railMaterial = new THREE.MeshStandardMaterial({
    color: 0x24203d,
    metalness: 0.88,
    roughness: 0.26,
    normalMap: textures.brushedNormal,
    roughnessMap: textures.brushedRoughness,
    emissive: new THREE.Color(0x6e56cf),
    emissiveIntensity: 0.16,
    transparent: true,
    depthWrite: false,
    opacity: 0.58,
  });
  applyMorphDissolve(railMaterial, dissolveUniforms, 'oct-rail');

  const railMesh = new THREE.InstancedMesh(railGeo, railMaterial, SPARSE_SLICE_COUNT * 2);
  railMesh.name = 'OctAnchorRails';
  railMesh.frustumCulled = false;
  railMesh.renderOrder = 1;
  railMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  volumeRoot.add(railMesh);

  // ---------------------------------------------------------------------------
  // 2. Higher-Definition 96x64 3D RPE Topology + Bruch's Membrane Reference Datum
  // ---------------------------------------------------------------------------
  const rpeGeo = new THREE.PlaneGeometry(VOLUME_WIDTH, VOLUME_DEPTH, 96, 64);
  rpeGeo.rotateX(-Math.PI / 2);

  const rpePos = rpeGeo.attributes.position as THREE.BufferAttribute;
  const vertexCount = rpePos.count;
  const rawHeights = new Float32Array(vertexCount);

  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < vertexCount; i++) {
    const x = rpePos.getX(i);
    const z = rpePos.getZ(i);
    const y = evaluateDrusenHeight(x, z);
    rpePos.setY(i, y);
    rawHeights[i] = y;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  const heightSpan = Math.max(maxY - minY, 0.0001);
  const elevations = new Float32Array(vertexCount);
  for (let i = 0; i < vertexCount; i++) {
    elevations[i] = clamp01((rawHeights[i] - minY) / heightSpan);
  }
  rpeGeo.setAttribute('aElevation', new THREE.BufferAttribute(elevations, 1));
  rpeGeo.computeVertexNormals();

  const rpeMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uScanZ: { value: 0 },
      uMorphAmount: dissolveUniforms.uMorphAmount,
      uMorphMode: dissolveUniforms.uMorphMode,
      uMorphCenter: dissolveUniforms.uMorphCenter,
      uMorphSpan: dissolveUniforms.uMorphSpan,
      uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
      uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
      uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
      uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
    },
    vertexShader: RPE_VERTEX_SHADER,
    fragmentShader: RPE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const rpeMesh = new THREE.Mesh(rpeGeo, rpeMaterial);
  rpeMesh.name = 'OctRpeSurface';
  rpeMesh.renderOrder = 3;
  rpeMesh.userData.morphSampleWeight = 3.5;
  volumeRoot.add(rpeMesh);

  // Recessed Bruch's Membrane / Choroid Reference Datum
  const bruchGeo = new THREE.PlaneGeometry(VOLUME_WIDTH, VOLUME_DEPTH, 24, 16);
  bruchGeo.rotateX(-Math.PI / 2);

  const bruchMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uScanZ: { value: 0 },
      uMorphAmount: dissolveUniforms.uMorphAmount,
      uMorphMode: dissolveUniforms.uMorphMode,
      uMorphCenter: dissolveUniforms.uMorphCenter,
      uMorphSpan: dissolveUniforms.uMorphSpan,
      uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
      uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
      uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
      uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
    },
    vertexShader: BRUCH_VERTEX_SHADER,
    fragmentShader: BRUCH_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const bruchDatumMesh = new THREE.Mesh(bruchGeo, bruchMaterial);
  bruchDatumMesh.name = 'OctBruchDatum';
  bruchDatumMesh.position.y = BRUCH_DATUM_Y;
  bruchDatumMesh.renderOrder = 1;
  bruchDatumMesh.userData.skipMorphSample = true;
  bruchDatumMesh.userData.skipSurfaceSample = true;
  volumeRoot.add(bruchDatumMesh);

  // ---------------------------------------------------------------------------
  // 3. Live Volumetric B-Scan Sweeping Laser Plane (+1 draw call)
  // ---------------------------------------------------------------------------
  const scanPlaneGeo = new THREE.PlaneGeometry(VOLUME_WIDTH + 0.08, VOLUME_HEIGHT + 0.08);
  const scanPlaneMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 1.0 },
    },
    vertexShader: SCAN_PLANE_VERTEX_SHADER,
    fragmentShader: SCAN_PLANE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const scanPlaneMesh = new THREE.Mesh(scanPlaneGeo, scanPlaneMaterial);
  scanPlaneMesh.name = 'OctBScanLaserPlane';
  scanPlaneMesh.renderOrder = 5;
  scanPlaneMesh.userData.skipMorphSample = true;
  scanPlaneMesh.userData.skipSurfaceSample = true;
  volumeRoot.add(scanPlaneMesh);

  // ---------------------------------------------------------------------------
  // 4. 7 Instanced Drusen Biomarker Apex Stems (merged stem + octagonal target)
  // ---------------------------------------------------------------------------
  const apexStemGeo = createApexStemMergedGeometry();
  const stemHeights = new Float32Array(DRUSEN_PEAKS.length);
  const stemPeakZs = new Float32Array(DRUSEN_PEAKS.length);

  for (let i = 0; i < DRUSEN_PEAKS.length; i++) {
    const peak = DRUSEN_PEAKS[i];
    const peakY = evaluateDrusenHeight(peak.x, peak.z);
    stemHeights[i] = Math.max(peakY + 0.12 - BRUCH_DATUM_Y, 0.12);
    stemPeakZs[i] = peak.z;
  }

  apexStemGeo.setAttribute('aStemHeight', new THREE.InstancedBufferAttribute(stemHeights, 1));
  apexStemGeo.setAttribute('aPeakZ', new THREE.InstancedBufferAttribute(stemPeakZs, 1));

  const apexStemMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uScanZ: { value: 0 },
      uMorphAmount: dissolveUniforms.uMorphAmount,
      uMorphMode: dissolveUniforms.uMorphMode,
      uMorphCenter: dissolveUniforms.uMorphCenter,
      uMorphSpan: dissolveUniforms.uMorphSpan,
      uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
      uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
      uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
      uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
    },
    vertexShader: APEX_STEM_VERTEX_SHADER,
    fragmentShader: APEX_STEM_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const apexStemMesh = new THREE.InstancedMesh(apexStemGeo, apexStemMaterial, DRUSEN_PEAKS.length);
  apexStemMesh.name = 'OctDrusenApexStems';
  apexStemMesh.frustumCulled = false;
  apexStemMesh.renderOrder = 4;
  apexStemMesh.userData.morphSampleWeight = 1.5;
  volumeRoot.add(apexStemMesh);

  // ---------------------------------------------------------------------------
  // 5. Precision Measurement Frame (8 ExtrudeGeometry Corner Brackets) & Motes
  // ---------------------------------------------------------------------------
  const bracketGeo = createCornerBracketGeometry();
  const bracketMaterial = new THREE.MeshStandardMaterial({
    color: 0x262344,
    metalness: 0.9,
    roughness: 0.24,
    normalMap: textures.brushedNormal,
    roughnessMap: textures.brushedRoughness,
    emissive: new THREE.Color(0x6e56cf),
    emissiveIntensity: 0.1,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
  });
  applyMorphDissolve(bracketMaterial, dissolveUniforms, 'oct-bracket');

  const bracketMesh = new THREE.InstancedMesh(bracketGeo, bracketMaterial, 8);
  bracketMesh.name = 'OctCornerBrackets';
  bracketMesh.frustumCulled = false;
  bracketMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bracketMesh.userData.morphSampleWeight = 3.5;

  const caliperGeo = createCaliperLinesGeometry();
  const caliperMaterial = new THREE.LineBasicMaterial({
    color: 0x6e56cf,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const caliperLines = new THREE.LineSegments(caliperGeo, caliperMaterial);
  caliperLines.name = 'OctCaliperLines';
  caliperLines.userData.skipMorphSample = true;
  caliperLines.userData.skipSurfaceSample = true;
  volumeRoot.add(bracketMesh, caliperLines);

  const bracketCorners: Array<{ sx: number; sy: number; sz: number; rotZ: number }> = [
    { sx: -1, sy: 1, sz: -1, rotZ: 0 },
    { sx: -1, sy: 1, sz: 1, rotZ: 0 },
    { sx: 1, sy: 1, sz: -1, rotZ: -Math.PI / 2 },
    { sx: 1, sy: 1, sz: 1, rotZ: -Math.PI / 2 },
    { sx: 1, sy: -1, sz: -1, rotZ: Math.PI },
    { sx: 1, sy: -1, sz: 1, rotZ: Math.PI },
    { sx: -1, sy: -1, sz: -1, rotZ: Math.PI / 2 },
    { sx: -1, sy: -1, sz: 1, rotZ: Math.PI / 2 },
  ];

  // 260 fine atmospheric dust motes strictly inside the slice box
  const moteGeo = new THREE.BufferGeometry();
  const motePositions = new Float32Array(MOTE_COUNT * 3);
  const moteSeeds = new Float32Array(MOTE_COUNT);
  const moteScales = new Float32Array(MOTE_COUNT);
  const moteColorMix = new Float32Array(MOTE_COUNT);

  for (let i = 0; i < MOTE_COUNT; i++) {
    const rx = deterministicRand(i * 3 + 1) - 0.5;
    const ry = deterministicRand(i * 3 + 2) - 0.5;
    const rz = deterministicRand(i * 3 + 3) - 0.5;

    motePositions[i * 3] = rx * (VOLUME_WIDTH * 0.90);
    motePositions[i * 3 + 1] = ry * (VOLUME_HEIGHT * 0.82);
    motePositions[i * 3 + 2] = rz * (VOLUME_DEPTH * 0.88);

    moteSeeds[i] = deterministicRand(i * 7 + 11);
    moteScales[i] = 0.65 + deterministicRand(i * 11 + 17) * 1.45;
    moteColorMix[i] = deterministicRand(i * 13 + 23);
  }

  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  moteGeo.setAttribute('aSeed', new THREE.BufferAttribute(moteSeeds, 1));
  moteGeo.setAttribute('aScale', new THREE.BufferAttribute(moteScales, 1));
  moteGeo.setAttribute('aColorMix', new THREE.BufferAttribute(moteColorMix, 1));

  const moteMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uParticleMap: { value: textures.particle },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uDisperse: { value: 0 },
      uExitSpread: { value: 0 },
    },
    vertexShader: MOTE_VERTEX_SHADER,
    fragmentShader: MOTE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const motePoints = new THREE.Points(moteGeo, moteMaterial);
  motePoints.name = 'OctVolumeMotes';
  motePoints.renderOrder = 6;
  motePoints.userData.skipMorphSample = true;
  motePoints.userData.skipSurfaceSample = true;
  volumeRoot.add(motePoints);

  // ---------------------------------------------------------------------------
  // Populate valid non-degenerate initial matrices before first update()
  // ---------------------------------------------------------------------------
  const dummy = new THREE.Object3D();
  const railHalfHeight = VOLUME_HEIGHT * 0.5 + 0.008;
  const cornerX = VOLUME_WIDTH * 0.5 + CORNER_OFFSET;
  const cornerY = VOLUME_HEIGHT * 0.5 + CORNER_OFFSET;
  const cornerZ = VOLUME_DEPTH * 0.5 + CORNER_OFFSET;

  for (let slot = 0; slot < SLICE_COUNT; slot++) {
    const meta = sliceSlots[slot];
    dummy.position.set(0, 0, meta.baseZ);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();

    if (slotTargetBatch[slot] === 0) {
      innerSliceMesh.setMatrixAt(slotLocalIdx[slot], dummy.matrix);
    } else {
      outerSliceMesh.setMatrixAt(slotLocalIdx[slot], dummy.matrix);
    }

    if (meta.isSparse) {
      dummy.position.set(0, railHalfHeight, meta.baseZ);
      dummy.updateMatrix();
      railMesh.setMatrixAt(slot, dummy.matrix);

      dummy.position.set(0, -railHalfHeight, meta.baseZ);
      dummy.updateMatrix();
      railMesh.setMatrixAt(SPARSE_SLICE_COUNT + slot, dummy.matrix);
    }
  }
  innerSliceMesh.instanceMatrix.needsUpdate = true;
  outerSliceMesh.instanceMatrix.needsUpdate = true;
  railMesh.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < DRUSEN_PEAKS.length; i++) {
    const peak = DRUSEN_PEAKS[i];
    dummy.position.set(peak.x, BRUCH_DATUM_Y, peak.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, stemHeights[i], 1);
    dummy.updateMatrix();
    apexStemMesh.setMatrixAt(i, dummy.matrix);
  }
  apexStemMesh.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < bracketCorners.length; i++) {
    const c = bracketCorners[i];
    dummy.position.set(c.sx * cornerX, c.sy * cornerY, c.sz * cornerZ);
    dummy.rotation.set(0, 0, c.rotZ);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bracketMesh.setMatrixAt(i, dummy.matrix);
  }
  bracketMesh.instanceMatrix.needsUpdate = true;

  const innerMatrixArr = innerSliceMesh.instanceMatrix.array as Float32Array;
  const outerMatrixArr = outerSliceMesh.instanceMatrix.array as Float32Array;
  const railMatrixArr = railMesh.instanceMatrix.array as Float32Array;
  const bracketMatrixArr = bracketMesh.instanceMatrix.array as Float32Array;

  const SLICE_INTERP_START = 0.385;
  const maxSliceInterpEnd = 0.420 + 0.028;
  let lastSliceInterpP = -1;
  let lastCoalesceDisperse = -1;
  let lastSliceIsMobile: boolean | null = null;
  let lastFrameExpand = -1;

  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const isVisible = progress >= VISIBLE_MIN_P && progress <= VISIBLE_MAX_P;
    group.visible = isVisible;
    if (!isVisible) {
      return;
    }

    // Align cleanly with Wave 1 MORPH_BRIDGES[1] (entry) & MORPH_BRIDGES[2] (exit)
    const entrySpan = Math.max(ENTRY_BRIDGE.pEnd - ENTRY_BRIDGE.pStart, 1e-6);
    const exitSpan = Math.max(EXIT_BRIDGE.pEnd - EXIT_BRIDGE.pStart, 1e-6);
    const entryMorphT = clamp01((progress - ENTRY_BRIDGE.pStart) / entrySpan);
    const exitMorphT = clamp01((progress - EXIT_BRIDGE.pStart) / exitSpan);

    let morphAmount: number;
    if (progress < EXIT_BRIDGE.pStart) {
      morphAmount = 1.0 - computeDissolveAmounts(entryMorphT).assembleB;
      dissolveUniforms.uMorphMode.value = ENTRY_BRIDGE.modeB; // 2 (radial in)
      dissolveUniforms.uMorphDirection.value = -1.0;
    } else {
      morphAmount = computeDissolveAmounts(exitMorphT).dissolveA;
      dissolveUniforms.uMorphMode.value = EXIT_BRIDGE.modeA; // 1 (radial out)
      dissolveUniforms.uMorphDirection.value = 1.0;
    }
    dissolveUniforms.uMorphAmount.value = morphAmount;

    const solidAlive = morphAmount < 0.999;

    // Framing for Ch. 04 Research (0.370 - 0.495)
    // Centered cleanly during Bridge 1 / Bridge 2 so morph shards align symmetrically
    const focusWeight = smoothstep(ENTRY_BRIDGE.pStart + 0.015, ENTRY_BRIDGE.pEnd + 0.01, progress)
      * (1.0 - smoothstep(EXIT_BRIDGE.pStart - 0.01, EXIT_BRIDGE.pEnd - 0.015, progress));

    if (isMobile) {
      group.position.set(0, 0.68, 0);
      group.scale.setScalar(0.50);
    } else {
      group.position.set(
        0.28 * focusWeight,
        0.28 * focusWeight + 0.08 * (1.0 - focusWeight),
        0,
      );
      group.scale.setScalar(0.86);
    }

    dissolveUniforms.uMorphCenter.value.copy(group.position);

    // Architectural inspection tilt damped strictly across morph bridges
    const sceneSpanT = smoothstep(ENTRY_BRIDGE.pEnd - 0.01, EXIT_BRIDGE.pStart + 0.01, progress);
    const parallaxDamp = computeMorphParallaxDamping(progress);
    const baseTiltX = 0.35 + 0.04 * Math.sin(sceneSpanT * Math.PI);
    const baseTiltY = -0.44 + sceneSpanT * 0.72 + Math.sin(time * 0.22) * 0.026 * parallaxDamp;

    volumeRoot.rotation.set(
      baseTiltX + pointer.smoothY * -0.10 * parallaxDamp,
      baseTiltY + pointer.smoothX * 0.16 * parallaxDamp,
      pointer.smoothX * -0.024 * parallaxDamp,
    );

    // CPU visibility gating (never raw alpha-only exit fade — morphAmount drives fracture cliff!)
    innerSliceMesh.visible = solidAlive;
    outerSliceMesh.visible = solidAlive;
    railMesh.visible = solidAlive;
    rpeMesh.visible = solidAlive;
    bruchDatumMesh.visible = solidAlive;
    apexStemMesh.visible = solidAlive;
    bracketMesh.visible = solidAlive;
    caliperLines.visible = solidAlive;

    // Live volumetric B-scan sweeping laser plane (pure time oscillation, zero scroll jump)
    const scanZ = Math.sin(time * SCAN_SPEED) * SCAN_Z_AMPLITUDE;
    const scanPlaneOpacity = (1.0 - smoothstep(0.0, 0.68, morphAmount));
    scanPlaneMesh.visible = scanPlaneOpacity > 0.003;
    if (scanPlaneMesh.visible) {
      scanPlaneMesh.position.z = scanZ;
      scanPlaneMaterial.uniforms.uOpacity.value = scanPlaneOpacity;
    }

    // Update OCT slices (sparse 5 -> dense 24 / mobile 16 across active reconstruction plateau)
    const activeMaxSlots = isMobile ? MOBILE_SLICE_COUNT : SLICE_COUNT;
    const coalesceDisperse = 1.0 - entryMorphT;
    const sliceInterpP = Math.min(Math.max(progress, SLICE_INTERP_START), maxSliceInterpEnd);
    const interpChanged =
      sliceInterpP !== lastSliceInterpP &&
      (sliceInterpP === SLICE_INTERP_START ||
        sliceInterpP === maxSliceInterpEnd ||
        Math.abs(sliceInterpP - lastSliceInterpP) >= 1e-5);
    const disperseChanged =
      coalesceDisperse !== lastCoalesceDisperse &&
      (coalesceDisperse === 0 ||
        coalesceDisperse === 1 ||
        Math.abs(coalesceDisperse - lastCoalesceDisperse) >= 1e-5);
    const tierChanged = isMobile !== lastSliceIsMobile;

    if (solidAlive && (interpChanged || disperseChanged || tierChanged)) {
      lastSliceInterpP = sliceInterpP;
      lastCoalesceDisperse = coalesceDisperse;
      lastSliceIsMobile = isMobile;

      const railSpanScale = easeOutCubic(1.0 - coalesceDisperse * 0.65);
      const safeRailScale = railSpanScale > 0.002 ? railSpanScale : 0.0001;

      let innerAlphaDirty = false;
      let outerAlphaDirty = false;
      let innerMatrixDirty = false;
      let outerMatrixDirty = false;
      let railMatrixDirty = false;

      for (let slot = 0; slot < SLICE_COUNT; slot++) {
        const meta = sliceSlots[slot];
        const isWithinTier = slot < activeMaxSlots;
        let alpha: number;
        let riseOffset: number;

        if (meta.isSparse) {
          // Sparse anchor slices stay solid and dissolve purely along the shared morph fracture cliff
          alpha = 1.0;
          riseOffset = coalesceDisperse * meta.sparseRiseAmp;
        } else if (!isWithinTier) {
          alpha = 0.0;
          riseOffset = -0.36;
        } else {
          // Interpolate inner slices in smoothly across 0.385 -> 0.425 during reconstruction
          const stagger = meta.stagger;
          const interpIn = smoothstep(SLICE_INTERP_START + stagger, 0.420 + stagger, sliceInterpP);
          alpha = interpIn;
          riseOffset = (1.0 - easeOutCubic(interpIn)) * -0.36;
        }

        const localIdx = slotLocalIdx[slot];
        const mOff = localIdx * 16;

        if (slotTargetBatch[slot] === 0) {
          if (innerBatch.alphas[localIdx] !== alpha) {
            innerBatch.alphas[localIdx] = alpha;
            innerAlphaDirty = true;
          }
          if (innerMatrixArr[mOff + 13] !== riseOffset || innerMatrixArr[mOff + 14] !== meta.baseZ) {
            innerMatrixArr[mOff + 13] = riseOffset;
            innerMatrixArr[mOff + 14] = meta.baseZ;
            innerMatrixDirty = true;
          }
        } else {
          if (outerBatch.alphas[localIdx] !== alpha) {
            outerBatch.alphas[localIdx] = alpha;
            outerAlphaDirty = true;
          }
          if (outerMatrixArr[mOff + 13] !== riseOffset || outerMatrixArr[mOff + 14] !== meta.baseZ) {
            outerMatrixArr[mOff + 13] = riseOffset;
            outerMatrixArr[mOff + 14] = meta.baseZ;
            outerMatrixDirty = true;
          }
        }

        if (meta.isSparse) {
          const topOff = slot * 16;
          const topY = riseOffset + railHalfHeight;
          if (
            railMatrixArr[topOff] !== safeRailScale ||
            railMatrixArr[topOff + 13] !== topY ||
            railMatrixArr[topOff + 14] !== meta.baseZ
          ) {
            railMatrixArr[topOff] = safeRailScale;
            railMatrixArr[topOff + 13] = topY;
            railMatrixArr[topOff + 14] = meta.baseZ;
            railMatrixDirty = true;
          }

          const botOff = (SPARSE_SLICE_COUNT + slot) * 16;
          const botY = riseOffset - railHalfHeight;
          if (
            railMatrixArr[botOff] !== safeRailScale ||
            railMatrixArr[botOff + 13] !== botY ||
            railMatrixArr[botOff + 14] !== meta.baseZ
          ) {
            railMatrixArr[botOff] = safeRailScale;
            railMatrixArr[botOff + 13] = botY;
            railMatrixArr[botOff + 14] = meta.baseZ;
            railMatrixDirty = true;
          }
        }
      }

      if (innerAlphaDirty) innerBatch.alphaAttr.needsUpdate = true;
      if (outerAlphaDirty) outerBatch.alphaAttr.needsUpdate = true;
      if (innerMatrixDirty) innerSliceMesh.instanceMatrix.needsUpdate = true;
      if (outerMatrixDirty) outerSliceMesh.instanceMatrix.needsUpdate = true;
      if (railMatrixDirty) railMesh.instanceMatrix.needsUpdate = true;
    }

    // Update live uniforms on slices, RPE dome, Bruch's datum & drusen apex stems
    sliceMaterial.uniforms.uTime.value = time;
    sliceMaterial.uniforms.uScanZ.value = scanZ;

    rpeMaterial.uniforms.uTime.value = time;
    rpeMaterial.uniforms.uReveal.value = smoothstep(0.382, 0.452, progress);
    rpeMaterial.uniforms.uScanZ.value = scanZ;

    bruchMaterial.uniforms.uScanZ.value = scanZ;
    apexStemMaterial.uniforms.uScanZ.value = scanZ;

    // Gentle frame settle on entry without breaking world-space fracture lock on exit
    if (solidAlive) {
      const frameExpand = 1.0 + coalesceDisperse * 0.05;
      if (Math.abs(frameExpand - lastFrameExpand) >= 1e-5) {
        lastFrameExpand = frameExpand;
        for (let i = 0; i < bracketCorners.length; i++) {
          const c = bracketCorners[i];
          const off = i * 16;
          bracketMatrixArr[off + 12] = c.sx * cornerX * frameExpand;
          bracketMatrixArr[off + 13] = c.sy * cornerY * frameExpand;
          bracketMatrixArr[off + 14] = c.sz * cornerZ * frameExpand;
        }
        bracketMesh.instanceMatrix.needsUpdate = true;
        caliperLines.scale.setScalar(frameExpand);
      }
      caliperMaterial.opacity = (1.0 - morphAmount) * 0.34;
    }

    // Atmospheric motes softly track entry/exit windows
    const moteOpacity = (1.0 - morphAmount * 0.85) * smoothstep(VISIBLE_MIN_P, ENTRY_BRIDGE.pStart + 0.03, progress)
      * (1.0 - smoothstep(EXIT_BRIDGE.pEnd - 0.025, VISIBLE_MAX_P, progress));
    motePoints.visible = moteOpacity > 0.003;
    if (motePoints.visible) {
      moteMaterial.uniforms.uTime.value = time;
      moteMaterial.uniforms.uOpacity.value = moteOpacity;
      moteMaterial.uniforms.uDisperse.value = coalesceDisperse;
      moteMaterial.uniforms.uExitSpread.value = exitMorphT;
    }
  }

  function dispose(): void {
    innerBatch.geo.dispose();
    outerBatch.geo.dispose();
    sliceMaterial.dispose();
    railGeo.dispose();
    railMaterial.dispose();
    rpeGeo.dispose();
    rpeMaterial.dispose();
    bruchGeo.dispose();
    bruchMaterial.dispose();
    scanPlaneGeo.dispose();
    scanPlaneMaterial.dispose();
    apexStemGeo.dispose();
    apexStemMaterial.dispose();
    bracketGeo.dispose();
    bracketMaterial.dispose();
    caliperGeo.dispose();
    caliperMaterial.dispose();
    moteGeo.dispose();
    moteMaterial.dispose();
  }

  return {
    group,
    update,
    dispose,
  };
}
