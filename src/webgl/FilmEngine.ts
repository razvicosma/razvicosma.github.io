import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { createChronometerRingAssembly } from './scenes/ChronometerRingAssembly';
import { createGalleryColumnAssembly } from './scenes/GalleryColumnAssembly';
import { createHorizonAssembly } from './scenes/HorizonAssembly';
import { createMonolithAssembly } from './scenes/MonolithAssembly';
import { createOctVolumeAssembly } from './scenes/OctVolumeAssembly';
import { createSiliconCircuitAssembly } from './scenes/SiliconCircuitAssembly';
import {
  createTransitionBridgeAssembly,
  type TransitionBridgeController,
} from './scenes/TransitionBridgeAssembly';
import { createTransitionPostPass } from './shaders/TransitionPostPass';
import { createStudioRig, type StudioRig } from './studio';
import { createStudioTextures } from './textures';
import type {
  FilmEngineCallbacks,
  InteractiveGalleryAssembly,
  PointerState,
  SceneAssembly,
  StudioTextures,
} from './types';

const INTERACTION_MIN_P = 0.76;
const INTERACTION_MAX_P = 0.91;
const QUALITY_WINDOW_FRAMES = 45;
const QUALITY_THRESHOLD_MS = 30;
const BLEND_HALF_WINDOW = 0.042;
const SEGMENT_ENDS = [0.3, 0.46, 0.61, 0.75, 0.9, 1.01] as const;
const TRANSITION_CENTERS = [0.295, 0.452, 0.620, 0.740, 0.905] as const;
const TRANSITION_WIDTH = 0.024;

interface CameraPose {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function computeTransitionEnergy(p: number): number {
  let energy = 0;
  for (let i = 0; i < TRANSITION_CENTERS.length; i++) {
    const d = (p - TRANSITION_CENTERS[i]) / TRANSITION_WIDTH;
    energy += Math.exp(-d * d);
  }
  return clamp01(energy);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoseInPlace(
  a: CameraPose,
  b: CameraPose,
  t: number,
  out: CameraPose
): void {
  out.x = lerp(a.x, b.x, t);
  out.y = lerp(a.y, b.y, t);
  out.z = lerp(a.z, b.z, t);
  out.lookX = lerp(a.lookX, b.lookX, t);
  out.lookY = lerp(a.lookY, b.lookY, t);
  out.lookZ = lerp(a.lookZ, b.lookZ, t);
}

function evalSegmentPose(
  segmentIndex: number,
  p: number,
  elapsedTime: number,
  isMobile: boolean,
  out: CameraPose
): void {
  switch (segmentIndex) {
    case 0: {
      const t = smootherstep(0.08, 0.24, p);
      if (isMobile) {
        out.x = 0;
        out.y = lerp(0.15, 0.28, t) + Math.sin(elapsedTime * 0.45) * 0.02;
        out.z = lerp(6.4, 7.1, t);
      } else {
        out.x = lerp(0, 0.20, t);
        out.y = lerp(0.12, 0.22, t) + Math.sin(elapsedTime * 0.45) * 0.025;
        out.z = lerp(6.85, 7.45, t);
      }
      out.lookX = 0;
      out.lookY = isMobile ? 0.08 : 0.04;
      out.lookZ = 0;
      return;
    }
    case 1: {
      const t = smoothstep(0.3, 0.46, p);
      out.x = lerp(-0.6, 0.5, t);
      out.y = isMobile ? lerp(0.45, 0.72, t) : lerp(-0.35, 0.25, t);
      out.z = isMobile ? lerp(6.7, 6.3, t) : lerp(6.2, 5.85, t);
      out.lookX = isMobile ? 0 : -0.1;
      out.lookY = isMobile ? -0.16 : 0.04;
      out.lookZ = 0;
      return;
    }
    case 2: {
      const t = smoothstep(0.46, 0.61, p);
      out.x = 0;
      out.y = 0.05;
      out.z = isMobile ? lerp(8.4, 8.1, t) : lerp(7.25, 7.05, t);
      out.lookX = 0;
      out.lookY = isMobile ? 0.05 : 0.0;
      out.lookZ = 0;
      return;
    }
    case 3: {
      const t = smoothstep(0.61, 0.75, p);
      out.x = isMobile ? lerp(0.24, -0.18, t) : 0.0;
      out.y = isMobile ? 2.15 : 2.25;
      out.z = isMobile ? 9.5 : 7.3;
      out.lookX = isMobile ? 0 : -0.58;
      out.lookY = isMobile ? -0.42 : -0.22;
      out.lookZ = 0;
      return;
    }
    case 4: {
      const t = smoothstep(0.75, 0.9, p);
      const spiral = Math.sin((1 - t) * Math.PI * 0.5) * 0.45;
      out.x = spiral;
      out.y = lerp(-0.12, 0.22, t);
      out.z = isMobile ? lerp(8.4, 8.8, t) : lerp(7.1, 7.6, t);
      out.lookX = 0;
      out.lookY = isMobile ? -0.3 : -0.26;
      out.lookZ = 0;
      return;
    }
    default: {
      const t = smoothstep(0.9, 1.0, p);
      out.x = 0;
      out.y = isMobile ? 1.55 : lerp(1.05, 0.62, t);
      out.z = isMobile ? 7.5 : lerp(6.0, 5.4, t);
      out.lookX = 0;
      out.lookY = isMobile ? -0.35 : -0.02;
      out.lookZ = 0;
      return;
    }
  }
}

function yieldToPaint(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof document !== 'undefined' && document.hidden) {
      window.setTimeout(resolve, 0);
      return;
    }
    window.requestAnimationFrame(() => resolve());
  });
}

export class FilmEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly callbacks: FilmEngineCallbacks;

  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly hitScratch: THREE.Intersection[] = [];

  private readonly pointer: PointerState = {
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    active: false,
  };

  private renderer: THREE.WebGLRenderer | null = null;
  private composer: EffectComposer | null = null;
  private renderPass: RenderPass | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private transitionPostPass: ShaderPass | null = null;
  private outputPass: OutputPass | null = null;

  private studioRig: StudioRig | null = null;
  private textures: StudioTextures | null = null;
  private assemblies: SceneAssembly[] = [];
  private sceneAssemblies: SceneAssembly[] = [];
  private bridgeAssembly: TransitionBridgeController | null = null;
  private capturedIsMobile: boolean | null = null;
  private galleryAssembly: InteractiveGalleryAssembly | null = null;
  private interactiveMeshes: THREE.Object3D[] = [];

  private progress = 0;
  private lastAtmosphereProgress = -1;
  private elapsedTime = 0;
  private lastTimestamp = 0;
  private rafId = 0;
  private paused = false;
  private disposed = false;
  private initialized = false;
  private renderNeeded = true;

  private isMobile = false;
  private viewportWidth = 0;
  private viewportHeight = 0;
  private currentDpr = 0;
  private canvasRect: DOMRect | null = null;

  private bloomEnabled = true;
  private qualityTier = 0;
  private currentFps = 60;
  private readonly frameDeltaRing = new Float64Array(QUALITY_WINDOW_FRAMES);
  private frameRingIndex = 0;
  private frameRingCount = 0;
  private frameDeltaSum = 0;

  private hoverRaycastPending = false;
  private pointerHoveredIndex = -1;
  private pointerHoveredProjectId: string | null = null;
  private uiHoveredIndex = -1;

  private readonly currentPose: CameraPose = {
    x: 0,
    y: 0.12,
    z: 6.85,
    lookX: 0,
    lookY: 0.04,
    lookZ: 0,
  };
  private readonly blendPoseScratch: CameraPose = {
    x: 0,
    y: 0.12,
    z: 6.85,
    lookX: 0,
    lookY: 0.04,
    lookZ: 0,
  };
  private readonly cameraLookCurrent = new THREE.Vector3(0, 0, 0);

  private readonly handlePointerLeave = (): void => {
    this.hoverRaycastPending = false;
    this.clearPointerHover();
  };

  private readonly handleCanvasClick = (event: MouseEvent): void => {
    if (this.disposed || !this.galleryAssembly) return;
    if (this.progress < INTERACTION_MIN_P || this.progress > INTERACTION_MAX_P) return;

    const hit = this.pickGalleryPanelAtClient(event.clientX, event.clientY);
    if (hit) {
      this.callbacks.onPanelSelect?.(hit.projectId);
    }
  };

  static isWebGLAvailable(): boolean {
    try {
      const scratch = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (scratch.getContext('webgl2') || scratch.getContext('webgl'))
      );
    } catch {
      return false;
    }
  }

  constructor(canvas: HTMLCanvasElement, callbacks: FilmEngineCallbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;
    this.isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    this.camera.position.set(0, this.isMobile ? 0.15 : 0.16, this.isMobile ? 6.4 : 6.0);
    this.camera.lookAt(0, 0, 0);
  }

  async init(): Promise<void> {
    if (this.initialized || this.disposed) return;

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.isMobile = window.innerWidth < 768;
    const initialPixelRatio = this.computeTargetDpr();

    // 15% Renderer (antialias disabled since EffectComposer renders offscreen)
    THREE.ColorManagement.enabled = true;
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(initialPixelRatio);
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = renderer;

    this.callbacks.onLoadProgress?.(15, 'Renderer');
    await yieldToPaint();
    if (this.disposed) return;

    // 40% Studio PMREM
    this.studioRig = createStudioRig(renderer, this.scene);
    this.callbacks.onLoadProgress?.(40, 'Studio PMREM');
    await yieldToPaint();
    if (this.disposed) return;

    // 65% Procedural PBR & Gallery Plates
    this.textures = createStudioTextures();
    this.callbacks.onLoadProgress?.(65, 'Procedural PBR & Gallery Plates');
    await yieldToPaint();
    if (this.disposed) return;

    // 85% 3D Assemblies
    const monolith = createMonolithAssembly(this.textures);
    const octVolume = createOctVolumeAssembly(this.textures);
    const chronometer = createChronometerRingAssembly(this.textures);
    const silicon = createSiliconCircuitAssembly(this.textures);
    const gallery = createGalleryColumnAssembly(this.textures);
    const horizon = createHorizonAssembly(this.textures);
    const bridge = createTransitionBridgeAssembly(this.textures);

    this.galleryAssembly = gallery;
    this.interactiveMeshes = gallery.getInteractiveMeshes();
    this.sceneAssemblies = [monolith, octVolume, chronometer, silicon, gallery, horizon];
    this.bridgeAssembly = bridge;
    this.assemblies = [monolith, octVolume, chronometer, silicon, gallery, horizon, bridge];
    for (let i = 0; i < this.assemblies.length; i++) {
      this.scene.add(this.assemblies[i].group);
    }

    // Post-processing pipeline with half-resolution UnrealBloomPass
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    const initialHalfW = Math.max(1, Math.floor(width * initialPixelRatio * 0.5));
    const initialHalfH = Math.max(1, Math.floor(height * initialPixelRatio * 0.5));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(initialHalfW, initialHalfH),
      0.24,
      0.42,
      0.88
    );
    const baseBloomSetSize = bloomPass.setSize.bind(bloomPass);
    bloomPass.setSize = (effectiveWidth: number, effectiveHeight: number): void => {
      const halfW = Math.max(1, Math.floor(effectiveWidth * 0.5));
      const halfH = Math.max(1, Math.floor(effectiveHeight * 0.5));
      bloomPass.resolution.set(halfW, halfH);
      baseBloomSetSize(halfW, halfH);
    };
    const transitionPostPass = createTransitionPostPass();
    const outputPass = new OutputPass();

    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(transitionPostPass);
    composer.addPass(outputPass);

    this.composer = composer;
    this.renderPass = renderPass;
    this.bloomPass = bloomPass;
    this.transitionPostPass = transitionPostPass;
    this.outputPass = outputPass;

    // Pointer leave & click interactions on canvas (pointermove is coalesced via setPointer)
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('click', this.handleCanvasClick);

    this.callbacks.onLoadProgress?.(85, '3D Assemblies');
    await yieldToPaint();
    if (this.disposed) return;

    this.resize();
    bridge.captureKeyframes(this.sceneAssemblies, this.isMobile);
    this.capturedIsMobile = this.isMobile;
    this.prewarmTexturesAndShaders(renderer);

    this.updateCamera(this.progress, this.isMobile);
    this.studioRig.updateAtmosphere(this.scene, this.progress);
    this.lastAtmosphereProgress = this.progress;
    for (let i = 0; i < this.assemblies.length; i++) {
      this.assemblies[i].update(this.progress, 0, this.pointer, this.isMobile);
    }
    this.renderNeeded = true;
    this.renderFrame();

    this.initialized = true;
    this.callbacks.onLoadProgress?.(100, 'Ready');

    if (!this.paused) {
      this.startLoop();
    }
  }

  setProgress(p: number): void {
    const next = clamp01(Number.isFinite(p) ? p : 0);
    if (next !== this.progress) {
      this.progress = next;
      this.renderNeeded = true;
    }

    if (next < INTERACTION_MIN_P || next > INTERACTION_MAX_P) {
      this.hoverRaycastPending = false;
      this.clearPointerHover();
    } else if (this.pointer.active) {
      this.hoverRaycastPending = true;
    }
  }

  setPointer(nx: number, ny: number, active: boolean): void {
    const clampedX = Number.isFinite(nx) ? Math.max(-1, Math.min(1, nx)) : 0;
    const clampedY = Number.isFinite(ny) ? Math.max(-1, Math.min(1, ny)) : 0;
    const changed =
      clampedX !== this.pointer.x ||
      clampedY !== this.pointer.y ||
      active !== this.pointer.active;

    this.pointer.x = clampedX;
    this.pointer.y = clampedY;
    this.pointer.active = active;

    if (changed) {
      this.renderNeeded = true;
    }

    if (!active) {
      this.hoverRaycastPending = false;
      this.clearPointerHover();
      return;
    }

    if (changed && this.progress >= INTERACTION_MIN_P && this.progress <= INTERACTION_MAX_P) {
      this.hoverRaycastPending = true;
    }
  }

  setHoveredPanelFromUI(index: number): void {
    this.uiHoveredIndex = index;
    this.renderNeeded = true;
    if (!this.galleryAssembly) return;
    const effectiveIndex = index >= 0 ? index : this.pointerHoveredIndex;
    this.galleryAssembly.setHoveredIndex(effectiveIndex);
  }

  resize(): void {
    if (this.disposed || !this.renderer) return;

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.isMobile = window.innerWidth < 768;
    const targetRatio = this.computeTargetDpr();

    this.canvasRect = this.canvas.getBoundingClientRect();

    if (
      width === this.viewportWidth &&
      height === this.viewportHeight &&
      targetRatio === this.currentDpr
    ) {
      return;
    }

    this.viewportWidth = width;
    this.viewportHeight = height;
    this.currentDpr = targetRatio;

    this.camera.aspect = width / height;
    this.camera.fov = this.isMobile ? 48 : 42;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(targetRatio);
    this.renderer.setSize(width, height, false);

    if (this.composer) {
      this.composer.setPixelRatio(targetRatio);
      this.composer.setSize(width, height);
    }

    if (this.initialized && this.bridgeAssembly && this.capturedIsMobile !== this.isMobile) {
      this.bridgeAssembly.captureKeyframes(this.sceneAssemblies, this.isMobile);
      this.capturedIsMobile = this.isMobile;
    }

    this.renderNeeded = true;
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      if (this.rafId !== 0) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      return;
    }

    if (this.initialized && !this.disposed && this.rafId === 0) {
      this.lastTimestamp = performance.now();
      this.renderNeeded = true;
      this.startLoop();
    }
  }

  getFPS(): number {
    return this.currentFps;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.rafId !== 0) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }

    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('click', this.handleCanvasClick);
    this.canvas.style.cursor = '';

    for (let i = 0; i < this.assemblies.length; i++) {
      this.scene.remove(this.assemblies[i].group);
      this.assemblies[i].dispose();
    }
    this.assemblies = [];
    this.sceneAssemblies = [];
    this.bridgeAssembly = null;
    this.capturedIsMobile = null;
    this.interactiveMeshes = [];
    this.galleryAssembly = null;

    this.studioRig?.dispose();
    this.studioRig = null;

    this.textures?.dispose();
    this.textures = null;

    this.renderPass?.dispose();
    this.bloomPass?.dispose();
    this.transitionPostPass?.dispose();
    this.outputPass?.dispose();
    this.composer?.dispose();
    this.renderPass = null;
    this.bloomPass = null;
    this.transitionPostPass = null;
    this.outputPass = null;
    this.composer = null;

    this.renderer?.dispose();
    this.renderer = null;
  }

  private computeTargetDpr(): number {
    if (this.qualityTier >= 2) {
      return 1;
    }
    const coarse =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const isMobileDevice = this.isMobile || coarse;
    return Math.min(window.devicePixelRatio || 1, isMobileDevice ? 1.5 : 2);
  }

  private prewarmTexturesAndShaders(renderer: THREE.WebGLRenderer): void {
    if (this.textures) {
      renderer.initTexture(this.textures.brushedNormal);
      renderer.initTexture(this.textures.brushedRoughness);
      renderer.initTexture(this.textures.circuitBump);
      renderer.initTexture(this.textures.octSlice);
      renderer.initTexture(this.textures.particle);

      const plateTextures = Object.values(this.textures.panelTextures);
      for (let i = 0; i < plateTextures.length; i++) {
        renderer.initTexture(plateTextures[i]);
      }
    }

    const savedVisibility: Array<{ node: THREE.Object3D; visible: boolean }> = [];
    this.scene.traverse((node) => {
      savedVisibility.push({ node, visible: node.visible });
      node.visible = true;
    });

    if (this.transitionPostPass) {
      this.transitionPostPass.enabled = true;
    }

    try {
      this.updateCamera(this.progress, this.isMobile);
      this.studioRig?.updateAtmosphere(this.scene, this.progress);
      renderer.compile(this.scene, this.camera);
      if (this.composer) {
        this.composer.render();
      } else {
        renderer.render(this.scene, this.camera);
      }
    } finally {
      if (this.transitionPostPass) {
        this.transitionPostPass.enabled = false;
      }
      for (let i = 0; i < savedVisibility.length; i++) {
        savedVisibility[i].node.visible = savedVisibility[i].visible;
      }
    }
  }

  private startLoop(): void {
    this.lastTimestamp = performance.now();
    const tick = (now: number): void => {
      if (this.disposed || this.paused) {
        this.rafId = 0;
        return;
      }

      if (typeof document !== 'undefined' && document.hidden) {
        this.lastTimestamp = now;
        this.rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rawDeltaMs = Math.max(1, now - this.lastTimestamp);
      this.lastTimestamp = now;
      const dt = Math.min(rawDeltaMs / 1000, 0.05);
      this.elapsedTime += dt;

      this.recordPerformanceSample(rawDeltaMs);
      this.stepSimulation(dt);
      this.renderFrame();

      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  private resetQualityWindow(): void {
    this.frameRingIndex = 0;
    this.frameRingCount = 0;
    this.frameDeltaSum = 0;
  }

  private recordPerformanceSample(rawDeltaMs: number): void {
    // Ignore large pauses caused by tab switches
    if (rawDeltaMs > 250) return;

    if (this.frameRingCount < QUALITY_WINDOW_FRAMES) {
      this.frameDeltaRing[this.frameRingIndex] = rawDeltaMs;
      this.frameDeltaSum += rawDeltaMs;
      this.frameRingCount++;
    } else {
      this.frameDeltaSum -= this.frameDeltaRing[this.frameRingIndex];
      this.frameDeltaRing[this.frameRingIndex] = rawDeltaMs;
      this.frameDeltaSum += rawDeltaMs;
    }

    this.frameRingIndex = (this.frameRingIndex + 1) % QUALITY_WINDOW_FRAMES;

    const avgMs = this.frameDeltaSum / this.frameRingCount;
    this.currentFps = avgMs > 0 ? Math.min(144, Math.round(1000 / avgMs)) : 60;

    if (this.frameRingCount >= QUALITY_WINDOW_FRAMES && avgMs > QUALITY_THRESHOLD_MS) {
      if (this.qualityTier === 0) {
        // Tier 1: disable UnrealBloomPass first before touching DPR
        this.qualityTier = 1;
        this.bloomEnabled = false;
        if (this.bloomPass) {
          this.bloomPass.enabled = false;
        }
        if (this.transitionPostPass) {
          this.transitionPostPass.enabled = false;
        }
        this.resetQualityWindow();
      } else if (this.qualityTier === 1) {
        // Tier 2: drop DPR to 1 and resize both renderer and composer
        this.qualityTier = 2;
        this.currentDpr = 1;
        const w =
          this.viewportWidth || Math.max(1, this.canvas.clientWidth || window.innerWidth);
        const h =
          this.viewportHeight || Math.max(1, this.canvas.clientHeight || window.innerHeight);
        if (this.renderer) {
          this.renderer.setPixelRatio(1);
          this.renderer.setSize(w, h, false);
        }
        if (this.composer) {
          this.composer.setPixelRatio(1);
          this.composer.setSize(w, h);
        }
        this.resetQualityWindow();
      }
    }
  }

  private stepSimulation(dt: number): void {
    const pointerEase = 1 - Math.exp(-dt * 8.5);
    const targetX = this.pointer.active ? this.pointer.x : 0;
    const targetY = this.pointer.active ? this.pointer.y : 0;
    this.pointer.smoothX = lerp(this.pointer.smoothX, targetX, pointerEase);
    this.pointer.smoothY = lerp(this.pointer.smoothY, targetY, pointerEase);

    this.studioRig?.updatePointer(this.pointer.smoothX, this.pointer.smoothY);
    if (this.progress !== this.lastAtmosphereProgress) {
      this.lastAtmosphereProgress = this.progress;
      this.studioRig?.updateAtmosphere(this.scene, this.progress);
    }

    // Phase-lock camera 1:1 with scrubbed scroll progress (zero double-lerp lag)
    this.updateCamera(this.progress, this.isMobile);

    const energy = computeTransitionEnergy(this.progress);
    if (this.bloomPass && this.bloomEnabled) {
      const nextStrength = 0.24 + energy * 0.22;
      if (Math.abs(nextStrength - this.bloomPass.strength) > 0.001) {
        this.bloomPass.strength = nextStrength;
      }
    }

    if (this.transitionPostPass) {
      const postActive = energy > 0.002 && !this.paused && this.qualityTier === 0;
      this.transitionPostPass.enabled = postActive;
      if (postActive) {
        this.transitionPostPass.uniforms.uEnergy.value = energy;
        this.transitionPostPass.uniforms.uTime.value = this.elapsedTime;
        this.transitionPostPass.uniforms.uAspect.value = this.camera.aspect;
      }
    }

    for (let i = 0; i < this.assemblies.length; i++) {
      this.assemblies[i].update(this.progress, this.elapsedTime, this.pointer, this.isMobile);
    }

    if (this.hoverRaycastPending) {
      this.hoverRaycastPending = false;
      this.updateHoverFromPointerNdc();
    }

    this.renderNeeded = true;
  }

  private renderFrame(): void {
    if (
      !this.renderNeeded ||
      !this.renderer ||
      this.disposed ||
      this.paused ||
      (this.initialized && typeof document !== 'undefined' && document.hidden)
    ) {
      return;
    }

    if (this.bloomEnabled && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    this.renderNeeded = false;
  }

  private evaluateScenePose(p: number, isMobile: boolean): void {
    for (let i = 0; i < SEGMENT_ENDS.length; i++) {
      const end = SEGMENT_ENDS[i];
      if (p <= end) {
        evalSegmentPose(i, p, this.elapsedTime, isMobile, this.currentPose);

        // Cross-fade smoothly across segment boundaries so camera never snaps
        if (i < SEGMENT_ENDS.length - 1 && p > end - BLEND_HALF_WINDOW) {
          const blendT = smootherstep(
            end - BLEND_HALF_WINDOW,
            end + BLEND_HALF_WINDOW,
            p
          );
          evalSegmentPose(i + 1, p, this.elapsedTime, isMobile, this.blendPoseScratch);
          lerpPoseInPlace(this.currentPose, this.blendPoseScratch, blendT, this.currentPose);
        } else if (i > 0) {
          const prevEnd = SEGMENT_ENDS[i - 1];
          if (p < prevEnd + BLEND_HALF_WINDOW) {
            const blendT = smootherstep(
              prevEnd - BLEND_HALF_WINDOW,
              prevEnd + BLEND_HALF_WINDOW,
              p
            );
            evalSegmentPose(i - 1, p, this.elapsedTime, isMobile, this.blendPoseScratch);
            lerpPoseInPlace(this.blendPoseScratch, this.currentPose, blendT, this.currentPose);
          }
        }

        return;
      }
    }

    evalSegmentPose(SEGMENT_ENDS.length - 1, p, this.elapsedTime, isMobile, this.currentPose);
  }

  private updateCamera(p: number, isMobile: boolean): void {
    this.evaluateScenePose(p, isMobile);

    const energy = computeTransitionEnergy(p);
    const baseFov = isMobile ? 48 : 42;
    const targetFov = baseFov + energy * (isMobile ? 1.4 : 2.2);
    if (Math.abs(targetFov - this.camera.fov) > 0.005) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    // Restrained cursor parallax on camera position, attenuated near intense transitions
    const parallaxAtten = 1.0 - energy * 0.68;
    const parallaxX = this.pointer.smoothX * 0.16 * parallaxAtten;
    const parallaxY = this.pointer.smoothY * 0.1 * parallaxAtten;

    this.camera.position.set(
      this.currentPose.x + parallaxX,
      this.currentPose.y + parallaxY,
      this.currentPose.z
    );
    this.cameraLookCurrent.set(
      this.currentPose.lookX,
      this.currentPose.lookY,
      this.currentPose.lookZ
    );
    this.camera.lookAt(this.cameraLookCurrent);

    const bank = Math.sin(p * Math.PI * 10.0) * energy * 0.018;
    this.camera.rotation.z += bank;
  }

  private pickGalleryPanelFromNdc(
    ndcX: number,
    ndcY: number
  ): { projectId: string; panelIndex: number } | null {
    if (!this.galleryAssembly || this.interactiveMeshes.length === 0) return null;

    this.pointerNdc.set(ndcX, ndcY);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    this.hitScratch.length = 0;
    this.raycaster.intersectObjects(this.interactiveMeshes, false, this.hitScratch);
    if (this.hitScratch.length === 0) return null;

    const data = this.hitScratch[0].object.userData as {
      projectId?: unknown;
      panelIndex?: unknown;
    };
    if (typeof data.projectId !== 'string' || typeof data.panelIndex !== 'number') {
      return null;
    }

    return { projectId: data.projectId, panelIndex: data.panelIndex };
  }

  private pickGalleryPanelAtClient(
    clientX: number,
    clientY: number
  ): { projectId: string; panelIndex: number } | null {
    const rect = this.canvasRect ?? (this.canvasRect = this.canvas.getBoundingClientRect());
    if (rect.width <= 0 || rect.height <= 0) return null;

    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    return this.pickGalleryPanelFromNdc(ndcX, ndcY);
  }

  private updateHoverFromPointerNdc(): void {
    if (this.disposed || !this.galleryAssembly || !this.pointer.active) return;

    if (this.progress < INTERACTION_MIN_P || this.progress > INTERACTION_MAX_P) {
      this.clearPointerHover();
      return;
    }

    const hit = this.pickGalleryPanelFromNdc(this.pointer.x, this.pointer.y);
    if (hit) {
      if (this.canvas.style.cursor !== 'pointer') {
        this.canvas.style.cursor = 'pointer';
      }
      if (
        hit.panelIndex !== this.pointerHoveredIndex ||
        hit.projectId !== this.pointerHoveredProjectId
      ) {
        this.pointerHoveredIndex = hit.panelIndex;
        this.pointerHoveredProjectId = hit.projectId;
        this.galleryAssembly.setHoveredIndex(hit.panelIndex);
        this.callbacks.onPanelHover?.(hit.projectId, hit.panelIndex);
      }
      return;
    }

    this.clearPointerHover();
  }

  private clearPointerHover(): void {
    if (this.canvas.style.cursor !== '') {
      this.canvas.style.cursor = '';
    }

    if (this.pointerHoveredIndex !== -1 || this.pointerHoveredProjectId !== null) {
      this.pointerHoveredIndex = -1;
      this.pointerHoveredProjectId = null;
      this.galleryAssembly?.setHoveredIndex(this.uiHoveredIndex);
      this.callbacks.onPanelHover?.(null, -1);
    }
  }
}
