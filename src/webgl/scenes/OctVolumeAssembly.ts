import * as THREE from 'three';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import { SIMPLEX_3D_GLSL, CURL_NOISE_GLSL } from '../shaders/noise';
import { createMorphDissolveUniforms, patchMaterialsWithDissolve } from '../shaders/morphDissolve';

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
const CORNER_OFFSET = 0.045;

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

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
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

        // Z-axis measurement return tick at each corner
        positions.push(cx, cy, cz, cx, cy, cz - sz * tick);
        // Subtle inner cross-hair ticks on X and Y
        positions.push(cx, cy, cz, cx - sx * (tick * 0.45), cy, cz);
        positions.push(cx, cy, cz, cx, cy - sy * (tick * 0.45), cz);
      }
    }
  }

  // Longitudinal datum baseline rails along lower left/right edges
  positions.push(-hx, -hy, -hz, -hx, -hy, hz);
  positions.push(hx, -hy, -hz, hx, -hy, hz);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

const SLICE_VERTEX_SHADER = /* glsl */ `
  attribute float aSliceAlpha;
  attribute float aSliceIndex;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vAlpha = aSliceAlpha;
    vSliceIndex = aSliceIndex;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 transformedNormal = normal;

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      transformedNormal = mat3(instanceMatrix) * transformedNormal;
    #endif

    vec4 mvPosition = modelViewMatrix * localPos;
    vViewNormal = normalize(normalMatrix * transformedNormal);
    vViewDir = normalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SLICE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uMorphEdge;

  varying vec2 vUv;
  varying float vAlpha;
  varying float vSliceIndex;
  varying float vIsSparse;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    if (vAlpha <= 0.003) discard;

    bool isSparse = vIsSparse > 0.5;

    // Subtle longitudinal variation across slices so the stack reads as a coherent 3D volume
    float centerDist = abs(vSliceIndex - 0.5) * 2.0;
    float fovealArch = (1.0 - centerDist * centerDist) * 0.032 * sin(vUv.x * 3.14159265);
    vec2 sampleUv = vec2(
      clamp(vUv.x + (vSliceIndex - 0.5) * 0.015, 0.0, 1.0),
      clamp(vUv.y + fovealArch, 0.0, 1.0)
    );

    vec4 tex = texture2D(uOctMap, sampleUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.02, 0.34, luma) * 1.45;
    float scanSignal = clamp(tex.a * scanBand, 0.0, 1.0);

    // Architectural smoked-obsidian glass pane
    float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));
    float g = 1.0 - clamp(ndotv, 0.0, 1.0);
    float grazing = g * g * sqrt(max(g, 1e-5));

    vec3 glassBase = vec3(0.0549, 0.0588, 0.1216); // #0E0F1F
    vec3 amethyst = vec3(0.4314, 0.3373, 0.8118);  // #6E56CF
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);      // #9B87F5
    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);     // #ECEAF4
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922);// #C4B5FD

    // Crisp 1px perimeter architectural frame
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.007, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.012, edgeY);
    float border = max(borderX, borderY);
    float borderAlpha = isSparse ? 0.48 : 0.14;

    // Subtle internal measurement crosshair tick marks along slice center
    float centerLine = (1.0 - smoothstep(0.0, 0.003, abs(vUv.x - 0.5))) * (isSparse ? 0.18 : 0.06);

    vec3 scanTint = mix(tex.rgb * 1.25, mix(iris, pearl, smoothstep(0.28, 0.85, luma)), 0.35);
    vec3 sliceColor = mix(glassBase, amethyst, grazing * 0.45);
    sliceColor = mix(sliceColor, scanTint, scanSignal);
    vec3 edgeRim = mix(mix(amethyst, violetGlow, 0.55), pearl, uMorphEdge * 0.25);
    sliceColor += edgeRim * border * ((isSparse ? 0.62 : 0.20) + uMorphEdge * 0.22);
    sliceColor = mix(sliceColor, pearl, grazing * uMorphEdge * 0.25);
    sliceColor += iris * centerLine * (0.4 + 0.3 * sin(uTime * 0.8 + vSliceIndex * 6.283));

    float glassAlpha = (isSparse ? 0.06 : 0.032) + grazing * (isSparse ? 0.075 : 0.04);
    float scanAlphaWeight = isSparse ? 0.86 : 0.48;
    float finalAlpha = clamp(glassAlpha + scanSignal * scanAlphaWeight + border * borderAlpha + centerLine * 0.25, 0.0, 0.92);
    finalAlpha *= vAlpha;

    gl_FragColor = vec4(sliceColor, finalAlpha);
  }
`;

const RPE_VERTEX_SHADER = /* glsl */ `
  attribute float aElevation;

  uniform float uCompress;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vElevation = aElevation;
    vLocalPos = position;

    vec3 pos = position;
    float radialScale = mix(1.0, 0.24, uCompress);
    pos.xz *= radialScale;
    pos.y *= mix(1.0, 0.35, uCompress);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const RPE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uMorphEdge;

  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    // Scroll-driven reconstruction scanline sweep across X in [-2.1, +2.1]
    float scanX = mix(-2.28, 2.28, uReveal);
    float distToScan = vLocalPos.x - scanX;
    float revealed = 1.0 - smoothstep(-0.04, 0.16, distToScan);
    float dScan = distToScan / 0.028;
    float scanWave = exp(-(dScan * dScan)) * smoothstep(0.005, 0.04, uReveal) * (1.0 - smoothstep(0.95, 0.998, uReveal));

    // Faint unrevealed topological grid hint right ahead of the scanline
    float preRevealFade = (1.0 - smoothstep(0.0, 0.48, distToScan)) * 0.055 * smoothstep(0.01, 0.08, uReveal);

    // Palette
    vec3 deepBase = vec3(0.08235, 0.07059, 0.16863);   // #15122b
    vec3 velvetPlum = vec3(0.09412, 0.07843, 0.17255); // #18142C
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176);   // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Fresnel rim glow
    float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));
    float f = 1.0 - clamp(ndotv, 0.0, 1.0);
    float fresnel = f * f * sqrt(max(f, 1e-5));

    // Topographic iso-elevation contour lines via screen-space derivatives
    float majorCoord = vElevation * 11.0;
    float majorFw = max(fwidth(majorCoord), 0.0005);
    float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / majorFw;
    float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

    float minorCoord = vElevation * 33.0;
    float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / (majorFw * 3.0);
    float minorLine = (1.0 - smoothstep(0.0, 1.1, minorDist)) * 0.45;

    // Subtle segmented mesh coordinate grid
    vec2 gridUv = vUv * vec2(24.0, 16.0);
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0005));
    float gridLine = 1.0 - smoothstep(0.0, 1.2, min(gridDist.x, gridDist.y));

    // Base surface shading modulated by drusen mound elevation
    vec3 surfaceColor = mix(deepBase, velvetPlum, smoothstep(0.15, 0.65, vElevation));
    surfaceColor = mix(surfaceColor, amethyst * 0.72, smoothstep(0.45, 0.95, vElevation) * 0.55);

    // Add Fresnel smoked-amethyst rim
    surfaceColor += mix(amethyst, pearl, uMorphEdge * 0.25) * fresnel * (0.92 + uMorphEdge * 0.24);
    surfaceColor += mix(iris, pearl, uMorphEdge * 0.25) * (fresnel * fresnel) * 0.35;

    // Add subtle coordinate grid + topographic contours
    surfaceColor += amethyst * gridLine * 0.16;
    surfaceColor = mix(surfaceColor, iris, minorLine * 0.65);
    surfaceColor = mix(surfaceColor, mix(violetGlow, pearl, uMorphEdge * 0.25), majorLine * 0.92);

    // Subtle crest pulse along drusen peaks
    float peakPulse = 0.06 * sin(uTime * 1.4 - vElevation * 6.0) * smoothstep(0.55, 0.95, vElevation);
    surfaceColor += violetGlow * max(peakPulse, 0.0);

    // Reconstruction scanline leading edge
    surfaceColor += mix(iris, violetGlow, 0.7) * scanWave * 0.85;

    float edgeFade = smoothstep(0.0, 0.04, vUv.x)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.x)
                   * smoothstep(0.0, 0.04, vUv.y)
                   * smoothstep(0.0, 0.04, 1.0 - vUv.y);

    float surfaceAlpha = 0.54 + fresnel * 0.34 + majorLine * 0.38 + minorLine * 0.18 + gridLine * 0.08;
    float alpha = (surfaceAlpha * revealed + preRevealFade * (gridLine + majorLine * 0.5) + scanWave * 0.65);
    alpha *= edgeFade * uOpacity;

    gl_FragColor = vec4(surfaceColor, clamp(alpha, 0.0, 0.96));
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
  uniform float uCompress;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;

    // Gentle volumetric drift across the slice volume
    float phase = aSeed * 6.2831853;
    pos.x += sin(uTime * 0.32 + phase) * 0.08;
    pos.y += cos(uTime * 0.27 + phase * 1.37) * 0.05;
    pos.z += sin(uTime * 0.24 + phase * 0.81) * 0.08;

    // Coalescence from wide Monolith cloud (p in [0.27, 0.33])
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.65,
      cos(phase * 2.3) * 1.25,
      sin(phase * 4.7) * 1.45
    );
    pos += cloudOffset * uDisperse;

    // Vortex spiral in XY plane converging into a circular radius ~1.3 ring matching Chronometer Ring
    float r0 = length(pos.xy);
    vec2 dirXY = r0 > 0.001 ? pos.xy / r0 : vec2(cos(phase), sin(phase));
    float targetRadius = 1.3 + (aSeed - 0.5) * 0.16;
    float radius = mix(r0, targetRadius, uCompress);
    float angle = uCompress * (1.6 + aSeed * 1.2);
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 spiralXY = dirXY * radius;
    pos.x = spiralXY.x * cs - spiralXY.y * sn;
    pos.y = spiralXY.x * sn + spiralXY.y * cs;
    pos.z *= mix(1.0, 0.02, uCompress);
    pos += curlNoise(pos * 0.65 + vec3(uTime * 0.25)) * uCompress * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (28.0 / max(-mvPosition.z, 1.0)), 1.0, 4.2);

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + phase * 2.1);
    vAlpha = twinkle;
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

    vec3 pearl = vec3(0.9255, 0.9176, 0.9569);      // #ECEAF4
    vec3 iris = vec3(0.6078, 0.5294, 0.9608);       // #9B87F5
    vec3 violetGlow = vec3(0.7686, 0.7098, 0.9922); // #C4B5FD

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;

export function createOctVolumeAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'OctVolumeAssembly';
  group.visible = false;

  const volumeRoot = new THREE.Group();
  group.add(volumeRoot);

  // ---------------------------------------------------------------------------
  // 1. 24 Architectural Glass OCT Cross-Section Slices + 10 Sparse Anchor Rails
  // ---------------------------------------------------------------------------
  const sliceGeo = new THREE.PlaneGeometry(VOLUME_WIDTH, VOLUME_HEIGHT);
  const sliceAlphas = new Float32Array(SLICE_COUNT);
  const sliceIndices = new Float32Array(SLICE_COUNT);
  const sliceSparse = new Float32Array(SLICE_COUNT);
  const sliceBaseZ = new Float32Array(SLICE_COUNT);
  const sliceSparseRiseAmp = new Float32Array(SLICE_COUNT);
  const sliceMistSpreadAmp = new Float32Array(SLICE_COUNT);
  const sliceStagger = new Float32Array(SLICE_COUNT);

  for (let slot = 0; slot < SLICE_COUNT; slot++) {
    const physIdx = SLICE_ORDER[slot];
    const normIdx = physIdx / (SLICE_COUNT - 1);
    const isSparse = slot < SPARSE_SLICE_COUNT;

    sliceIndices[slot] = normIdx;
    sliceSparse[slot] = isSparse ? 1.0 : 0.0;
    sliceBaseZ[slot] = -SLICE_Z_SPAN * 0.5 + normIdx * SLICE_Z_SPAN;
    sliceSparseRiseAmp[slot] = isSparse ? 0.22 * Math.sin(physIdx * 1.9) : 0.0;
    sliceMistSpreadAmp[slot] = isSparse ? (normIdx - 0.5) * 0.75 : 0.0;
    sliceStagger[slot] = isSparse ? 0.0 : normIdx * 0.036;
  }

  const sliceAlphaAttr = new THREE.InstancedBufferAttribute(sliceAlphas, 1);
  sliceAlphaAttr.setUsage(THREE.DynamicDrawUsage);
  sliceGeo.setAttribute('aSliceAlpha', sliceAlphaAttr);
  sliceGeo.setAttribute('aSliceIndex', new THREE.InstancedBufferAttribute(sliceIndices, 1));
  sliceGeo.setAttribute('aIsSparse', new THREE.InstancedBufferAttribute(sliceSparse, 1));

  const sliceMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uOctMap: { value: textures.octSlice },
      uTime: { value: 0 },
      uMorphEdge: { value: 0 },
    },
    vertexShader: SLICE_VERTEX_SHADER,
    fragmentShader: SLICE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });

  const sliceMesh = new THREE.InstancedMesh(sliceGeo, sliceMaterial, SLICE_COUNT);
  sliceMesh.frustumCulled = false;
  sliceMesh.renderOrder = 2;
  sliceMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  volumeRoot.add(sliceMesh);

  const railGeo = new THREE.BoxGeometry(VOLUME_WIDTH + 0.02, 0.014, 0.018);
  const railMaterial = new THREE.MeshStandardMaterial({
    color: 0x24203d,
    metalness: 0.88,
    roughness: 0.26,
    normalMap: textures.brushedNormal,
    roughnessMap: textures.brushedRoughness,
    emissive: new THREE.Color(0x6e56cf),
    emissiveIntensity: 0.14,
    transparent: true,
    depthWrite: false,
    opacity: 0,
  });

  const railMesh = new THREE.InstancedMesh(railGeo, railMaterial, SPARSE_SLICE_COUNT * 2);
  railMesh.frustumCulled = false;
  railMesh.renderOrder = 1;
  railMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  volumeRoot.add(railMesh);

  // ---------------------------------------------------------------------------
  // 2. Segmented 3D RPE Surface with Gaussian Drusen Domes
  // ---------------------------------------------------------------------------
  const rpeGeo = new THREE.PlaneGeometry(VOLUME_WIDTH, VOLUME_DEPTH, 64, 44);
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
      uOpacity: { value: 0 },
      uCompress: { value: 0 },
      uMorphEdge: { value: 0 },
    },
    vertexShader: RPE_VERTEX_SHADER,
    fragmentShader: RPE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });

  const rpeMesh = new THREE.Mesh(rpeGeo, rpeMaterial);
  rpeMesh.renderOrder = 3;
  volumeRoot.add(rpeMesh);

  // ---------------------------------------------------------------------------
  // 3. Precision Measurement Frame (8 ExtrudeGeometry Corner Brackets) & Motes
  // ---------------------------------------------------------------------------
  const bracketGeo = createCornerBracketGeometry();
  const bracketMaterial = new THREE.MeshStandardMaterial({
    color: 0x262344,
    metalness: 0.9,
    roughness: 0.24,
    normalMap: textures.brushedNormal,
    roughnessMap: textures.brushedRoughness,
    emissive: new THREE.Color(0x6e56cf),
    emissiveIntensity: 0.08,
    transparent: true,
    depthWrite: false,
    opacity: 0,
  });

  const bracketMesh = new THREE.InstancedMesh(bracketGeo, bracketMaterial, 8);
  bracketMesh.frustumCulled = false;
  bracketMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 2,
    span: 2.6,
    noiseScale: 1.6,
    edgeWidth: 0.09,
  });
  patchMaterialsWithDissolve([railMaterial, bracketMaterial], dissolveUniforms, 'oct-v1');

  const caliperGeo = createCaliperLinesGeometry();
  const caliperMaterial = new THREE.LineBasicMaterial({
    color: 0x6e56cf,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const caliperLines = new THREE.LineSegments(caliperGeo, caliperMaterial);
  volumeRoot.add(bracketMesh, caliperLines);

  // Pre-build 8 corner bracket base descriptors with positive-determinant rotations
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
      uCompress: { value: 0 },
    },
    vertexShader: MOTE_VERTEX_SHADER,
    fragmentShader: MOTE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const motePoints = new THREE.Points(moteGeo, moteMaterial);
  motePoints.renderOrder = 4;
  volumeRoot.add(motePoints);

  // Populate valid non-degenerate initial instance matrices before first update()
  // so startup renderer.compile() pre-compiles all 5 shaders cleanly.
  const dummy = new THREE.Object3D();
  const railHalfHeight = VOLUME_HEIGHT * 0.5 + 0.008;
  const cornerX = VOLUME_WIDTH * 0.5 + CORNER_OFFSET;
  const cornerY = VOLUME_HEIGHT * 0.5 + CORNER_OFFSET;
  const cornerZ = VOLUME_DEPTH * 0.5 + CORNER_OFFSET;

  for (let slot = 0; slot < SLICE_COUNT; slot++) {
    const zPos = sliceBaseZ[slot];
    dummy.position.set(0, 0, zPos);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sliceMesh.setMatrixAt(slot, dummy.matrix);

    if (slot < SPARSE_SLICE_COUNT) {
      dummy.position.set(0, railHalfHeight, zPos);
      dummy.updateMatrix();
      railMesh.setMatrixAt(slot, dummy.matrix);

      dummy.position.set(0, -railHalfHeight, zPos);
      dummy.updateMatrix();
      railMesh.setMatrixAt(SPARSE_SLICE_COUNT + slot, dummy.matrix);
    }
  }
  sliceMesh.instanceMatrix.needsUpdate = true;
  railMesh.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < bracketCorners.length; i++) {
    const c = bracketCorners[i];
    dummy.position.set(c.sx * cornerX, c.sy * cornerY, c.sz * cornerZ);
    dummy.rotation.set(0, 0, c.rotZ);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    bracketMesh.setMatrixAt(i, dummy.matrix);
  }
  bracketMesh.instanceMatrix.needsUpdate = true;

  const sliceMatrixArr = sliceMesh.instanceMatrix.array as Float32Array;
  const railMatrixArr = railMesh.instanceMatrix.array as Float32Array;
  const bracketMatrixArr = bracketMesh.instanceMatrix.array as Float32Array;

  let lastSliceUpdateP = -1;
  let lastSliceIsMobile = false;
  let lastFrameExpand = -1;

  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const isVisible = progress >= 0.278 && progress <= 0.482;
    group.visible = isVisible;
    if (!isVisible) {
      return;
    }

    // Choreography envelopes (strictly invisible before 0.278 and cleanly exited by 0.482)
    const enterT = smootherstep(0.278, 0.330, progress);
    const coalesceDisperse = 1.0 - enterT;
    const exitProgress = smootherstep(0.415, 0.482, progress);
    const exitFade = 1.0 - smootherstep(0.428, 0.480, progress);
    const masterOpacity = enterT * exitFade;
    const morphEdge = Math.sin(enterT * Math.PI) * (progress < 0.38 ? 1.0 : 0.0) + Math.sin(exitProgress * Math.PI);

    // Mobile framing fits cleanly inside 390px above 03 / RESEARCH and glides to Chronometer's (0, 0.70, 0);
    // Desktop shifts up-right to clear bottom-left typography and glides to Chronometer's (0, 0.08, 0)
    if (isMobile) {
      group.position.set(0, 0.68 + 0.02 * exitProgress, 0);
      group.scale.setScalar(0.50 + 0.06 * exitProgress);
    } else {
      group.position.set(
        0.28 * (1.0 - exitProgress),
        0.32 - 0.24 * exitProgress,
        0
      );
      group.scale.setScalar(0.86 - 0.06 * exitProgress);
    }

    if (progress < 0.36) {
      dissolveUniforms.uMorphMode.value = 2;
      dissolveUniforms.uMorphAmount.value = 1.0 - enterT;
    } else {
      dissolveUniforms.uMorphMode.value = 1;
      dissolveUniforms.uMorphAmount.value = exitProgress;
    }
    dissolveUniforms.uMorphCenter.value.copy(group.position);

    // Entry orientation held across 0.278..0.305 matching Monolith's particle slice targets,
    // sweeping through architectural inspection tilt and aligning into Chronometer's upright disc on exit
    const sceneSpanT = smoothstep(0.305, 0.445, progress);
    const swayAtten = enterT * (1.0 - exitProgress);
    const baseTiltX = 0.35 + 0.045 * Math.sin(sceneSpanT * Math.PI);
    const baseTiltY = -0.46 + sceneSpanT * 0.74 + Math.sin(time * 0.22) * 0.028 * swayAtten;

    const rotX = baseTiltX + (-0.08 - baseTiltX) * exitProgress;
    const rotY = baseTiltY + (0 - baseTiltY) * exitProgress;
    const rotZ = exitProgress * 0.55;
    const pointerAtten = 1.0 - exitProgress * 0.65;

    volumeRoot.rotation.set(
      rotX + pointer.smoothY * -0.10 * pointerAtten,
      rotY + pointer.smoothX * 0.16 * pointerAtten,
      rotZ + pointer.smoothX * -0.024 * pointerAtten
    );

    // CPU visibility gating replaces fragment-shader opacity discards
    const slicesVisible = masterOpacity > 0.002;
    const rpeOpacity = smoothstep(0.322, 0.348, progress) * exitFade;
    const frameOpacity = smootherstep(0.292, 0.34, progress) * exitFade;
    const frameVisible = frameOpacity > 0.002;

    sliceMesh.visible = slicesVisible;
    railMesh.visible = slicesVisible;
    rpeMesh.visible = rpeOpacity > 0.002;
    bracketMesh.visible = frameVisible;
    caliperLines.visible = frameVisible;
    motePoints.visible = masterOpacity > 0.003;

    // Update OCT cross-section slices + 10 sparse anchor edge rails only when progress or layout changes
    const targetSliceCount = progress < 0.33
      ? SPARSE_SLICE_COUNT
      : (isMobile ? MOBILE_SLICE_COUNT : SLICE_COUNT);
    sliceMesh.count = targetSliceCount;

    if (slicesVisible && (Math.abs(progress - lastSliceUpdateP) >= 1e-5 || isMobile !== lastSliceIsMobile)) {
      lastSliceUpdateP = progress;
      lastSliceIsMobile = isMobile;

      const zCompress = 1.0 - 0.98 * exitProgress;
      const xyCompress = 1.0 - 0.48 * exitProgress;
      const railSpanScale = easeOutCubic(masterOpacity) * xyCompress;
      const safeRailScale = railSpanScale > 0.002 ? railSpanScale : 0.0001;

      for (let slot = 0; slot < targetSliceCount; slot++) {
        const isSparse = slot < SPARSE_SLICE_COUNT;
        let alpha: number;
        let riseOffset: number;

        if (isSparse) {
          alpha = masterOpacity;
          riseOffset = coalesceDisperse * sliceSparseRiseAmp[slot];
        } else {
          const stagger = sliceStagger[slot];
          const interpIn = smoothstep(0.33 + stagger, 0.374 + stagger, progress);
          alpha = interpIn * exitFade;
          riseOffset = (1.0 - easeOutCubic(interpIn)) * -0.42;
        }

        sliceAlphas[slot] = alpha;

        const zPos = (sliceBaseZ[slot] + coalesceDisperse * sliceMistSpreadAmp[slot]) * zCompress;
        const mOff = slot * 16;
        sliceMatrixArr[mOff] = xyCompress;
        sliceMatrixArr[mOff + 5] = xyCompress;
        sliceMatrixArr[mOff + 13] = riseOffset * xyCompress;
        sliceMatrixArr[mOff + 14] = zPos;

        // Top & bottom metallic edge rails ONLY on the 5 sparse anchor slices (slots 0..4)
        if (isSparse) {
          const topOff = mOff;
          railMatrixArr[topOff] = safeRailScale;
          railMatrixArr[topOff + 5] = xyCompress;
          railMatrixArr[topOff + 13] = (riseOffset + railHalfHeight) * xyCompress;
          railMatrixArr[topOff + 14] = zPos;

          const botOff = (SPARSE_SLICE_COUNT + slot) * 16;
          railMatrixArr[botOff] = safeRailScale;
          railMatrixArr[botOff + 5] = xyCompress;
          railMatrixArr[botOff + 13] = (riseOffset - railHalfHeight) * xyCompress;
          railMatrixArr[botOff + 14] = zPos;
        }
      }

      sliceAlphaAttr.needsUpdate = true;
      sliceMesh.instanceMatrix.needsUpdate = true;
      railMesh.instanceMatrix.needsUpdate = true;
    }

    railMaterial.opacity = masterOpacity * 0.45;
    sliceMaterial.uniforms.uTime.value = time;
    sliceMaterial.uniforms.uMorphEdge.value = morphEdge;

    // Update Segmented 3D RPE Surface
    if (rpeMesh.visible) {
      rpeMaterial.uniforms.uTime.value = time;
      rpeMaterial.uniforms.uReveal.value = smoothstep(0.33, 0.43, progress);
      rpeMaterial.uniforms.uOpacity.value = rpeOpacity;
      rpeMaterial.uniforms.uCompress.value = exitProgress;
      rpeMaterial.uniforms.uMorphEdge.value = morphEdge;
    }

    // Update Precision Measurement Corner Brackets & Caliper Lines only when frameExpand changes
    if (frameVisible) {
      const frameExpand = 1.0 + coalesceDisperse * 0.08 - exitProgress * 0.58;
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
      bracketMaterial.opacity = frameOpacity * 0.9;
      caliperMaterial.opacity = frameOpacity * 0.34;
    }

    // Update 260 Atmospheric Dust Motes
    if (motePoints.visible) {
      moteMaterial.uniforms.uTime.value = time;
      moteMaterial.uniforms.uOpacity.value = masterOpacity;
      moteMaterial.uniforms.uDisperse.value = coalesceDisperse;
      moteMaterial.uniforms.uCompress.value = exitProgress;
    }
  }

  function dispose(): void {
    sliceGeo.dispose();
    sliceMaterial.dispose();
    railGeo.dispose();
    railMaterial.dispose();
    rpeGeo.dispose();
    rpeMaterial.dispose();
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
