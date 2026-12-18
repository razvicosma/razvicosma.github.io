import * as THREE from 'three';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const PARTICLE_COUNT = 1400;
const MOBILE_PARTICLE_COUNT = 800;
const MAX_PIXEL_RATIO = 1.5;
const ALPHA_VISIBILITY_THRESHOLD = 0.002;

interface Vec3Tuple {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

interface BridgeTransform {
  readonly offset: Vec3Tuple;
  readonly scale: number;
}

interface BridgeConfig {
  readonly id: number;
  readonly pStart: number;
  readonly pPeak: number;
  readonly pEnd: number;
  readonly desktopSrc: BridgeTransform;
  readonly desktopDst: BridgeTransform;
  readonly mobileSrc: BridgeTransform;
  readonly mobileDst: BridgeTransform;
  readonly ringRadiusScale: number;
  readonly ringRotStart: Vec3Tuple;
  readonly ringRotEnd: Vec3Tuple;
}

const BRIDGES: readonly BridgeConfig[] = [
  {
    // Bridge 0: Scene 3 (OCT Volume) -> Scene 4 (Chronometer Ring)
    id: 0,
    pStart: 0.415,
    pPeak: 0.452,
    pEnd: 0.490,
    desktopSrc: { offset: { x: 0.28, y: 0.32, z: 0 }, scale: 0.86 },
    desktopDst: { offset: { x: 0, y: 0.08, z: 0 }, scale: 0.80 },
    mobileSrc: { offset: { x: 0, y: 0.68, z: 0 }, scale: 0.50 },
    mobileDst: { offset: { x: 0, y: 0.70, z: 0 }, scale: 0.56 },
    ringRadiusScale: 1.36,
    ringRotStart: { x: 0.35, y: -0.46, z: 0 },
    ringRotEnd: { x: 0, y: 0, z: 0.24 },
  },
  {
    // Bridge 1: Scene 4 (Chronometer Ring) -> Scene 5 (Silicon Circuit)
    id: 1,
    pStart: 0.585,
    pPeak: 0.620,
    pEnd: 0.655,
    desktopSrc: { offset: { x: 0.42, y: 0.18, z: -0.20 }, scale: 0.86 },
    desktopDst: { offset: { x: 0.86, y: 0.42, z: 0 }, scale: 0.78 },
    mobileSrc: { offset: { x: 0, y: 0.64, z: -0.20 }, scale: 0.60 },
    mobileDst: { offset: { x: 0, y: 0.56, z: 0 }, scale: 0.52 },
    ringRadiusScale: 1.42,
    ringRotStart: { x: -Math.PI * 0.42, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.5 + 0.28, y: 0, z: 0.18 },
  },
  {
    // Bridge 2: Scene 5 (Silicon Circuit) -> Scene 6 (Gallery Column)
    id: 2,
    pStart: 0.705,
    pPeak: 0.740,
    pEnd: 0.775,
    desktopSrc: { offset: { x: 0, y: -0.65, z: 0 }, scale: 0.78 },
    desktopDst: { offset: { x: 0, y: 0, z: 0 }, scale: 1.0 },
    mobileSrc: { offset: { x: 0, y: -0.45, z: 0 }, scale: 0.52 },
    mobileDst: { offset: { x: 0, y: 0, z: 0 }, scale: 0.72 },
    ringRadiusScale: 1.65,
    ringRotStart: { x: -Math.PI * 0.5, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.44, y: 0.32, z: 0 },
  },
  {
    // Bridge 3: Scene 6 (Gallery Column) -> Scene 7 (Horizon)
    id: 3,
    pStart: 0.872,
    pPeak: 0.905,
    pEnd: 0.945,
    desktopSrc: { offset: { x: 0, y: 0, z: 0 }, scale: 1.0 },
    desktopDst: { offset: { x: 0, y: -0.10, z: 0 }, scale: 1.0 },
    mobileSrc: { offset: { x: 0, y: 0, z: 0 }, scale: 0.72 },
    mobileDst: { offset: { x: 0, y: 0.14, z: 0 }, scale: 0.46 },
    ringRadiusScale: 1.88,
    ringRotStart: { x: 0.16, y: 0, z: 0 },
    ringRotEnd: { x: -Math.PI * 0.36, y: 0, z: 0 },
  },
];

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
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
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getCappedPixelRatio(): number {
  if (typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
}

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  #define PI 3.14159265359
  #define TAU 6.28318530718

  attribute vec4 aSeed;

  uniform float uBridgeId;
  uniform float uMorphT;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uSrcOffset;
  uniform vec3 uDstOffset;
  uniform float uSrcScale;
  uniform float uDstScale;

  varying vec3 vColor;
  varying float vSeedAlpha;

  vec3 rotX(vec3 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
  }

  vec3 rotY(vec3 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
  }

  float mixSeed(float a, float b, float k1, float k2) {
    return fract(a * k1 + b * k2);
  }

  void main() {
    float stagger = aSeed.x * 0.18;
    float easeT = smoothstep(stagger, 0.82 + stagger, uMorphT);
    float arc = sin(easeT * PI);

    // Deterministic independent hashes derived from aSeed
    float h0 = mixSeed(aSeed.x, aSeed.y, 17.31, 7.13);
    float h1 = mixSeed(aSeed.y, aSeed.z, 13.79, 11.41);
    float h2 = mixSeed(aSeed.z, aSeed.w, 19.17, 5.83);
    float h3 = mixSeed(aSeed.w, aSeed.x, 23.11, 3.97);
    float h4 = mixSeed(aSeed.x + aSeed.z, aSeed.y + aSeed.w, 9.47, 15.23);

    vec3 srcPos = vec3(0.0);
    vec3 dstPos = vec3(0.0);

    if (uBridgeId < 0.5) {
      // Bridge 0 (3 -> 4): 5 tilted vertical OCT slice planes -> circular Chronometer ring
      float sliceIdx = floor(clamp(h0 * 5.0, 0.0, 4.0));
      float sz = mix(-1.36, 1.36, sliceIdx / 4.0);
      float sx = (h1 * 2.0 - 1.0) * 2.0;
      float sy = (h2 * 2.0 - 1.0) * 0.7;
      srcPos = rotX(rotY(vec3(sx, sy, sz), -0.46), 0.35);

      float ringR = mix(1.18, 1.46, h3);
      float ringAngle = aSeed.y * TAU + easeT * 1.45 + uTime * 0.10;
      float ringZ = (h4 * 2.0 - 1.0) * 0.08;
      dstPos = vec3(cos(ringAngle) * ringR, sin(ringAngle) * ringR, ringZ);
    } else if (uBridgeId < 1.5) {
      // Bridge 1 (4 -> 5): pitched flat Chronometer ring -> horizontal Silicon wafer / conduit grid
      float ringR = mix(1.18, 1.48, h0);
      float ringAngle = aSeed.y * TAU + uTime * 0.08;
      vec3 ring = vec3(cos(ringAngle) * ringR, sin(ringAngle) * ringR, (h1 * 2.0 - 1.0) * 0.05);
      srcPos = rotX(ring, -PI * 0.42);

      // Snap conduits onto orthogonal/radial wafer traces inside x, z in [-1.9, 1.9]
      float railIdx = floor(clamp(h2 * 9.0, 0.0, 8.0));
      float railCoord = mix(-1.9, 1.9, railIdx / 8.0) + (h4 - 0.5) * 0.08;
      float spanCoord = (h3 * 2.0 - 1.0) * 1.9;
      float axisSelect = step(0.5, h0);
      float wx = mix(railCoord, spanCoord, axisSelect);
      float wz = mix(spanCoord, railCoord, axisSelect);
      float wy = mix(-0.08, 0.18, h1);
      dstPos = rotX(vec3(wx, wy, wz), 0.28);
    } else if (uBridgeId < 2.5) {
      // Bridge 2 (5 -> 6): centered flattened Silicon wafer -> vertical ascending Gallery Column helix
      float traceIdx = floor(clamp(h0 * 9.0, 0.0, 8.0));
      float traceCoord = mix(-2.0, 2.0, traceIdx / 8.0) + (h4 - 0.5) * 0.12;
      float freeCoord = (h1 * 2.0 - 1.0) * 2.0;
      float axisPick = step(0.5, h2);
      float sx = mix(traceCoord, freeCoord, axisPick);
      float sz = mix(freeCoord, traceCoord, axisPick);
      srcPos = vec3(sx, (h3 - 0.5) * 0.03, sz);

      float helixR = 1.65 + (h2 - 0.5) * 0.05;
      float helixY = mix(-2.2, 2.0, h3);
      float theta = aSeed.y * TAU + easeT * 3.2;
      dstPos = vec3(cos(theta) * helixR, helixY, sin(theta) * helixR);
    } else {
      // Bridge 3 (6 -> 7): 6 compressed Gallery frieze bars -> Horizon blade crest & 7 monolith fins
      float barIdx = floor(clamp(h0 * 6.0, 0.0, 5.0));
      float barCenterX = mix(-2.35, 2.35, barIdx / 5.0);
      float bx = clamp(barCenterX + (h1 - 0.5) * 0.72, -2.8, 2.8);
      float by = mix(-0.25, 0.65, h2);
      float bz = mix(-0.4, 0.1, h3);
      srcPos = vec3(bx, by, bz);

      float tickIdx = floor(clamp(h4 * 7.0, 0.0, 6.0));
      float tickX = mix(-2.95, 2.95, tickIdx / 6.0);
      float isCrest = step(0.74, h0);
      float hx = mix(tickX + (h1 - 0.5) * 0.12, (h1 * 2.0 - 1.0) * 2.95, isCrest);
      hx = clamp(hx, -2.95, 2.95);
      float hy = mix(aSeed.w * 0.65, aSeed.w * 0.08, isCrest);
      float hz = (h2 - 0.5) * 0.10;
      dstPos = vec3(hx, hy, hz);
    }

    vec3 worldSrc = srcPos * uSrcScale + uSrcOffset;
    vec3 worldDst = dstPos * uDstScale + uDstOffset;
    vec3 morphed = mix(worldSrc, worldDst, easeT);

    // Helical curl arc peaking mid-flight and collapsing cleanly to 0 at endpoints
    float curlAngle = aSeed.y * TAU + uTime * 0.65 + easeT * 2.4;
    float curlScale = mix(uSrcScale, uDstScale, easeT);
    float curlRadius = (0.20 + aSeed.w * 0.28) * arc * curlScale;
    vec3 curlOffset = vec3(
      cos(curlAngle) * curlRadius,
      sin(curlAngle * 0.85 + aSeed.z * PI) * curlRadius * 0.62 + arc * 0.14 * (aSeed.w - 0.35),
      sin(curlAngle) * curlRadius
    );

    vec3 finalPos = morphed + curlOffset;
    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float baseSize = mix(10.5, 19.5, aSeed.w) * (0.86 + 0.38 * arc);
    float distScale = 1.0 / max(-mvPosition.z, 1.0);
    gl_PointSize = clamp(baseSize * distScale * uPixelRatio, 1.5, 20.0);

    // Smoked Amethyst (#6E56CF) -> Electric Iris (#9B87F5) -> Cool Mist Pearl (#ECEAF4)
    vec3 smokedAmethyst = vec3(0.4314, 0.3373, 0.8118);
    vec3 electricIris = vec3(0.6078, 0.5294, 0.9608);
    vec3 coolMistPearl = vec3(0.9255, 0.9176, 0.9569);

    float paletteCoord = clamp(aSeed.z * 0.78 + uMorphT * 0.22, 0.0, 1.0);
    vec3 baseColor = paletteCoord < 0.55
      ? mix(smokedAmethyst, electricIris, paletteCoord / 0.55)
      : mix(electricIris, coolMistPearl, (paletteCoord - 0.55) / 0.45);
    vColor = mix(baseColor, coolMistPearl, arc * 0.24);

    float shimmer = 0.78 + 0.22 * sin(uTime * 2.4 + aSeed.y * TAU);
    vSeedAlpha = shimmer * (0.72 + 0.28 * arc);
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uParticleTex;
  uniform float uAlpha;

  varying vec3 vColor;
  varying float vSeedAlpha;

  void main() {
    vec4 sprite = texture2D(uParticleTex, gl_PointCoord);
    float alpha = sprite.a * uAlpha * vSeedAlpha;
    gl_FragColor = vec4(vColor * sprite.rgb * alpha, alpha);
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

  varying vec2 vRingPos;

  void main() {
    float r = length(vRingPos);
    float radial = clamp((r - 0.96) / 0.04, 0.0, 1.0);
    float bandFade = pow(sin(radial * PI), 0.85);

    float theta = atan(vRingPos.y, vRingPos.x);
    float orbitalSweep = 0.74 + 0.26 * sin(theta * 2.0 - uTime * 1.35 + uMorphT * PI * 2.0);

    vec3 smokedAmethyst = vec3(0.4314, 0.3373, 0.8118);
    vec3 electricIris = vec3(0.6078, 0.5294, 0.9608);
    vec3 coolMistPearl = vec3(0.9255, 0.9176, 0.9569);

    vec3 ringColor = mix(smokedAmethyst, electricIris, uMorphT);
    ringColor = mix(ringColor, coolMistPearl, orbitalSweep * 0.35);

    float alpha = uAlpha * sin(uMorphT * PI) * 0.32 * bandFade * orbitalSweep;
    gl_FragColor = vec4(ringColor * alpha, alpha);
  }
`;

export function createTransitionBridgeAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'TransitionBridgeAssembly';
  // Keep visible initially so FilmEngine pre-warms both shaders on first compile pass
  group.visible = true;

  const rand = createMulberry32(0x52415a56);

  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const seeds = new Float32Array(PARTICLE_COUNT * 4);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // Unit-sphere seeded fallback positions for a valid static bounding sphere
    const theta = rand() * Math.PI * 2;
    const cosPhi = rand() * 2 - 1;
    const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const radius = Math.cbrt(rand());

    const pIdx = i * 3;
    positions[pIdx] = radius * sinPhi * Math.cos(theta);
    positions[pIdx + 1] = radius * cosPhi;
    positions[pIdx + 2] = radius * sinPhi * Math.sin(theta);

    const sIdx = i * 4;
    seeds[sIdx] = rand();
    seeds[sIdx + 1] = rand();
    seeds[sIdx + 2] = rand();
    seeds[sIdx + 3] = rand();
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  particleGeo.setDrawRange(0, PARTICLE_COUNT);
  particleGeo.computeBoundingSphere();

  const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uParticleTex: { value: textures.particle },
      uBridgeId: { value: 0 },
      uMorphT: { value: 0 },
      uAlpha: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: getCappedPixelRatio() },
      uSrcOffset: { value: new THREE.Vector3() },
      uDstOffset: { value: new THREE.Vector3() },
      uSrcScale: { value: 1 },
      uDstScale: { value: 1 },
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

  const ringGeo = new THREE.RingGeometry(0.96, 1.0, 64);
  const ringMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uAlpha: { value: 0 },
      uMorphT: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: RING_VERTEX_SHADER,
    fragmentShader: RING_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const ringMesh = new THREE.Mesh(ringGeo, ringMaterial);
  ringMesh.name = 'TransitionBridgeOrbitalRing';
  ringMesh.frustumCulled = false;
  group.add(ringMesh);

  let lastIsMobile: boolean | null = null;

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
      particleGeo.setDrawRange(0, isMobile ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT);
    }

    const morphT = clamp01(
      (p - activeBridge.pStart) / (activeBridge.pEnd - activeBridge.pStart)
    );

    const src = isMobile ? activeBridge.mobileSrc : activeBridge.desktopSrc;
    const dst = isMobile ? activeBridge.mobileDst : activeBridge.desktopDst;

    const pUniforms = particleMaterial.uniforms;
    pUniforms.uBridgeId.value = activeBridge.id;
    pUniforms.uMorphT.value = morphT;
    pUniforms.uAlpha.value = alpha;
    pUniforms.uTime.value = time;
    pUniforms.uPixelRatio.value = getCappedPixelRatio();
    (pUniforms.uSrcOffset.value as THREE.Vector3).set(
      src.offset.x,
      src.offset.y,
      src.offset.z
    );
    (pUniforms.uDstOffset.value as THREE.Vector3).set(
      dst.offset.x,
      dst.offset.y,
      dst.offset.z
    );
    pUniforms.uSrcScale.value = src.scale;
    pUniforms.uDstScale.value = dst.scale;

    const rUniforms = ringMaterial.uniforms;
    rUniforms.uAlpha.value = alpha;
    rUniforms.uMorphT.value = morphT;
    rUniforms.uTime.value = time;

    ringMesh.position.lerpVectors(
      pUniforms.uSrcOffset.value as THREE.Vector3,
      pUniforms.uDstOffset.value as THREE.Vector3,
      morphT
    );
    const blendedScale = lerp(src.scale, dst.scale, morphT);
    const pulseScale = 0.94 + 0.14 * Math.sin(morphT * Math.PI);
    ringMesh.scale.setScalar(blendedScale * activeBridge.ringRadiusScale * pulseScale);
    ringMesh.rotation.set(
      lerp(activeBridge.ringRotStart.x, activeBridge.ringRotEnd.x, morphT),
      lerp(activeBridge.ringRotStart.y, activeBridge.ringRotEnd.y, morphT),
      lerp(activeBridge.ringRotStart.z, activeBridge.ringRotEnd.z, morphT)
    );

    // Subtle cursor parallax to stay coherent with foreground studio scenes
    group.rotation.y = pointer.smoothX * 0.035;
    group.rotation.x = -pointer.smoothY * 0.02;
  }

  function dispose(): void {
    particleGeo.dispose();
    particleMaterial.dispose();
    ringGeo.dispose();
    ringMaterial.dispose();
  }

  return {
    group,
    update,
    dispose,
  };
}
