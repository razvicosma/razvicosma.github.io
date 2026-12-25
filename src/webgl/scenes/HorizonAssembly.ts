import * as THREE from 'three';
import { applyMorphDissolve, createMorphDissolveUniforms } from '../shaders/morphDissolve';
import {
  MORPH_BRIDGES,
  clamp01,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  smootherstep,
} from '../shaders/morphField';
import { CURL_NOISE_GLSL, SIMPLEX_3D_GLSL } from '../shaders/noise';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const MILESTONE_COUNT = 8;
const MOTE_COUNT = 96;
const FIN_STEP = 1.04;
const FIN_MAX_OFFSET = 3.5 * FIN_STEP; // 3.64
const BRIDGE_ENTRY = MORPH_BRIDGES[5]; // 0.865 -> 0.922, modeB: 3 (|x| center->out crystallize)
const BRIDGE_SPAN = Math.max(BRIDGE_ENTRY.pEnd - BRIDGE_ENTRY.pStart, 1e-6);

// Symmetrically centered 8-fin coordinates, one per result below
const TICK_X_POSITIONS: readonly number[] = [
  -3.5 * FIN_STEP,
  -2.5 * FIN_STEP,
  -1.5 * FIN_STEP,
  -0.5 * FIN_STEP,
  0.5 * FIN_STEP,
  1.5 * FIN_STEP,
  2.5 * FIN_STEP,
  3.5 * FIN_STEP,
];
/** One result per obelisk, left to right. The better the placing, the taller the obelisk. */
const RESULTS: ReadonlyArray<{ place: string; name: string; height: number }> = [
  { place: 'Accelerator', name: 'Innovation Labs', height: 0.68 },
  { place: 'Paper', name: 'IEEE ICASC', height: 0.82 },
  { place: 'Third', name: 'START Hack', height: 1.0 },
  { place: 'First', name: 'HRT Trading', height: 1.24 },
  { place: 'Second', name: 'HRT Algo', height: 1.12 },
  { place: 'Best project', name: 'TU Sofia', height: 0.92 },
  { place: 'Finale', name: 'TUM.ai EHL', height: 0.82 },
  { place: 'National', name: 'FTC Robotics', height: 0.68 },
];
/** Phones only have room for the placing, and only over the podiums. */
const PHONE_LABEL_MIN_HEIGHT = 0.95;
const LABEL_W = 384;
const LABEL_H = 128;

function createResultLabel(place: string, name: string): { sprite: THREE.Sprite; draw(phone: boolean): void; dispose(): void } {
  const canvas = document.createElement('canvas');
  canvas.width = LABEL_W;
  canvas.height = LABEL_H;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, fog: false, sizeAttenuation: false, opacity: 0 });
  const sprite = new THREE.Sprite(material);
  sprite.center.set(0.5, 0);
  sprite.renderOrder = 20;
  sprite.userData.skipMorphSample = true;
  sprite.userData.skipSurfaceSample = true;
  return {
    sprite,
    draw(phone) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, LABEL_W, LABEL_H);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ECEAF4';
      ctx.font = "500 58px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(place, LABEL_W / 2, phone ? 112 : 62);
      if (!phone) {
        ctx.fillStyle = '#C4B5FD';
        ctx.font = "500 34px 'JetBrains Mono', ui-monospace, Menlo, monospace";
        ctx.fillText(name, LABEL_W / 2, 112);
      }
      texture.needsUpdate = true;
    },
    dispose() {
      texture.dispose();
      material.dispose();
    },
  };
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Creates the sculpted chamfered obsidian architectural horizon blade with wide upper wing chord.
 */
function createHorizonBladeGeometry(): THREE.ExtrudeGeometry {
  const halfSpan = 5.65;
  const shape = new THREE.Shape();

  // Swept architectural wing silhouette with chamfered shoulders and subtle dihedral crest
  shape.moveTo(-halfSpan, -0.058);
  shape.lineTo(-4.15, 0.012);
  shape.lineTo(-1.85, 0.052);
  shape.lineTo(0, 0.072);
  shape.lineTo(1.85, 0.052);
  shape.lineTo(4.15, 0.012);
  shape.lineTo(halfSpan, -0.058);
  shape.lineTo(5.25, -0.155);
  shape.lineTo(2.4, -0.21);
  shape.lineTo(0, -0.24);
  shape.lineTo(-2.4, -0.21);
  shape.lineTo(-5.25, -0.155);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 1.16,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelOffset: 0,
    bevelSegments: 2,
    curveSegments: 12,
  });

  geometry.translate(0, 0, -0.58);

  // Scale UV coordinates locally so brushed metal maps flow smoothly across the 11.3-unit span
  const uvAttr = geometry.getAttribute('uv');
  if (uvAttr) {
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setXY(i, uvAttr.getX(i) * 0.24, uvAttr.getY(i) * 0.24);
    }
    uvAttr.needsUpdate = true;
  }

  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Creates a sculpted 3D architectural monolith fin of unit height (y in [0, 1]),
 * width ~0.24 and depth ~0.30 with a tapered angled top bevel sloping toward +Z.
 */
function createMonolithFinGeometry(): THREE.ExtrudeGeometry {
  // Side profile in (z, y) space; rotated -PI/2 around Y so +X maps to +Z (front)
  const profile = new THREE.Shape();
  profile.moveTo(-0.134, 0.0);
  profile.lineTo(-0.11, 0.98);
  profile.lineTo(0.112, 0.78);
  profile.lineTo(0.134, 0.0);
  profile.closePath();

  const geom = new THREE.ExtrudeGeometry(profile, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelOffset: 0,
    bevelSegments: 2,
  });

  geom.translate(0, 0, -0.1);
  geom.rotateY(-Math.PI / 2);

  // Subtle architectural taper toward front bevel (+Z) and crown while preserving full 3D side facets
  const pos = geom.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i) + 0.016; // Seat base cleanly at y = 0
    const z = pos.getZ(i);

    const frontT = clamp01((z + 0.15) / 0.3);
    const heightT = clamp01(y);
    const xTaper = (1.0 - frontT * 0.2) * (1.0 - heightT * 0.16);

    pos.setXYZ(i, x * xTaper, y, z);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a clean, chamfered front-edge trim strip (width 0.022) with smooth normals
 * that hugs the monolith fin's front bevel without sub-pixel aliasing.
 */
function createFrontTrimStripGeometry(): THREE.CylinderGeometry {
  const geom = new THREE.CylinderGeometry(0.0095, 0.011, 0.74, 8, 2, false);
  geom.scale(1.0, 1.0, 0.65);

  const pos = geom.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) + 0.4; // Spans y in [0.03, 0.77]
    const t = clamp01((y - 0.03) / 0.74);
    const zOffset = THREE.MathUtils.lerp(0.152, 0.131, t);
    pos.setY(i, y);
    pos.setZ(i, pos.getZ(i) + zOffset);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a razor-sharp faceted elongated crystal octahedron marker geometry.
 */
function createCrystalOctahedronGeometry(): THREE.BufferGeometry {
  const base = new THREE.OctahedronGeometry(0.05, 0);
  base.scale(0.62, 1.48, 0.62);
  base.computeVertexNormals();
  return base;
}

/**
 * Builds the Horizon Twilight Finale (Chapter 08: Recognition & Next, p = 0.890–1.000).
 * Entered via Bridge 5 (0.865–0.922, modeB = 3: |x| center-out crystallize).
 */
export function createHorizonAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'HorizonAssembly';
  // Kept visible initially for FilmEngine shader pre-warming
  group.visible = true;

  const bladeAnchor = new THREE.Group();
  group.add(bladeAnchor);

  // Shared world-space morph dissolve v2 uniforms (mode 3: |x| center-out crystallize)
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: BRIDGE_ENTRY.modeB,
    span: 3.6,
    noiseScale: 0.95,
    edgeWidth: 0.04,
    direction: -1.0,
  });

  // 1. Sculpted wide obsidian-titanium architectural horizon blade (full albedo/env/depthWrite)
  const bladeGeometry = createHorizonBladeGeometry();
  const bladeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x161528),
    emissive: new THREE.Color(0x090814),
    emissiveIntensity: 0.12,
    metalness: 0.88,
    roughness: 0.19,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.55,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(bladeMaterial, dissolveUniforms, 'horizon-v2');

  const bladeMesh = new THREE.Mesh(bladeGeometry, bladeMaterial);
  bladeMesh.castShadow = false;
  bladeMesh.receiveShadow = false;
  bladeAnchor.add(bladeMesh);

  // Subtle recessed underside shadow plinth spine for architectural depth
  const spineGeometry = new THREE.BoxGeometry(7.2, 0.045, 0.42);
  const spineMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#17152c'),
    metalness: 0.86,
    roughness: 0.34,
    envMapIntensity: 1.05,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(spineMaterial, dissolveUniforms, 'horizon-v2');

  const spineMesh = new THREE.Mesh(spineGeometry, spineMaterial);
  spineMesh.position.set(0, -0.24, -0.02);
  bladeAnchor.add(spineMesh);

  // Light-immune deep obsidian ground apron (radial alpha fade, excluded from sampling)
  const apronGeometry = new THREE.PlaneGeometry(60, 40);
  apronGeometry.rotateX(-Math.PI / 2);
  const apronUniforms = {
    uOpacity: { value: 0.96 },
  };
  const apronMaterial = new THREE.ShaderMaterial({
    uniforms: apronUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float dist = length(centered);
        float alpha = (1.0 - smoothstep(0.45, 0.90, dist)) * uOpacity;
        gl_FragColor = vec4(0.027, 0.027, 0.051, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  const groundPlane = new THREE.Mesh(apronGeometry, apronMaterial);
  groundPlane.userData.skipMorphSample = true;
  groundPlane.userData.skipSurfaceSample = true;
  groundPlane.position.set(0, -0.024, 0.45);
  groundPlane.receiveShadow = false;
  bladeAnchor.add(groundPlane);

  // 2. Unified Specular Dark-Mirror Architectural Pool Shader (merges reflectionMesh + crestBandMesh into 1 draw call)
  const poolUniforms = {
    uTime: { value: 0 },
    uIntensity: { value: 0 },
    uTickStep: { value: FIN_STEP * (3.25 / FIN_MAX_OFFSET) },
    uUnfurl: { value: 1.0 },
    uDeepColor: { value: new THREE.Color('#6E56CF') },
    uMidColor: { value: new THREE.Color('#9B87F5') },
    uPearlColor: { value: new THREE.Color('#ECEAF4') },
  };
  const poolGeometry = new THREE.PlaneGeometry(28, 12);
  poolGeometry.rotateX(-Math.PI / 2);
  const poolMaterial = new THREE.ShaderMaterial({
    uniforms: poolUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uTickStep;
      uniform float uUnfurl;
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      uniform vec3 uPearlColor;

      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;

      void main() {
        float nx = (vUv.x - 0.5) * 2.0;
        float nz = (vUv.y - 0.5) * 2.0;

        // Smooth edge feather reaching strictly 0.0 well before all 4 quad edges
        float xMask = 1.0 - smoothstep(0.30, 0.90, abs(nx));
        float zMask = 1.0 - smoothstep(0.26, 0.90, abs(nz));
        float ellipMask = 1.0 - smoothstep(0.34, 0.92, length(vec2(nx, nz)));
        float edgeMask = xMask * zMask * ellipMask;

        // Whisper-subtle anisotropic micro-ripple perturbed normal (stretched across X)
        float rx = vLocalPos.x;
        float rz = vLocalPos.z;
        float rippleA = sin(rx * 0.95 + rz * 6.4 - uTime * 0.55) * cos(rx * 0.55 - rz * 4.2 + uTime * 0.31);
        float rippleB = sin(rx * 1.85 - rz * 10.5 + uTime * 0.42);
        float microRipple = (rippleA * 0.65 + rippleB * 0.35) * 0.032;

        vec3 rawN = vec3(microRipple * 0.35, 1.0, microRipple * 1.25);
        float nLen = length(rawN);
        vec3 poolN = nLen > 0.0001 ? rawN / nLen : vec3(0.0, 1.0, 0.0);

        vec3 viewVec = cameraPosition - vWorldPos;
        float viewLen = length(viewVec);
        vec3 viewDir = viewLen > 0.0001 ? viewVec / viewLen : vec3(0.0, 1.0, 0.0);

        float ndotv = clamp(dot(poolN, viewDir), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 0.0001), 3.0);

        // Curved horizon crest reflection band aligned to blade dihedral arch & horizontal unfurl
        float bladeHalf = max(5.5 * uUnfurl, 0.5);
        float archZ = -0.82 + (rx * rx) * 0.011;
        float dCrestZ = rz - archZ;
        float spanMask = 1.0 - smoothstep(bladeHalf * 0.62, bladeHalf * 1.32, abs(rx));
        float crestBand = exp(-dCrestZ * dCrestZ * 0.68) * spanMask;
        float wideSheen = exp(-(rz + 0.12) * (rz + 0.12) * 0.11) * (0.34 + 0.66 * fresnel);

        // Elongated specular reflections aligned to all 8 symmetrically centered fins
        // Fin local X positions lie at half-integer multiples: (-3.5..+3.5) * uTickStep
        float safeStep = max(uTickStep, 0.1);
        float finIdx = clamp(floor(rx / safeStep), -4.0, 3.0) + 0.5;
        float finDx = (rx - finIdx * safeStep) / (safeStep * 0.16);
        float finColX = exp(-finDx * finDx);
        float finForwardZ = max(rz + 0.90, 0.0);
        float finTailZ = smoothstep(-1.18, -0.78, rz) * exp(-finForwardZ * 0.48);
        float finRippleMod = 0.88 + 0.12 * sin(rz * 9.0 + finIdx * 1.7 - uTime * 0.72);
        float finReflections = finColX * finTailZ * finRippleMod * (0.52 + 0.48 * fresnel);

        float energy = (wideSheen * 0.34 + crestBand * 0.58 + finReflections * 0.54) * edgeMask * uIntensity;
        vec3 baseCol = mix(uDeepColor, uMidColor, clamp(crestBand * 0.76 + fresnel * 0.34, 0.0, 1.0));
        vec3 col = mix(baseCol, uPearlColor, clamp(finReflections * 0.44 + crestBand * 0.22, 0.0, 1.0));

        gl_FragColor = vec4(col * energy * 0.48, clamp(energy * 0.46, 0.0, 0.44));
      }
    `,
  });
  const poolMesh = new THREE.Mesh(poolGeometry, poolMaterial);
  poolMesh.userData.skipMorphSample = true;
  poolMesh.userData.skipSurfaceSample = true;
  poolMesh.position.set(0, -0.015, 0.88);
  bladeAnchor.add(poolMesh);

  // 3. Razor-Thin Violet Atmospheric Horizon Limb behind the blade (strictly 0.0 at all 4 edges)
  const limbUniforms = {
    uTime: { value: 0 },
    uIntensity: { value: 0 },
    uHaloColor: { value: new THREE.Color('#6E56CF') },
    uMidColor: { value: new THREE.Color('#9B87F5') },
    uCoreColor: { value: new THREE.Color('#ECEAF4') },
  };
  const limbGeometry = new THREE.PlaneGeometry(24, 4.2);
  const limbMaterial = new THREE.ShaderMaterial({
    uniforms: limbUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uHaloColor;
      uniform vec3 uMidColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = (vUv.y - 0.5) * 2.0;

        // Strict smoothstep fade reaching exact 0.0 well inside all 4 quad edges
        float xMask = 1.0 - smoothstep(0.42, 0.92, abs(x));
        float yEdgeMask = 1.0 - smoothstep(0.40, 0.90, abs(y));
        float ellipMask = 1.0 - smoothstep(0.55, 0.94, length(vec2(x * 0.96, y * 0.96)));
        float edgeMask = xMask * yEdgeMask * ellipMask;

        // Gently arched razor-thin horizon limb rising slightly at center
        float archY = -0.14 - 0.24 * x * x;
        float dy = y - archY;

        float coreLine = exp(-dy * dy * 110.0);
        float upperGlow = exp(-max(dy, 0.0) * 7.5) * smoothstep(-0.18, 0.04, dy);
        float lowerVeil = exp(-max(-dy, 0.0) * 16.0) * 0.30;
        float centerFocus = exp(-x * x * 1.9);

        float shimmer = 0.94 + 0.06 * sin(x * 3.8 + uTime * 0.42);
        float limbEnergy = (coreLine * 0.95 + upperGlow * 0.36 + lowerVeil * 0.14)
          * (0.48 + 0.52 * centerFocus)
          * shimmer;

        vec3 col = mix(uHaloColor, uMidColor, clamp(upperGlow * 0.85 + centerFocus * 0.35, 0.0, 1.0));
        col = mix(col, uCoreColor, clamp(coreLine * 0.88, 0.0, 1.0));

        float finalIntensity = limbEnergy * edgeMask * uIntensity;
        gl_FragColor = vec4(col * finalIntensity * 0.62, clamp(finalIntensity * 0.55, 0.0, 0.72));
      }
    `,
  });
  const limbMesh = new THREE.Mesh(limbGeometry, limbMaterial);
  limbMesh.userData.skipMorphSample = true;
  limbMesh.userData.skipSurfaceSample = true;
  limbMesh.position.set(0, 0.72, -1.75);
  bladeAnchor.add(limbMesh);

  // 4. Sculpted luminous arch crest (TubeGeometry along CatmullRomCurve3) sitting flush above chamfer peak
  const crestCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-5.5, 0.025, 0.1),
      new THREE.Vector3(-4.15, 0.084, 0.1),
      new THREE.Vector3(-1.85, 0.124, 0.1),
      new THREE.Vector3(0, 0.145, 0.1),
      new THREE.Vector3(1.85, 0.124, 0.1),
      new THREE.Vector3(4.15, 0.084, 0.1),
      new THREE.Vector3(5.5, 0.025, 0.1),
    ],
    false,
    'catmullrom',
    0.5
  );

  const rimSlitGeometry = new THREE.TubeGeometry(crestCurve, 40, 0.017, 8, false);
  const rimUniforms = {
    uIntensity: { value: 0 },
    uOpacity: { value: 0.42 },
    uEdgeColor: { value: new THREE.Color('#6E56CF') },
    uMidColor: { value: new THREE.Color('#9B87F5') },
    uCoreColor: { value: new THREE.Color('#C4B5FD') },
  };

  const rimSlitMaterial = new THREE.ShaderMaterial({
    uniforms: rimUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vLocalPos;
      void main() {
        vUv = uv;
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uIntensity;
      uniform float uOpacity;
      uniform vec3 uEdgeColor;
      uniform vec3 uMidColor;
      uniform vec3 uCoreColor;
      varying vec2 vUv;
      varying vec3 vLocalPos;

      void main() {
        float normX = abs(vLocalPos.x) / 5.5;
        float spanMask = 1.0 - smoothstep(0.62, 1.0, normX);
        float centerFocus = exp(-normX * normX * 2.8);

        vec3 tint = mix(uEdgeColor, uMidColor, smoothstep(0.96, 0.25, normX));
        tint = mix(tint, uCoreColor, centerFocus * 0.72);

        float alpha = clamp(spanMask * uIntensity * uOpacity, 0.0, uOpacity);
        vec3 irisColor = tint * (0.76 + centerFocus * 0.34) * uIntensity;
        gl_FragColor = vec4(irisColor, alpha);
      }
    `,
  });

  const rimSlitMesh = new THREE.Mesh(rimSlitGeometry, rimSlitMaterial);
  rimSlitMesh.userData.skipMorphSample = true;
  rimSlitMesh.userData.skipSurfaceSample = true;
  bladeAnchor.add(rimSlitMesh);

  // Restrained physical specular crest filament nestled inside the additive rim
  const crestBarGeometry = new THREE.TubeGeometry(crestCurve, 40, 0.0075, 8, false);
  const crestBarMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc4b5fd),
    emissive: new THREE.Color(0x8b74f5),
    emissiveIntensity: 0.78,
    metalness: 0.35,
    roughness: 0.14,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(crestBarMaterial, dissolveUniforms, 'horizon-v2');

  const crestBarMesh = new THREE.Mesh(crestBarGeometry, crestBarMaterial);
  bladeAnchor.add(crestBarMesh);

  // 5. Eight sculpted 3D obsidian-titanium monolith fins + base collars + chamfered trim strips
  const finGeometry = createMonolithFinGeometry();
  const finMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x3b3864),
    emissive: new THREE.Color(0x0b0918),
    emissiveIntensity: 0.14,
    metalness: 0.88,
    roughness: 0.18,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    envMapIntensity: 1.65,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(finMaterial, dissolveUniforms, 'horizon-v2');

  const finInstanced = new THREE.InstancedMesh(finGeometry, finMaterial, MILESTONE_COUNT);
  finInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  finInstanced.castShadow = false;
  finInstanced.receiveShadow = false;
  bladeAnchor.add(finInstanced);

  const collarGeo = new THREE.BoxGeometry(0.32, 0.055, 0.36);
  const collarMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x282546),
    metalness: 0.88,
    roughness: 0.26,
    envMapIntensity: 1.5,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(collarMaterial, dissolveUniforms, 'horizon-v2');

  const collarInstanced = new THREE.InstancedMesh(collarGeo, collarMaterial, MILESTONE_COUNT);
  collarInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bladeAnchor.add(collarInstanced);

  const trimGeometry = createFrontTrimStripGeometry();
  const trimMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc4b5fd),
    emissive: new THREE.Color(0x9b87f5),
    emissiveIntensity: 0.62,
    metalness: 0.25,
    roughness: 0.22,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(trimMaterial, dissolveUniforms, 'horizon-v2');

  const trimInstanced = new THREE.InstancedMesh(trimGeometry, trimMaterial, MILESTONE_COUNT);
  trimInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bladeAnchor.add(trimInstanced);

  // 6. Eight gently ascending faceted crystal octahedron crest markers levitating above each fin
  const crystalGeometry = createCrystalOctahedronGeometry();
  const crystalMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#C4B5FD'),
    emissive: new THREE.Color('#9B87F5'),
    emissiveIntensity: 0.92,
    metalness: 0.14,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.65,
    opacity: 1.0,
    depthWrite: true,
  });
  applyMorphDissolve(crystalMaterial, dissolveUniforms, 'horizon-v2');

  const crystalInstanced = new THREE.InstancedMesh(
    crystalGeometry,
    crystalMaterial,
    MILESTONE_COUNT
  );
  crystalInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  crystalInstanced.castShadow = false;
  crystalInstanced.receiveShadow = false;
  bladeAnchor.add(crystalInstanced);

  // Soft forward ghost reflections lying flat on the mirror ground plane (NaN-safe pow guard)
  const ghostGeometry = new THREE.PlaneGeometry(0.24, 1.0);
  ghostGeometry.translate(0, 0.5, 0);
  ghostGeometry.rotateY(Math.PI);

  const ghostUniforms = {
    uIntensity: { value: 0 },
    uColor: { value: new THREE.Color('#8B74F5') },
  };
  const ghostMaterial = new THREE.ShaderMaterial({
    uniforms: ghostUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying float vFade;
      void main() {
        vFade = clamp(position.y, 0.0, 1.0);
        vec4 worldPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          worldPos = instanceMatrix * worldPos;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uIntensity;
      uniform vec3 uColor;
      varying float vFade;

      void main() {
        float entryMask = smoothstep(0.0, 0.18, vFade);
        float tipFade = 1.0 - smoothstep(0.48, 1.0, vFade);
        float falloff = entryMask * tipFade * pow(max(1.0 - vFade, 0.0001), 1.4);
        float alpha = falloff * 0.18 * uIntensity;
        gl_FragColor = vec4(uColor * falloff * 0.72 * uIntensity, alpha);
      }
    `,
  });
  const ghostInstanced = new THREE.InstancedMesh(ghostGeometry, ghostMaterial, MILESTONE_COUNT);
  ghostInstanced.userData.skipMorphSample = true;
  ghostInstanced.userData.skipSurfaceSample = true;
  ghostInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bladeAnchor.add(ghostInstanced);

  // Pre-allocated scratch buffers & state for zero per-frame GC allocations
  const finDummy = new THREE.Object3D();
  const crystalDummy = new THREE.Object3D();
  const ghostDummy = new THREE.Object3D();
  ghostDummy.rotation.order = 'YXZ';
  const finHeights = new Float32Array(MILESTONE_COUNT);
  const finEasedValues = new Float32Array(MILESTONE_COUNT);
  const finWorldX = new Float32Array(MILESTONE_COUNT);

  let lastTickProgress = -1;
  let lastIsMobile: boolean | null = null;

  // 7. Calm drifting atmospheric motes (GPU vertex-animated, masked away from top-left safe zone)
  const moteBasePositions = new Float32Array(MOTE_COUNT * 3);
  const motePhases = new Float32Array(MOTE_COUNT);
  const moteSpeeds = new Float32Array(MOTE_COUNT);
  const moteColors = new Float32Array(MOTE_COUNT * 3);

  const palette = [
    new THREE.Color('#9B87F5'),
    new THREE.Color('#C4B5FD'),
    new THREE.Color('#9D9AB5'),
  ];

  // Deterministic pseudo-random distribution for clean, jitter-free hydration
  const pseudoRandom = (seed: number): number => {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < MOTE_COUNT; i++) {
    const rx = pseudoRandom(i * 3 + 1);
    const ry = pseudoRandom(i * 3 + 2);
    const rz = pseudoRandom(i * 3 + 3);

    let x = (rx - 0.5) * 11.6;
    const y = ry * 2.2 - 0.35;
    const z = (rz - 0.5) * 3.4 - 0.4;

    if (x < -1.8 && y > 0.9) {
      x = Math.abs(x);
    }

    moteBasePositions[i * 3] = x;
    moteBasePositions[i * 3 + 1] = y;
    moteBasePositions[i * 3 + 2] = z;

    motePhases[i] = pseudoRandom(i + 101) * Math.PI * 2;
    moteSpeeds[i] = 0.045 + pseudoRandom(i + 211) * 0.055;

    const c = palette[i % palette.length];
    moteColors[i * 3] = c.r;
    moteColors[i * 3 + 1] = c.g;
    moteColors[i * 3 + 2] = c.b;
  }

  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute('position', new THREE.BufferAttribute(moteBasePositions, 3));
  moteGeometry.setAttribute('color', new THREE.BufferAttribute(moteColors, 3));
  moteGeometry.setAttribute('aPhase', new THREE.BufferAttribute(motePhases, 1));
  moteGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(moteSpeeds, 1));

  const rawDpr =
    typeof window !== 'undefined' && Number.isFinite(window.devicePixelRatio)
      ? window.devicePixelRatio
      : 1;
  const moteDpr = Math.min(Math.max(rawDpr, 1), 2);
  const moteUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uPointScale: { value: 38.0 * moteDpr },
    uParticleMap: { value: textures.particle },
  };

  const moteMaterial = new THREE.ShaderMaterial({
    uniforms: moteUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      ${SIMPLEX_3D_GLSL}
      ${CURL_NOISE_GLSL}

      attribute float aPhase;
      attribute float aSpeed;
      attribute vec3 color;

      uniform float uTime;
      uniform float uPointScale;

      varying vec3 vColor;

      void main() {
        float span = position.x < -1.65 ? 1.3 : 2.4;
        float wrappedY = mod(position.y + uTime * aSpeed + 0.45, span) - 0.45;
        float swayX = sin(uTime * 0.32 + aPhase) * 0.14;
        float swayZ = cos(uTime * 0.25 + aPhase) * 0.08;

        float finalX = position.x + swayX;
        if (finalX < -1.8 && wrappedY > 0.9) {
          finalX = abs(finalX);
        }

        vec3 curlDrift = curlNoise(vec3(finalX, wrappedY, position.z) * 0.45 + vec3(uTime * 0.12)) * 0.08;
        vec3 displacedPos = vec3(finalX, wrappedY, position.z + swayZ) + curlDrift;

        vec4 mvPosition = modelViewMatrix * vec4(displacedPos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(uPointScale / max(-mvPosition.z, 1.0), 1.5, 16.0);
        vColor = color;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uParticleMap;
      uniform float uOpacity;

      varying vec3 vColor;

      void main() {
        vec4 tex = texture2D(uParticleMap, gl_PointCoord);
        gl_FragColor = vec4(vColor * tex.rgb, tex.a * uOpacity);
      }
    `,
  });

  const motes = new THREE.Points(moteGeometry, moteMaterial);
  motes.userData.skipMorphSample = true;
  motes.userData.skipSurfaceSample = true;
  group.add(motes);

  const labels = RESULTS.map((r) => createResultLabel(r.place, r.name));
  let labelsPhone = false;
  const drawLabels = (phone: boolean): void => {
    labelsPhone = phone;
    for (const label of labels) label.draw(phone);
  };
  for (const label of labels) group.add(label.sprite);
  drawLabels(false);
  let disposed = false;
  if (document.fonts) {
    void Promise.all([
      document.fonts.load("500 58px 'Cormorant Garamond'"),
      document.fonts.load("500 34px 'JetBrains Mono'"),
    ]).then(() => {
      if (!disposed) drawLabels(labelsPhone);
    });
  }
  let lastSpread = -1;

  return {
    group,

    update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
      // Strictly gate Horizon visibility to Bridge 5 lead-in (>= 0.860)
      if (progress < 0.860) {
        group.visible = false;
        return;
      }

      group.visible = true;

      // Align dissolve crystallize strictly with MORPH_BRIDGES[5] (0.865 -> 0.922, modeB = 3)
      const morphT = clamp01((progress - BRIDGE_ENTRY.pStart) / BRIDGE_SPAN);
      const { assembleB } = computeDissolveAmounts(morphT);

      const enterT = smootherstep(BRIDGE_ENTRY.pStart, 0.915, progress);
      const enterEased = easeOutExpo(enterT);
      const settleProgress = smootherstep(0.915, 1.0, progress);
      const tailDim = 1.0 - smootherstep(0.985, 1.0, progress) * 0.12;
      const fusionPulse = Math.sin(clamp01((progress - BRIDGE_ENTRY.pStart) / 0.052) * Math.PI);

      // Keep bladeAnchor uniformly scaled so rotated 3D monolith fins experience zero shear on mobile
      const scaleFactor = isMobile ? 0.66 : 1.0;
      const mobileSpanRatio = isMobile ? 0.41 : 1.0;
      const animScale = 0.94 + 0.06 * enterEased;
      bladeAnchor.scale.setScalar(scaleFactor * animScale);

      // Expand blade horizontally from center as Gallery plates collapse into it
      const widthUnfurl = mobileSpanRatio * THREE.MathUtils.lerp(0.46, 1.0, enterEased);
      bladeMesh.scale.set(widthUnfurl, 1, 1);
      spineMesh.scale.set(widthUnfurl, 1, 1);
      rimSlitMesh.scale.set(widthUnfurl, 1, 1);
      crestBarMesh.scale.set(widthUnfurl, 1, 1);

      // Anchor directly at Horizon's crest line (zero vertical or Z jump)
      const anchorY = isMobile ? 0.14 : -0.10 - settleProgress * 0.04;
      const pitchX = isMobile
        ? THREE.MathUtils.lerp(0.50, 0.40, enterEased)
        : THREE.MathUtils.lerp(0.32, 0.24, enterEased) - settleProgress * 0.015;

      // Damped pointer parallax locked down cleanly during Bridge 5 morph transition
      const morphDamp = computeMorphParallaxDamping(progress);
      const parallaxStrength = 0.035 * (1.0 - settleProgress * 0.35) * morphDamp;
      const targetRotY = pointer.smoothX * parallaxStrength;
      const targetRotX = pitchX + pointer.smoothY * (parallaxStrength * 0.55);

      bladeAnchor.position.set(0, anchorY, 0.0);
      bladeAnchor.rotation.set(targetRotX, targetRotY, 0);

      // World-space morph dissolve v2 uniforms (full albedo/env/opacity/depthWrite retained on meshes)
      dissolveUniforms.uMorphMode.value = BRIDGE_ENTRY.modeB;
      dissolveUniforms.uMorphDirection.value = -1.0;
      dissolveUniforms.uMorphAmount.value = 1.0 - assembleB;
      dissolveUniforms.uMorphCenter.value.set(0, isMobile ? 0.14 : -0.10, 0);

      bladeMaterial.emissiveIntensity = 0.12 * tailDim;
      finMaterial.emissiveIntensity = 0.14 * tailDim;

      apronUniforms.uOpacity.value = 0.96 * enterT * tailDim;
      groundPlane.visible = apronUniforms.uOpacity.value > 0.002;

      // Luminous twilight-indigo crest, unified mirror pool, and razor-thin violet horizon limb
      const breathe = 0.94 + Math.sin(time * 1.15) * 0.06;
      const slitIntensity = enterT * breathe * tailDim;
      const poolIntensity = slitIntensity * 0.86;
      const limbIntensity = enterT * (0.90 + Math.sin(time * 0.72) * 0.08) * tailDim + fusionPulse * 0.26;

      rimUniforms.uIntensity.value = slitIntensity + fusionPulse * 0.58;
      rimUniforms.uOpacity.value = 0.42 * enterT * tailDim;
      rimSlitMesh.visible = rimUniforms.uOpacity.value > 0.002;

      // Distance between obelisks; on squarer windows they close up so all eight stay in view.
      const finSpread = isMobile
        ? 0.5
        : Math.min(2.75, (1.72 * window.innerWidth) / window.innerHeight) / FIN_MAX_OFFSET;
      const tickStep = FIN_STEP * finSpread;

      poolUniforms.uTime.value = time;
      poolUniforms.uIntensity.value = poolIntensity;
      poolUniforms.uTickStep.value = tickStep;
      poolUniforms.uUnfurl.value = widthUnfurl;
      poolMesh.visible = poolIntensity > 0.002;

      limbUniforms.uTime.value = time;
      limbUniforms.uIntensity.value = limbIntensity;
      limbMesh.visible = limbIntensity > 0.002;

      ghostUniforms.uIntensity.value = slitIntensity;
      ghostInstanced.visible = slitIntensity > 0.002;

      crestBarMaterial.emissiveIntensity = (0.78 * breathe + fusionPulse * 0.58) * tailDim;
      trimMaterial.emissiveIntensity = 0.62 * breathe * tailDim;
      crystalMaterial.emissiveIntensity = (0.92 * breathe + fusionPulse * 0.34) * tailDim;

      // 8 sculpted 3D monolith fins rotated 0.32 rad around Y so front & side facets catch studio light
      const finYaw = 0.32;
      const effectiveTickProgress = Math.min(progress, 0.940);
      if (
        Math.abs(effectiveTickProgress - lastTickProgress) > 1e-5 ||
        isMobile !== lastIsMobile ||
        finSpread !== lastSpread
      ) {
        lastSpread = finSpread;
        lastTickProgress = effectiveTickProgress;
        lastIsMobile = isMobile;

        for (let i = 0; i < MILESTONE_COUNT; i++) {
          const x = TICK_X_POSITIONS[i] * finSpread;
          const distFromCenter = Math.abs(TICK_X_POSITIONS[i]) / FIN_MAX_OFFSET;
          const tickDelay = distFromCenter * 0.35;
          const tickLocal = smootherstep(
            0.878 + tickDelay * 0.016,
            0.916 + tickDelay * 0.012,
            progress
          );
          const tickEased = easeOutExpo(tickLocal);
          const heightScale = RESULTS[i].height * Math.max(0.001, tickEased);

          finWorldX[i] = x;
          finHeights[i] = heightScale;
          finEasedValues[i] = tickEased;

          finDummy.position.set(x, 0.0, -0.02);
          finDummy.rotation.set(0, finYaw, 0);
          finDummy.scale.set(1, heightScale, 1);
          finDummy.updateMatrix();
          finInstanced.setMatrixAt(i, finDummy.matrix);
          trimInstanced.setMatrixAt(i, finDummy.matrix);

          finDummy.position.set(x, 0.018, -0.02);
          finDummy.rotation.set(0, finYaw, 0);
          finDummy.scale.set(1, Math.max(0.001, tickEased), 1);
          finDummy.updateMatrix();
          collarInstanced.setMatrixAt(i, finDummy.matrix);

          // Soft forward reflection silhouette lying on the mirror ground plane (y = -0.011)
          ghostDummy.position.set(x, -0.011, 0.56);
          ghostDummy.rotation.set(Math.PI / 2, finYaw, 0);
          ghostDummy.scale.set(1, heightScale * 0.9, 1);
          ghostDummy.updateMatrix();
          ghostInstanced.setMatrixAt(i, ghostDummy.matrix);
        }
        finInstanced.instanceMatrix.needsUpdate = true;
        collarInstanced.instanceMatrix.needsUpdate = true;
        trimInstanced.instanceMatrix.needsUpdate = true;
        ghostInstanced.instanceMatrix.needsUpdate = true;
      }

      // 8 gently ascending faceted crystal octahedron crest markers levitating above each fin
      for (let i = 0; i < MILESTONE_COUNT; i++) {
        const hoverY = finHeights[i] + 0.13 + 0.04 * Math.sin(time * 0.85 + i * 0.9);
        const markerScale = Math.max(0.001, finEasedValues[i]);
        crystalDummy.position.set(finWorldX[i], hoverY, -0.02);
        crystalDummy.rotation.set(0, finYaw + time * 0.32 + i * 0.42, 0);
        crystalDummy.scale.setScalar(markerScale);
        crystalDummy.updateMatrix();
        crystalInstanced.setMatrixAt(i, crystalDummy.matrix);
      }
      crystalInstanced.instanceMatrix.needsUpdate = true;

      // Landscape phones have as little room as portrait ones.
      const isShort = window.innerHeight <= 500;
      const few = isMobile || isShort;
      if (few !== labelsPhone) drawLabels(few);
      const labelOpacity = smootherstep(0.914, 0.934, progress);
      // Constant size on screen.
      const labelScale = ((few ? 34 : 46) * (few ? 0.89 : 0.768)) / window.innerHeight;
      bladeAnchor.updateMatrix();
      for (let i = 0; i < MILESTONE_COUNT; i++) {
        const { sprite } = labels[i];
        // Too narrow and too short: the three names would print over each other.
        sprite.visible = labelOpacity > 0.01 && !(isMobile && isShort) && (!few || RESULTS[i].height > PHONE_LABEL_MIN_HEIGHT);
        if (!sprite.visible) continue;
        sprite.position.set(finWorldX[i], finHeights[i] + (isShort ? 0.16 : 0.27), -0.02).applyMatrix4(bladeAnchor.matrix);
        sprite.scale.set((labelScale * LABEL_W) / LABEL_H, labelScale, 1);
        sprite.material.opacity = labelOpacity;
      }

      // GPU-driven drifting atmospheric motes (zero CPU loop / vertex upload)
      const moteOpacity = enterT * 0.34 * tailDim;
      moteUniforms.uTime.value = time;
      moteUniforms.uOpacity.value = moteOpacity;
      motes.visible = moteOpacity > 0.002;
      motes.position.x = pointer.smoothX * 0.18 * morphDamp;
      motes.position.y = pointer.smoothY * 0.08 * morphDamp;
    },

    dispose(): void {
      disposed = true;
      for (const label of labels) label.dispose();
      bladeGeometry.dispose();
      bladeMaterial.dispose();
      spineGeometry.dispose();
      spineMaterial.dispose();
      apronGeometry.dispose();
      apronMaterial.dispose();
      poolGeometry.dispose();
      poolMaterial.dispose();
      limbGeometry.dispose();
      limbMaterial.dispose();
      rimSlitGeometry.dispose();
      rimSlitMaterial.dispose();
      crestBarGeometry.dispose();
      crestBarMaterial.dispose();
      finGeometry.dispose();
      finMaterial.dispose();
      collarGeo.dispose();
      collarMaterial.dispose();
      trimGeometry.dispose();
      trimMaterial.dispose();
      crystalGeometry.dispose();
      crystalMaterial.dispose();
      ghostGeometry.dispose();
      ghostMaterial.dispose();
      moteGeometry.dispose();
      moteMaterial.dispose();
    },
  };
}
