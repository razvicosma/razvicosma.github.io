import * as THREE from 'three';

export interface MorphDissolveUniforms {
  uMorphAmount: { value: number }; // 0 = solid, 1 = dissolved
  uMorphMode: { value: number }; // 0 = Y-sweep, 1 = radial outward, 2 = radial inward, 3 = X-center outward, 4 = Z-sweep
  uMorphCenter: { value: THREE.Vector3 };
  uMorphSpan: { value: number };
  uMorphNoiseScale: { value: number };
  uMorphEdgeWidth: { value: number };
  uMorphEdgeColor: { value: THREE.Color };
  uMorphCoreColor: { value: THREE.Color };
}

export type MorphDissolveUniformOverrides = Partial<{
  mode: number;
  span: number;
  noiseScale: number;
  edgeWidth: number;
  edgeColor: THREE.ColorRepresentation;
  coreColor: THREE.ColorRepresentation;
}>;

/**
 * Self-contained GLSL ES 3D value noise returning centered values in [-0.5, 0.5).
 * Avoids external shader module dependencies and integer-literal casts.
 */
const MORPH_NOISE_GLSL = /* glsl */ `
float morphHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float morphNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = morphHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = morphHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = morphHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = morphHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = morphHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = morphHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = morphHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = morphHash31(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);

  float nxy0 = mix(nx00, nx10, u.y);
  float nxy1 = mix(nx01, nx11, u.y);

  return mix(nxy0, nxy1, u.z) - 0.5;
}
`;

const MORPH_FRAGMENT_COMMON = /* glsl */ `
#include <common>
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
varying vec3 vMorphWorldPos;
${MORPH_NOISE_GLSL}
`;

const MORPH_VERTEX_PROJECT = /* glsl */ `
#include <project_vertex>
vec4 morphWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  morphWp = instanceMatrix * morphWp;
#endif
morphWp = modelMatrix * morphWp;
vMorphWorldPos = morphWp.xyz;
`;

const MORPH_FRAGMENT_CLIP = /* glsl */ `
#include <clipping_planes_fragment>
float morphEdgeFactor = 0.0;
if (uMorphAmount > 0.001) {
  vec3 morphDelta = vMorphWorldPos - uMorphCenter;
  float safeSpan = max(uMorphSpan, 0.001);
  float morphField = 0.5;
  if (uMorphMode < 0.5) {
    morphField = clamp((morphDelta.y / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  } else if (uMorphMode < 1.5) {
    morphField = clamp(length(morphDelta) / safeSpan, 0.0, 1.0);
  } else if (uMorphMode < 2.5) {
    morphField = clamp(1.0 - length(morphDelta) / safeSpan, 0.0, 1.0);
  } else if (uMorphMode < 3.5) {
    morphField = clamp(abs(morphDelta.x) / safeSpan, 0.0, 1.0);
  } else {
    morphField = clamp((morphDelta.z / safeSpan) * 0.5 + 0.5, 0.0, 1.0);
  }
  float morphJitter = morphNoise3(vMorphWorldPos * uMorphNoiseScale) * 0.24;
  float morphVal = morphField + morphJitter;
  float morphThreshold = uMorphAmount * (1.0 + uMorphEdgeWidth * 2.0 + 0.24) - uMorphEdgeWidth - 0.12;
  float morphDiff = morphVal - morphThreshold;
  if (morphDiff < 0.0) discard;
  if (uMorphAmount < 0.999) {
    morphEdgeFactor = 1.0 - smoothstep(0.0, max(uMorphEdgeWidth, 0.001), morphDiff);
  }
}
`;

const MORPH_FRAGMENT_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
if (morphEdgeFactor > 0.001) {
  vec3 morphEdgeGlow = mix(uMorphEdgeColor, uMorphCoreColor, morphEdgeFactor * morphEdgeFactor);
  totalEmissiveRadiance += morphEdgeGlow * morphEdgeFactor * 2.6;
}
`;

/**
 * Create a shared uniform object for driving world-space dissolve across one or more materials.
 */
export function createMorphDissolveUniforms(
  overrides?: MorphDissolveUniformOverrides,
): MorphDissolveUniforms {
  return {
    uMorphAmount: { value: 0 },
    uMorphMode: { value: overrides?.mode ?? 0 },
    uMorphCenter: { value: new THREE.Vector3() },
    uMorphSpan: { value: overrides?.span ?? 2.4 },
    uMorphNoiseScale: { value: overrides?.noiseScale ?? 1.65 },
    uMorphEdgeWidth: { value: overrides?.edgeWidth ?? 0.09 },
    uMorphEdgeColor: { value: new THREE.Color(overrides?.edgeColor ?? '#9B87F5') },
    uMorphCoreColor: { value: new THREE.Color(overrides?.coreColor ?? '#ECEAF4') },
  };
}

/**
 * Patch a Three.js MeshStandardMaterial / MeshPhysicalMaterial (including InstancedMesh materials)
 * with world-space morph dissolve and emissive edge glow via onBeforeCompile + customProgramCacheKey.
 */
export function patchMaterialWithDissolve<T extends THREE.Material>(
  material: T,
  uniforms: MorphDissolveUniforms,
  keySuffix = 'v1',
): T {
  const cacheKey = `morph-dissolve-${keySuffix}`;
  material.customProgramCacheKey = () => cacheKey;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMorphAmount = uniforms.uMorphAmount;
    shader.uniforms.uMorphMode = uniforms.uMorphMode;
    shader.uniforms.uMorphCenter = uniforms.uMorphCenter;
    shader.uniforms.uMorphSpan = uniforms.uMorphSpan;
    shader.uniforms.uMorphNoiseScale = uniforms.uMorphNoiseScale;
    shader.uniforms.uMorphEdgeWidth = uniforms.uMorphEdgeWidth;
    shader.uniforms.uMorphEdgeColor = uniforms.uMorphEdgeColor;
    shader.uniforms.uMorphCoreColor = uniforms.uMorphCoreColor;

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMorphWorldPos;')
      .replace('#include <project_vertex>', MORPH_VERTEX_PROJECT);

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', MORPH_FRAGMENT_COMMON)
      .replace('#include <clipping_planes_fragment>', MORPH_FRAGMENT_CLIP)
      .replace('#include <emissivemap_fragment>', MORPH_FRAGMENT_EMISSIVE);
  };

  material.needsUpdate = true;
  return material;
}

/**
 * Patch an array of materials to share the same MorphDissolveUniforms state.
 */
export function patchMaterialsWithDissolve(
  materials: readonly THREE.Material[],
  uniforms: MorphDissolveUniforms,
  keySuffix = 'v1',
): void {
  for (const material of materials) {
    patchMaterialWithDissolve(material, uniforms, keySuffix);
  }
}
