import * as THREE from 'three';

export interface StudioRig {
  envMap: THREE.Texture;
  keyRim: THREE.DirectionalLight;
  counterRim: THREE.DirectionalLight;
  fillLight: THREE.DirectionalLight;
  lowerRim: THREE.DirectionalLight;
  cursorLight: THREE.PointLight;
  ambient: THREE.HemisphereLight;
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
  { progress: 1.0, color: new THREE.Color('#080810'), fogDensity: 0.022 },
];

const _scratchColor = new THREE.Color();

function createEmissiveStrip(
  width: number,
  height: number,
  hex: string,
  intensity: number
): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  const geometry = new THREE.PlaneGeometry(width, height);
  const material = new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex).multiplyScalar(intensity),
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  return new THREE.Mesh(geometry, material);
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

  // 1. Overhead cool mist pearl strip (#ECEAF4, modest HDR intensity 3.2).
  const overheadStrip = createEmissiveStrip(14, 3.2, '#ECEAF4', 3.2);
  overheadStrip.position.set(0, 7.2, -1.0);
  overheadStrip.rotation.x = Math.PI / 2;
  studioScene.add(overheadStrip);
  disposableGeometries.push(overheadStrip.geometry);
  disposableMaterials.push(overheadStrip.material);

  // 2. Left smoked amethyst vertical strip (#6E56CF, intensity 2.8).
  const leftAmethystStrip = createEmissiveStrip(3.2, 10.5, '#6E56CF', 2.8);
  leftAmethystStrip.position.set(-9.2, 1.0, -1.6);
  leftAmethystStrip.rotation.y = Math.PI / 2.2;
  studioScene.add(leftAmethystStrip);
  disposableGeometries.push(leftAmethystStrip.geometry);
  disposableMaterials.push(leftAmethystStrip.material);

  // 3. Right soft violet-silver rim strip (#C4B5FD, intensity 3.6).
  const rightRimStrip = createEmissiveStrip(2.8, 11.0, '#C4B5FD', 3.6);
  rightRimStrip.position.set(9.2, 1.6, -2.4);
  rightRimStrip.rotation.y = -Math.PI / 2.3;
  studioScene.add(rightRimStrip);
  disposableGeometries.push(rightRimStrip.geometry);
  disposableMaterials.push(rightRimStrip.material);

  // 4. Broad front-quarter studio bounce/diffuser panels so metallic obsidian faces
  //    reflect sculptural obsidian-indigo gradients instead of black void.
  const frontLeftDiffuser = createEmissiveStrip(10.5, 11.5, '#3f3a70', 2.7);
  frontLeftDiffuser.position.set(-7.2, 0.8, 8.6);
  frontLeftDiffuser.lookAt(0, 0.4, 0);
  studioScene.add(frontLeftDiffuser);
  disposableGeometries.push(frontLeftDiffuser.geometry);
  disposableMaterials.push(frontLeftDiffuser.material);

  const frontRightDiffuser = createEmissiveStrip(10.5, 11.5, '#4b457d', 2.8);
  frontRightDiffuser.position.set(7.2, 1.0, 8.6);
  frontRightDiffuser.lookAt(0, 0.4, 0);
  studioScene.add(frontRightDiffuser);
  disposableGeometries.push(frontRightDiffuser.geometry);
  disposableMaterials.push(frontRightDiffuser.material);

  // Subtle oblique silver-lavender softbox for bevel sheen gradients.
  const obliqueSoftbox = createEmissiveStrip(5.0, 6.5, '#9d9ab5', 1.5);
  obliqueSoftbox.position.set(4.5, 2.2, 8.5);
  obliqueSoftbox.lookAt(0, 0, 0);
  studioScene.add(obliqueSoftbox);
  disposableGeometries.push(obliqueSoftbox.geometry);
  disposableMaterials.push(obliqueSoftbox.material);

  // 5. Lower deep midnight indigo bounce plane (#18142C, intensity 1.1).
  const lowerBounce = createEmissiveStrip(16, 16, '#18142C', 1.1);
  lowerBounce.position.set(0, -6.8, 0);
  lowerBounce.rotation.x = -Math.PI / 2;
  studioScene.add(lowerBounce);
  disposableGeometries.push(lowerBounce.geometry);
  disposableMaterials.push(lowerBounce.material);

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

      targetColor.copy(start.color).lerp(end.color, smoothT);
      return start.fogDensity + (end.fogDensity - start.fogDensity) * smoothT;
    }
  }

  const last = ATMOSPHERE_STOPS[ATMOSPHERE_STOPS.length - 1];
  targetColor.copy(last.color);
  return last.fogDensity;
}

export function createStudioRig(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): StudioRig {
  const { pmremTarget, envMap } = buildStudioEnvironment(renderer);

  scene.environment = envMap;
  scene.environmentIntensity = 1.15;

  const initialBg = new THREE.Color('#07070D');
  const initialFog = new THREE.FogExp2(0x07070d, ATMOSPHERE_STOPS[0].fogDensity);
  scene.background = initialBg;
  scene.fog = initialFog;

  // Key rim directional light from high rear-right casting soft shadows.
  const keyRim = new THREE.DirectionalLight(0xd8ceff, 2.4);
  keyRim.position.set(5, 6, -4);
  keyRim.castShadow = true;
  keyRim.shadow.mapSize.set(2048, 2048);
  keyRim.shadow.camera.near = 1;
  keyRim.shadow.camera.far = 26;
  keyRim.shadow.camera.left = -7;
  keyRim.shadow.camera.right = 7;
  keyRim.shadow.camera.top = 7;
  keyRim.shadow.camera.bottom = -7;
  keyRim.shadow.bias = -0.0005;
  keyRim.shadow.normalBias = 0.02;
  keyRim.shadow.radius = 3;
  scene.add(keyRim);

  // Smoked amethyst counter-rim from left-rear.
  const counterRim = new THREE.DirectionalLight(0x6e56cf, 2.25);
  counterRim.position.set(-6, 2.5, -3.5);
  scene.add(counterRim);

  // Controlled cool silver-lavender fill so lower-left chamfers separate cleanly from void.
  const fillLight = new THREE.DirectionalLight(0xb8b4d4, 1.35);
  fillLight.position.set(-2.2, 2.4, 6.5);
  scene.add(fillLight);

  // Subtle lower rim kicker to separate the bottom third and lower bevels from void.
  const lowerRim = new THREE.DirectionalLight(0x6e56cf, 1.25);
  lowerRim.position.set(1.5, -4.2, 4.2);
  scene.add(lowerRim);

  // Subtle hemisphere bounce between midnight violet sky and obsidian floor.
  const ambient = new THREE.HemisphereLight(0x231d42, 0x07070d, 0.55);
  scene.add(ambient);

  // Interactive soft violet-silver cursor light offset from optical axis for delicate rim shimmer.
  const cursorLight = new THREE.PointLight(0xc4b5fd, 1.5, 14, 1.8);
  cursorLight.position.set(1.6, 1.1, 4.4);
  scene.add(cursorLight);

  const updatePointer = (smoothX: number, smoothY: number): void => {
    const safeX = Number.isFinite(smoothX) ? smoothX : 0;
    const safeY = Number.isFinite(smoothY) ? smoothY : 0;
    cursorLight.position.set(safeX * 3.5 + 1.6, safeY * 2.2 + 1.1, 4.4);
  };

  const updateAtmosphere = (targetScene: THREE.Scene, progress: number): void => {
    const density = sampleAtmosphere(progress, _scratchColor);

    if (targetScene.background instanceof THREE.Color) {
      targetScene.background.copy(_scratchColor);
    } else {
      targetScene.background = _scratchColor.clone();
    }

    if (targetScene.fog instanceof THREE.FogExp2) {
      targetScene.fog.color.copy(_scratchColor);
      targetScene.fog.density = density;
    } else {
      targetScene.fog = new THREE.FogExp2(_scratchColor.getHex(), density);
    }
  };

  const dispose = (): void => {
    if (scene.environment === envMap) {
      scene.environment = null;
    }

    keyRim.shadow.map?.dispose();
    const lights: THREE.Light[] = [keyRim, counterRim, fillLight, lowerRim, cursorLight, ambient];
    for (const light of lights) {
      scene.remove(light);
      light.dispose();
    }

    pmremTarget.dispose();
    envMap.dispose();
  };

  return {
    envMap,
    keyRim,
    counterRim,
    fillLight,
    lowerRim,
    cursorLight,
    ambient,
    updatePointer,
    updateAtmosphere,
    dispose,
  };
}
