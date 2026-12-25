/// <reference types="vite/client" />
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  GALLERY_INTERACTION_MAX_P,
  GALLERY_INTERACTION_MIN_P,
  ONLYCHUDS_INTERACTION_MAX_P,
  ONLYCHUDS_INTERACTION_MIN_P,
  SEGMENT_ENDS,
} from '../data/scenes';
import { createChronometerRingAssembly } from './scenes/ChronometerRingAssembly';
import { createGalleryColumnAssembly } from './scenes/GalleryColumnAssembly';
import { createHorizonAssembly } from './scenes/HorizonAssembly';
import { createMonolithAssembly } from './scenes/MonolithAssembly';
import { createOctVolumeAssembly } from './scenes/OctVolumeAssembly';
import { retinaFieldSteps, noiseVolumeSteps } from './scenes/retinaField';
import { createOnlyChudsCoreAssembly } from './scenes/OnlyChudsCoreAssembly';
import { createSiliconCircuitAssembly } from './scenes/SiliconCircuitAssembly';
import { createTransitionBridgeAssembly } from './scenes/TransitionBridgeAssembly';
import { computeTransitionEnergy, getActiveBridge } from './shaders/morphField';
import { createTransitionPostPass } from './shaders/TransitionPostPass';
import { ScenePass } from './ScenePass';
import { createStudioRig, type StudioRig } from './studio';
import { createStudioTextures } from './textures';
import type {
  FilmEngineCallbacks,
  InteractiveGalleryAssembly,
  InteractiveOnlyChudsAssembly,
  PointerState,
  SceneAssembly,
  StudioTextures,
  TransitionBridgeController,
} from './types';

const QUALITY_WINDOW_FRAMES = 45;
/** Above a steady 33 ms, so a 30 fps cap (low-power mode) never counts as a slow device. */
const QUALITY_THRESHOLD_MS = 38;
const BLEND_HALF_WINDOW = 0.032;
const SCENE_COUNT = 7;
/** Work per frame while the visitor may already be scrolling. */
const BACKGROUND_SLICE_MS = 5;
const SPRING_OMEGA = 22.0;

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
  const span = edge1 - edge0;
  if (span === 0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / span);
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const span = edge1 - edge0;
  if (span === 0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / span);
  return t * t * t * (t * (t * 6 - 15) + 10);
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

/**
 * Evaluates camera framing for the 7 persistent hero assemblies aligned to
 * SEGMENT_ENDS = [0.230, 0.370, 0.495, 0.620, 0.755, 0.890, 1.01]:
 *   0: Monolith (Ch. 01–02)
 *   1: Chronometer (Ch. 03)
 *   2: OctVolume (Ch. 04)
 *   3: Silicon (Ch. 05)
 *   4: OnlyChuds (Ch. 06)
 *   5: Gallery (Ch. 07)
 *   6: Horizon (Ch. 08)
 */
function evalSegmentPose(
  segmentIndex: number,
  p: number,
  elapsedTime: number,
  isMobile: boolean,
  out: CameraPose
): void {
  switch (segmentIndex) {
    case 0: {
      // Monolith Ch. 01–02 (0.000–0.230) — dramatic hero framing
      const t = smootherstep(0.06, 0.21, p);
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
      // Chronometer Ch. 03 (0.230–0.370) — centered horology framing
      const t = smoothstep(SEGMENT_ENDS[0], SEGMENT_ENDS[1], p);
      out.x = 0;
      out.y = 0.05;
      out.z = isMobile ? lerp(8.4, 8.1, t) : lerp(7.25, 7.05, t);
      out.lookX = 0;
      out.lookY = isMobile ? 0.05 : 0.0;
      out.lookZ = 0;
      return;
    }
    case 2: {
      // OctVolume Ch. 04 (0.370–0.495) — elevated 3/4 oblique retinal & RPE showcase
      const t = smoothstep(SEGMENT_ENDS[1], SEGMENT_ENDS[2], p);
      out.x = isMobile ? lerp(-0.18, 0.18, t) : lerp(-0.42, 0.42, t);
      out.y = isMobile ? lerp(1.22, 1.80, t) : lerp(0.92, 1.68, t);
      out.z = isMobile ? lerp(6.8, 6.3, t) : lerp(5.95, 5.45, t);
      out.lookX = isMobile ? 0 : 0.12;
      out.lookY = isMobile ? -0.10 : 0.06;
      out.lookZ = 0;
      return;
    }
    case 3: {
      // Silicon Ch. 05 (0.495–0.620) — elevated wafer view
      const t = smoothstep(SEGMENT_ENDS[2], SEGMENT_ENDS[3], p);
      out.x = isMobile ? lerp(0.24, -0.18, t) : 0.0;
      out.y = isMobile ? 2.10 : 2.18;
      out.z = isMobile ? 9.5 : 7.35;
      out.lookX = isMobile ? 0 : -0.52;
      out.lookY = isMobile ? -0.40 : -0.20;
      out.lookZ = 0;
      return;
    }
    case 4: {
      // OnlyChuds Ch. 06 (0.620–0.755) — sculpted triad hero
      const t = smoothstep(SEGMENT_ENDS[3], SEGMENT_ENDS[4], p);
      out.x = 0.0;
      out.y = isMobile ? 2.4 : 2.3;
      out.z = isMobile ? 7.2 : lerp(6.5, 6.2, t);
      out.lookX = isMobile ? 0 : 0.14;
      out.lookY = isMobile ? 0.12 : 0.02;
      out.lookZ = 0;
      return;
    }
    case 5: {
      // Gallery Ch. 07 (0.755–0.890) — spiral rotunda unfurl into concave frieze
      const t = smoothstep(SEGMENT_ENDS[4], SEGMENT_ENDS[5], p);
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
      // Horizon Ch. 08 (0.890–1.000) — twilight descent
      const t = smoothstep(SEGMENT_ENDS[5], 1.0, p);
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

/** Runs a stepped job in short slices so no single one blocks the page. */
async function runInSlices<T>(steps: Generator<void, T>, budgetMs = 24): Promise<T> {
  let sliceStart = performance.now();
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
    if (performance.now() - sliceStart > budgetMs) {
      await yieldToPaint();
      sliceStart = performance.now();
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
  private renderTarget: THREE.WebGLRenderTarget | null = null;
  private composer: EffectComposer | null = null;
  private renderPass: ScenePass | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private transitionPostPass: ShaderPass | null = null;
  private outputPass: OutputPass | null = null;

  private studioRig: StudioRig | null = null;
  private textures: StudioTextures | null = null;
  /** Everything that is ready to draw. */
  private assemblies: SceneAssembly[] = [];
  /** The seven scenes in scroll order; a scene that is not built yet is a gap. */
  private sceneAssemblies: SceneAssembly[] = [];
  private building = true;
  private sceneShown = false;
  private warmTarget: THREE.WebGLRenderTarget | null = null;
  private bridgeAssembly: TransitionBridgeController | null = null;
  private onlyChudsAssembly: InteractiveOnlyChudsAssembly | null = null;
  private galleryAssembly: InteractiveGalleryAssembly | null = null;
  private capturedIsMobile: boolean | null = null;
  private interactiveMeshes: THREE.Object3D[] = [];

  private progress = 0;
  private targetProgress = 0;
  private progressVelocity = 0;
  private scrollVelocity = 0;
  private lastReportedProgress = -1;
  private lastReportedVelocity = -1;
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
  private onlyChudsHoveredIndex = -1;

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
    if (
      this.progress < GALLERY_INTERACTION_MIN_P ||
      this.progress > GALLERY_INTERACTION_MAX_P
    ) {
      return;
    }

    const hit = this.pickGalleryPanelAtClient(event.clientX, event.clientY);
    if (hit) {
      this.callbacks.onPanelSelect?.(hit.projectId);
    }
  };

  private readonly handleContextRestored = (): void => {
    this.studioRig?.rebuildEnvironment();
    this.renderNeeded = true;
  };

  constructor(canvas: HTMLCanvasElement, callbacks: FilmEngineCallbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;
    this.isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    this.camera.position.set(0, this.isMobile ? 0.15 : 0.12, this.isMobile ? 6.4 : 6.85);
    this.camera.lookAt(0, 0, 0);
  }

  async init(): Promise<void> {
    if (this.initialized || this.disposed) return;

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.isMobile = window.innerWidth < 768;
    const initialPixelRatio = this.computeTargetDpr();

    // 15% Renderer (antialias disabled since EffectComposer handles MSAA offscreen)
    THREE.ColorManagement.enabled = true;
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
    });
    // Error checks force each shader to finish compiling on the main thread.
    renderer.debug.checkShaderErrors = import.meta.env.DEV;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(initialPixelRatio);
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = false;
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

    // Only the first scene now. The others are built behind it, in scroll order (see buildRest).
    const monolith = createMonolithAssembly(this.textures);
    this.sceneAssemblies = new Array<SceneAssembly>(SCENE_COUNT);
    this.sceneAssemblies[0] = monolith;
    this.assemblies = [monolith];
    this.scene.add(monolith.group);
    await yieldToPaint();
    if (this.disposed) return;

    // True HDR HalfFloat + WebGL2 MSAA EffectComposer with safe fallback
    const rtWidth = Math.max(1, Math.floor(width * initialPixelRatio));
    const rtHeight = Math.max(1, Math.floor(height * initialPixelRatio));
    let composer: EffectComposer;
    let samples = 0;
    let targetType: THREE.TextureDataType = THREE.UnsignedByteType;
    try {
      const gl = renderer.getContext();
      const hasFloatRT = renderer.capabilities.isWebGL2
        ? renderer.extensions.has('EXT_color_buffer_float')
        : renderer.extensions.has('EXT_color_buffer_half_float');
      const maxSamples = renderer.capabilities.isWebGL2
        ? Number(gl.getParameter((gl as WebGL2RenderingContext).MAX_SAMPLES)) || 0
        : 0;
      const rtType = hasFloatRT ? THREE.HalfFloatType : THREE.UnsignedByteType;
      const rtSamples =
        renderer.capabilities.isWebGL2 && !this.isMobile && hasFloatRT
          ? Math.min(initialPixelRatio >= 1.5 ? 2 : 4, maxSamples)
          : 0;
      const renderTarget = new THREE.WebGLRenderTarget(rtWidth, rtHeight, {
        type: rtType,
        // Only the scene itself is antialiased (see ScenePass); full-screen passes gain nothing from it.
        depthBuffer: rtSamples === 0,
      });
      composer = new EffectComposer(renderer, renderTarget);
      this.renderTarget = renderTarget;
      samples = rtSamples;
      targetType = rtType;
    } catch {
      this.renderTarget = null;
      composer = new EffectComposer(renderer);
    }

    const renderPass = new ScenePass(this.scene, this.camera, samples, targetType);
    const initialHalfW = Math.max(1, Math.floor(rtWidth * 0.5));
    const initialHalfH = Math.max(1, Math.floor(rtHeight * 0.5));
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
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored);

    this.callbacks.onLoadProgress?.(85, '3D Assemblies');
    await yieldToPaint();
    if (this.disposed) return;

    this.resize();
    this.warmTarget = new THREE.WebGLRenderTarget(16, 16, { type: targetType });
    this.updateCamera(this.progress, this.isMobile);
    this.studioRig.updateAtmosphere(this.scene, this.progress, 0);
    await this.warmUp(renderer, monolith.group);
    if (this.disposed) return;

    this.updateCamera(this.progress, this.isMobile);
    this.studioRig.updateAtmosphere(this.scene, this.progress, this.elapsedTime);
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
    void this.buildRest(renderer, this.textures);
  }

  /** The scene the visitor is looking at. */
  private sceneAt(p: number): number {
    const i = SEGMENT_ENDS.findIndex((end) => p < end);
    return i < 0 ? SCENE_COUNT - 1 : i;
  }

  /** Builds scenes 2 to 7 while scene 1 is on screen. A visitor who jumps ahead gets that scene next. */
  private async buildRest(renderer: THREE.WebGLRenderer, textures: StudioTextures): Promise<void> {
    const build: Array<() => SceneAssembly | Promise<SceneAssembly>> = [
      () => this.sceneAssemblies[0],
      () => createChronometerRingAssembly(textures),
      async () => {
        const field = await runInSlices(retinaFieldSteps(), BACKGROUND_SLICE_MS);
        const noise = await runInSlices(noiseVolumeSteps(), BACKGROUND_SLICE_MS);
        return createOctVolumeAssembly(textures, { field, noise });
      },
      () => createSiliconCircuitAssembly(textures),
      () => createOnlyChudsCoreAssembly(textures),
      () => createGalleryColumnAssembly(textures),
      () => createHorizonAssembly(textures),
    ];
    try {
      const small = [
        textures.brushedNormal,
        textures.brushedRoughness,
        textures.circuitBump,
        textures.particle,
        ...Object.values(textures.panelTextures),
      ];
      const bridge = createTransitionBridgeAssembly(textures);
      await yieldToPaint();
      for (let left = SCENE_COUNT - 1; left > 0; left--) {
        const wanted = this.sceneAt(this.targetProgress);
        let next = wanted;
        for (let step = 0; step < SCENE_COUNT && this.sceneAssemblies[next]; step++) {
          next = (next + 1) % SCENE_COUNT;
        }
        if (this.disposed) return bridge.dispose();
        const made = await build[next]();
        await yieldToPaint();
        if (this.disposed) {
          made.dispose();
          return bridge.dispose();
        }
        // The gallery's plate textures are the only large uploads: one per frame.
        while (small.length > (next === 5 ? 0 : Math.max(0, small.length - 1))) {
          const texture = small.shift();
          if (texture) renderer.initTexture(texture);
          await yieldToPaint();
        }
        await this.warmUp(renderer, made.group);
        if (this.disposed) {
          made.dispose();
          return bridge.dispose();
        }
        this.sceneAssemblies[next] = made;
        this.assemblies = this.sceneAssemblies.filter(Boolean);
        if (this.bridgeAssembly) this.assemblies.push(bridge);
        this.renderNeeded = true;
        if (next === 4) {
          this.onlyChudsAssembly = made as InteractiveOnlyChudsAssembly;
          this.onlyChudsAssembly.setHoveredNode(this.onlyChudsHoveredIndex);
        }
        if (next === 5) {
          this.galleryAssembly = made as InteractiveGalleryAssembly;
          this.interactiveMeshes = this.galleryAssembly.getInteractiveMeshes();
          if (this.uiHoveredIndex >= 0) this.galleryAssembly.setHoveredIndex(this.uiHoveredIndex);
        }
        // The change from one scene to the next needs both of them.
        for (const pair of [next - 1, next]) {
          if (this.sceneAssemblies[pair] && this.sceneAssemblies[pair + 1]) {
            await runInSlices(
              bridge.captureKeyframeSteps(this.sceneAssemblies, this.isMobile, pair),
              BACKGROUND_SLICE_MS,
            );
          }
        }
        if (this.disposed) return bridge.dispose();
        if (!this.bridgeAssembly) {
          await this.warmUp(renderer, bridge.group);
          if (this.disposed) return bridge.dispose();
          this.capturedIsMobile = this.isMobile;
          bridge.setQualityTier(this.qualityTier);
          this.bridgeAssembly = bridge;
          this.assemblies.push(bridge);
        }
        await yieldToPaint();
      }
    } catch (error) {
      // The scenes that are ready keep working; the text covers the rest.
      if (import.meta.env.DEV) console.error(error);
    }
    if (this.disposed) return;
    this.building = false;
    this.resetQualityWindow();
    // Turned the phone while scenes were being built.
    if (this.bridgeAssembly && this.capturedIsMobile !== this.isMobile) {
      this.bridgeAssembly.captureKeyframes(this.sceneAssemblies, this.isMobile);
      this.capturedIsMobile = this.isMobile;
    }
    this.callbacks.onAllScenesReady?.();
  }

  /** Compiles a group off the main thread, then draws it once out of sight so its buffers are uploaded. */
  private async warmUp(renderer: THREE.WebGLRenderer, group: THREE.Group): Promise<void> {
    const shown: Array<[THREE.Object3D, boolean]> = [];
    group.traverse((node) => {
      shown.push([node, node.visible]);
      node.visible = true;
    });
    renderer.setRenderTarget(this.composer?.readBuffer ?? null);
    const ready = renderer.compileAsync(group, this.camera, this.scene);
    renderer.setRenderTarget(null);
    await ready;
    await yieldToPaint();
    if (this.disposed) return;
    const others = this.assemblies.map(({ group: g }) => [g, g.visible] as const);
    for (const [g] of others) g.visible = false;
    group.visible = true;
    this.scene.add(group);
    renderer.setRenderTarget(this.warmTarget);
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(null);
    for (const [g, visible] of others) g.visible = visible;
    for (const [node, visible] of shown) node.visible = visible;
    // Its own update decides when it shows; until it joins the list it stays hidden.
    if (!this.assemblies.some((a) => a.group === group)) group.visible = false;
    await yieldToPaint();
  }

  /** Fades the picture out over a scene that is still being built, and back in when it is ready. */
  private syncSceneShown(): void {
    const ready = Boolean(this.sceneAssemblies[this.sceneAt(this.progress)]);
    if (ready === this.sceneShown) return;
    this.sceneShown = ready;
    this.canvas.style.transition = `opacity ${ready ? 500 : 200}ms ease-out`;
    this.canvas.style.opacity = ready ? '1' : '0';
  }

  setProgress(p: number): void {
    this.setTargetProgress(p, true);
  }

  setTargetProgress(p: number, immediate = false): void {
    const next = clamp01(Number.isFinite(p) ? p : 0);
    this.targetProgress = next;

    if (immediate) {
      const prev = this.progress;
      this.progress = next;
      this.progressVelocity = 0;
      this.scrollVelocity = 0;
      this.renderNeeded = true;
      this.syncHoverWindows(prev, next);
      this.lastReportedProgress = this.progress;
      this.lastReportedVelocity = 0;
      this.callbacks.onProgressUpdate?.(this.progress, 0);
      return;
    }

    if (
      Math.abs(next - this.progress) > 1e-5 ||
      Math.abs(this.progressVelocity) > 1e-4
    ) {
      this.renderNeeded = true;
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

    if (
      changed &&
      this.progress >= GALLERY_INTERACTION_MIN_P &&
      this.progress <= GALLERY_INTERACTION_MAX_P
    ) {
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

  setHoveredOnlyChudsNode(index: number): void {
    this.onlyChudsHoveredIndex = index;
    this.renderNeeded = true;
    if (!this.onlyChudsAssembly) return;
    this.onlyChudsAssembly.setHoveredNode(index);
  }

  resize(): void {
    if (this.disposed || !this.renderer) return;

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.isMobile = window.innerWidth < 768;
    const targetRatio = this.computeTargetDpr();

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

    if (!this.building && this.bridgeAssembly && this.capturedIsMobile !== this.isMobile) {
      this.bridgeAssembly.captureKeyframes(this.sceneAssemblies, this.isMobile);
      for (let i = 0; i < this.assemblies.length; i++) {
        this.assemblies[i].update(this.progress, this.elapsedTime, this.pointer, this.isMobile);
      }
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
      const prevProgress = this.progress;
      const changed =
        this.progress !== this.targetProgress ||
        this.progressVelocity !== 0 ||
        this.scrollVelocity !== 0;
      this.progress = this.targetProgress;
      this.progressVelocity = 0;
      this.scrollVelocity = 0;
      if (changed) {
        this.syncHoverWindows(prevProgress, this.progress);
        this.renderNeeded = true;
        if (
          Math.abs(this.progress - this.lastReportedProgress) > 1e-6 ||
          Math.abs(this.scrollVelocity - this.lastReportedVelocity) > 1e-4
        ) {
          this.lastReportedProgress = this.progress;
          this.lastReportedVelocity = 0;
          this.callbacks.onProgressUpdate?.(this.progress, 0);
        }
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
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);
    this.canvas.style.cursor = '';

    for (let i = 0; i < this.assemblies.length; i++) {
      this.scene.remove(this.assemblies[i].group);
      this.assemblies[i].dispose();
    }
    this.assemblies = [];
    this.sceneAssemblies = [];
    this.bridgeAssembly = null;
    this.canvas.style.opacity = '';
    this.onlyChudsAssembly = null;
    this.galleryAssembly = null;
    this.capturedIsMobile = null;
    this.interactiveMeshes = [];

    this.studioRig?.dispose();
    this.studioRig = null;

    this.textures?.dispose();
    this.textures = null;

    this.renderPass?.dispose();
    this.bloomPass?.dispose();
    this.transitionPostPass?.dispose();
    this.outputPass?.dispose();
    this.renderTarget?.dispose();
    this.warmTarget?.dispose();
    this.composer?.dispose();
    this.renderPass = null;
    this.bloomPass = null;
    this.transitionPostPass = null;
    this.outputPass = null;
    this.renderTarget = null;
    this.composer = null;

    this.renderer?.dispose();
    this.renderer = null;
  }

  private syncHoverWindows(prevP: number, nextP: number): void {
    const inGallery =
      nextP >= GALLERY_INTERACTION_MIN_P && nextP <= GALLERY_INTERACTION_MAX_P;
    if (!inGallery) {
      this.hoverRaycastPending = false;
      this.clearPointerHover();
    } else if (this.pointer.active && prevP !== nextP) {
      this.hoverRaycastPending = true;
    }

    const wasInOnlyChuds =
      prevP >= ONLYCHUDS_INTERACTION_MIN_P && prevP <= ONLYCHUDS_INTERACTION_MAX_P;
    const isInOnlyChuds =
      nextP >= ONLYCHUDS_INTERACTION_MIN_P && nextP <= ONLYCHUDS_INTERACTION_MAX_P;
    if (wasInOnlyChuds && !isInOnlyChuds && this.onlyChudsHoveredIndex !== -1) {
      this.onlyChudsHoveredIndex = -1;
      this.onlyChudsAssembly?.setHoveredNode(-1);
    }
  }

  private computeTargetDpr(): number {
    if (this.qualityTier >= 1) {
      return 1;
    }
    const coarse =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const isMobileDevice = this.isMobile || coarse;
    return Math.min(window.devicePixelRatio || 1, isMobileDevice ? 1.5 : 2);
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
    // Ignore large pauses caused by tab switches, and the time when scenes are still being built
    if (rawDeltaMs > 250 || this.building) return;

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
        // Tier 1: fewer pixels. The picture gets softer but keeps its colours.
        this.qualityTier = 1;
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
      } else if (this.qualityTier === 1) {
        // Tier 2: no bloom or transition blur, fewer fragments
        this.qualityTier = 2;
        this.bloomEnabled = false;
        if (this.bloomPass) {
          this.bloomPass.enabled = false;
        }
        if (this.transitionPostPass) {
          this.transitionPostPass.enabled = false;
        }
        this.bridgeAssembly?.setQualityTier(this.qualityTier);
        this.resetQualityWindow();
      }
    }
  }

  private stepSimulation(dt: number): void {
    if (this.building || !this.sceneShown) this.syncSceneShown();
    // Advance single-rAF critically-damped spring toward targetProgress
    const prevProgress = this.progress;
    const delta = this.progress - this.targetProgress;
    if (Math.abs(delta) < 1e-5 && Math.abs(this.progressVelocity) < 1e-4) {
      this.progress = this.targetProgress;
      this.progressVelocity = 0;
    } else {
      const exp = Math.exp(-SPRING_OMEGA * dt);
      const temp = (this.progressVelocity + SPRING_OMEGA * delta) * dt;
      this.progressVelocity = (this.progressVelocity - SPRING_OMEGA * temp) * exp;
      this.progress = clamp01(this.targetProgress + (delta + temp) * exp);
    }
    this.scrollVelocity = Math.abs(this.progress - prevProgress) / Math.max(dt, 0.001);

    if (this.progress !== prevProgress) {
      this.syncHoverWindows(prevProgress, this.progress);
    }

    // Push unified progress + velocity to DOM HUD on the exact same rAF tick as WebGL (dirty-checked)
    if (
      Math.abs(this.progress - this.lastReportedProgress) > 1e-6 ||
      Math.abs(this.scrollVelocity - this.lastReportedVelocity) > 1e-4
    ) {
      this.lastReportedProgress = this.progress;
      this.lastReportedVelocity = this.scrollVelocity;
      this.callbacks.onProgressUpdate?.(this.progress, this.scrollVelocity);
    }

    const pointerEase = 1 - Math.exp(-dt * 8.5);
    const targetX = this.pointer.active ? this.pointer.x : 0;
    const targetY = this.pointer.active ? this.pointer.y : 0;
    this.pointer.smoothX = lerp(this.pointer.smoothX, targetX, pointerEase);
    this.pointer.smoothY = lerp(this.pointer.smoothY, targetY, pointerEase);

    this.studioRig?.updatePointer(this.pointer.smoothX, this.pointer.smoothY);
    this.studioRig?.updateAtmosphere(this.scene, this.progress, this.elapsedTime);

    this.updateCamera(this.progress, this.isMobile);

    const energy = computeTransitionEnergy(this.progress);
    if (this.bloomPass && this.bloomEnabled) {
      const nextStrength = 0.24 + energy * 0.24;
      if (Math.abs(nextStrength - this.bloomPass.strength) > 0.001) {
        this.bloomPass.strength = nextStrength;
      }
    }

    if (this.transitionPostPass) {
      const postActive = energy > 0.002 && !this.paused && this.bloomEnabled;
      this.transitionPostPass.enabled = postActive;
      if (postActive) {
        this.transitionPostPass.uniforms.uEnergy.value = energy;
        this.transitionPostPass.uniforms.uVelocity.value = this.scrollVelocity;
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

    // Always through the composer: drawing straight to the screen would shift the colours.
    if (this.composer) {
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
    const targetFov = baseFov + energy * (isMobile ? 1.6 : 2.8);
    if (Math.abs(targetFov - this.camera.fov) > 1e-4) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    // Restrained cursor parallax on camera position, attenuated near intense transitions
    const parallaxAtten = 1.0 - energy * 0.68;
    const parallaxX = this.pointer.smoothX * 0.16 * parallaxAtten;
    const parallaxY = this.pointer.smoothY * 0.1 * parallaxAtten;
    const dollyOffsetZ = energy * (isMobile ? 0.28 : 0.42);

    this.camera.position.set(
      this.currentPose.x + parallaxX,
      this.currentPose.y + parallaxY,
      this.currentPose.z + dollyOffsetZ
    );
    this.cameraLookCurrent.set(
      this.currentPose.lookX,
      this.currentPose.lookY,
      this.currentPose.lookZ
    );

    // Local view-axis torsion roll applied via camera.up BEFORE lookAt
    const activeBridge = getActiveBridge(p);
    const velFactor = clamp01(this.scrollVelocity * 14.0);
    const bank = activeBridge
      ? Math.sign(activeBridge.bridge.torsion) *
        Math.sin(activeBridge.localT * Math.PI) *
        0.02 *
        velFactor
      : 0;
    this.camera.up.set(Math.sin(bank), Math.cos(bank), 0);
    this.camera.lookAt(this.cameraLookCurrent);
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
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    return this.pickGalleryPanelFromNdc(ndcX, ndcY);
  }

  private updateHoverFromPointerNdc(): void {
    if (this.disposed || !this.galleryAssembly || !this.pointer.active) return;

    if (
      this.progress < GALLERY_INTERACTION_MIN_P ||
      this.progress > GALLERY_INTERACTION_MAX_P
    ) {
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
