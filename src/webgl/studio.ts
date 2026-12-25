import * as THREE from 'three';
import { computeTransitionEnergy, getActiveBridge } from './shaders/morphField';

export { computeTransitionEnergy };

export interface StudioRig {
  rebuildEnvironment(): void;
  keyRim: THREE.DirectionalLight;
  counterRim: THREE.DirectionalLight;
  cursorLight: THREE.PointLight;
  updatePointer(smoothX: number, smoothY: number): void;
  updateAtmosphere(scene: THREE.Scene, progress: number, elapsedTime?: number): void;
  dispose(): void;
}

interface AtmosphereStop {
  progress: number;
  color: THREE.Color;
  fogDensity: number;
}

// 8 PDF-CV chapter atmosphere progression (obsidian -> indigo -> plum -> slate-iris -> museum slate -> twilight)
const ATMOSPHERE_STOPS: readonly AtmosphereStop[] = [
  { progress: 0.0, color: new THREE.Color('#07070D'), fogDensity: 0.05 }, // 01 Identity — void obsidian
  { progress: 0.23, color: new THREE.Color('#0B0D1D'), fogDensity: 0.052 }, // 02 Trajectory — deep indigo-slate
  { progress: 0.37, color: new THREE.Color('#0D0F23'), fogDensity: 0.056 }, // 03 Research OCT — midnight indigo
  { progress: 0.5, color: new THREE.Color('#121026'), fogDensity: 0.06 }, // 04 Systems — velvet plum
  { progress: 0.62, color: new THREE.Color('#0D0D20'), fogDensity: 0.058 }, // 05 OnlyChuds start — deep obsidian-violet
  { progress: 0.755, color: new THREE.Color('#0D0D20'), fogDensity: 0.058 }, // 05 OnlyChuds end — deep obsidian-violet
  { progress: 0.76, color: new THREE.Color('#0C0C1A'), fogDensity: 0.048 }, // 06 Works start — museum slate
  { progress: 0.89, color: new THREE.Color('#0C0C1A'), fogDensity: 0.044 }, // 06 Works end — museum slate
  { progress: 1.0, color: new THREE.Color('#090914'), fogDensity: 0.024 }, // 07–08 Horizon — twilight
];

interface RimColorStop {
  progress: number;
  color: THREE.Color;
}

const COUNTER_RIM_STOPS: readonly RimColorStop[] = [
  { progress: 0.0, color: new THREE.Color('#6E56CF') }, // Smoked amethyst
  { progress: 0.23, color: new THREE.Color('#746BE0') }, // Indigo-violet
  { progress: 0.37, color: new THREE.Color('#7D78EA') }, // Midnight lavender-iris
  { progress: 0.5, color: new THREE.Color('#7E68DE') }, // Velvet plum amethyst
  { progress: 0.62, color: new THREE.Color('#8874F2') }, // OnlyChuds electric slate-iris
  { progress: 0.755, color: new THREE.Color('#8874F2') }, // OnlyChuds electric slate-iris
  { progress: 0.76, color: new THREE.Color('#7C67E3') }, // Museum slate violet
  { progress: 0.89, color: new THREE.Color('#7A63DF') }, // Smoked violet
  { progress: 1.0, color: new THREE.Color('#7662DA') }, // Horizon twilight iris
];

// Pre-allocated scratch colors so per-frame atmosphere sampling allocates nothing.
const _scratchColor = new THREE.Color();
const _scratchRimColor = new THREE.Color();

function smoothstep01(t: number): number {
  const c = t < 0 ? 0 : t > 1 ? 1 : t;
  return c * c * (3 - 2 * c);
}

/**
 * Generates a feathered studio softbox texture (256x256) with a smooth Gaussian
 * vertical spine fading cleanly to pure #000000 at all four edges.
 * Prevents hard rectangular sticker reflections on clearcoat obsidian & glass.
 */
function createFeatheredSoftboxTexture(
  width = 256,
  height = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(width, height);
    const data = img.data;

    for (let y = 0; y < height; y++) {
      const v = (y + 0.5) / height;
      const ny = v * 2 - 1;
      const absNy = Math.abs(ny);
      const isEdgeY = y === 0 || y === height - 1;

      const gaussY = Math.exp(-(ny * ny) / 0.52);
      const featherY = smoothstep01((1 - absNy) / 0.18);
      const verticalWeight = isEdgeY ? 0 : gaussY * featherY;

      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const isEdgeX = x === 0 || x === width - 1;

        let lum = 0;
        if (!isEdgeX && verticalWeight > 0) {
          const u = (x + 0.5) / width;
          const nx = u * 2 - 1;
          const absNx = Math.abs(nx);

          const gaussX = Math.exp(-(nx * nx) / 0.24);
          const featherX = smoothstep01((1 - absNx) / 0.2);
          lum = gaussX * featherX * verticalWeight;
        }

        const byte = Math.max(0, Math.min(255, Math.round(lum * 255)));
        data[idx] = byte;
        data[idx + 1] = byte;
        data[idx + 2] = byte;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.name = 'StudioFeatheredSoftbox';
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}

function createEmissiveStrip(
  geometry: THREE.PlaneGeometry,
  softboxTexture: THREE.CanvasTexture,
  width: number,
  height: number,
  hex: string,
  intensity: number
): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const material = new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex).multiplyScalar(intensity),
    map: softboxTexture,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.scale.set(width, height, 1);
  return mesh;
}

function createNegativeFillFlag(
  geometry: THREE.PlaneGeometry,
  width: number,
  height: number
): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const material = new THREE.MeshBasicMaterial({
    color: 0x030306,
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
  softboxTexture: THREE.CanvasTexture;
} {
  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color('#07070D');

  const softboxTexture = createFeatheredSoftboxTexture(256, 256);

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
  const ribMat = new THREE.MeshBasicMaterial({ color: 0x090913 });
  disposableGeometries.push(ribGeo);
  disposableMaterials.push(ribMat);

  const leftWallRib = new THREE.Mesh(ribGeo, ribMat);
  leftWallRib.position.set(-11.2, 0, 0);
  studioScene.add(leftWallRib);

  const rightWallRib = new THREE.Mesh(ribGeo, ribMat);
  rightWallRib.position.set(11.2, 0, 0);
  studioScene.add(rightWallRib);

  // Single unit PlaneGeometry shared across all softbox strips and negative-fill flags.
  const stripGeo = new THREE.PlaneGeometry(1, 1);
  disposableGeometries.push(stripGeo);

  const addStrip = (
    width: number,
    height: number,
    hex: string,
    intensity: number
  ): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> => {
    const strip = createEmissiveStrip(
      stripGeo,
      softboxTexture,
      width,
      height,
      hex,
      intensity
    );
    studioScene.add(strip);
    disposableMaterials.push(strip.material);
    return strip;
  };

  const addNegativeFill = (
    width: number,
    height: number
  ): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> => {
    const flag = createNegativeFillFlag(stripGeo, width, height);
    studioScene.add(flag);
    disposableMaterials.push(flag.material);
    return flag;
  };

  // 1. Razor-thin high-back Cool Mist Pearl rim strip for crisp architectural top silhouettes.
  const backRimStrip = addStrip(14, 0.75, '#ECEAF4', 4.4);
  backRimStrip.position.set(0, 6.2, -7.8);
  backRimStrip.lookAt(0, 0, 0);

  // 2. Overhead cool mist pearl feathered strip (#ECEAF4).
  const overheadStrip = addStrip(12.5, 2.4, '#ECEAF4', 2.4);
  overheadStrip.position.set(0, 7.2, -0.6);
  overheadStrip.rotation.x = Math.PI / 2;

  // 3. Left smoked amethyst vertical strip (#6E56CF).
  const leftAmethystStrip = addStrip(3.0, 10.5, '#6E56CF', 2.75);
  leftAmethystStrip.position.set(-9.4, 1.0, -2.0);
  leftAmethystStrip.rotation.y = Math.PI / 2.2;

  // 4. Right soft violet-silver rim strip (#C4B5FD).
  const rightRimStrip = addStrip(2.8, 11.0, '#C4B5FD', 3.5);
  rightRimStrip.position.set(9.4, 1.6, -2.6);
  rightRimStrip.rotation.y = -Math.PI / 2.3;

  // 5. Watch-studio narrow front left/right diffusers (width 3.6, intensity 1.75–2.0)
  //    flanking outside the ±42° matte black negative-fill flags so obsidian stays deep.
  const frontLeftDiffuser = addStrip(3.6, 10.5, '#463F7A', 1.8);
  frontLeftDiffuser.position.set(-8.9, 1.1, 3.6);
  frontLeftDiffuser.lookAt(0, 0.3, 0);

  const frontRightDiffuser = addStrip(3.6, 10.5, '#524B8A', 1.95);
  frontRightDiffuser.position.set(8.9, 1.2, 3.6);
  frontRightDiffuser.lookAt(0, 0.3, 0);

  // 6. Two matte black negative-fill flags (#030306, 5.5x11) at ±42° front-quarter
  //    carving crisp dark-to-bright bevel roll-off between diffusers and center sheen.
  const flagAzimuth = (42 * Math.PI) / 180;
  const flagRadius = 7.4;
  const flagX = Math.sin(flagAzimuth) * flagRadius;
  const flagZ = Math.cos(flagAzimuth) * flagRadius;

  const leftNegativeFill = addNegativeFill(5.5, 11);
  leftNegativeFill.position.set(-flagX, 0.2, flagZ);
  leftNegativeFill.lookAt(0, 0.2, 0);

  const rightNegativeFill = addNegativeFill(5.5, 11);
  rightNegativeFill.position.set(flagX, 0.2, flagZ);
  rightNegativeFill.lookAt(0, 0.2, 0);

  // 7. Restrained oblique silver-lavender softbox for bevel sheen gradients (clear of ±42° flags).
  const obliqueSoftbox = addStrip(3.6, 7.2, '#9D9AB5', 1.55);
  obliqueSoftbox.position.set(1.6, 2.8, 9.6);
  obliqueSoftbox.lookAt(0, 0, 0);

  // 8. Cool indigo / silver-lavender fill softbox tucked near center-left axis.
  const coolIndigoFillStrip = addStrip(3.8, 5.8, '#9A96C4', 1.75);
  coolIndigoFillStrip.position.set(-1.9, 3.2, 9.4);
  coolIndigoFillStrip.lookAt(0, 0, 0);

  // 9. Soft lower smoked-amethyst rim kicker.
  const lowerRimStrip = addStrip(7.6, 3.0, '#6E56CF', 1.9);
  lowerRimStrip.position.set(2.2, -5.8, 6.4);
  lowerRimStrip.lookAt(0, 0, 0);

  // 10. Lower deep midnight indigo bounce plane (#18142C) for subtle hemisphere floor return.
  const lowerBounce = addStrip(16, 16, '#18142C', 1.0);
  lowerBounce.position.set(0, -6.8, 0);
  lowerBounce.rotation.x = -Math.PI / 2;

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const pmremTarget = pmremGenerator.fromScene(studioScene, 0.035);

  // Dispose temporary studio scene geometry/materials and generator immediately.
  // Keep softboxTexture tracked and disposed in rig.dispose().
  for (const geometry of disposableGeometries) {
    geometry.dispose();
  }
  for (const material of disposableMaterials) {
    material.dispose();
  }
  pmremGenerator.dispose();

  return { pmremTarget, envMap: pmremTarget.texture, softboxTexture };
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
  let environment = buildStudioEnvironment(renderer);

  scene.environment = environment.envMap;
  scene.environmentIntensity = 1.25;

  const initialBg = new THREE.Color('#07070D');
  const initialFog = new THREE.FogExp2(0x07070d, ATMOSPHERE_STOPS[0].fogDensity);
  scene.background = initialBg;
  scene.fog = initialFog;

  // Key rim directional light from high rear-right. Shadows disabled (zero meshes cast shadows).
  const keyRim = new THREE.DirectionalLight(0xd8ceff, 2.4);
  keyRim.position.set(5, 6, -4);
  keyRim.castShadow = false;
  scene.add(keyRim);

  // Smoked amethyst counter-rim from left-rear.
  const counterRim = new THREE.DirectionalLight(0x6e56cf, 2.25);
  counterRim.position.set(-6, 2.5, -3.5);
  counterRim.castShadow = false;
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
  let lastAtmosphereTime = Number.NaN;
  let lastBgHex = -1;
  let lastAtmosphereScene: THREE.Scene | null = null;

  const updateAtmosphere = (
    targetScene: THREE.Scene,
    progress: number,
    elapsedTime = 0
  ): void => {
    const safeProgress = Number.isFinite(progress)
      ? Math.max(0, Math.min(1, progress))
      : 0;
    const safeTime = Number.isFinite(elapsedTime) ? elapsedTime : 0;

    if (
      targetScene === lastAtmosphereScene &&
      Math.abs(safeProgress - lastAtmosphereP) < 1e-4 &&
      Math.abs(safeTime - lastAtmosphereTime) < 1e-3
    ) {
      return;
    }

    if (targetScene !== lastAtmosphereScene) {
      lastBgHex = -1;
      lastAtmosphereScene = targetScene;
    }
    lastAtmosphereP = safeProgress;
    lastAtmosphereTime = safeTime;

    const baseDensity = sampleAtmosphere(safeProgress, _scratchColor);
    const energy = computeTransitionEnergy(safeProgress);
    const activeBridge = getActiveBridge(safeProgress);
    const bridgeT = activeBridge ? activeBridge.localT : 0;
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

    // Transition-locked softbox & rim intensity pulses for tumbling PBR shard highlights.
    keyRim.intensity = 2.4 + energy * 1.2;
    counterRim.intensity = 2.25 + energy * 1.15;
    targetScene.environmentIntensity = 1.25 + energy * 0.33;
    cursorLight.intensity = 1.5 + energy * 0.8;

    sampleRimColor(safeProgress, _scratchRimColor);
    counterRim.color.copy(_scratchRimColor);

    // Counter-sweeping azimuth offset locked to active morph bridge phase.
    const orbit = safeProgress * Math.PI * 1.4;
    const sweepOffset = Math.sin(bridgeT * Math.PI * 2) * energy * 1.15;
    const idleBreathY = Math.sin(safeTime * 0.65) * 0.08;

    const baseKeyX = 5.0 * Math.cos(orbit * 0.25) + 1.8 * Math.sin(orbit * 0.5);
    const baseKeyY = 6.0 - Math.sin(orbit) * 0.85 + idleBreathY;
    const baseKeyZ = -4.0 + Math.sin(orbit * 0.35) * 1.1;
    const keyCos = Math.cos(sweepOffset);
    const keySin = Math.sin(sweepOffset);
    keyRim.position.set(
      baseKeyX * keyCos - baseKeyZ * keySin,
      baseKeyY,
      baseKeyX * keySin + baseKeyZ * keyCos
    );

    const baseCounterX = -6.0 * Math.cos(orbit * 0.22) - 1.2 * Math.sin(orbit * 0.45);
    const baseCounterY = 2.5 + Math.cos(orbit * 0.7) * 0.75 - idleBreathY;
    const baseCounterZ = -3.5 - Math.cos(orbit * 0.3) * 0.9;
    const counterCos = Math.cos(-sweepOffset);
    const counterSin = Math.sin(-sweepOffset);
    counterRim.position.set(
      baseCounterX * counterCos - baseCounterZ * counterSin,
      baseCounterY,
      baseCounterX * counterSin + baseCounterZ * counterCos
    );

    lastBgHex = nextHex;
  };

  /** The reflections live only on the GPU, so they must be drawn again after a lost context. */
  const rebuildEnvironment = (): void => {
    environment.softboxTexture.dispose();
    environment.pmremTarget.dispose();
    environment = buildStudioEnvironment(renderer);
    scene.environment = environment.envMap;
  };

  const dispose = (): void => {
    if (scene.environment === environment.envMap) {
      scene.environment = null;
    }

    const lights: THREE.Light[] = [keyRim, counterRim, cursorLight];
    for (const light of lights) {
      scene.remove(light);
      light.dispose();
    }

    environment.softboxTexture.dispose();
    // Disposing pmremTarget also disposes pmremTarget.texture (envMap).
    environment.pmremTarget.dispose();
  };

  return {
    rebuildEnvironment,
    keyRim,
    counterRim,
    cursorLight,
    updatePointer,
    updateAtmosphere,
    dispose,
  };
}
