import * as THREE from 'three';

export interface StudioRig {
  envMap: THREE.Texture;
  keyRim: THREE.DirectionalLight;
  counterRim: THREE.DirectionalLight;
  cursorLight: THREE.PointLight;
  updatePointer(smoothX: number, smoothY: number): void;
  updateAtmosphere(scene: THREE.Scene, progress: number): void;
  dispose(): void;
}

interface AtmosphereStop {
  progress: number;
  color: THREE.Color;
  fogDensity: number;
}

const ATMOSPHERE_STOPS: readonly AtmosphereStop[] = [
  { progress: 0.0, color: new THREE.Color('#07070D'), fogDensity: 0.05 },
  { progress: 0.35, color: new THREE.Color('#0E0F1F'), fogDensity: 0.056 },
  { progress: 0.65, color: new THREE.Color('#141026'), fogDensity: 0.062 },
  { progress: 0.85, color: new THREE.Color('#0B0B19'), fogDensity: 0.046 },
  { progress: 1.0, color: new THREE.Color('#090912'), fogDensity: 0.022 },
];

interface RimColorStop {
  progress: number;
  color: THREE.Color;
}

const COUNTER_RIM_STOPS: readonly RimColorStop[] = [
  { progress: 0.0, color: new THREE.Color('#6E56CF') },
  { progress: 0.35, color: new THREE.Color('#7F7AE8') },
  { progress: 0.62, color: new THREE.Color('#8C77F2') },
  { progress: 0.85, color: new THREE.Color('#7A63DF') },
  { progress: 1.0, color: new THREE.Color('#7A63DF') },
];

const MORPH_CENTERS: readonly number[] = [0.295, 0.452, 0.620, 0.740, 0.905];

// Pre-allocated scratch colors so per-frame atmosphere sampling allocates nothing.
const _scratchColor = new THREE.Color();
const _scratchRimColor = new THREE.Color();

export function computeTransitionEnergy(p: number): number {
  let sum = 0;
  for (let i = 0; i < MORPH_CENTERS.length; i++) {
    const d = (p - MORPH_CENTERS[i]) / 0.024;
    sum += Math.exp(-d * d);
  }
  return Math.max(0, Math.min(1, sum));
}

function createEmissiveStrip(
  geometry: THREE.PlaneGeometry,
  width: number,
  height: number,
  hex: string,
  intensity: number
): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const material = new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex).multiplyScalar(intensity),
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.set(width, height, 1);
  return mesh;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): {
  pmremTarget: THREE.WebGLRenderTarget;
  envMap: THREE.Texture;
} {
  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color('#07070D');

  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];

  // Enclosing dark architectural matte room for high-contrast specular falloff.
  const roomGeo = new THREE.BoxGeometry(24, 16, 24);
  const roomMat = new THREE.MeshBasicMaterial({
    color: 0x07070d,
    side: THREE.BackSide,
  });
  const roomMesh = new THREE.Mesh(roomGeo, roomMat);
  studioScene.add(roomMesh);
  disposableGeometries.push(roomGeo);
  disposableMaterials.push(roomMat);

  // Subtle dark slate architectural ribs along side walls to break flat reflections.
  const ribGeo = new THREE.BoxGeometry(0.45, 14, 18);
  const ribMat = new THREE.MeshBasicMaterial({ color: 0x0b0b17 });
  disposableGeometries.push(ribGeo);
  disposableMaterials.push(ribMat);

  const leftWallRib = new THREE.Mesh(ribGeo, ribMat);
  leftWallRib.position.set(-11.2, 0, 0);
  studioScene.add(leftWallRib);

  const rightWallRib = new THREE.Mesh(ribGeo, ribMat);
  rightWallRib.position.set(11.2, 0, 0);
  studioScene.add(rightWallRib);

  // Single unit PlaneGeometry shared across all emissive softbox strips via mesh.scale.
  const stripGeo = new THREE.PlaneGeometry(1, 1);
  disposableGeometries.push(stripGeo);

  const addStrip = (
    width: number,
    height: number,
    hex: string,
    intensity: number
  ): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> => {
    const strip = createEmissiveStrip(stripGeo, width, height, hex, intensity);
    studioScene.add(strip);
    disposableMaterials.push(strip.material);
    return strip;
  };

  // 1. Overhead cool mist pearl strip (#ECEAF4, modest HDR intensity 3.2).
  const overheadStrip = addStrip(14, 3.2, '#ECEAF4', 3.2);
  overheadStrip.position.set(0, 7.2, -1.0);
  overheadStrip.rotation.x = Math.PI / 2;

  // 2. Left smoked amethyst vertical strip (#6E56CF, intensity 2.8).
  const leftAmethystStrip = addStrip(3.2, 10.5, '#6E56CF', 2.8);
  leftAmethystStrip.position.set(-9.2, 1.0, -1.6);
  leftAmethystStrip.rotation.y = Math.PI / 2.2;

  // 3. Right soft violet-silver rim strip (#C4B5FD, intensity 3.6).
  const rightRimStrip = addStrip(2.8, 11.0, '#C4B5FD', 3.6);
  rightRimStrip.position.set(9.2, 1.6, -2.4);
  rightRimStrip.rotation.y = -Math.PI / 2.3;

  // 4. Broad front-quarter studio bounce/diffuser panels so metallic obsidian faces
  //    reflect sculptural obsidian-indigo gradients instead of black void.
  const frontLeftDiffuser = addStrip(10.5, 11.5, '#3f3a70', 2.7);
  frontLeftDiffuser.position.set(-7.2, 0.8, 8.6);
  frontLeftDiffuser.lookAt(0, 0.4, 0);

  const frontRightDiffuser = addStrip(10.5, 11.5, '#4b457d', 2.8);
  frontRightDiffuser.position.set(7.2, 1.0, 8.6);
  frontRightDiffuser.lookAt(0, 0.4, 0);

  // Subtle oblique silver-lavender softbox for bevel sheen gradients.
  const obliqueSoftbox = addStrip(5.0, 6.5, '#9d9ab5', 1.5);
  obliqueSoftbox.position.set(4.5, 2.2, 8.5);
  obliqueSoftbox.lookAt(0, 0, 0);

  // 5. Consolidated cool indigo / silver-lavender fill softbox (replaces dynamic fillLight).
  const coolIndigoFillStrip = addStrip(7.5, 6.2, '#9a96c4', 1.95);
  coolIndigoFillStrip.position.set(-3.2, 3.2, 8.8);
  coolIndigoFillStrip.lookAt(0, 0, 0);

  // 6. Consolidated soft lower smoked-amethyst rim kicker (replaces dynamic lowerRim).
  const lowerRimStrip = addStrip(8.5, 4.2, '#6E56CF', 2.1);
  lowerRimStrip.position.set(2.4, -5.8, 6.4);
  lowerRimStrip.lookAt(0, 0, 0);

  // 7. Lower deep midnight indigo bounce plane (#18142C) providing diffuse hemisphere floor return.
  const lowerBounce = addStrip(16, 16, '#18142C', 1.35);
  lowerBounce.position.set(0, -6.8, 0);
  lowerBounce.rotation.x = -Math.PI / 2;

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const pmremTarget = pmremGenerator.fromScene(studioScene, 0.035);

  // Immediately dispose temporary studio scene resources and generator.
  for (const geometry of disposableGeometries) {
    geometry.dispose();
  }
  for (const material of disposableMaterials) {
    material.dispose();
  }
  pmremGenerator.dispose();

  return { pmremTarget, envMap: pmremTarget.texture };
}

function sampleAtmosphere(
  progress: number,
  targetColor: THREE.Color
): number {
  const clamped = Math.max(0, Math.min(1, progress));

  for (let i = 0; i < ATMOSPHERE_STOPS.length - 1; i++) {
    const start = ATMOSPHERE_STOPS[i];
    const end = ATMOSPHERE_STOPS[i + 1];

    if (clamped <= end.progress) {
      const span = end.progress - start.progress || 1;
      const linearT = Math.max(0, Math.min(1, (clamped - start.progress) / span));
      const smoothT = linearT * linearT * (3 - 2 * linearT);

      targetColor.lerpColors(start.color, end.color, smoothT);
      return start.fogDensity + (end.fogDensity - start.fogDensity) * smoothT;
    }
  }

  const last = ATMOSPHERE_STOPS[ATMOSPHERE_STOPS.length - 1];
  targetColor.copy(last.color);
  return last.fogDensity;
}

function sampleRimColor(progress: number, targetColor: THREE.Color): void {
  const clamped = Math.max(0, Math.min(1, progress));

  for (let i = 0; i < COUNTER_RIM_STOPS.length - 1; i++) {
    const start = COUNTER_RIM_STOPS[i];
    const end = COUNTER_RIM_STOPS[i + 1];

    if (clamped <= end.progress) {
      const span = end.progress - start.progress || 1;
      const linearT = Math.max(0, Math.min(1, (clamped - start.progress) / span));
      const smoothT = linearT * linearT * (3 - 2 * linearT);

      targetColor.lerpColors(start.color, end.color, smoothT);
      return;
    }
  }

  targetColor.copy(COUNTER_RIM_STOPS[COUNTER_RIM_STOPS.length - 1].color);
}

export function createStudioRig(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): StudioRig {
  const { pmremTarget, envMap } = buildStudioEnvironment(renderer);

  scene.environment = envMap;
  // Slightly lifted to preserve diffuse hemisphere irradiance from consolidated PMREM strips.
  scene.environmentIntensity = 1.25;

  const initialBg = new THREE.Color('#07070D');
  const initialFog = new THREE.FogExp2(0x07070d, ATMOSPHERE_STOPS[0].fogDensity);
  scene.background = initialBg;
  scene.fog = initialFog;

  // Key rim directional light from high rear-right casting tight soft shadows.
  const keyRim = new THREE.DirectionalLight(0xd8ceff, 2.4);
  keyRim.position.set(5, 6, -4);
  keyRim.castShadow = true;
  keyRim.shadow.mapSize.set(1024, 1024);
  keyRim.shadow.camera.near = 1;
  keyRim.shadow.camera.far = 20;
  keyRim.shadow.camera.left = -4;
  keyRim.shadow.camera.right = 4;
  keyRim.shadow.camera.top = 4;
  keyRim.shadow.camera.bottom = -4;
  keyRim.shadow.bias = -0.0005;
  keyRim.shadow.normalBias = 0.02;
  keyRim.shadow.camera.updateProjectionMatrix();
  scene.add(keyRim);

  // Smoked amethyst counter-rim from left-rear.
  const counterRim = new THREE.DirectionalLight(0x6e56cf, 2.25);
  counterRim.position.set(-6, 2.5, -3.5);
  scene.add(counterRim);

  // Interactive soft violet-silver cursor light offset from optical axis for delicate rim shimmer.
  const cursorLight = new THREE.PointLight(0xc4b5fd, 1.5, 14, 1.8);
  cursorLight.position.set(1.6, 1.1, 4.4);
  scene.add(cursorLight);

  let lastPointerX = Number.NaN;
  let lastPointerY = Number.NaN;

  const updatePointer = (smoothX: number, smoothY: number): void => {
    const safeX = Number.isFinite(smoothX) ? smoothX : 0;
    const safeY = Number.isFinite(smoothY) ? smoothY : 0;
    if (
      Math.abs(safeX - lastPointerX) < 1e-4 &&
      Math.abs(safeY - lastPointerY) < 1e-4
    ) {
      return;
    }

    lastPointerX = safeX;
    lastPointerY = safeY;
    cursorLight.position.set(safeX * 3.5 + 1.6, safeY * 2.2 + 1.1, 4.4);
  };

  let lastAtmosphereP = Number.NaN;
  let lastBgHex = -1;
  let lastAtmosphereScene: THREE.Scene | null = null;

  const updateAtmosphere = (targetScene: THREE.Scene, progress: number): void => {
    const safeProgress = Number.isFinite(progress)
      ? Math.max(0, Math.min(1, progress))
      : 0;

    if (
      targetScene === lastAtmosphereScene &&
      Math.abs(safeProgress - lastAtmosphereP) < 1e-4
    ) {
      return;
    }

    if (targetScene !== lastAtmosphereScene) {
      lastBgHex = -1;
      lastAtmosphereScene = targetScene;
    }
    lastAtmosphereP = safeProgress;

    const baseDensity = sampleAtmosphere(safeProgress, _scratchColor);
    const energy = computeTransitionEnergy(safeProgress);
    const density = baseDensity + energy * 0.012;
    const nextHex = _scratchColor.getHex();

    if (targetScene.background instanceof THREE.Color) {
      if (nextHex !== lastBgHex) {
        targetScene.background.copy(_scratchColor);
      }
    } else {
      initialBg.copy(_scratchColor);
      targetScene.background = initialBg;
    }

    if (targetScene.fog instanceof THREE.FogExp2) {
      if (nextHex !== lastBgHex) {
        targetScene.fog.color.copy(_scratchColor);
      }
      targetScene.fog.density = density;
    } else {
      initialFog.color.copy(_scratchColor);
      initialFog.density = density;
      targetScene.fog = initialFog;
    }

    keyRim.intensity = 2.4 + energy * 0.35;
    counterRim.intensity = 2.25 + energy * 0.45;
    sampleRimColor(safeProgress, _scratchRimColor);
    counterRim.color.copy(_scratchRimColor);

    // Deterministic, allocation-free rim-light orbital sweeps so metallic bevels
    // and smoked glass catch smoothly travelling reflections across transitions.
    const orbit = safeProgress * Math.PI * 1.4;
    keyRim.position.set(
      5.0 * Math.cos(orbit * 0.25) + 1.8 * Math.sin(orbit * 0.5),
      6.0 - Math.sin(orbit) * 0.85,
      -4.0 + Math.sin(orbit * 0.35) * 1.1
    );
    counterRim.position.set(
      -6.0 * Math.cos(orbit * 0.22) - 1.2 * Math.sin(orbit * 0.45),
      2.5 + Math.cos(orbit * 0.7) * 0.75,
      -3.5 - Math.cos(orbit * 0.3) * 0.9
    );

    lastBgHex = nextHex;
  };

  const dispose = (): void => {
    if (scene.environment === envMap) {
      scene.environment = null;
    }

    const lights: THREE.Light[] = [keyRim, counterRim, cursorLight];
    for (const light of lights) {
      scene.remove(light);
      light.dispose();
    }

    // Disposing pmremTarget also disposes pmremTarget.texture (envMap).
    pmremTarget.dispose();
  };

  return {
    envMap,
    keyRim,
    counterRim,
    cursorLight,
    updatePointer,
    updateAtmosphere,
    dispose,
  };
}
