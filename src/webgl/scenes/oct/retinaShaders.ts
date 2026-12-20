import * as THREE from 'three';
import { MORPH_FIELD_GLSL } from '../../shaders/morphField';
import type { MorphDissolveUniforms } from '../../shaders/morphDissolve';
import { RETINA_DIMS } from './retinaMath';

/**
 * Clinical OCT & Segmented 3D RPE ShaderMaterials for the macular retina volume.
 *
 * All six builders share the caller's `MorphDissolveUniforms` object verbatim so
 * world-space fracture cliffs and dual-band stress-crack glows remain locked to
 * `TransitionBridgeAssembly` (`noiseScale = 0.95`).
 *
 * GLSL ES / Apple Metal safety invariants:
 * - Zero unguarded `pow(x, y)` calls (polynomial multiplications only).
 * - Zero unguarded `normalize(v)` calls (`safeNormalize` guards `len > 0.0001`).
 * - Every `fwidth()` and division denominator is clamped with `max(..., 0.0005)`.
 * - `.transparent` and `.needsUpdate` are fixed at creation and never toggled.
 */

const SHARED_MORPH_UNIFORMS_GLSL = /* glsl */ `
  uniform float uMorphAmount;
  uniform float uMorphMode;
  uniform vec3 uMorphCenter;
  uniform float uMorphSpan;
  uniform float uMorphNoiseScale;
  uniform float uMorphEdgeWidth;
  uniform vec3 uMorphEdgeColor;
  uniform vec3 uMorphCoreColor;
  ${MORPH_FIELD_GLSL}
`;

const SHARED_MORPH_EVAL_GLSL = /* glsl */ `
  float morphCliffFactor = 0.0;
  float morphCrackFactor = 0.0;
  if (uMorphAmount > 0.001) {
    if (uMorphAmount >= 0.999) discard;
    float mNoiseScale = uMorphNoiseScale > 0.001 ? uMorphNoiseScale : 0.95;
    float mField = evalMorphField(vMorphWorldPos, uMorphCenter, uMorphSpan, uMorphMode);
    float mN = morphNoise3(vMorphWorldPos * mNoiseScale);
    float mThreshold = mix(-0.26, 1.26, uMorphAmount);
    float mDiff = mField + mN * 0.24 - mThreshold;
    if (mDiff < 0.0) discard;
    float edgeW = max(uMorphEdgeWidth, 0.001);
    morphCliffFactor = 1.0 - smoothstep(0.0, edgeW, mDiff);
    float mRidge = 1.0 - abs(morphNoise3(vMorphWorldPos * mNoiseScale * 3.6) * 2.0);
    morphCrackFactor = smoothstep(0.76, 0.96, mRidge) * (1.0 - smoothstep(0.0, edgeW * 2.6, mDiff));
  }
`;

const SAFE_NORMALIZE_GLSL = /* glsl */ `
  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 1.0, 0.0);
  }
`;

const OCT_NOISE_GLSL = /* glsl */ `
  float octHash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float octNoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = octHash21(i);
    float b = octHash21(i + vec2(1.0, 0.0));
    float c = octHash21(i + vec2(0.0, 1.0));
    float d = octHash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float octFbm2(vec2 p) {
    float sum = 0.0;
    sum += 0.56 * octNoise2(p);
    sum += 0.28 * octNoise2(p * 2.07 + vec2(11.3, 5.7));
    sum += 0.16 * octNoise2(p * 4.19 + vec2(-3.1, 17.9));
    return sum;
  }
`;

function buildMorphUniformBindings(
  dissolveUniforms: MorphDissolveUniforms,
): Record<string, THREE.IUniform<unknown>> {
  return {
    uMorphAmount: dissolveUniforms.uMorphAmount,
    uMorphMode: dissolveUniforms.uMorphMode,
    uMorphCenter: dissolveUniforms.uMorphCenter,
    uMorphSpan: dissolveUniforms.uMorphSpan,
    uMorphNoiseScale: dissolveUniforms.uMorphNoiseScale,
    uMorphEdgeWidth: dissolveUniforms.uMorphEdgeWidth,
    uMorphEdgeColor: dissolveUniforms.uMorphEdgeColor,
    uMorphCoreColor: dissolveUniforms.uMorphCoreColor,
    uMorphPeelAmp: dissolveUniforms.uMorphPeelAmp,
    uMorphSwirlAmp: dissolveUniforms.uMorphSwirlAmp,
    uMorphPeelBand: dissolveUniforms.uMorphPeelBand,
    uMorphDirection: dissolveUniforms.uMorphDirection,
  };
}

// =============================================================================
// 1. Curved Concave Top ILM Surface (Photo 1 + X-Ray Macula Reveal)
// =============================================================================

const RETINA_TOP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vec3 worldN = mat3(modelMatrix) * normal;
    vNormalWorld = safeNormalize(worldN);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    // Normalized macular footprint matched to RETINA_DIMS
    vec2 nPos = position.xz / vec2(${RETINA_DIMS.HALF_WIDTH.toFixed(3)}, ${RETINA_DIMS.HALF_DEPTH.toFixed(3)});
    vec2 foveaScaled = nPos / vec2(0.70, 0.76);
    vFoveaMask = exp(-dot(foveaScaled, foveaScaled) * 1.45);

    // Approximate underlying drusen bed envelope (twin central peaks + diagonal ridge)
    vec2 pTwin = (position.xz - vec2(-0.04, 0.08)) / vec2(0.76, 0.56);
    vec2 pRidgeA = (position.xz - vec2(-0.76, 0.36)) / vec2(0.68, 0.44);
    vec2 pRidgeB = (position.xz - vec2(0.76, -0.32)) / vec2(0.64, 0.44);
    float drusenEnv =
      exp(-dot(pTwin, pTwin) * 1.35) * 0.95 +
      exp(-dot(pRidgeA, pRidgeA) * 1.45) * 0.65 +
      exp(-dot(pRidgeB, pRidgeB) * 1.45) * 0.72;
    vDrusenUnder = clamp(drusenEnv, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const RETINA_TOP_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vFoveaMask;
  varying float vDrusenUnder;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}
  ${OCT_NOISE_GLSL}

  void main() {
    ${SHARED_MORPH_EVAL_GLSL}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    // Arched retinal nerve-fiber (RNFL) striations fanning gently around the fovea
    float arch = sin(vUv.x * 3.14159265) * 0.09;
    vec2 fiberCoord = vec2(vUv.x, vUv.y - 0.5 + arch * (vUv.y - 0.5) * 2.4);
    float fMacro = octNoise2(fiberCoord * vec2(5.2, 22.0) + vec2(0.4, 1.2));
    float fMid = octNoise2(fiberCoord * vec2(11.5, 58.0) + vec2(2.7, -0.8));
    float fFine = octNoise2(fiberCoord * vec2(22.0, 118.0) + vec2(-1.4, 4.1));
    float fibers = fMacro * 0.42 + fMid * 0.36 + fFine * 0.22;

    // Fine confocal/SD-OCT en-face grain
    float speckle = octHash21(floor(vUv * vec2(520.0, 340.0))) - 0.5;
    float microGrain = (octNoise2(vUv * vec2(190.0, 125.0)) - 0.5) * 0.10;

    // Crisp monochrome-silver / cool mist-pearl en-face nerve-fiber albedo
    vec3 darkSlate = vec3(0.115, 0.118, 0.168);
    vec3 midSilver = vec3(0.355, 0.352, 0.432);
    vec3 silverLavender = vec3(0.61569, 0.60392, 0.70980); // #9D9AB5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);          // #ECEAF4
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);           // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    float ridgeT = clamp(fibers * 1.18 - 0.10 + microGrain + speckle * 0.08, 0.0, 1.0);
    // Subtle dark foveal raphe depression at macula center
    float foveaDim = 1.0 - vFoveaMask * 0.22;
    vec3 baseCol = mix(darkSlate, midSilver, smoothstep(0.08, 0.55, ridgeT));
    baseCol = mix(baseCol, silverLavender, smoothstep(0.45, 0.85, ridgeT) * 0.72);
    baseCol = mix(baseCol, pearl, smoothstep(0.78, 1.0, ridgeT) * 0.26);
    baseCol *= foveaDim;

    // Subtle anatomical studio lighting catching the concave bowl curvature
    vec3 keyDir = safeNormalize(vec3(-0.38, 0.84, 0.48));
    vec3 rimDir = safeNormalize(vec3(0.66, 0.44, -0.58));
    float diff = 0.48 + 0.52 * max(dot(N, keyDir), 0.0);
    vec3 H = safeNormalize(keyDir + V);
    float ndoth = max(dot(N, H), 0.0);
    float spec2 = ndoth * ndoth;
    float spec = spec2 * spec2 * spec2 * spec2 * 0.30;

    float rimDiff = max(dot(N, rimDir), 0.0);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f * sqrt(max(f, 0.0001));

    vec3 color = baseCol * diff;
    color += pearl * spec * (0.65 + 0.35 * ridgeT);
    color += silverLavender * rimDiff * 0.16;
    color += mix(silverLavender, pearl, 0.55) * fresnel * 0.44;

    // Whisper of subsurface violet bounce directly over drusen when X-ray reveal opens
    float revealT = smoothstep(0.15, 1.0, uRpeReveal);
    color += iris * vDrusenUnder * revealT * (0.14 + 0.04 * sin(uTime * 1.4));

    // Subtle perimeter architectural bevel rim so the curved bowl reads cleanly at all opacities
    float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float edgeHair = 1.0 - smoothstep(0.0, 0.0085, edgeDist);
    color += mix(silverLavender, pearl, 0.65) * edgeHair * 0.48;

    // Crisp laser intersection line along world Z = uScanZ
    float dz = abs(vMorphWorldPos.z - uScanZ);
    float laserCore = 1.0 - smoothstep(0.0, 0.08, dz);
    float laserSoft = 1.0 - smoothstep(0.0, 0.20, dz);
    color += pearl * (laserCore * laserCore * 0.92);
    color += violetGlow * (laserSoft * 0.26);

    // X-Ray Macula Reveal: sheer transparent curved top so darker purple RPE & 24 contoured slices shine through
    float rimKeep = 1.0 - smoothstep(0.0, 0.14, edgeDist);
    float maculaWindow = clamp(vFoveaMask * 0.92 + vDrusenUnder * 0.34 - rimKeep * 0.72, 0.0, 1.0);
    float wingsAlpha = mix(0.44, 0.20, revealT * (1.0 - rimKeep * 0.50));
    float centerTargetAlpha = mix(0.38, 0.08, revealT);
    float baseAlpha = mix(0.44, wingsAlpha, revealT);
    float alpha = mix(baseAlpha, centerTargetAlpha, maculaWindow * revealT);
    alpha = clamp(alpha + fresnel * 0.08 + edgeHair * 0.32 + laserCore * 0.28, 0.0, 0.85);

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
      alpha = clamp(alpha + morphCliffFactor * 0.45 + morphCrackFactor * 0.22, 0.0, 0.98);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;

export function createRetinaTopMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uRpeReveal: { value: 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: RETINA_TOP_VERTEX_SHADER,
    fragmentShader: RETINA_TOP_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 2. Histological OCT B-Scan Cutaway Walls (Photo 1)
// =============================================================================

const RETINA_WALL_VERTEX_SHADER = /* glsl */ `
  attribute float aStratT;
  attribute float aRpeT;
  attribute float aBruchT;
  attribute float aEzT;
  attribute float aOnlT;
  attribute float aDrusenAmp;
  attribute float aWallFace;

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying float vStratT;
  varying float vRpeT;
  varying float vBruchT;
  varying float vEzT;
  varying float vOnlT;
  varying float vDrusenAmp;
  varying float vWallFace;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vStratT = aStratT;
    vRpeT = aRpeT;
    vBruchT = aBruchT;
    vEzT = aEzT;
    vOnlT = aOnlT;
    vDrusenAmp = aDrusenAmp;
    vWallFace = aWallFace;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const RETINA_WALL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform float uRpeReveal;
  uniform float uOpacity;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying float vStratT;
  varying float vRpeT;
  varying float vBruchT;
  varying float vEzT;
  varying float vOnlT;
  varying float vDrusenAmp;
  varying float vWallFace;
  varying vec3 vMorphWorldPos;

  ${OCT_NOISE_GLSL}

  float gaussBand(float x, float center, float width) {
    float d = (x - center) / max(width, 0.002);
    return exp(-(d * d));
  }

  void main() {
    ${SHARED_MORPH_EVAL_GLSL}

    float t = clamp(vStratT, 0.0, 1.0);
    // Anchor procedural striations/lacunae to local wall coordinates so grain never swims
    float wallX = vLocalPos.x + vLocalPos.z * 0.85;

    // Fine coherent OCT speckle + horizontal scanline micro-grain
    float speckFine = octHash21(floor(vec2(wallX * 92.0, t * 230.0))) - 0.5;
    float speckHoriz = octNoise2(vec2(wallX * 26.0, t * 145.0)) - 0.5;
    float speckMacro = octNoise2(vec2(wallX * 8.5, t * 38.0)) - 0.5;
    float speckle = speckFine * 0.45 + speckHoriz * 0.35 + speckMacro * 0.20;

    // --- Inner Retina (aOnlT -> 1.0): crisp ILM + RNFL/GCL/IPL/INL/OPL striations ---
    float innerDenom = max(0.955 - vOnlT, 0.08);
    float innerT = clamp((t - vOnlT) / innerDenom, 0.0, 1.0);

    float rnfl = smoothstep(0.70, 0.90, innerT);
    float gclDip = gaussBand(innerT, 0.62, 0.14);
    float iplBand = gaussBand(innerT, 0.43, 0.12);
    float inlDip = gaussBand(innerT, 0.27, 0.08);
    float oplBand = gaussBand(innerT, 0.14, 0.08);
    float striations = sin(innerT * 42.0 + speckMacro * 1.4) * 0.055;

    float innerLum = 0.26 + rnfl * 0.44 - gclDip * 0.11 + iplBand * 0.18 - inlDip * 0.13 + oplBand * 0.16 + striations;
    innerLum *= smoothstep(vOnlT - 0.04, vOnlT + 0.05, t);

    // Top razor-bright ILM edge
    float ilmBand = smoothstep(0.945, 0.988, t);

    // --- Hyporeflective ONL valley ---
    float onlDip = gaussBand(t, vOnlT, 0.065);
    float onlBase = 0.055 + 0.025 * (speckHoriz + 0.5);

    // --- Razor-bright Ellipsoid Zone (EZ) photoreceptor line ---
    float ezLine = gaussBand(t, vEzT, 0.0155);
    float ezHalo = gaussBand(t, vEzT, 0.036) * 0.26;

    // --- Luminous RPE highlight band (cool pearl blended with electric amethyst) ---
    float rpeCore = gaussBand(t, vRpeT, 0.024);
    float rpeGlow = gaussBand(t, vRpeT, 0.055) * 0.34;

    // --- Subtle taut Bruch's membrane baseline ---
    float bruchLine = gaussBand(t, vBruchT, 0.009) * 0.55;

    // --- Spongy mottled vascular choroidal stroma below Bruch's membrane ---
    float belowBruch = 1.0 - smoothstep(vBruchT - 0.025, vBruchT + 0.012, t);
    // Elongated horizontal oval vessel lacunae (Haller / Sattler layers)
    float vesselLayerA = octFbm2(vec2(wallX * 3.1, t * 18.0 + 1.3));
    float vesselLayerB = octNoise2(vec2(wallX * 6.4 + 3.2, t * 28.0 - 0.7));
    float lacuna = smoothstep(0.32, 0.62, vesselLayerA * 0.68 + vesselLayerB * 0.32);
    float deeperFade = smoothstep(0.0, 0.42, clamp(t / max(vBruchT, 0.12), 0.0, 1.0));
    float choroidSepta = mix(0.038, 0.29, lacuna) * (0.35 + 0.65 * deeperFade);
    // Subtle dark micro-voids inside choroid
    float microVoid = smoothstep(0.24, 0.42, octNoise2(vec2(wallX * 13.5 - 2.1, t * 44.0)));
    choroidSepta *= (0.55 + 0.45 * microVoid);

    // Combine monochrome histological luminance
    float lum = innerLum + choroidSepta * belowBruch;
    lum = mix(lum, onlBase, onlDip * 0.88);
    lum += ezLine * 0.88 + ezHalo + bruchLine * 0.46 + ilmBand * 0.68;
    lum += speckle * (0.09 + 0.10 * smoothstep(0.18, 0.75, lum));
    lum = clamp(lum, 0.0, 1.18);

    // Palette
    vec3 obsidian = vec3(0.02745, 0.02745, 0.05098);       // #07070D
    vec3 slateIndigo = vec3(0.088, 0.088, 0.138);
    vec3 silverLavender = vec3(0.61569, 0.60392, 0.70980); // #9D9AB5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);          // #ECEAF4
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);           // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    vec3 color = mix(obsidian, slateIndigo, smoothstep(0.0, 0.24, lum));
    color = mix(color, silverLavender, smoothstep(0.18, 0.68, lum));
    color = mix(color, pearl, smoothstep(0.62, 1.05, lum));

    // Tint & illuminate RPE highlight band blending cool pearl with electric amethyst
    bool isFront = vWallFace < 0.5;
    float frontBoost = isFront ? 1.18 : 0.78;
    float revealPulse = 1.0 + uRpeReveal * (0.28 + 0.08 * sin(uTime * 1.9 + wallX * 2.2));
    float drusenHighlight = clamp(vDrusenAmp * 3.4, 0.0, 1.0);
    vec3 rpeCol = mix(iris, pearl, clamp(0.32 + rpeCore * 0.48 - drusenHighlight * 0.12, 0.0, 1.0));
    color = mix(color, rpeCol * frontBoost * revealPulse, clamp(rpeCore * 0.92, 0.0, 0.95));
    color += iris * (rpeGlow * 0.42 * frontBoost * revealPulse * (0.75 + drusenHighlight * 0.6));

    // Subtle crisp ILM & EZ pearl lift
    color += pearl * (ilmBand * 0.22 + ezLine * 0.18);

    // Slightly dimmer back/side walls for clear 3D readability
    float faceDim = vWallFace > 0.5 ? 0.80 : 1.0;
    color *= faceDim;

    // Live laser beam sweep intersection (restrained so front edge never blows out to white)
    float dz = abs(vMorphWorldPos.z - uScanZ);
    float laserCore = 1.0 - smoothstep(0.0, 0.06, dz);
    float laserSoft = 1.0 - smoothstep(0.0, 0.16, dz);
    color += pearl * (laserCore * laserCore * 0.42);
    color += violetGlow * (laserSoft * 0.12);

    // Clean smooth fade to alpha = 0 right at the straighter bottom choroid edge
    float bottomFade = smoothstep(0.0, 0.14, t);
    float wallAlpha = isFront
      ? mix(0.48, 0.14, uRpeReveal)
      : mix(0.44, 0.24, uRpeReveal);

    // Keep ILM edge and RPE band subtly defined on the sheer front cutaway
    float featureAnchor = max(ilmBand * 0.22, rpeCore * 0.18);
    float alpha = clamp((wallAlpha + featureAnchor * 0.35) * bottomFade, 0.0, 0.82);
    alpha = clamp(alpha + laserCore * 0.22 * bottomFade, 0.0, 0.88);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.9)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
      alpha = clamp(alpha + (morphCliffFactor * 0.45 + morphCrackFactor * 0.20) * bottomFade, 0.0, 0.98);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;

export function createRetinaWallMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uRpeReveal: { value: 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: RETINA_WALL_VERTEX_SHADER,
    fragmentShader: RETINA_WALL_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 3. Highlighted Segmented 3D RPE Surface (Photo 2 — OPAQUE Hero Centerpiece)
// =============================================================================

const SEGMENTED_RPE_VERTEX_SHADER = /* glsl */ `
  attribute float aDrusenHeight;
  attribute float aTerraceStep;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;
    vDrusenHeight = aDrusenHeight;
    vTerraceStep = aTerraceStep;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * normal);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SEGMENTED_RPE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vDrusenHeight;
  varying float vTerraceStep;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    // Compute screen-space derivatives BEFORE any non-uniform discard (Metal / ANGLE NaN safety)
    float tCoord = vTerraceStep * 28.0;
    float tFw = clamp(fwidth(tCoord), 0.0005, 10.0);
    float tMajor = vTerraceStep * 7.0;
    float tMajorFw = clamp(fwidth(tMajor), 0.0005, 10.0);

    ${SHARED_MORPH_EVAL_GLSL}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    float h = clamp(vDrusenHeight, 0.0, 1.0);
    float slope = 1.0 - clamp(abs(N.y), 0.0, 1.0);

    // Darker royal-purple segmented RPE palette (high contrast, zero pale/white blowout)
    vec3 valleyIndigo = vec3(0.04706, 0.02353, 0.14510);    // #0C0625
    vec3 deepPurple = vec3(0.14510, 0.06667, 0.39608);      // #251165
    vec3 royalAmethyst = vec3(0.28627, 0.14510, 0.66667);   // #4925AA
    vec3 vividIris = vec3(0.45490, 0.27843, 0.85490);       // #7447DA
    vec3 terraceAccent = vec3(0.65882, 0.54118, 0.96078);   // #A88AF5
    vec3 scanLavender = vec3(0.76863, 0.70980, 0.99216);    // #C4B5FD

    // Base hypsometric elevation ramp — rich saturated dark purple from valleys to tallest peaks
    vec3 albedo = mix(valleyIndigo, deepPurple, smoothstep(0.02, 0.32, h));
    albedo = mix(albedo, royalAmethyst, smoothstep(0.26, 0.68, h));
    albedo = mix(albedo, vividIris, smoothstep(0.60, 0.98, h));

    // Rich amethyst radiance defining steep drusen cone flanks
    albedo = mix(albedo, vividIris, slope * 0.32 * smoothstep(0.08, 0.55, h));

    // Subtle horizontal tomographic voxel-terrace contour striations via precomputed fwidth
    float tDist = abs(fract(tCoord - 0.5) - 0.5) / tFw;
    float terraceLine = 1.0 - smoothstep(0.0, 1.25, tDist);

    float tMajorDist = abs(fract(tMajor - 0.5) - 0.5) / tMajorFw;
    float terraceMajor = 1.0 - smoothstep(0.0, 1.35, tMajorDist);

    float stepPhase = fract(tCoord);
    float stepBevel = (smoothstep(0.0, 0.14, stepPhase) - smoothstep(0.86, 1.0, stepPhase)) * 0.06;

    // Crisp studio directional key, fill, and rim carving every narrow drusen cone & ridge
    vec3 keyDir = safeNormalize(vec3(-0.42, 0.80, 0.56));
    vec3 fillDir = safeNormalize(vec3(0.72, 0.38, -0.52));
    vec3 rimDir = safeNormalize(vec3(0.18, 0.35, -0.92));

    float ndotlKey = max(dot(N, keyDir), 0.0);
    float ndotlFill = max(dot(N, fillDir), 0.0);
    float ndotlRim = max(dot(N, rimDir), 0.0);

    vec3 Hkey = safeNormalize(keyDir + V);
    float kh = max(dot(N, Hkey), 0.0);
    float kh2 = kh * kh;
    float kh4 = kh2 * kh2;
    float kh8 = kh4 * kh4;
    float specKey = kh8 * kh4 * 0.72 + kh4 * 0.24;

    vec3 Hfill = safeNormalize(fillDir + V);
    float fh = max(dot(N, Hfill), 0.0);
    float fh2 = fh * fh;
    float specFill = fh2 * fh2 * fh2 * 0.22;

    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f * sqrt(max(f, 0.0001));

    // Grounded lighting keeping deep royal-purple valleys and peaks distinctly legible
    float diffuseMix = 0.42 + 0.58 * ndotlKey + 0.22 * ndotlFill;
    vec3 color = albedo * (diffuseMix + stepBevel);

    // Subtle internal purple glow on drusen slopes (no white washout)
    float crownBreath = 0.03 * sin(uTime * 1.65 - h * 5.2) * smoothstep(0.35, 0.95, h);
    float boost = 1.0 + uHighlightBoost * 0.16;
    color += mix(deepPurple, vividIris, h) * (smoothstep(0.20, 1.0, h) * 0.22 + crownBreath) * boost;

    // Restrained violet-lavender specular glints defining cone silhouettes
    color += mix(vividIris, terraceAccent, 0.55) * specKey * 0.34 * boost;
    color += royalAmethyst * (specFill + ndotlRim * 0.26);
    color += mix(royalAmethyst, terraceAccent, 0.45) * fresnel * (0.36 + 0.20 * h);

    // Crisp violet tomographic terrace contour lines carved across slopes
    vec3 lineCol = mix(vividIris, terraceAccent, smoothstep(0.55, 1.0, h));
    color = mix(color, lineCol, terraceLine * (0.28 + 0.16 * slope));
    color = mix(color, terraceAccent, terraceMajor * 0.30);

    // Live uScanZ sweeping tomographic ridge line in electric iris-lavender (no blinding white)
    float dz = vMorphWorldPos.z - uScanZ;
    float dzCore = dz / 0.042;
    float scanCore = exp(-(dzCore * dzCore));
    float dzBand = dz / 0.15;
    float scanBand = exp(-(dzBand * dzBand));
    color += royalAmethyst * scanBand * 0.28;
    color += scanLavender * scanCore * 0.72;

    // Subtle UV border definition matching sliced slab footprint
    float uvEdge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float rimLine = 1.0 - smoothstep(0.0, 0.008, uvEdge);
    color += terraceAccent * rimLine * 0.28;

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color *= 1.0 - morphCliffFactor * 0.45;
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.1)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function createSegmentedRpeMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uHighlightBoost: { value: 0 },
    },
    vertexShader: SEGMENTED_RPE_VERTEX_SHADER,
    fragmentShader: SEGMENTED_RPE_FRAGMENT_SHADER,
    transparent: false,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 4. Segmented RPE Front Cross-Section Thickness Lip (Photo 2)
// =============================================================================

const SEGMENTED_RPE_LIP_VERTEX_SHADER = /* glsl */ `
  attribute float aLipFace;
  attribute float aLipDepth;

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;
    vLipFace = aLipFace;
    vLipDepth = aLipDepth;

    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * normal);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SEGMENTED_RPE_LIP_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform float uHighlightBoost;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying float vLipFace;
  varying float vLipDepth;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    ${SHARED_MORPH_EVAL_GLSL}

    vec3 N = safeNormalize(vNormalWorld);
    if (!gl_FrontFacing) N = -N;
    vec3 V = safeNormalize(vViewDir);

    float d = clamp(vLipDepth, 0.0, 1.0);

    // Rich glowing royal-amethyst thickness band (#3A1C96 -> #663EDB -> #9370F5)
    vec3 deepAmethyst = vec3(0.22745, 0.10980, 0.58824);   // #3A1C96
    vec3 royalIris = vec3(0.40000, 0.24314, 0.85882);      // #663EDB
    vec3 luminousTop = vec3(0.57647, 0.43922, 0.96078);    // #9370F5
    vec3 softViolet = vec3(0.76863, 0.70980, 0.99216);     // #C4B5FD

    vec3 baseCol = mix(deepAmethyst, royalIris, smoothstep(0.05, 0.58, d));
    baseCol = mix(baseCol, luminousTop, smoothstep(0.55, 0.96, d));

    // Crisp top & bottom bevel catchlights
    float topBevel = smoothstep(0.82, 0.99, d);
    float botBevel = 1.0 - smoothstep(0.01, 0.16, d);
    baseCol = mix(baseCol, softViolet, topBevel * 0.52);
    baseCol += deepAmethyst * botBevel * 0.28;

    // Gentle vertical voxel tick cadence matching the segmented surface
    float tick = sin(vUv.x * 180.0) * 0.025 + 1.0;

    // Subtle directional lighting & grazing Fresnel
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float f = 1.0 - ndotv;
    float fresnel = f * f;

    // Brighter brilliance on the +Z front lip
    float faceBoost = vLipFace < 0.5 ? 1.12 : 0.80;
    float breathe = 1.0 + 0.04 * sin(uTime * 1.8) + uHighlightBoost * 0.24;

    vec3 color = baseCol * tick * faceBoost * breathe;
    color += softViolet * fresnel * 0.16 * faceBoost;

    // Live uScanZ pulse traveling along side lips as the laser beam glides past
    float dz = (vMorphWorldPos.z - uScanZ) / 0.075;
    float scanPulse = exp(-(dz * dz));
    color += softViolet * scanPulse * 0.58;

    // Fracture cliff & dual-band stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color *= 1.0 - morphCliffFactor * 0.42;
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 3.0)
        + uMorphEdgeColor * (morphCrackFactor * 1.15);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function createSegmentedRpeLipMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uHighlightBoost: { value: 0 },
    },
    vertexShader: SEGMENTED_RPE_LIP_VERTEX_SHADER,
    fragmentShader: SEGMENTED_RPE_LIP_FRAGMENT_SHADER,
    transparent: false,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 5. Internal Contoured OCT Slice Planes
// =============================================================================

const CONTOURED_SLICE_VERTEX_SHADER = /* glsl */ `
  attribute float aSliceAlpha;
  attribute float aSliceZ;
  attribute float aIsSparse;

  varying vec2 vUv;
  varying float vSliceAlpha;
  varying float vSliceZ;
  varying float vIsSparse;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    vUv = uv;
    vSliceAlpha = aSliceAlpha;
    vSliceZ = aSliceZ;
    vIsSparse = aIsSparse;

    vec4 localPos = vec4(position, 1.0);
    vec3 localN = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localN = mat3(instanceMatrix) * localN;
    #endif

    vec4 worldPos = modelMatrix * localPos;
    vMorphWorldPos = worldPos.xyz;

    vNormalWorld = safeNormalize(mat3(modelMatrix) * localN);
    vViewDir = safeNormalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const CONTOURED_SLICE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uOctMap;
  uniform float uTime;
  uniform float uScanZ;
  uniform float uGlobalOpacity;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying float vSliceAlpha;
  varying float vSliceZ;
  varying float vIsSparse;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vMorphWorldPos;

  ${SAFE_NORMALIZE_GLSL}

  void main() {
    float baseAlpha = vSliceAlpha * uGlobalOpacity;
    if (baseAlpha <= 0.003) discard;
    ${SHARED_MORPH_EVAL_GLSL}

    bool isSparse = vIsSparse > 0.5;
    vec4 tex = texture2D(uOctMap, vUv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float scanBand = smoothstep(0.03, 0.36, luma);

    // Live laser interrogation flash when abs(vSliceZ - uScanZ) < 0.18
    float scanProx = 1.0 - smoothstep(0.0, 0.18, abs(vSliceZ - uScanZ));
    float scanFlash = scanProx * scanProx;

    vec3 N = safeNormalize(vNormalWorld);
    vec3 V = safeNormalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float g = 1.0 - ndotv;
    float grazing = g * g;

    vec3 indigo = vec3(0.05490, 0.05882, 0.12157);   // #0E0F1F
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176); // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);     // #9B87F5
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);    // #ECEAF4

    // Crisp architectural cool-mist / iris B-scan bands with subtle sparse anchor highlight
    float anchorBoost = isSparse ? 1.28 : 0.92;
    vec3 mapped = mix(tex.rgb * 1.15, mix(iris, pearl, smoothstep(0.22, 0.86, luma)), 0.36);
    vec3 color = mix(indigo, amethyst * 0.72, grazing * 0.45);
    color = mix(color, mapped * anchorBoost, scanBand);

    // Crisp top/bottom contour hairlines and vertical edges on every slice
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float borderX = 1.0 - smoothstep(0.002, 0.008, edgeX);
    float borderY = 1.0 - smoothstep(0.004, 0.015, edgeY);
    float border = max(borderX, borderY * 1.15);
    vec3 borderCol = mix(isSparse ? iris : amethyst, pearl, clamp(scanFlash * 0.95 + (isSparse ? 0.28 : 0.0), 0.0, 1.0));
    color += borderCol * border * (isSparse ? 0.58 : 0.34 + scanFlash * 0.85);

    // Vivid Cool Mist Pearl + Electric Iris flash right on the scanned slice
    float pulse = 0.94 + 0.06 * sin(uTime * 2.2 + vSliceZ * 3.0);
    color += mix(iris, pearl, 0.65) * scanFlash * (scanBand * 0.72 + 0.16) * pulse;
    if (!gl_FrontFacing) color *= 0.76;

    float alpha = clamp(
      0.018 + scanBand * (isSparse ? 0.24 : 0.17) + scanFlash * 0.28 + border * (isSparse ? 0.32 : 0.18 + scanFlash * 0.42),
      0.0,
      0.86
    ) * baseAlpha * (gl_FrontFacing ? 1.0 : 0.85);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.8)
        + uMorphEdgeColor * (morphCrackFactor * 1.05);
      alpha = clamp(alpha + (morphCliffFactor * 0.5 + morphCrackFactor * 0.2) * uGlobalOpacity, 0.0, 0.96);
    }

    gl_FragColor = vec4(color, alpha);
  }
`;

export function createContouredSliceMaterial(
  octTexture: THREE.Texture,
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uOctMap: { value: octTexture },
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uGlobalOpacity: { value: 1 },
    },
    vertexShader: CONTOURED_SLICE_VERTEX_SHADER,
    fragmentShader: CONTOURED_SLICE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 6. Curved Optical Laser Scan Plane (Additive Blending)
// =============================================================================

const CURVED_LASER_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const CURVED_LASER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vMorphWorldPos;

  void main() {
    if (uOpacity <= 0.002) discard;
    ${SHARED_MORPH_EVAL_GLSL}

    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 softViolet = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    // Distance to perimeter conforming to the curved retina cross-section UV
    float edgeX = min(vUv.x, 1.0 - vUv.x);
    float edgeY = min(vUv.y, 1.0 - vUv.y);
    float edgeDist = min(edgeX, edgeY);

    // Razor laser contour + soft optical halo
    float coreX = 1.0 - smoothstep(0.0, 0.0055, edgeX);
    float coreY = 1.0 - smoothstep(0.0, 0.011, edgeY);
    float contourCore = max(coreX, coreY);

    float haloX = 1.0 - smoothstep(0.0, 0.024, edgeX);
    float haloY = 1.0 - smoothstep(0.0, 0.042, edgeY);
    float contourHalo = max(haloX, haloY) * 0.45;

    // Gentle vertical optical scan wave + Vernier ticks along top/bottom laser frame
    float sweep = sin(vUv.x * 16.0 - uTime * 2.1) * 0.5 + 0.5;
    float scanLine = 0.5 + 0.5 * sin(vUv.y * 96.0 + uTime * 3.4);
    float centerBeam = exp(-((vUv.y - 0.52) * (vUv.y - 0.52)) / 0.09);
    float vernierTicks = smoothstep(0.84, 0.96, abs(sin(vUv.x * 48.0))) * (1.0 - smoothstep(0.0, 0.045, edgeY));

    // Soft optical sheet capped at alpha <= 0.16
    float sheetAlpha = min(0.04 + 0.055 * centerBeam + 0.032 * sweep * scanLine + 0.028 * (1.0 - smoothstep(0.0, 0.18, edgeDist)), 0.16);

    vec3 contourColor = mix(softViolet, pearl, clamp(contourCore * 0.88 + coreY * 0.25 + vernierTicks * 0.5, 0.0, 1.0));
    vec3 sheetColor = mix(iris, softViolet, 0.35 + 0.35 * centerBeam);

    float shimmer = 0.90 + 0.10 * sin(uTime * 3.6 + vUv.x * 12.0);
    vec3 color = sheetColor * sheetAlpha + contourColor * (contourCore * 1.15 + vernierTicks * 0.55 + contourHalo * 0.52) * shimmer;
    float alpha = clamp(sheetAlpha + contourCore * 0.92 + vernierTicks * 0.45 + contourHalo * 0.42, 0.0, 1.0);

    // Morph dissolve fracture cliff & stress-crack glow
    if (morphCliffFactor > 0.001 || morphCrackFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.2)
        + uMorphEdgeColor * (morphCrackFactor * 0.85);
      alpha = clamp(alpha + morphCliffFactor * 0.45, 0.0, 1.0);
    }

    gl_FragColor = vec4(color, alpha * uOpacity);
  }
`;

export function createCurvedLaserMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: CURVED_LASER_VERTEX_SHADER,
    fragmentShader: CURVED_LASER_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

// =============================================================================
// 7. Recessed Coordinate Reference Grid Floor (with live uScanZ sweep line)
// =============================================================================

const COORD_GRID_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vMorphWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const COORD_GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform float uOpacity;
  ${SHARED_MORPH_UNIFORMS_GLSL}

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vMorphWorldPos;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Precompute screen-space derivatives BEFORE any non-uniform discard
    vec2 gridUv = vUv * vec2(12.0, 8.0);
    vec2 gFw = clamp(fwidth(gridUv), vec2(0.0005), vec2(4.0));
    vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / gFw;
    float minorGrid = 1.0 - min(gridDist.x, gridDist.y);
    minorGrid = clamp(minorGrid, 0.0, 1.0);

    vec2 majorUv = vUv * vec2(4.0, 2.0);
    vec2 mFw = clamp(fwidth(majorUv), vec2(0.0005), vec2(4.0));
    vec2 majorDist = abs(fract(majorUv - 0.5) - 0.5) / mFw;
    float majorGrid = 1.0 - min(majorDist.x, majorDist.y);
    majorGrid = clamp(majorGrid, 0.0, 1.0);

    ${SHARED_MORPH_EVAL_GLSL}

    // Soft elliptical fade around the perimeter of the coordinate slab
    vec2 centered = (vUv - 0.5) * 2.0;
    float edgeFade = 1.0 - smoothstep(0.62, 1.0, max(abs(centered.x), abs(centered.y)));
    float centerAxisX = 1.0 - smoothstep(0.0, 0.012, abs(centered.y));
    float centerAxisZ = 1.0 - smoothstep(0.0, 0.010, abs(centered.x));
    float mainAxis = max(centerAxisX, centerAxisZ);

    // Live sweeping scan beam tracking uScanZ across the coordinate floor
    float dz = abs(vLocalPos.y - (-uScanZ));
    float scanLine = 1.0 - smoothstep(0.0, 0.06, dz);
    float scanGlow = 1.0 - smoothstep(0.0, 0.28, dz);

    vec3 deepIndigo = vec3(0.06, 0.05, 0.14);
    vec3 amethyst = vec3(0.43137, 0.33725, 0.81176); // #6E56CF
    vec3 iris = vec3(0.60784, 0.52941, 0.96078);     // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD

    vec3 color = deepIndigo * 0.25;
    color += amethyst * (minorGrid * 0.32 + majorGrid * 0.55);
    color += iris * mainAxis * 0.62;
    color += mix(iris, violetGlow, scanLine) * (scanLine * 0.95 + scanGlow * 0.24);

    float alpha = clamp(
      minorGrid * 0.18 + majorGrid * 0.32 + mainAxis * 0.36 + scanLine * 0.65 + scanGlow * 0.12,
      0.0,
      0.85
    ) * edgeFade * uOpacity;

    if (morphCliffFactor > 0.001) {
      color += mix(uMorphEdgeColor, uMorphCoreColor, morphCliffFactor * morphCliffFactor) * (morphCliffFactor * 2.2);
      alpha = clamp(alpha + morphCliffFactor * 0.35 * edgeFade, 0.0, 0.92);
    }

    gl_FragColor = vec4(color, alpha);
  }
`;

export function createCoordGridMaterial(
  dissolveUniforms: MorphDissolveUniforms,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...buildMorphUniformBindings(dissolveUniforms),
      uTime: { value: 0 },
      uScanZ: { value: 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: COORD_GRID_VERTEX_SHADER,
    fragmentShader: COORD_GRID_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}
