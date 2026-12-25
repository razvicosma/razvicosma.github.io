import type * as THREE from 'three';

export interface PointerState {
  x: number;
  y: number;
  smoothX: number;
  smoothY: number;
  active: boolean;
}

export interface StudioTextures {
  brushedNormal: THREE.CanvasTexture;
  brushedRoughness: THREE.CanvasTexture;
  circuitBump: THREE.CanvasTexture;
  particle: THREE.CanvasTexture;
  panelTextures: Record<string, THREE.CanvasTexture>;
  dispose(): void;
}

export interface SceneAssembly {
  group: THREE.Group;
  update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void;
  dispose(): void;
}

export interface InteractiveGalleryAssembly extends SceneAssembly {
  getInteractiveMeshes(): THREE.Object3D[];
  setHoveredIndex(index: number): void;
}

export interface InteractiveOnlyChudsAssembly extends SceneAssembly {
  setHoveredNode(index: number): void;
}

export interface TransitionBridgeController extends SceneAssembly {
  captureKeyframes(assemblies: readonly SceneAssembly[], isMobile: boolean): void;
  /** The same work in steps, so the loader can let the browser breathe between them. */
  captureKeyframeSteps(assemblies: readonly SceneAssembly[], isMobile: boolean, only?: number): Generator<void, void>;
  setQualityTier(tier: number): void;
}

export interface FilmEngineCallbacks {
  onLoadProgress?: (percent: number, label: string) => void;
  onPanelSelect?: (projectId: string) => void;
  onPanelHover?: (projectId: string | null, panelIndex: number) => void;
  onAllScenesReady?: () => void;
  onProgressUpdate?: (progress: number, scrollVelocity: number) => void;
}

export interface PortfolioDebugState {
  progress: number;
  activeScene: number;
  fps: number;
  webglActive: boolean;
  reducedMotion: boolean;
  paused: boolean;
  hoveredPanel: string | null;
}
