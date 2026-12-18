import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { createChronometerRingAssembly } from './scenes/ChronometerRingAssembly';
import { createGalleryColumnAssembly } from './scenes/GalleryColumnAssembly';
import { createHorizonAssembly } from './scenes/HorizonAssembly';
import { createMonolithAssembly } from './scenes/MonolithAssembly';
import { createOctVolumeAssembly } from './scenes/OctVolumeAssembly';
import { createSiliconCircuitAssembly } from './scenes/SiliconCircuitAssembly';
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
const BLEND_HALF_WINDOW = 0.022;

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

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPose(a: CameraPose, b: CameraPose, t: number): CameraPose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    lookX: lerp(a.lookX, b.lookX, t),
    lookY: lerp(a.lookY, b.lookY, t),
    lookZ: lerp(a.lookZ, b.lookZ, t),
  };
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
  private outputPass: OutputPass | null = null;

  private studioRig: StudioRig | null = null;
  private textures: StudioTextures | null = null;
  private assemblies: SceneAssembly[] = [];
  private galleryAssembly: InteractiveGalleryAssembly | null = null;

  private progress = 0;
  private elapsedTime = 0;
  private lastTimestamp = 0;
  private rafId = 0;
  private paused = false;
  private disposed = false;
  private initialized = false;

  private isMobile = false;
  private bloomEnabled = true;
  private currentFps = 60;
  private readonly frameDeltas: number[] = [];

  private pointerHoveredIndex = -1;
  private pointerHoveredProjectId: string | null = null;
  private uiHoveredIndex = -1;

  private readonly cameraPosTarget = new THREE.Vector3(0, 0.08, 6.8);
  private readonly cameraLookTarget = new THREE.Vector3(0, 0, 0);
  private readonly cameraLookCurrent = new THREE.Vector3(0, 0, 0);

  private readonly handleMouseMove = (event: MouseEvent): void => {
    this.onPointerSurfaceMove(event.clientX, event.clientY);
  };

  private readonly handlePointerMove = (event: PointerEvent): void => {
    this.onPointerSurfaceMove(event.clientX, event.clientY);
  };

  private readonly handlePointerLeave = (): void => {
    this.clearPointerHover();
  };

  private readonly handleCanvasClick = (event: MouseEvent): void => {
    if (this.disposed || !this.galleryAssembly) return;
    if (this.progress < INTERACTION_MIN_P || this.progress > INTERACTION_MAX_P) return;

    const hit = this.pickGalleryPanel(event.clientX, event.clientY);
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

    // 15% Renderer
    THREE.ColorManagement.enabled = true;
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    const initialPixelRatio = Math.min(window.devicePixelRatio || 1, 2);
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

    this.galleryAssembly = gallery;
    this.assemblies = [monolith, octVolume, chronometer, silicon, gallery, horizon];
    for (const assembly of this.assemblies) {
      this.scene.add(assembly.group);
    }

    // Post-processing pipeline
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(initialPixelRatio);
    composer.setSize(width, height);

    const renderPass = new RenderPass(this.scene, this.camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.24,
      0.42,
      0.88
    );
    const outputPass = new OutputPass();

    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    this.composer = composer;
    this.renderPass = renderPass;
    this.bloomPass = bloomPass;
    this.outputPass = outputPass;

    // Pointer & raycaster interactions on canvas
    this.canvas.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    this.canvas.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('click', this.handleCanvasClick);

    this.callbacks.onLoadProgress?.(85, '3D Assemblies');
    await yieldToPaint();
    if (this.disposed) return;

    this.resize();
    this.updateCamera(this.progress, this.isMobile, 1);
    this.studioRig.updateAtmosphere(this.scene, this.progress);
    for (const assembly of this.assemblies) {
      assembly.update(this.progress, 0, this.pointer, this.isMobile);
    }
    this.renderFrame();

    this.initialized = true;
    this.callbacks.onLoadProgress?.(100, 'Ready');

    if (!this.paused) {
      this.startLoop();
    }
  }

  setProgress(p: number): void {
    const next = clamp01(Number.isFinite(p) ? p : 0);
    this.progress = next;

    if (next < INTERACTION_MIN_P || next > INTERACTION_MAX_P) {
      this.clearPointerHover();
    }
  }

  setPointer(nx: number, ny: number, active: boolean): void {
    this.pointer.x = Number.isFinite(nx) ? Math.max(-1, Math.min(1, nx)) : 0;
    this.pointer.y = Number.isFinite(ny) ? Math.max(-1, Math.min(1, ny)) : 0;
    this.pointer.active = active;
  }

  setHoveredPanelFromUI(index: number): void {
    this.uiHoveredIndex = index;
    if (!this.galleryAssembly) return;
    const effectiveIndex = index >= 0 ? index : this.pointerHoveredIndex;
    this.galleryAssembly.setHoveredIndex(effectiveIndex);
  }

  resize(): void {
    if (this.disposed || !this.renderer) return;

    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.isMobile = window.innerWidth < 768;

    this.camera.aspect = width / height;
    this.camera.fov = this.isMobile ? 48 : 42;
    this.camera.updateProjectionMatrix();

    const targetRatio = this.bloomEnabled ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.renderer.setPixelRatio(targetRatio);
    this.renderer.setSize(width, height, false);

    if (this.composer) {
      this.composer.setPixelRatio(targetRatio);
      this.composer.setSize(width, height);
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(width, height);
    }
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

    this.canvas.removeEventListener('mousemove', this.handleMouseMove);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('click', this.handleCanvasClick);
    this.canvas.style.cursor = '';

    for (const assembly of this.assemblies) {
      this.scene.remove(assembly.group);
      assembly.dispose();
    }
    this.assemblies = [];
    this.galleryAssembly = null;

    this.studioRig?.dispose();
    this.studioRig = null;

    this.textures?.dispose();
    this.textures = null;

    this.renderPass?.dispose();
    this.bloomPass?.dispose();
    this.outputPass?.dispose();
    this.composer?.dispose();
    this.renderPass = null;
    this.bloomPass = null;
    this.outputPass = null;
    this.composer = null;

    this.renderer?.dispose();
    this.renderer = null;
  }

  private startLoop(): void {
    this.lastTimestamp = performance.now();
    const tick = (now: number): void => {
      if (this.disposed || this.paused) {
        this.rafId = 0;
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

  private recordPerformanceSample(rawDeltaMs: number): void {
    // Ignore large pauses caused by tab switches
    if (rawDeltaMs > 250) return;

    this.frameDeltas.push(rawDeltaMs);
    if (this.frameDeltas.length > QUALITY_WINDOW_FRAMES) {
      this.frameDeltas.shift();
    }

    let sum = 0;
    for (let i = 0; i < this.frameDeltas.length; i++) {
      sum += this.frameDeltas[i];
    }
    const avgMs = sum / this.frameDeltas.length;
    this.currentFps = avgMs > 0 ? Math.min(144, Math.round(1000 / avgMs)) : 60;

    if (
      this.bloomEnabled &&
      this.frameDeltas.length >= QUALITY_WINDOW_FRAMES &&
      avgMs > QUALITY_THRESHOLD_MS
    ) {
      this.bloomEnabled = false;
      if (this.bloomPass) {
        this.bloomPass.enabled = false;
      }
      if (this.renderer) {
        this.renderer.setPixelRatio(1);
      }
      if (this.composer) {
        this.composer.setPixelRatio(1);
      }
    }
  }

  private stepSimulation(dt: number): void {
    const pointerEase = 1 - Math.exp(-dt * 7.5);
    const targetX = this.pointer.active ? this.pointer.x : 0;
    const targetY = this.pointer.active ? this.pointer.y : 0;
    this.pointer.smoothX = lerp(this.pointer.smoothX, targetX, pointerEase);
    this.pointer.smoothY = lerp(this.pointer.smoothY, targetY, pointerEase);

    this.studioRig?.updatePointer(this.pointer.smoothX, this.pointer.smoothY);
    this.studioRig?.updateAtmosphere(this.scene, this.progress);

    const camEase = 1 - Math.exp(-dt * 8.5);
    this.updateCamera(this.progress, this.isMobile, camEase);

    for (let i = 0; i < this.assemblies.length; i++) {
      this.assemblies[i].update(this.progress, this.elapsedTime, this.pointer, this.isMobile);
    }
  }

  private renderFrame(): void {
    if (!this.renderer) return;

    if (this.bloomEnabled && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private evaluateScenePose(p: number, isMobile: boolean): CameraPose {
    const scene12 = (): CameraPose => {
      return {
        x: 0,
        y: (isMobile ? 0.15 : 0.12) + Math.sin(this.elapsedTime * 0.45) * 0.025,
        z: isMobile ? 6.4 : 6.85,
        lookX: 0,
        lookY: isMobile ? 0.08 : 0.04,
        lookZ: 0,
      };
    };

    const scene3 = (): CameraPose => {
      const t = smoothstep(0.3, 0.46, p);
      return {
        x: lerp(-0.6, 0.5, t),
        y: isMobile ? lerp(0.45, 0.72, t) : lerp(-0.35, 0.25, t),
        z: isMobile ? lerp(6.7, 6.3, t) : lerp(6.2, 5.85, t),
        lookX: isMobile ? 0 : -0.1,
        lookY: isMobile ? -0.16 : 0.04,
        lookZ: 0,
      };
    };

    const scene4 = (): CameraPose => {
      const t = smoothstep(0.46, 0.61, p);
      return {
        x: 0,
        y: 0.05,
        z: isMobile ? lerp(8.4, 8.1, t) : lerp(7.25, 7.05, t),
        lookX: 0,
        lookY: isMobile ? 0.05 : 0.0,
        lookZ: 0,
      };
    };

    const scene5 = (): CameraPose => {
      const t = smoothstep(0.61, 0.75, p);
      return {
        x: isMobile ? lerp(0.24, -0.18, t) : 0.0,
        y: isMobile ? 2.15 : 2.25,
        z: isMobile ? 9.5 : 7.3,
        lookX: isMobile ? 0 : -0.58,
        lookY: isMobile ? -0.42 : -0.22,
        lookZ: 0,
      };
    };

    const scene6 = (): CameraPose => {
      const t = smoothstep(0.75, 0.9, p);
      const spiral = Math.sin((1 - t) * Math.PI * 0.5) * 0.45;
      return {
        x: spiral,
        y: lerp(-0.12, 0.22, t),
        z: isMobile ? lerp(8.4, 8.8, t) : lerp(7.1, 7.6, t),
        lookX: 0,
        lookY: isMobile ? -0.3 : -0.26,
        lookZ: 0,
      };
    };

    const scene7 = (): CameraPose => {
      const t = smoothstep(0.9, 1.0, p);
      return {
        x: 0,
        y: isMobile ? 1.55 : lerp(1.05, 0.62, t),
        z: isMobile ? 7.5 : lerp(6.0, 5.4, t),
        lookX: 0,
        lookY: isMobile ? -0.35 : -0.02,
        lookZ: 0,
      };
    };

    const segments: Array<{ end: number; evalFn: () => CameraPose }> = [
      { end: 0.3, evalFn: scene12 },
      { end: 0.46, evalFn: scene3 },
      { end: 0.61, evalFn: scene4 },
      { end: 0.75, evalFn: scene5 },
      { end: 0.9, evalFn: scene6 },
      { end: 1.01, evalFn: scene7 },
    ];

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (p <= seg.end) {
        let pose = seg.evalFn();

        // Cross-fade smoothly across segment boundaries so camera never snaps
        if (i < segments.length - 1 && p > seg.end - BLEND_HALF_WINDOW) {
          const blendT = smoothstep(
            seg.end - BLEND_HALF_WINDOW,
            seg.end + BLEND_HALF_WINDOW,
            p
          );
          pose = lerpPose(pose, segments[i + 1].evalFn(), blendT);
        } else if (i > 0) {
          const prevEnd = segments[i - 1].end;
          if (p < prevEnd + BLEND_HALF_WINDOW) {
            const blendT = smoothstep(
              prevEnd - BLEND_HALF_WINDOW,
              prevEnd + BLEND_HALF_WINDOW,
              p
            );
            pose = lerpPose(segments[i - 1].evalFn(), pose, blendT);
          }
        }

        return pose;
      }
    }

    return scene7();
  }

  private updateCamera(p: number, isMobile: boolean, dampAlpha = 1): void {
    const pose = this.evaluateScenePose(p, isMobile);

    // Restrained cursor parallax on camera position
    const parallaxX = this.pointer.smoothX * 0.16;
    const parallaxY = this.pointer.smoothY * 0.1;

    this.cameraPosTarget.set(pose.x + parallaxX, pose.y + parallaxY, pose.z);
    this.cameraLookTarget.set(pose.lookX, pose.lookY, pose.lookZ);

    if (dampAlpha >= 1) {
      this.camera.position.copy(this.cameraPosTarget);
      this.cameraLookCurrent.copy(this.cameraLookTarget);
    } else {
      this.camera.position.lerp(this.cameraPosTarget, dampAlpha);
      this.cameraLookCurrent.lerp(this.cameraLookTarget, dampAlpha);
    }

    this.camera.lookAt(this.cameraLookCurrent);
  }

  private pickGalleryPanel(
    clientX: number,
    clientY: number
  ): { projectId: string; panelIndex: number } | null {
    if (!this.galleryAssembly) return null;

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const meshes = this.galleryAssembly.getInteractiveMeshes();
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (hits.length === 0) return null;

    const data = hits[0].object.userData as {
      projectId?: unknown;
      panelIndex?: unknown;
    };
    if (typeof data.projectId !== 'string' || typeof data.panelIndex !== 'number') {
      return null;
    }

    return { projectId: data.projectId, panelIndex: data.panelIndex };
  }

  private onPointerSurfaceMove(clientX: number, clientY: number): void {
    if (this.disposed || !this.galleryAssembly) return;

    if (this.progress < INTERACTION_MIN_P || this.progress > INTERACTION_MAX_P) {
      this.clearPointerHover();
      return;
    }

    const hit = this.pickGalleryPanel(clientX, clientY);
    if (hit) {
      this.canvas.style.cursor = 'pointer';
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
