import { createPanelTextures, type GalleryPlateOptions } from './galleryPlates';
import { createPBRTextures } from './pbrTextures';
import type { StudioTextures } from './types';

export interface StudioTextureOptions {
  isMobile?: boolean;
  resolutionScale?: number;
}

function clampStudioAnisotropy(maxAnisotropy = 4): number {
  if (!Number.isFinite(maxAnisotropy)) return 4;
  return Math.max(1, Math.min(4, Math.floor(maxAnisotropy)));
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
      pbr.particle.dispose();

      for (const texture of Object.values(panelTextures)) {
        texture.dispose();
      }
    },
  };

  return bundle;
}
