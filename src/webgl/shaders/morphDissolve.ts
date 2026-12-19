import * as THREE from 'three';
import { MORPH_FIELD_GLSL } from './morphField';

export interface MorphDissolveUniforms {
  uMorphAmount: { value: number }; // 0 = solid, 1 = dissolved
  uMorphMode: { value: number }; // 0 = Y-sweep, 1 = radial outward, 2 = radial inward, 3 = X-center outward, 4 = Z-sweep
  uMorphCenter: { value: THREE.Vector3 };
  uMorphSpan: { value: number };
  uMorphNoiseScale: { value: number };
  uMorphEdgeWidth: { value: number };
  uMorphEdgeColor: { value: THREE.Color };
  uMorphCoreColor: { value: THREE.Color };
  uMorphPeelAmp: { value: number }; // Vertex peel outward anticipation amplitude
  uMorphSwirlAmp: { value: number }; // Tangential curl amplitude along dissolve front
  uMorphPeelBand: { value: number }; // Width of vertex pre-fracture anticipation band
  uMorphDirection: { value: number }; // +1.0 exit dissolve, -1.0 entry crystallize
}

export type MorphDissolveUniformOverrides = Partial<{
  mode: number;
  span: number;
  noiseScale: number;
  edgeWidth: number;
  edgeColor: THREE.ColorRepresentation;
  coreColor: THREE.ColorRepresentation;
  peelAmp: number;
  swirlAmp: number;
  peelBand: number;
  direction: number;
}>;

const MORPH_PROGRAM_CACHE_KEY = 'morph-dissolve-v2';

const MORPH_SHARED_UNIFORMS_GLSL = /* glsl */ `
uniform float uMorphAmount;
uniform float uMorphMode;
uniform vec3 uMorphCenter;
uniform float uMorphSpan;
uniform float uMorphNoiseScale;
uniform float uMorphEdgeWidth;
uniform vec3 uMorphEdgeColor;
uniform vec3 uMorphCoreColor;
uniform float uMorphPeelAmp;
uniform float uMorphSwirlAmp;
uniform float uMorphPeelBand;
uniform float uMorphDirection;
varying vec3 vMorphWorldPos;
${MORPH_FIELD_GLSL}
`;

const MORPH_VERTEX_COMMON = /* glsl */ `
#include <common>
${MORPH_SHARED_UNIFORMS_GLSL}
`;

const MORPH_VERTEX_BEGIN_NORMAL = /* glsl */ `
#include <beginnormal_vertex>
vec4 morphLocalPos = vec4(position, 1.0);
#ifdef USE_INSTANCING
  morphLocalPos = instanceMatrix * morphLocalPos;
#endif
vec4 morphRestWp = modelMatrix * morphLocalPos;
vMorphWorldPos = morphRestWp.xyz;

float morphPeelWeight = 0.0;
float morphCellRand = 0.5;
vec3 morphSafeN = vec3(0.0, 1.0, 0.0);
vec3 morphTangentSwirl = vec3(1.0, 0.0, 0.0);

if (uMorphAmount > 0.001 && uMorphAmount < 0.999 && uMorphPeelAmp > 0.0001) {
  float mField = evalMorphField(morphRestWp.xyz, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(morphRestWp.xyz * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  float peelProx = 1.0 - smoothstep(0.0, max(uMorphPeelBand, 0.05), max(mDiff, 0.0));
  float morphEnv = smoothstep(0.0, 0.08, uMorphAmount) * (1.0 - smoothstep(0.92, 1.0, uMorphAmount));
  morphPeelWeight = peelProx * peelProx * morphEnv;
  morphCellRand = morphHash31(floor(morphRestWp.xyz * uMorphNoiseScale * 2.2));

  float morphNLen = length(objectNormal);
  morphSafeN = morphNLen > 0.0001 ? objectNormal / morphNLen : vec3(0.0, 1.0, 0.0);
  vec3 morphRefAxis = abs(morphSafeN.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 morphSwirlRaw = cross(morphSafeN, morphRefAxis);
  float morphSwirlLen = length(morphSwirlRaw);
  morphTangentSwirl = morphSwirlLen > 0.0001 ? morphSwirlRaw / morphSwirlLen : vec3(1.0, 0.0, 0.0);

  if (morphPeelWeight > 0.0001) {
    vec3 morphTiltedN = morphSafeN + morphTangentSwirl * (morphPeelWeight * 0.35 * (morphCellRand * 2.0 - 1.0));
    float morphTiltedLen = length(morphTiltedN);
    objectNormal = morphTiltedLen > 0.0001 ? morphTiltedN / morphTiltedLen : morphSafeN;
  }
}
`;

const MORPH_VERTEX_BEGIN = /* glsl */ `
#include <begin_vertex>
if (morphPeelWeight > 0.0001) {
  transformed += morphSafeN * (morphPeelWeight * uMorphPeelAmp * (0.55 + 0.85 * morphCellRand))
    + morphTangentSwirl * (morphPeelWeight * uMorphSwirlAmp * (morphCellRand * 2.0 - 1.0) * uMorphDirection);
}
`;

const MORPH_FRAGMENT_COMMON = /* glsl */ `
#include <common>
${MORPH_SHARED_UNIFORMS_GLSL}
`;

const MORPH_FRAGMENT_CLIP = /* glsl */ `
#include <clipping_planes_fragment>
float morphCliffFactor = 0.0;
float morphCrackFactor = 0.0;
if (uMorphAmount > 0.001) {
  if (uMorphAmount >= 0.999) discard;
  float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
  float mN = morphNoise3(vMorphWorldPos * uMorphNoiseScale);
  float mThreshold = mix(-0.26, 1.26, uMorphAmount);
  float mDiff = mField + mN * 0.24 - mThreshold;
  if (mDiff < 0.0) discard;
  float edgeW = max(uMorphEdgeWidth, 0.001);
  morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
  float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * uMorphNoiseScale * 3.6) * 2.0);
  morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
}
`;

const MORPH_FRAGMENT_COLOR = /* glsl */ `
#include <color_fragment>
if (morphCliffFactor > 0.001) {
  diffuseColor.rgb *= 1.0 - morphCliffFactor * 0.52;
}
`;

const MORPH_FRAGMENT_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
  totalEmissiveRadiance += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
    + uMorphEdgeColor * (morphCrackFactor * 1.15);
}
`;

/**
 * Create a shared uniform object for driving world-space dissolve v2
 * (vertex pre-fracture anticipation + dual-band stress cracks) across one or more materials.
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
    uMorphPeelAmp: { value: overrides?.peelAmp ?? 0.14 },
    uMorphSwirlAmp: { value: overrides?.swirlAmp ?? 0.09 },
    uMorphPeelBand: { value: overrides?.peelBand ?? 0.18 },
    uMorphDirection: { value: overrides?.direction ?? 1.0 },
  };
}

/**
 * Patch a Three.js MeshStandardMaterial / MeshPhysicalMaterial (with or without InstancedMesh)
 * with world-space morph dissolve v2 via onBeforeCompile + shared customProgramCacheKey.
 *
 * The optional `keySuffix` argument is retained for call-site compatibility but intentionally
 * ignored so all scenes share one compiled PBR shader program variant.
 */
export function applyMorphDissolve<T extends THREE.Material>(
  material: T,
  uniforms: MorphDissolveUniforms,
  _keySuffix = 'v2',
): T {
  void _keySuffix;
  material.customProgramCacheKey = () => MORPH_PROGRAM_CACHE_KEY;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMorphAmount = uniforms.uMorphAmount;
    shader.uniforms.uMorphMode = uniforms.uMorphMode;
    shader.uniforms.uMorphCenter = uniforms.uMorphCenter;
    shader.uniforms.uMorphSpan = uniforms.uMorphSpan;
    shader.uniforms.uMorphNoiseScale = uniforms.uMorphNoiseScale;
    shader.uniforms.uMorphEdgeWidth = uniforms.uMorphEdgeWidth;
    shader.uniforms.uMorphEdgeColor = uniforms.uMorphEdgeColor;
    shader.uniforms.uMorphCoreColor = uniforms.uMorphCoreColor;
    shader.uniforms.uMorphPeelAmp = uniforms.uMorphPeelAmp;
    shader.uniforms.uMorphSwirlAmp = uniforms.uMorphSwirlAmp;
    shader.uniforms.uMorphPeelBand = uniforms.uMorphPeelBand;
    shader.uniforms.uMorphDirection = uniforms.uMorphDirection;

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', MORPH_VERTEX_COMMON)
      .replace('#include <beginnormal_vertex>', MORPH_VERTEX_BEGIN_NORMAL)
      .replace('#include <begin_vertex>', MORPH_VERTEX_BEGIN);

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', MORPH_FRAGMENT_COMMON)
      .replace('#include <clipping_planes_fragment>', MORPH_FRAGMENT_CLIP)
      .replace('#include <color_fragment>', MORPH_FRAGMENT_COLOR)
      .replace('#include <emissivemap_fragment>', MORPH_FRAGMENT_EMISSIVE);
  };

  material.needsUpdate = true;
  return material;
}

/**
 * Backwards-compatible alias for `applyMorphDissolve`.
 */
export const patchMaterialWithDissolve = applyMorphDissolve;

/**
 * Patch an array of materials to share the same MorphDissolveUniforms state.
 */
export function patchMaterialsWithDissolve(
  materials: readonly THREE.Material[],
  uniforms: MorphDissolveUniforms,
  keySuffix = 'v2',
): void {
  for (const material of materials) {
    applyMorphDissolve(material, uniforms, keySuffix);
  }
}
