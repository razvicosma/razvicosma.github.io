import type * as THREE from 'three';
import { createPanelTextures, type GalleryPlateOptions } from './galleryPlates';
import { createPBRTextures } from './pbrTextures';
import type { StudioTextures } from './types';

export interface StudioTextureOptions {
  isMobile?: boolean;
  resolutionScale?: number;
  renderer?: THREE.WebGLRenderer;
}

function clampStudioAnisotropy(maxAnisotropy = 4): number {
  if (!Number.isFinite(maxAnisotropy)) return 4;
  return Math.max(1, Math.min(4, Math.floor(maxAnisotropy)));
}

/**
 * Pre-uploads all procedural PBR and gallery plate textures to the WebGL context
 * so the first rendered frame avoids texture-upload stalls.
 */
export function warmupStudioTextures(
  renderer: THREE.WebGLRenderer,
  textures: StudioTextures
): void {
  renderer.initTexture(textures.brushedNormal);
  renderer.initTexture(textures.brushedRoughness);
  renderer.initTexture(textures.circuitBump);
  renderer.initTexture(textures.octSlice);
  renderer.initTexture(textures.particle);

  for (const texture of Object.values(textures.panelTextures)) {
    renderer.initTexture(texture);
  }
}

/**
 * Builds all procedural PBR surface maps and gallery exhibition plates,
 * returning a unified texture bundle with deterministic GPU disposal.
 */
export function createStudioTextures(
  maxAnisotropy = 4,
  options: StudioTextureOptions = {}
): StudioTextures {
  const anisotropy = clampStudioAnisotropy(maxAnisotropy);
  const pbr = createPBRTextures(anisotropy);
  const plateOptions: GalleryPlateOptions = {
    maxAnisotropy: anisotropy,
    isMobile: options.isMobile,
    resolutionScale: options.resolutionScale,
  };
  const panelTextures = createPanelTextures(plateOptions);

  const bundle: StudioTextures = {
    ...pbr,
    panelTextures,
    dispose(): void {
      pbr.brushedNormal.dispose();
      pbr.brushedRoughness.dispose();
      pbr.circuitBump.dispose();
      pbr.octSlice.dispose();
      pbr.particle.dispose();

      for (const texture of Object.values(panelTextures)) {
        texture.dispose();
      }
    },
  };

  if (options.renderer) {
    warmupStudioTextures(options.renderer, bundle);
  }

  return bundle;
}
