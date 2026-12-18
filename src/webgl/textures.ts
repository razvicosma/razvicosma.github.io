import { createPanelTextures } from './galleryPlates';
import { createPBRTextures } from './pbrTextures';
import type { StudioTextures } from './types';

/**
 * Builds all procedural PBR surface maps and gallery exhibition plates,
 * returning a unified texture bundle with deterministic GPU disposal.
 */
export function createStudioTextures(): StudioTextures {
  const pbr = createPBRTextures();
  const panelTextures = createPanelTextures();

  return {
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
}
