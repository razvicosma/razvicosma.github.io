import * as THREE from 'three';
import { createMorphDissolveUniforms, patchMaterialsWithDissolve } from '../shaders/morphDissolve';
import { CURL_NOISE_GLSL, SIMPLEX_3D_GLSL } from '../shaders/noise';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const MILESTONE_COUNT = 7;
const MOTE_COUNT = 96;
const _horizonVoidColor = new THREE.Color('#090912');

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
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
 * Radial alpha mask that smoothly fades to #000000 across r = 0.45..0.90 well inside the
 * inscribed circle so the 60x40 ground mirror plane never exhibits any visible edge or corner.
 */
export function createHorizonAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'HorizonAssembly';
  group.visible = false;

  const bladeAnchor = new THREE.Group();
  group.add(bladeAnchor);

  // 1. Sculpted wide obsidian-titanium architectural horizon blade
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
  });
  const bladeBaseColor = bladeMaterial.color.clone();
  const bladeBaseEnv = bladeMaterial.envMapIntensity;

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
  });
  const spineMesh = new THREE.Mesh(spineGeometry, spineMaterial);
  spineMesh.position.set(0, -0.24, -0.02);
  bladeAnchor.add(spineMesh);

  // Light-immune deep obsidian ground plane (zero diffuse/specular glare hotspot or shadow streaks)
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
  groundPlane.position.set(0, -0.02, 0.45);
  groundPlane.receiveShadow = false;
  bladeAnchor.add(groundPlane);

  // Soft horizon reflection sheen across the dark mirror ground plane (smooth elliptical fade)
  const reflectionUniforms = {
    uIntensity: { value: 0 },
    uTickStep: { value: 2.95 / 3 },
    uTint: { value: new THREE.Color('#9B87F5') },
    uDeepTint: { value: new THREE.Color('#6E56CF') },
  };
  const reflectionGeometry = new THREE.PlaneGeometry(24, 10);
  reflectionGeometry.rotateX(-Math.PI / 2);
  const reflectionMaterial = new THREE.ShaderMaterial({
    uniforms: reflectionUniforms,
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
      uniform float uIntensity;
      uniform float uTickStep;
      uniform vec3 uTint;
      uniform vec3 uDeepTint;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float z = (vUv.y - 0.5) * 2.0;
        float ellip = length(vec2(x / 0.90, z / 0.90));
        float radialMask = 1.0 - smoothstep(0.28, 0.90, ellip);
        float xMask = 1.0 - smoothstep(0.28, 0.88, abs(x));
        float zMask = 1.0 - smoothstep(0.24, 0.88, abs(z));
        float edgeMask = radialMask * xMask * zMask;

        float zStreak = exp(-z * z * 3.8);

        // 7 subtle monolith reflection glints aligned with the compressed fin span (analytical nearest-tick Gaussian)
        float tickNorm = vUv.x * 24.0 - 12.0;
        float nearestIdx = clamp(floor(tickNorm / uTickStep + 0.5), -3.0, 3.0);
        float dx = (tickNorm - nearestIdx * uTickStep) * 4.0;
        float prismGlow = exp(-dx * dx) * 0.24;

        float intensity = (zStreak * 0.52 + prismGlow * zStreak) * edgeMask * uIntensity;
        vec3 col = mix(uDeepTint, uTint, zStreak * 0.65);
        gl_FragColor = vec4(col * intensity * 0.40, clamp(intensity * 0.44, 0.0, 0.38));
      }
    `,
  });
  const reflectionMesh = new THREE.Mesh(reflectionGeometry, reflectionMaterial);
  reflectionMesh.userData.skipMorphSample = true;
  reflectionMesh.position.set(0, -0.017, 0.92);
  bladeAnchor.add(reflectionMesh);

  // Wide, smoothly feathered horizontal crest reflection band on the mirror plane (no rectangular seams)
  const crestBandUniforms = {
    uIntensity: { value: 0 },
    uTickStep: { value: 2.95 / 3 },
    uTopColor: { value: new THREE.Color('#9B87F5') },
    uBottomColor: { value: new THREE.Color('#6E56CF') },
  };
  const crestBandGeometry = new THREE.PlaneGeometry(18, 4.2);
  crestBandGeometry.rotateX(-Math.PI / 2);
  const crestBandMaterial = new THREE.ShaderMaterial({
    uniforms: crestBandUniforms,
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
      uniform float uIntensity;
      uniform float uTickStep;
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      varying vec2 vUv;

      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = (vUv.y - 0.5) * 2.0;

        // Smooth elliptical and axis edge feathering so all 4 sides fade smoothly to 0
        float ellip = length(vec2(x / 0.90, y / 0.88));
        float radialMask = 1.0 - smoothstep(0.24, 0.90, ellip);
        float xMask = 1.0 - smoothstep(0.30, 0.90, abs(x));
        float yMask = 1.0 - smoothstep(0.24, 0.88, abs(y));
        float feather = radialMask * xMask * yMask;

        // vUv.y = 1.0 is closer to blade (-Z), vUv.y = 0.0 stretches forward toward camera (+Z)
        float forwardOffset = vUv.y - 0.52;
        float crestGlow = exp(-forwardOffset * forwardOffset * 7.2);

        float worldX = vUv.x * 18.0 - 9.0;
        float nearestIdx = clamp(floor(worldX / uTickStep + 0.5), -3.0, 3.0);
        float dx = (worldX - nearestIdx * uTickStep) * 4.8;
        float finColumn = exp(-dx * dx) * 0.26;

        float combined = (crestGlow * 0.40 + finColumn * crestGlow * 0.55) * feather * uIntensity;
        vec3 col = mix(uBottomColor, uTopColor, smoothstep(0.15, 0.85, vUv.y));
        gl_FragColor = vec4(col * combined * 0.44, clamp(combined * 0.40, 0.0, 0.34));
      }
    `,
  });
  const crestBandMesh = new THREE.Mesh(crestBandGeometry, crestBandMaterial);
  crestBandMesh.userData.skipMorphSample = true;
  crestBandMesh.position.set(0, -0.014, 0.88);
  bladeAnchor.add(crestBandMesh);

  // 2. Sculpted luminous arch crest (TubeGeometry along CatmullRomCurve3) sitting flush above the chamfer peak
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
  bladeAnchor.add(rimSlitMesh);

  // Restrained physical specular crest filament nestled inside the additive rim (iris-to-pearl gradient)
  const crestBarGeometry = new THREE.TubeGeometry(crestCurve, 40, 0.0075, 8, false);
  const crestBarMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc4b5fd),
    emissive: new THREE.Color(0x8b74f5),
    emissiveIntensity: 0.78,
    metalness: 0.35,
    roughness: 0.14,
  });
  const crestBarMesh = new THREE.Mesh(crestBarGeometry, crestBarMaterial);
  bladeAnchor.add(crestBarMesh);

  // 3. Seven sculpted 3D obsidian-titanium monolith fins + base collars + chamfered trim strips
  const finGeometry = createMonolithFinGeometry();
  const finMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1b1932),
    emissive: new THREE.Color(0x0b0918),
    emissiveIntensity: 0.14,
    metalness: 0.88,
    roughness: 0.18,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    envMapIntensity: 1.65,
  });
  const finBaseColor = finMaterial.color.clone();
  const finBaseEnv = finMaterial.envMapIntensity;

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
  });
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
  });

  const trimInstanced = new THREE.InstancedMesh(trimGeometry, trimMaterial, MILESTONE_COUNT);
  trimInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bladeAnchor.add(trimInstanced);

  // Soft forward ghost reflections lying flat on the mirror ground plane (2-tri PlaneGeometry, FrontSide upward)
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
        float falloff = entryMask * tipFade * pow(1.0 - vFade, 1.4);
        float alpha = falloff * 0.18 * uIntensity;
        gl_FragColor = vec4(uColor * falloff * 0.72 * uIntensity, alpha);
      }
    `,
  });
  const ghostInstanced = new THREE.InstancedMesh(ghostGeometry, ghostMaterial, MILESTONE_COUNT);
  ghostInstanced.userData.skipMorphSample = true;
  ghostInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bladeAnchor.add(ghostInstanced);

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 3,
    span: 3.8,
    noiseScale: 1.5,
    edgeWidth: 0.095,
  });
  patchMaterialsWithDissolve(
    [bladeMaterial, spineMaterial, crestBarMaterial, finMaterial, collarMaterial, trimMaterial],
    dissolveUniforms,
    'horizon-v1',
  );

  const tickXPositions = [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6];
  const tickBaseHeights = [0.72, 0.86, 1.02, 1.18, 1.02, 0.86, 0.72];
  const finDummy = new THREE.Object3D();
  const ghostDummy = new THREE.Object3D();
  ghostDummy.rotation.order = 'YXZ';

  let lastTickProgress = -1;
  let lastIsMobile: boolean | null = null;

  // 4. Calm drifting atmospheric motes (GPU vertex-animated, masked away from top-left HUD/chrome safe zone)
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

  const moteDpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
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
  group.add(motes);

  return {
    group,

    update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
      // Strictly gate entry to >= 0.880 so Horizon aligns seamlessly with collapsing Gallery panels
      if (progress < 0.880) {
        group.visible = false;
        return;
      }

      group.visible = true;

      const enterT = smootherstep(0.880, 0.932, progress);
      const enterEased = easeOutExpo(enterT);
      const settleProgress = smootherstep(0.935, 1.0, progress);
      const tailDim = 1.0 - smootherstep(0.975, 1.0, progress) * 0.25;
      const fusionPulse = Math.sin(clamp01((progress - 0.880) / 0.050) * Math.PI);

      // Keep bladeAnchor uniformly scaled so rotated 3D monolith fins experience zero shear on mobile
      const scaleFactor = isMobile ? 0.46 : 1.0;
      const mobileSpanRatio = isMobile ? 0.52 : 1.0;
      const animScale = 0.94 + 0.06 * enterEased;
      bladeAnchor.scale.setScalar(scaleFactor * animScale);

      // Expand blade horizontally from center as Gallery plates collapse into it
      const widthUnfurl = mobileSpanRatio * THREE.MathUtils.lerp(0.42, 1.0, enterEased);
      bladeMesh.scale.set(widthUnfurl, 1, 1);
      spineMesh.scale.set(widthUnfurl, 1, 1);
      rimSlitMesh.scale.set(widthUnfurl, 1, 1);
      crestBarMesh.scale.set(widthUnfurl, 1, 1);
      reflectionMesh.scale.set(widthUnfurl, 1, 1);
      crestBandMesh.scale.set(widthUnfurl, 1, 1);

      // Anchor directly at Horizon's crest line (zero vertical or Z jump)
      const anchorY = isMobile ? 0.14 : -0.10 - settleProgress * 0.04;
      const pitchX = isMobile
        ? THREE.MathUtils.lerp(0.52, 0.4, enterEased)
        : THREE.MathUtils.lerp(0.34, 0.24, enterEased) - settleProgress * 0.015;

      // Subtle pointer parallax that dampens in stillness
      const parallaxStrength = 0.035 * (1.0 - settleProgress * 0.35);
      const targetRotY = pointer.smoothX * parallaxStrength;
      const targetRotX = pitchX + pointer.smoothY * (parallaxStrength * 0.55);

      bladeAnchor.position.set(0, anchorY, 0.0);
      bladeAnchor.rotation.set(targetRotX, targetRotY, 0);

      // Zero-allocation color & environment emergence from deep void obsidian
      dissolveUniforms.uMorphMode.value = 3;
      dissolveUniforms.uMorphAmount.value = 1.0 - enterT;
      dissolveUniforms.uMorphCenter.value.set(0, isMobile ? 0.14 : -0.10, 0);

      bladeMaterial.color.copy(_horizonVoidColor).lerp(bladeBaseColor, enterT);
      bladeMaterial.envMapIntensity = bladeBaseEnv * enterT;
      bladeMaterial.emissiveIntensity = 0.12 * enterT * tailDim;

      finMaterial.color.copy(_horizonVoidColor).lerp(finBaseColor, enterT);
      finMaterial.envMapIntensity = finBaseEnv * enterT;

      apronUniforms.uOpacity.value = 0.96 * enterT * tailDim;
      groundPlane.visible = apronUniforms.uOpacity.value > 0.002;

      // Luminous twilight-indigo crest & mirror-plane reflection intensity with soft fusion flare at p = 0.905
      const breathe = 0.94 + Math.sin(time * 1.15) * 0.06;
      const slitIntensity = enterT * breathe * tailDim;
      const reflectionIntensity = slitIntensity * 0.78;
      rimUniforms.uIntensity.value = slitIntensity + fusionPulse * 0.65;
      rimUniforms.uOpacity.value = 0.42 * enterT * tailDim;
      rimSlitMesh.visible = rimUniforms.uOpacity.value > 0.002;
      reflectionUniforms.uIntensity.value = reflectionIntensity;
      reflectionMesh.visible = reflectionIntensity > 0.002;
      crestBandUniforms.uIntensity.value = reflectionIntensity;
      crestBandMesh.visible = reflectionIntensity > 0.002;
      ghostUniforms.uIntensity.value = slitIntensity;
      ghostInstanced.visible = slitIntensity > 0.002;
      crestBarMaterial.emissiveIntensity = enterT * 0.78 * breathe * tailDim + fusionPulse * 0.65;
      trimMaterial.emissiveIntensity = enterT * 0.62 * breathe * tailDim;
      finMaterial.emissiveIntensity = 0.14 * (0.65 + 0.35 * enterT) * tailDim;

      // 7 sculpted 3D monolith fins rotated 0.32 rad around Y so front & side facets catch studio light
      const tickXSpread = isMobile ? 0.92 : 2.95 / 3.6;
      const tickStep = 1.2 * tickXSpread;
      reflectionUniforms.uTickStep.value = tickStep;
      crestBandUniforms.uTickStep.value = tickStep;

      const effectiveTickProgress = Math.min(progress, 0.965);
      if (
        Math.abs(effectiveTickProgress - lastTickProgress) > 1e-5 ||
        isMobile !== lastIsMobile
      ) {
        lastTickProgress = effectiveTickProgress;
        lastIsMobile = isMobile;
        const finYaw = 0.32;

        for (let i = 0; i < MILESTONE_COUNT; i++) {
          const x = tickXPositions[i] * mobileSpanRatio * tickXSpread;
          const distFromCenter = Math.abs(tickXPositions[i]) / 3.6;
          const tickDelay = distFromCenter * 0.35;
          const tickLocal = smootherstep(0.900 + tickDelay * 0.022, 0.952 + tickDelay * 0.018, progress);
          const tickEased = easeOutExpo(tickLocal);

          const heightScale = tickBaseHeights[i] * Math.max(0.001, tickEased);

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

          // Soft forward reflection silhouette lying on the mirror ground plane (y = -0.012)
          ghostDummy.position.set(x, -0.012, 0.56);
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

      // GPU-driven drifting atmospheric motes (zero CPU loop / vertex upload)
      const moteOpacity = enterT * 0.32 * tailDim;
      moteUniforms.uTime.value = time;
      moteUniforms.uOpacity.value = moteOpacity;
      motes.visible = moteOpacity > 0.002;
      motes.position.x = pointer.smoothX * 0.18;
      motes.position.y = pointer.smoothY * 0.08;
    },

    dispose(): void {
      bladeGeometry.dispose();
      bladeMaterial.dispose();
      spineGeometry.dispose();
      spineMaterial.dispose();
      apronGeometry.dispose();
      apronMaterial.dispose();
      reflectionGeometry.dispose();
      reflectionMaterial.dispose();
      crestBandGeometry.dispose();
      crestBandMaterial.dispose();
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
      ghostGeometry.dispose();
      ghostMaterial.dispose();
      moteGeometry.dispose();
      moteMaterial.dispose();
    },
  };
}
