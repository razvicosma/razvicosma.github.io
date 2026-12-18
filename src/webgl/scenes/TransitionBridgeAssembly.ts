import * as THREE from 'three';
import { CURL_NOISE_GLSL, SIMPLEX_3D_GLSL } from '../shaders/noise';
import { sampleGroupSurface } from '../shaders/surfaceSampler';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const PARTICLE_COUNT = 4000;
const MOBILE_PARTICLE_COUNT = 2000;
const MAX_PIXEL_RATIO = 1.5;
const ALPHA_VISIBILITY_THRESHOLD = 0.002;

const NEUTRAL_POINTER: PointerState = {
  x: 0,
  y: 0,
  smoothX: 0,
  smoothY: 0,
  active: false,
};

interface Vec3Tuple {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface BridgeConfig {
  readonly id: number;
  readonly pStart: number;
  readonly pPeak: number;
  readonly pEnd: number;
  readonly srcIndex: number;
  readonly dstIndex: number;
  readonly srcP: number;
  readonly dstP: number;
  readonly ringRotStart: Vec3Tuple;
  readonly ringRotEnd: Vec3Tuple;
}

interface BridgeKeyframeCache {
  srcBuffer: Float32Array;
  dstBuffer: Float32Array;
  readonly srcCenter: THREE.Vector3;
  readonly dstCenter: THREE.Vector3;
  readonly blendedCenter: THREE.Vector3;
  readonly srcRadiusRef: { value: number };
  readonly dstRadiusRef: { value: number };
  boundingScale: number;
}

const BRIDGES: readonly BridgeConfig[] = [
  {
    // Bridge 0 (3->4): OCT Volume -> Chronometer Ring
    id: 0,
    pStart: 0.415,
    pPeak: 0.452,
    pEnd: 0.490,
    srcIndex: 1,
    dstIndex: 2,
    srcP: 0.418,
    dstP: 0.478,
    ringRotStart: { x: 0.35, y: -0.46, z: 0 },
    ringRotEnd: { x: 0, y: 0, z: 0.24 },
  },
  {
    // Bridge 1 (4->5): Chronometer Ring -> Silicon Circuit
    id: 1,
    pStart: 0.585,
    pPeak: 0.620,
    pEnd: 0.655,
    srcIndex: 2,
    dstIndex: 3,
    srcP: 0.590,
    dstP: 0.654,
    ringRotStart: { x: -Math.PI * 0.42, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.5 + 0.28, y: 0, z: 0.18 },
  },
  {
    // Bridge 2 (5->6): Silicon Circuit -> Gallery Column
    id: 2,
    pStart: 0.705,
    pPeak: 0.740,
    pEnd: 0.775,
    srcIndex: 3,
    dstIndex: 4,
    srcP: 0.708,
    dstP: 0.768,
    ringRotStart: { x: -Math.PI * 0.5, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.44, y: 0.32, z: 0 },
  },
  {
    // Bridge 3 (6->7): Gallery Column -> Horizon
    id: 3,
    pStart: 0.872,
    pPeak: 0.905,
    pEnd: 0.945,
    srcIndex: 4,
    dstIndex: 5,
    srcP: 0.874,
    dstP: 0.942,
    ringRotStart: { x: 0.16, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.36, y: 0, z: 0 },
  },
];

export interface TransitionBridgeController extends SceneAssembly {
  captureKeyframes(assemblies: readonly SceneAssembly[], isMobile: boolean): void;
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function clampNumber(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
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

function getCappedPixelRatio(): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
}

function computeCloudBounds(
  buffer: Float32Array,
  count: number,
  outCenter: THREE.Vector3,
  outRadius: { value: number }
): void {
  if (count <= 0 || buffer.length < count * 3) {
    outCenter.set(0, 0, 0);
    outRadius.value = 1.5;
    return;
  }

  let sx = 0;
  let sy = 0;
  let sz = 0;
  for (let i = 0; i < count; i++) {
    const o = i * 3;
    sx += buffer[o];
    sy += buffer[o + 1];
    sz += buffer[o + 2];
  }

  const invCount = 1 / count;
  const cx = sx * invCount;
  const cy = sy * invCount;
  const cz = sz * invCount;
  outCenter.set(cx, cy, cz);

  let sumSq = 0;
  for (let i = 0; i < count; i++) {
    const o = i * 3;
    const dx = buffer[o] - cx;
    const dy = buffer[o + 1] - cy;
    const dz = buffer[o + 2] - cz;
    sumSq += dx * dx + dy * dy + dz * dz;
  }

  const rms = Math.sqrt(sumSq * invCount);
  outRadius.value = Number.isFinite(rms) && rms > 0.05 ? rms : 1.5;
}

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  ${SIMPLEX_3D_GLSL}
  ${CURL_NOISE_GLSL}

  attribute vec3 aSrcPos;
  attribute vec3 aDstPos;
  attribute vec4 aSeed;

  uniform float uMorphT;
  uniform float uAlpha;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uCurlScale;
  uniform vec2 uPointer;
  uniform vec3 uSrcCenter;
  uniform float uSrcScale;

  varying float vSpeed;
  varying float vAlpha;
  varying float vColorMix;

  void main() {
    // Organic wave-stagger combining deterministic seed jitter with spatial frontier progression
    vec3 srcRel = aSrcPos - uSrcCenter;
    float posWave = clamp(0.5 + (srcRel.y * 0.28 + srcRel.x * 0.10) / max(uSrcScale, 0.5), 0.0, 1.0);
    float stagger = clamp(aSeed.x * 0.15 + posWave * 0.07, 0.0, 0.22);
    float localT = clamp((uMorphT - stagger) / 0.78, 0.0, 1.0);
    float easeT = localT * localT * localT * (localT * (localT * 6.0 - 15.0) + 10.0);

    vec3 basePos = mix(aSrcPos, aDstPos, easeT);
    float arc = sin(easeT * 3.14159265);

    vec3 swirl = curlNoise(basePos * 0.65 + vec3(uTime * 0.22)) * arc * (0.72 * uCurlScale);
    vec3 finalPos = basePos + swirl + vec3(uPointer.xy * arc * 0.28, 0.0);

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(
      (mix(11.0, 21.0, aSeed.y) * (1.0 + 0.35 * arc)) / max(-mvPosition.z, 1.0) * min(uPixelRatio, 1.5),
      1.8,
      7.2
    );

    vSpeed = arc;
    vAlpha = uAlpha * (0.72 + 0.28 * sin(uTime * 2.4 + aSeed.z * 18.0));
    vColorMix = clamp(aSeed.z * 0.6 + arc * 0.4, 0.0, 1.0);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uParticleTex;
  uniform vec3 uAmethystColor;
  uniform vec3 uIrisColor;
  uniform vec3 uPearlColor;

  varying float vSpeed;
  varying float vAlpha;
  varying float vColorMix;

  void main() {
    vec2 fringe = (gl_PointCoord - 0.5) * vSpeed * 0.08;
    float texR = texture2D(uParticleTex, clamp(gl_PointCoord + fringe, 0.0, 1.0)).a;
    float texG = texture2D(uParticleTex, gl_PointCoord).a;
    float texB = texture2D(uParticleTex, clamp(gl_PointCoord - fringe, 0.0, 1.0)).a;
    vec3 spriteFringe = vec3(texR, texG, texB);

    vec3 baseColor = vColorMix < 0.55
      ? mix(uAmethystColor, uIrisColor, vColorMix / 0.55)
      : mix(uIrisColor, uPearlColor, (vColorMix - 0.55) / 0.45);

    float peakFlare = pow(clamp(vSpeed, 0.0, 1.0), 1.6);
    vec3 color = mix(baseColor, uPearlColor, peakFlare * 0.42) + uPearlColor * (peakFlare * 0.54);

    float alpha = clamp(vAlpha * (0.90 + 0.34 * peakFlare), 0.0, 1.0);
    gl_FragColor = vec4(color * spriteFringe, alpha);
  }
`;

const RING_VERTEX_SHADER = /* glsl */ `
  varying vec2 vRingPos;

  void main() {
    vRingPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAGMENT_SHADER = /* glsl */ `
  #define PI 3.14159265359

  uniform float uAlpha;
  uniform float uMorphT;
  uniform float uTime;
  uniform float uSweepDir;
  uniform float uPhaseOffset;
  uniform float uIntensity;
  uniform vec3 uAmethystColor;
  uniform vec3 uIrisColor;
  uniform vec3 uPearlColor;

  varying vec2 vRingPos;

  void main() {
    float r = length(vRingPos);
    float radial = clamp((r - 0.97) / 0.03, 0.0, 1.0);
    float bandFade = pow(sin(radial * PI), 0.9);

    float theta = atan(vRingPos.y, vRingPos.x);
    float orbitalSweep = 0.68 + 0.32 * sin(theta * 2.0 + uSweepDir * uTime * 1.25 + uMorphT * PI * 2.0 + uPhaseOffset);

    vec3 ringColor = mix(uAmethystColor, uIrisColor, uMorphT);
    ringColor = mix(ringColor, uPearlColor, orbitalSweep * 0.36);

    float pulse = uAlpha * sin(uMorphT * PI);
    float alpha = clamp(pulse * uIntensity * bandFade * orbitalSweep, 0.0, 1.0);
    gl_FragColor = vec4(ringColor * bandFade * orbitalSweep, alpha);
  }
`;

/**
 * Creates the surface-sampled GPU particle morph assembly bridging scenes 3->4, 4->5, 5->6, and 6->7
 * with divergence-free 3D curl-noise filaments and dual concentric orbital halo rings.
 */
export function createTransitionBridgeAssembly(
  textures: StudioTextures
): TransitionBridgeController {
  const group = new THREE.Group();
  group.name = 'TransitionBridgeAssembly';
  // Keep visible initially so FilmEngine pre-warms both shaders on first compile pass
  group.visible = true;

  const rand = createMulberry32(0x52415a56);

  const fallbackPositions = new Float32Array(PARTICLE_COUNT * 3);
  const srcPositions = new Float32Array(PARTICLE_COUNT * 3);
  const dstPositions = new Float32Array(PARTICLE_COUNT * 3);
  const seeds = new Float32Array(PARTICLE_COUNT * 4);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // Unit-sphere seeded fallback positions for a valid static bounding sphere
    const theta = rand() * Math.PI * 2;
    const cosPhi = rand() * 2 - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const radius = Math.cbrt(rand());

    const pIdx = i * 3;
    const px = radius * sinPhi * Math.cos(theta);
    const py = radius * cosPhi;
    const pz = radius * sinPhi * Math.sin(theta);

    fallbackPositions[pIdx] = px;
    fallbackPositions[pIdx + 1] = py;
    fallbackPositions[pIdx + 2] = pz;

    srcPositions[pIdx] = px;
    srcPositions[pIdx + 1] = py;
    srcPositions[pIdx + 2] = pz;

    dstPositions[pIdx] = px;
    dstPositions[pIdx + 1] = py;
    dstPositions[pIdx + 2] = pz;

    const sIdx = i * 4;
    seeds[sIdx] = rand();
    seeds[sIdx + 1] = rand();
    seeds[sIdx + 2] = rand();
    seeds[sIdx + 3] = rand();
  }

  const aSrcPosAttr = new THREE.BufferAttribute(srcPositions, 3);
  const aDstPosAttr = new THREE.BufferAttribute(dstPositions, 3);
  const srcAttrArray = aSrcPosAttr.array as Float32Array;
  const dstAttrArray = aDstPosAttr.array as Float32Array;

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(fallbackPositions, 3));
  particleGeo.setAttribute('aSrcPos', aSrcPosAttr);
  particleGeo.setAttribute('aDstPos', aDstPosAttr);
  particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  particleGeo.setDrawRange(0, PARTICLE_COUNT);
  particleGeo.computeBoundingSphere();

  const amethystLinear = new THREE.Color('#6E56CF');
  const irisLinear = new THREE.Color('#9B87F5');
  const pearlLinear = new THREE.Color('#ECEAF4');

  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uParticleTex: { value: textures.particle },
      uMorphT: { value: 0 },
      uAlpha: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: getCappedPixelRatio() },
      uCurlScale: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSrcCenter: { value: new THREE.Vector3(0, 0, 0) },
      uSrcScale: { value: 1.5 },
      uAmethystColor: { value: amethystLinear },
      uIrisColor: { value: irisLinear },
      uPearlColor: { value: pearlLinear },
    },
    vertexShader: PARTICLE_VERTEX_SHADER,
    fragmentShader: PARTICLE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particlePoints = new THREE.Points(particleGeo, particleMaterial);
  particlePoints.name = 'TransitionBridgeParticles';
  particlePoints.frustumCulled = false;
  group.add(particlePoints);

  const ringGeo = new THREE.RingGeometry(0.97, 1.0, 64);

  const innerRingMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: 0 },
      uMorphT: { value: 0 },
      uTime: { value: 0 },
      uSweepDir: { value: 1.0 },
      uPhaseOffset: { value: 0.0 },
      uIntensity: { value: 0.42 },
      uAmethystColor: { value: amethystLinear },
      uIrisColor: { value: irisLinear },
      uPearlColor: { value: pearlLinear },
    },
    vertexShader: RING_VERTEX_SHADER,
    fragmentShader: RING_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const outerRingMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: 0 },
      uMorphT: { value: 0 },
      uTime: { value: 0 },
      uSweepDir: { value: -1.0 },
      uPhaseOffset: { value: Math.PI * 0.5 },
      uIntensity: { value: 0.34 },
      uAmethystColor: { value: amethystLinear },
      uIrisColor: { value: irisLinear },
      uPearlColor: { value: pearlLinear },
    },
    vertexShader: RING_VERTEX_SHADER,
    fragmentShader: RING_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const innerRingMesh = new THREE.Mesh(ringGeo, innerRingMaterial);
  innerRingMesh.name = 'TransitionBridgeOrbitalRingInner';
  innerRingMesh.frustumCulled = false;
  group.add(innerRingMesh);

  const outerRingMesh = new THREE.Mesh(ringGeo, outerRingMaterial);
  outerRingMesh.name = 'TransitionBridgeOrbitalRingOuter';
  outerRingMesh.frustumCulled = false;
  group.add(outerRingMesh);

  const bridgeCaches: BridgeKeyframeCache[] = BRIDGES.map(() => ({
    srcBuffer: fallbackPositions,
    dstBuffer: fallbackPositions,
    srcCenter: new THREE.Vector3(),
    dstCenter: new THREE.Vector3(),
    blendedCenter: new THREE.Vector3(),
    srcRadiusRef: { value: 1.5 },
    dstRadiusRef: { value: 1.5 },
    boundingScale: 1.75,
  }));

  const savedVisibility: boolean[] = [];
  const tempCentroid = new THREE.Vector3();

  let lastIsMobile: boolean | null = null;
  let lastBridgeId = -1;

  function captureKeyframes(
    assemblies: readonly SceneAssembly[],
    isMobile: boolean
  ): void {
    if (assemblies.length < 6) return;

    savedVisibility.length = assemblies.length;
    for (let i = 0; i < assemblies.length; i++) {
      savedVisibility[i] = assemblies[i].group.visible;
    }

    const activeCount = isMobile ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT;

    for (let b = 0; b < BRIDGES.length; b++) {
      const cfg = BRIDGES[b];
      const cache = bridgeCaches[b];
      const srcAssembly = assemblies[cfg.srcIndex];
      const dstAssembly = assemblies[cfg.dstIndex];

      srcAssembly.update(cfg.srcP, 0, NEUTRAL_POINTER, isMobile);
      srcAssembly.group.updateMatrixWorld(true);
      cache.srcBuffer = sampleGroupSurface(
        srcAssembly.group,
        activeCount,
        1000 + b * 2
      );

      dstAssembly.update(cfg.dstP, 0, NEUTRAL_POINTER, isMobile);
      dstAssembly.group.updateMatrixWorld(true);
      cache.dstBuffer = sampleGroupSurface(
        dstAssembly.group,
        activeCount,
        1000 + b * 2 + 1
      );

      computeCloudBounds(
        cache.srcBuffer,
        activeCount,
        cache.srcCenter,
        cache.srcRadiusRef
      );
      computeCloudBounds(
        cache.dstBuffer,
        activeCount,
        cache.dstCenter,
        cache.dstRadiusRef
      );

      cache.blendedCenter
        .addVectors(cache.srcCenter, cache.dstCenter)
        .multiplyScalar(0.5);
      cache.boundingScale = clampNumber(
        0.5 * (cache.srcRadiusRef.value + cache.dstRadiusRef.value) * 1.18,
        1.15,
        2.9
      );
    }

    for (let i = 0; i < assemblies.length; i++) {
      assemblies[i].group.visible = savedVisibility[i];
    }

    lastIsMobile = isMobile;
    particleGeo.setDrawRange(0, activeCount);
    const bridge0 = bridgeCaches[0];
    srcAttrArray.set(bridge0.srcBuffer);
    dstAttrArray.set(bridge0.dstBuffer);
    aSrcPosAttr.needsUpdate = true;
    aDstPosAttr.needsUpdate = true;
    lastBridgeId = 0;
  }

  function update(
    progress: number,
    time: number,
    pointer: PointerState,
    isMobile: boolean
  ): void {
    const p = clamp01(Number.isFinite(progress) ? progress : 0);

    let activeBridge: BridgeConfig | null = null;
    for (let i = 0; i < BRIDGES.length; i++) {
      const candidate = BRIDGES[i];
      if (p >= candidate.pStart && p <= candidate.pEnd) {
        activeBridge = candidate;
        break;
      }
    }

    if (!activeBridge) {
      group.visible = false;
      return;
    }

    const alpha =
      p <= activeBridge.pPeak
        ? smoothstep(activeBridge.pStart, activeBridge.pPeak, p)
        : smoothstep(activeBridge.pEnd, activeBridge.pPeak, p);

    if (alpha <= ALPHA_VISIBILITY_THRESHOLD) {
      group.visible = false;
      return;
    }

    group.visible = true;

    if (lastIsMobile !== isMobile) {
      lastIsMobile = isMobile;
      particleGeo.setDrawRange(
        0,
        isMobile ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT
      );
    }

    const cache = bridgeCaches[activeBridge.id];

    if (activeBridge.id !== lastBridgeId) {
      lastBridgeId = activeBridge.id;
      srcAttrArray.set(cache.srcBuffer);
      dstAttrArray.set(cache.dstBuffer);
      aSrcPosAttr.needsUpdate = true;
      aDstPosAttr.needsUpdate = true;
    }

    const morphT = clamp01(
      (p - activeBridge.pStart) / (activeBridge.pEnd - activeBridge.pStart)
    );

    const pUniforms = particleMaterial.uniforms;
    pUniforms.uMorphT.value = morphT;
    pUniforms.uAlpha.value = alpha;
    pUniforms.uTime.value = time;
    pUniforms.uPixelRatio.value = getCappedPixelRatio();
    pUniforms.uCurlScale.value =
      clampNumber(cache.boundingScale / 1.9, 0.78, 1.2) *
      (isMobile ? 0.86 : 1.0);
    (pUniforms.uPointer.value as THREE.Vector2).set(
      pointer.smoothX,
      pointer.smoothY
    );
    (pUniforms.uSrcCenter.value as THREE.Vector3).copy(cache.srcCenter);
    pUniforms.uSrcScale.value = cache.srcRadiusRef.value;

    const innerUniforms = innerRingMaterial.uniforms;
    innerUniforms.uAlpha.value = alpha;
    innerUniforms.uMorphT.value = morphT;
    innerUniforms.uTime.value = time;

    const outerUniforms = outerRingMaterial.uniforms;
    outerUniforms.uAlpha.value = alpha;
    outerUniforms.uMorphT.value = morphT;
    outerUniforms.uTime.value = time;

    tempCentroid.lerpVectors(cache.srcCenter, cache.dstCenter, morphT);
    const pulseScale = 0.94 + 0.14 * Math.sin(morphT * Math.PI);
    const baseRingScale = cache.boundingScale * pulseScale;

    innerRingMesh.position.copy(tempCentroid);
    outerRingMesh.position.copy(tempCentroid);

    innerRingMesh.scale.setScalar(baseRingScale * 0.86);
    outerRingMesh.scale.setScalar(baseRingScale * 1.04);

    const rotX = lerp(
      activeBridge.ringRotStart.x,
      activeBridge.ringRotEnd.x,
      morphT
    );
    const rotY = lerp(
      activeBridge.ringRotStart.y,
      activeBridge.ringRotEnd.y,
      morphT
    );
    const rotZ = lerp(
      activeBridge.ringRotStart.z,
      activeBridge.ringRotEnd.z,
      morphT
    );

    innerRingMesh.rotation.set(rotX + 0.16, rotY - 0.22, rotZ + time * 0.08);
    outerRingMesh.rotation.set(rotX - 0.08, rotY + 0.12, rotZ - time * 0.05);

    // Subtle cursor parallax to stay coherent with foreground studio scenes
    group.rotation.y = pointer.smoothX * 0.035;
    group.rotation.x = -pointer.smoothY * 0.02;
  }

  function dispose(): void {
    particleGeo.dispose();
    particleMaterial.dispose();
    ringGeo.dispose();
    innerRingMaterial.dispose();
    outerRingMaterial.dispose();
  }

  return {
    group,
    captureKeyframes,
    update,
    dispose,
  };
}
