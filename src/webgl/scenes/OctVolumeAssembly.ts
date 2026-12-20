import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import { SIMPLEX_3D_GLSL, CURL_NOISE_GLSL } from '../shaders/noise';
import { createMorphDissolveUniforms, applyMorphDissolve } from '../shaders/morphDissolve';
import {
  MORPH_BRIDGES,
  clamp01,
  smoothstep,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
} from '../shaders/morphField';
import {
  RETINA_DIMS,
  DRUSEN_CLUSTERS,
  evaluateRetinalStrataInto,
  type RetinalStrata,
} from './oct/retinaMath';
import {
  createRetinaTopSurfaceGeometry,
  createRetinaCutawayWallsGeometry,
} from './oct/retinaShellGeometry';
import {
  createSegmentedRpeTopGeometry,
  createSegmentedRpeSkirtGeometry,
} from './oct/rpeSegmentedMesh';
import {
  createRetinaTopMaterial,
  createRetinaWallMaterial,
  createSegmentedRpeMaterial,
  createSegmentedRpeLipMaterial,
  createCoordGridMaterial,
} from './oct/retinaShaders';
import { createInternalRetinaSlices } from './oct/internalSlices';

const ENTRY_BRIDGE = MORPH_BRIDGES[1]; // 0.345 -> 0.400 (modeB = 2 radial in)
const EXIT_BRIDGE = MORPH_BRIDGES[2];  // 0.470 -> 0.525 (modeA = 1 radial out)

const VISIBLE_MIN_P = 0.340;
const VISIBLE_MAX_P = 0.530;

const RECONSTRUCT_START_P = 0.372;
const RECONSTRUCT_END_P = 0.412;
const SHELL_OPACITY_START_P = 0.370;
const SHELL_OPACITY_END_P = 0.406;
const RPE_REVEAL_START_P = 0.395;
const RPE_REVEAL_END_P = 0.435;

const SCAN_SPEED = 0.52;
const SCAN_Z_AMPLITUDE = 1.24; // Strictly inside [-HALF_DEPTH + 0.13, +HALF_DEPTH - 0.13]

const RIG_HALF_X = RETINA_DIMS.HALF_WIDTH + 0.10;
const RIG_HALF_Z = RETINA_DIMS.HALF_DEPTH + 0.10;
const RIG_Y_MIN = -0.78;
const RIG_Y_MAX = 1.12;
const AXIS_BASE_OPACITY = 0.48;
const APEX_STEM_COUNT = 8;

const MOTE_COUNT = 160;

function deterministicRand(seed: number): number {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Machined corner L-bracket for the 3D clinical coordinate frame (8 instanced corners).
 */
function createCornerBracketGeometry(): THREE.ExtrudeGeometry {
  const arm = 0.22;
  const thick = 0.016;
  const chamfer = 0.018;

  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(arm, 0);
  shape.lineTo(arm, -thick);
  shape.lineTo(thick, -thick);
  shape.lineTo(thick, -arm);
  shape.lineTo(0, -arm);
  shape.lineTo(0, -chamfer);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0025,
    bevelSegments: 2,
  });
  geometry.translate(0, 0, -0.008);
  return geometry;
}

/**
 * Full graduated 3D XYZ coordinate axes & caliper ticks framing the curved OCT retina.
 */
function createCoordinateAxesGeometry(): THREE.BufferGeometry {
  const hx = RIG_HALF_X;
  const hz = RIG_HALF_Z;
  const y0 = RIG_Y_MIN;
  const y1 = RIG_Y_MAX;
  const tick = 0.065;
  const cornerArm = 0.22;
  const p: number[] = [];

  // Bottom rectangle perimeter (X front/back + Z left/right)
  p.push(-hx, y0, hz, hx, y0, hz);
  p.push(-hx, y0, -hz, hx, y0, -hz);
  p.push(-hx, y0, -hz, -hx, y0, hz);
  p.push(hx, y0, -hz, hx, y0, hz);

  // Y elevation axis verticals at back-left (-X,-Z) & front-right (+X,+Z)
  p.push(-hx, y0, -hz, -hx, y1, -hz);
  p.push(hx, y0, hz, hx, y1, hz);

  // Graduated X-axis micron ticks every 0.4 units along front (+Z) and back (-Z)
  for (let x = -2.0; x <= 2.001; x += 0.4) {
    const t = Math.abs(x) < 0.01 || Math.abs(Math.abs(x) - 2.0) < 0.01 ? tick * 1.45 : tick;
    p.push(x, y0, hz, x, y0 + t, hz);
    p.push(x, y0, hz, x, y0, hz + t * 0.65);
    p.push(x, y0, -hz, x, y0 + t * 0.8, -hz);
  }

  // Graduated Z-axis depth ticks along left (-X) and right (+X)
  for (let z = -1.2; z <= 1.201; z += 0.4) {
    const t = Math.abs(z) < 0.01 ? tick * 1.4 : tick;
    p.push(-hx, y0, z, -hx, y0 + t, z);
    p.push(-hx, y0, z, -hx - t * 0.65, y0, z);
    p.push(hx, y0, z, hx, y0 + t, z);
  }

  // Graduated Y-axis elevation ticks on both vertical axes
  for (let y = y0 + 0.3; y <= y1 + 0.001; y += 0.3) {
    p.push(-hx, y, -hz, -hx + tick, y, -hz);
    p.push(-hx, y, -hz, -hx, y, -hz + tick);
    p.push(hx, y, hz, hx - tick, y, hz);
    p.push(hx, y, hz, hx, y, hz - tick);
  }

  // Subtle 8-corner caliper wireframes
  const signs = [-1, 1];
  for (const sx of signs) {
    for (const sz of signs) {
      const cx = sx * hx;
      const cz = sz * hz;
      p.push(cx, y1, cz, cx - sx * cornerArm, y1, cz);
      p.push(cx, y1, cz, cx, y1, cz - sz * cornerArm);
      p.push(cx, y1, cz, cx, y1 - cornerArm * 0.85, cz);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * Merged plumb hairline (y in [0,1]) + tiny octagonal target ring at y = 1
 * for the 8 tallest drusen biomarker apex markers.
 */
function createApexStemMergedGeometry(): THREE.BufferGeometry {
  const stemRaw = new THREE.CylinderGeometry(0.0055, 0.0055, 1.0, 6, 1);
  stemRaw.translate(0, 0.5, 0);
  const stemGeo = stemRaw.index ? stemRaw.toNonIndexed() : stemRaw.clone();
  stemRaw.dispose();

  const ringRaw = new THREE.TorusGeometry(0.042, 0.0085, 4, 8);
  ringRaw.rotateX(-Math.PI / 2);
  ringRaw.translate(0, 1.0, 0);
  const ringGeo = ringRaw.index ? ringRaw.toNonIndexed() : ringRaw.clone();
  ringRaw.dispose();

  const merged = mergeGeometries([stemGeo, ringGeo], false);
  stemGeo.dispose();
  ringGeo.dispose();
  if (!merged) {
    throw new Error('OctVolumeAssembly: failed to merge apex stem geometry');
  }
  return merged;
}

const MOTE_VERTEX_SHADER = /* glsl */ `
  ${SIMPLEX_3D_GLSL}
  ${CURL_NOISE_GLSL}
  attribute float aSeed;
  attribute float aScale;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uDisperse;
  uniform float uExitSpread;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;
    float phase = aSeed * 6.2831853;
    pos.x += sin(uTime * 0.30 + phase) * 0.07;
    pos.y += cos(uTime * 0.25 + phase * 1.37) * 0.045;
    pos.z += sin(uTime * 0.22 + phase * 0.81) * 0.07;

    // Gentle radial coalescence on Bridge 1 entry
    vec3 cloudOffset = vec3(
      sin(phase * 3.1) * 1.4,
      cos(phase * 2.3) * 0.95,
      sin(phase * 4.7) * 1.2
    );
    pos += cloudOffset * uDisperse;

    // Subtle outward curl drift on Bridge 2 exit
    vec3 exitDrift = curlNoise(pos * 0.58 + vec3(uTime * 0.20)) * (0.45 + aSeed * 0.35);
    float rLen = length(pos);
    vec3 radialDir = rLen > 0.0001 ? pos / rLen : vec3(0.0, 1.0, 0.0);
    pos += (radialDir * 0.8 + exitDrift) * uExitSpread;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = clamp(aScale * (26.0 / max(-mvPosition.z, 1.0)), 1.0, 3.8);
    vAlpha = 0.62 + 0.38 * sin(uTime * 1.35 + phase * 2.1);
  }
`;

const MOTE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uParticleMap;
  uniform float uOpacity;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uParticleMap, gl_PointCoord);
    float alpha = tex.a * vAlpha * uOpacity * 0.14;

    vec3 iris = vec3(0.60784, 0.52941, 0.96078);       // #9B87F5
    vec3 violetGlow = vec3(0.76863, 0.70980, 0.99216); // #C4B5FD
    vec3 pearl = vec3(0.92549, 0.91765, 0.95686);      // #ECEAF4

    vec3 color = mix(iris, violetGlow, smoothstep(0.0, 0.55, vColorMix));
    color = mix(color, pearl, smoothstep(0.55, 1.0, vColorMix));

    gl_FragColor = vec4(color * tex.rgb, alpha);
  }
`;

function createVitreousMotesGeometry(): THREE.BufferGeometry {
  const positions = new Float32Array(MOTE_COUNT * 3);
  const seeds = new Float32Array(MOTE_COUNT);
  const scales = new Float32Array(MOTE_COUNT);
  const colorMix = new Float32Array(MOTE_COUNT);

  const strata: RetinalStrata = {
    bottomY: 0,
    bruchY: 0,
    rpeY: 0,
    ezY: 0,
    onlY: 0,
    topY: 0,
    drusenAmp: 0,
  };

  const clusterCount = DRUSEN_CLUSTERS.length;

  for (let i = 0; i < MOTE_COUNT; i++) {
    const r0 = deterministicRand(i * 4.13 + 1.7);
    const r1 = deterministicRand(i * 7.31 + 2.9);
    const r2 = deterministicRand(i * 11.47 + 5.3);
    const r3 = deterministicRand(i * 13.89 + 8.1);

    let x: number;
    let z: number;

    // Gently bias half the ambient vitreous motes above real drusen clusters
    if (i < MOTE_COUNT * 0.5 && clusterCount > 0) {
      const cluster = DRUSEN_CLUSTERS[i % clusterCount];
      x = cluster.x + (r0 - 0.5) * 0.95;
      z = cluster.z + (r1 - 0.5) * 0.78;
    } else {
      x = (r0 - 0.5) * (RETINA_DIMS.WIDTH * 1.12);
      z = (r1 - 0.5) * (RETINA_DIMS.DEPTH * 1.18);
    }

    evaluateRetinalStrataInto(x, z, strata);
    const y = strata.topY + 0.14 + r2 * 1.05;

    const p3 = i * 3;
    positions[p3] = x;
    positions[p3 + 1] = y;
    positions[p3 + 2] = z;

    seeds[i] = r0 * 0.63 + r2 * 0.37;
    scales[i] = 0.75 + r3 * 1.35;
    colorMix[i] = r1 * 0.55 + r3 * 0.45;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function createOctVolumeAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'OctVolumeAssembly';
  // Kept visible initially so startup renderer.compile() pre-warms every shader program
  group.visible = true;

  const volumeRoot = new THREE.Group();
  volumeRoot.name = 'OctVolumeRoot';
  group.add(volumeRoot);

  // Shared world-space morph dissolve uniforms locked to TransitionBridgeAssembly
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: ENTRY_BRIDGE.modeB, // 2 radial in
    span: 2.65,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    direction: -1.0,
  });

  // 1. Opaque segmented RPE hero surface (renderOrder = 1)
  const rpeTopGeo = createSegmentedRpeTopGeometry(128, 88);
  const rpeTopMat = createSegmentedRpeMaterial(dissolveUniforms);
  const rpeTopMesh = new THREE.Mesh(rpeTopGeo, rpeTopMat);
  rpeTopMesh.name = 'oct_rpe_top_surface';
  rpeTopMesh.renderOrder = 1;
  rpeTopMesh.userData.morphSampleWeight = 3.8;
  volumeRoot.add(rpeTopMesh);

  // 2. Opaque signature bright-purple front & side cross-section thickness lip (renderOrder = 1)
  const rpeSkirtGeo = createSegmentedRpeSkirtGeometry(128, 88);
  const rpeLipMat = createSegmentedRpeLipMaterial(dissolveUniforms);
  const rpeSkirtMesh = new THREE.Mesh(rpeSkirtGeo, rpeLipMat);
  rpeSkirtMesh.name = 'oct_rpe_thickness_skirt';
  rpeSkirtMesh.renderOrder = 1;
  rpeSkirtMesh.userData.morphSampleWeight = 2.4;
  volumeRoot.add(rpeSkirtMesh);

  // 3. Contoured ResUNet B-scan slices (renderOrder = 2) + curved laser sheet (renderOrder = 5)
  const internalSlices = createInternalRetinaSlices(textures.octSlice, dissolveUniforms);
  volumeRoot.add(internalSlices.group);

  // 4. Translucent histological B-scan cutaway walls (renderOrder = 3)
  const retinaWallsGeo = createRetinaCutawayWallsGeometry(112, 72, 28);
  const retinaWallMat = createRetinaWallMaterial(dissolveUniforms);
  const retinaWallsMesh = new THREE.Mesh(retinaWallsGeo, retinaWallMat);
  retinaWallsMesh.name = 'oct_retina_cutaway_walls';
  retinaWallsMesh.renderOrder = 3;
  retinaWallsMesh.userData.morphSampleWeight = 1.8;
  volumeRoot.add(retinaWallsMesh);

  // 5. Translucent curved concave ILM top surface (renderOrder = 4)
  const retinaTopGeo = createRetinaTopSurfaceGeometry(112, 72);
  const retinaTopMat = createRetinaTopMaterial(dissolveUniforms);
  const retinaTopMesh = new THREE.Mesh(retinaTopGeo, retinaTopMat);
  retinaTopMesh.name = 'oct_retina_top_ilm';
  retinaTopMesh.renderOrder = 4;
  retinaTopMesh.userData.morphSampleWeight = 2.0;
  volumeRoot.add(retinaTopMesh);

  // 6a. Recessed Coordinate Reference Grid Plane (y = RIG_Y_MIN) with live uScanZ sweep
  const coordGridGeo = new THREE.PlaneGeometry(RETINA_DIMS.WIDTH + 0.36, RETINA_DIMS.DEPTH + 0.36, 1, 1);
  const coordGridMat = createCoordGridMaterial(dissolveUniforms);
  const coordGridMesh = new THREE.Mesh(coordGridGeo, coordGridMat);
  coordGridMesh.name = 'oct_coordinate_floor_grid';
  coordGridMesh.rotation.x = -Math.PI / 2;
  coordGridMesh.position.y = RIG_Y_MIN;
  coordGridMesh.renderOrder = 0;
  coordGridMesh.userData.skipMorphSample = true;
  coordGridMesh.userData.skipSurfaceSample = true;
  volumeRoot.add(coordGridMesh);

  // 6b. 8 Machined Corner L-Brackets framing the 3D coordinate rig
  const bracketGeo = createCornerBracketGeometry();
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0x2e2a48,
    metalness: 0.90,
    roughness: 0.28,
    envMapIntensity: 1.5,
  });
  applyMorphDissolve(bracketMat, dissolveUniforms);
  const bracketMesh = new THREE.InstancedMesh(bracketGeo, bracketMat, 8);
  bracketMesh.name = 'oct_coord_corner_brackets';
  bracketMesh.renderOrder = 1;
  bracketMesh.userData.morphSampleWeight = 1.6;
  {
    const dummy = new THREE.Object3D();
    const signs = [-1, 1];
    let idx = 0;
    for (const sx of signs) {
      for (const sy of signs) {
        for (const sz of signs) {
          dummy.position.set(sx * RIG_HALF_X, sy < 0 ? RIG_Y_MIN : RIG_Y_MAX, sz * RIG_HALF_Z);
          dummy.scale.set(-sx, -sy, 1);
          dummy.rotation.set(0, sz > 0 ? 0 : Math.PI, 0);
          dummy.updateMatrix();
          bracketMesh.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }
    bracketMesh.instanceMatrix.needsUpdate = true;
  }
  volumeRoot.add(bracketMesh);

  // 6c. Graduated 3D XYZ Coordinate Axes & Caliper Ticks
  const axesGeo = createCoordinateAxesGeometry();
  const axesMat = new THREE.LineBasicMaterial({
    color: 0x8672eb,
    opacity: AXIS_BASE_OPACITY,
    transparent: true,
    depthWrite: false,
  });
  const axesLines = new THREE.LineSegments(axesGeo, axesMat);
  axesLines.name = 'oct_coordinate_axes';
  axesLines.renderOrder = 2;
  axesLines.userData.skipMorphSample = true;
  axesLines.userData.skipSurfaceSample = true;
  volumeRoot.add(axesLines);

  // 6d. 8 Prominent Drusen Biomarker Apex Stems (top 8 DRUSEN_CLUSTERS pulsing as uScanZ passes)
  const apexClusters = [...DRUSEN_CLUSTERS]
    .sort((a, b) => b.amp - a.amp)
    .slice(0, APEX_STEM_COUNT);
  const apexGeo = createApexStemMergedGeometry();
  const apexMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const apexMesh = new THREE.InstancedMesh(apexGeo, apexMat, apexClusters.length);
  apexMesh.name = 'oct_drusen_apex_stems';
  apexMesh.renderOrder = 2;
  apexMesh.userData.skipMorphSample = true;
  apexMesh.userData.skipSurfaceSample = true;
  const apexColorBase = new THREE.Color('#7447DA');
  const apexColorPulse = new THREE.Color('#ECEAF4');
  const apexColorScratch = new THREE.Color();
  const apexStrataScratch: RetinalStrata = {
    bottomY: 0,
    bruchY: 0,
    rpeY: 0,
    ezY: 0,
    onlY: 0,
    topY: 0,
    drusenAmp: 0,
  };
  {
    const dummy = new THREE.Object3D();
    for (let i = 0; i < apexClusters.length; i++) {
      const c = apexClusters[i];
      evaluateRetinalStrataInto(c.x, c.z, apexStrataScratch);
      const h = Math.max(0.08, apexStrataScratch.rpeY + 0.09 - apexStrataScratch.bruchY);
      dummy.position.set(c.x, apexStrataScratch.bruchY, c.z);
      dummy.scale.set(1, h, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      apexMesh.setMatrixAt(i, dummy.matrix);
      apexMesh.setColorAt(i, apexColorBase);
    }
    apexMesh.instanceMatrix.needsUpdate = true;
    if (apexMesh.instanceColor) apexMesh.instanceColor.needsUpdate = true;
  }
  volumeRoot.add(apexMesh);

  // 7. Subtle ambient vitreous motes floating above the concave ILM surface
  const moteGeo = createVitreousMotesGeometry();
  const moteMat = new THREE.ShaderMaterial({
    uniforms: {
      uParticleMap: { value: textures.particle },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uDisperse: { value: 0 },
      uExitSpread: { value: 0 },
    },
    vertexShader: MOTE_VERTEX_SHADER,
    fragmentShader: MOTE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const motePoints = new THREE.Points(moteGeo, moteMat);
  motePoints.name = 'oct_vitreous_motes';
  motePoints.renderOrder = 6;
  motePoints.userData.skipMorphSample = true;
  motePoints.userData.skipSurfaceSample = true;
  volumeRoot.add(motePoints);

  // Pre-allocated scratch vector for zero-GC world-center morph sync
  const centerScratch = new THREE.Vector3();

  const entrySpan = Math.max(ENTRY_BRIDGE.pEnd - ENTRY_BRIDGE.pStart, 1e-6);
  const exitSpan = Math.max(EXIT_BRIDGE.pEnd - EXIT_BRIDGE.pStart, 1e-6);

  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const isVisible = progress >= VISIBLE_MIN_P && progress <= VISIBLE_MAX_P;
    group.visible = isVisible;
    if (!isVisible) {
      return;
    }

    // Bridge 1 entry (0.345 -> 0.400) & Bridge 2 exit (0.470 -> 0.525) morph choreography
    const entryMorphT = clamp01((progress - ENTRY_BRIDGE.pStart) / entrySpan);
    const exitMorphT = clamp01((progress - EXIT_BRIDGE.pStart) / exitSpan);

    let morphAmount: number;
    if (progress < EXIT_BRIDGE.pStart) {
      morphAmount = 1.0 - computeDissolveAmounts(entryMorphT).assembleB;
      dissolveUniforms.uMorphMode.value = ENTRY_BRIDGE.modeB;
      dissolveUniforms.uMorphDirection.value = -1.0;
    } else {
      morphAmount = computeDissolveAmounts(exitMorphT).dissolveA;
      dissolveUniforms.uMorphMode.value = EXIT_BRIDGE.modeA;
      dissolveUniforms.uMorphDirection.value = 1.0;
    }
    dissolveUniforms.uMorphAmount.value = morphAmount;

    const solidAlive = morphAmount < 0.999;

    // Framing: gentle 3/4 editorial showcase clearing bottom-left copy on desktop & fitting margins on mobile
    if (isMobile) {
      group.scale.setScalar(0.48);
      group.position.set(0, 0.34, 0);
    } else {
      group.scale.setScalar(0.84);
      group.position.set(0.42, 0.24, 0);
    }

    const tourT = smoothstep(ENTRY_BRIDGE.pEnd - 0.01, EXIT_BRIDGE.pStart + 0.01, progress);
    const parallaxDamp = computeMorphParallaxDamping(progress);
    const baseRotX = isMobile ? 0.22 : 0.12;
    const baseRotY = isMobile
      ? THREE.MathUtils.lerp(-0.18, 0.18, tourT)
      : THREE.MathUtils.lerp(-0.22, 0.24, tourT);

    volumeRoot.rotation.set(
      baseRotX - pointer.smoothY * 0.10 * parallaxDamp,
      baseRotY + pointer.smoothX * 0.16 * parallaxDamp,
      0,
    );

    // Sync world-space morph center to actual world transform during active morphs
    if (morphAmount > 0.0005 && morphAmount < 0.9995) {
      group.updateWorldMatrix(true, false);
      group.getWorldPosition(centerScratch);
      dissolveUniforms.uMorphCenter.value.copy(centerScratch);
    } else {
      dissolveUniforms.uMorphCenter.value.copy(group.position);
    }

    // Reconstruct (0.378 -> 0.418) & X-Ray Macula Reveal (0.416 -> 0.452)
    const reconstructT = smoothstep(RECONSTRUCT_START_P, RECONSTRUCT_END_P, progress);
    const shellOpacity = smoothstep(SHELL_OPACITY_START_P, SHELL_OPACITY_END_P, progress);
    const rpeReveal = smoothstep(RPE_REVEAL_START_P, RPE_REVEAL_END_P, progress);
    const highlightBoost = 0.85 + 0.45 * rpeReveal;

    // Live B-scan sweeping laser Z coordinate
    const scanZ = Math.sin(time * SCAN_SPEED) * SCAN_Z_AMPLITUDE;

    // CPU visibility gating (fracture cliff handles entry/exit dissolve cleanly)
    rpeTopMesh.visible = solidAlive;
    rpeSkirtMesh.visible = solidAlive;
    internalSlices.group.visible = solidAlive;
    const shellVisible = solidAlive && shellOpacity > 0.002;
    retinaWallsMesh.visible = shellVisible;
    retinaTopMesh.visible = shellVisible;
    coordGridMesh.visible = solidAlive;
    bracketMesh.visible = solidAlive;
    axesLines.visible = solidAlive;
    apexMesh.visible = solidAlive;

    // Update shader uniforms across all four retinal surfaces
    rpeTopMat.uniforms.uTime.value = time;
    rpeTopMat.uniforms.uScanZ.value = scanZ;
    rpeTopMat.uniforms.uHighlightBoost.value = highlightBoost;

    rpeLipMat.uniforms.uTime.value = time;
    rpeLipMat.uniforms.uScanZ.value = scanZ;
    rpeLipMat.uniforms.uHighlightBoost.value = highlightBoost;

    retinaWallMat.uniforms.uTime.value = time;
    retinaWallMat.uniforms.uScanZ.value = scanZ;
    retinaWallMat.uniforms.uRpeReveal.value = rpeReveal;
    retinaWallMat.uniforms.uOpacity.value = shellOpacity;

    retinaTopMat.uniforms.uTime.value = time;
    retinaTopMat.uniforms.uScanZ.value = scanZ;
    retinaTopMat.uniforms.uRpeReveal.value = rpeReveal;
    retinaTopMat.uniforms.uOpacity.value = shellOpacity;

    // Update contoured internal ResUNet B-scan slices + curved sweeping laser sheet + moving cursors
    internalSlices.update(reconstructT, rpeReveal, scanZ, time, isMobile);

    if (coordGridMesh.visible) {
      coordGridMat.uniforms.uTime.value = time;
      coordGridMat.uniforms.uScanZ.value = scanZ;
      coordGridMat.uniforms.uOpacity.value = (1.0 - morphAmount * 0.85) * 0.92;
    }

    if (axesLines.visible) {
      axesMat.opacity = (1.0 - morphAmount) * AXIS_BASE_OPACITY;
    }

    if (apexMesh.visible) {
      apexMat.opacity = (1.0 - morphAmount) * (0.45 + 0.40 * rpeReveal);
      for (let i = 0; i < apexClusters.length; i++) {
        const dz = Math.abs(apexClusters[i].z - scanZ);
        const pulse = Math.max(0, 1.0 - dz / 0.28);
        apexColorScratch.copy(apexColorBase).lerp(apexColorPulse, pulse * pulse);
        apexMesh.setColorAt(i, apexColorScratch);
      }
      if (apexMesh.instanceColor) apexMesh.instanceColor.needsUpdate = true;
    }

    // Whisper-soft vitreous motes tracking visibility & bridge windows
    const moteOpacity =
      (1.0 - morphAmount * 0.85) *
      smoothstep(VISIBLE_MIN_P, ENTRY_BRIDGE.pStart + 0.03, progress) *
      (1.0 - smoothstep(EXIT_BRIDGE.pEnd - 0.025, VISIBLE_MAX_P, progress));
    motePoints.visible = moteOpacity > 0.003;
    if (motePoints.visible) {
      moteMat.uniforms.uTime.value = time;
      moteMat.uniforms.uOpacity.value = moteOpacity;
      moteMat.uniforms.uDisperse.value = 1.0 - entryMorphT;
      moteMat.uniforms.uExitSpread.value = exitMorphT;
    }
  }

  function dispose(): void {
    internalSlices.dispose();

    rpeTopGeo.dispose();
    rpeTopMat.dispose();
    rpeSkirtGeo.dispose();
    rpeLipMat.dispose();

    retinaWallsGeo.dispose();
    retinaWallMat.dispose();
    retinaTopGeo.dispose();
    retinaTopMat.dispose();

    coordGridGeo.dispose();
    coordGridMat.dispose();
    bracketGeo.dispose();
    bracketMat.dispose();
    axesGeo.dispose();
    axesMat.dispose();
    apexGeo.dispose();
    apexMat.dispose();

    moteGeo.dispose();
    moteMat.dispose();
  }

  return {
    group,
    update,
    dispose,
  };
}
