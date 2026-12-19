import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  applyMorphDissolve,
  createMorphDissolveUniforms,
} from '../shaders/morphDissolve';
import {
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  MORPH_BRIDGES,
} from '../shaders/morphField';
import type {
  InteractiveGalleryAssembly,
  PointerState,
  StudioTextures,
} from '../types';

export const GALLERY_PROJECT_IDS = [
  'oct-3d-drusen',
  'energy-management-system',
  'icu-los-predictor',
  'ride-sharing-app',
  'fpga-mmx-embedded',
  'tropical-grandprix',
] as const;

const ENTER_BRIDGE = MORPH_BRIDGES[4]; // 0.730 -> 0.785 (modeB = 0, Y bottom -> top)
const EXIT_BRIDGE = MORPH_BRIDGES[5]; // 0.865 -> 0.922 (modeA = 4, Y top -> bottom)

const VISIBLE_START = ENTER_BRIDGE.pStart - 0.005; // 0.725
const VISIBLE_END = EXIT_BRIDGE.pEnd + 0.005; // 0.927

const RISE_START = ENTER_BRIDGE.pStart; // 0.730
const RISE_END = 0.775;
const UNFURL_START = 0.765;
const UNFURL_END = 0.810;

const HOVER_IN_START = 0.765;
const HOVER_IN_END = 0.790;
const HOVER_OUT_START = 0.875;
const HOVER_OUT_END = 0.895;

const CAROUSEL_RADIUS = 1.65;
const PANEL_RADIUS = 2.45;
const PANEL_WIDTH = 1.18;
const PANEL_HEIGHT = 1.82;

const BASE_EMISSIVE = 0.58;
const HOVER_EMISSIVE = 0.78;
const SIBLING_DIM_FACTOR = 0.18;
const BASE_FILLET_EMISSIVE = 0.24;
const HOVER_FILLET_EMISSIVE = 0.95;
const HOVER_LIFT_Z = 0.32;
const HOVER_FLATTEN_RATIO = 0.35;

const BACKDROP_DIM_INTENSITY = 0.32;
const COVE_EMISSIVE_BASE = 1.15;
const COLUMN_TRIM_EMISSIVE_BASE = 0.26;
const CATCHLIGHT_EMISSIVE_BASE = 0.24;
const GLASS_CORE_EMISSIVE_BASE = 0.20;
const LIGHT_ROD_EMISSIVE_BASE = 0.50;

const COVE_COLOR_OUTER = new THREE.Color('#9B87F5');
const COVE_COLOR_INNER = new THREE.Color('#C4B5FD');

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(edge1 - edge0, 1e-6));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(edge1 - edge0, 1e-6));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Bends a planar or shallow-box geometry centered at (0, 0, 0) around a vertical
 * cylinder of `radius` whose axis sits at (0, 0, -radius), keeping (0, 0, 0)
 * anchored on the front surface and normals facing outward.
 */
function bendToCylinder(geometry: THREE.BufferGeometry, radius: number): void {
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const theta = x / radius;
    const r = radius + z;
    pos.setXYZ(i, r * Math.sin(theta), y, r * Math.cos(theta) - radius);
  }
  pos.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
}

/**
 * Builds a precision-chamfered horizontal frame rail and bends it
 * concentrically to the panel curvature radius.
 */
function createBeveledHorizontalRailGeometry(
  width: number,
  height: number,
  depth: number,
  bevel: number,
  offsetY: number,
  offsetZ: number,
  radius: number,
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 14, 2, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const halfH = height * 0.5;
  const halfD = depth * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let y = pos.getY(i);
    const z = pos.getZ(i);
    if (Math.abs(z) > halfD * 0.85 && Math.abs(y) > halfH * 0.85) {
      y -= Math.sign(y) * bevel;
    }
    pos.setY(i, y + offsetY);
    pos.setZ(i, z + offsetZ);
  }

  pos.needsUpdate = true;
  bendToCylinder(geo, radius);
  return geo;
}

/**
 * Builds a precision-chamfered vertical frame stile and bends it
 * concentrically to the panel curvature radius.
 */
function createBeveledVerticalStileGeometry(
  width: number,
  height: number,
  depth: number,
  bevel: number,
  offsetX: number,
  offsetZ: number,
  radius: number,
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth, 2, 1, 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const z = pos.getZ(i);
    if (Math.abs(z) > halfD * 0.85 && Math.abs(x) > halfW * 0.85) {
      x -= Math.sign(x) * bevel;
    }
    pos.setX(i, x + offsetX);
    pos.setZ(i, z + offsetZ);
  }

  pos.needsUpdate = true;
  bendToCylinder(geo, radius);
  return geo;
}

/**
 * Creates a machined architectural clasp with extruded bevels for top/bottom panel anchors.
 */
function createBeveledClaspGeometry(
  offsetY: number,
  offsetZ: number,
  radius: number,
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const hw = 0.14;
  const hh = 0.018;
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw * 0.82, hh);
  shape.lineTo(-hw * 0.82, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.048,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 2,
  });
  geo.translate(0, offsetY, offsetZ - 0.024);
  bendToCylinder(geo, radius);
  return geo;
}

/**
 * Creates the tall central fluted obsidian shaft using a CylinderGeometry with
 * 120 radial segments, 24 height segments, and 24 crisp Doric concave flutes.
 */
function createFlutedColumnGeometry(): THREE.BufferGeometry {
  const height = 2.04;
  const geo = new THREE.CylinderGeometry(0.72, 0.75, height, 120, 24, true);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.001) continue;

    const theta = Math.atan2(z, x);
    const v = clamp01((y + height * 0.5) / height);
    const endFade = smoothstep(0.0, 0.085, v) * (1 - smoothstep(0.915, 1.0, v));
    const entasis = 0.018 * Math.sin(v * Math.PI);

    // Sharp Doric arris ridges at sin(12*theta) = 0 with deep concave channels (depth 0.056)
    const doricWave = Math.abs(Math.sin(theta * 12));
    const fluteCut = 0.056 * Math.pow(Math.max(doricWave, 1e-6), 0.85) * endFade;

    const targetR = r + entasis - fluteCut;
    const scale = targetR / r;
    pos.setX(i, x * scale);
    pos.setZ(i, z * scale);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a stepped architectural plinth or capital profile using LatheGeometry.
 */
function createSteppedPlinthGeometry(isTop: boolean): THREE.BufferGeometry {
  if (isTop) {
    // ~30% slimmer architectural capital profile anchored at y = 1.175 with chamfered top crown
    const yScale = 0.7;
    const topAnchorY = 1.175 + 0.445 * yScale;
    const topProfile: Array<[number, number]> = [
      [0.0, 0.0],
      [1.3, 0.0],
      [1.34, 0.018],
      [1.34, 0.052],
      [1.29, 0.066],
      [1.24, 0.066],
      [1.24, 0.133],
      [1.18, 0.147],
      [1.08, 0.147],
      [1.08, 0.217],
      [1.0, 0.2345],
      [0.92, 0.2345],
      [0.92, 0.294],
      [0.86, 0.3115],
      [0.0, 0.3115],
    ];
    const points = topProfile
      .map(([r, y]) => new THREE.Vector2(r, topAnchorY - y))
      .reverse();
    const geo = new THREE.LatheGeometry(points, 48);
    geo.computeVertexNormals();
    return geo;
  }

  const profile: Array<[number, number]> = [
    [0.0, 0.0],
    [1.38, 0.0],
    [1.38, 0.075],
    [1.32, 0.095],
    [1.24, 0.095],
    [1.24, 0.19],
    [1.18, 0.21],
    [1.08, 0.21],
    [1.08, 0.31],
    [1.0, 0.335],
    [0.92, 0.335],
    [0.92, 0.42],
    [0.86, 0.445],
    [0.0, 0.445],
  ];

  const points = profile.map(([r, y]) => new THREE.Vector2(r, -1.62 + y));
  const geo = new THREE.LatheGeometry(points, 48);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds upper & lower recessed museum lighting cove diffusers at y = ±1.06,
 * shaded with a #9B87F5 -> #C4B5FD vertex gradient and merged into one draw call.
 */
function createLightingCovesGeometry(): THREE.BufferGeometry {
  const buildRing = (radius: number, offsetY: number): THREE.BufferGeometry => {
    const ring = new THREE.TorusGeometry(radius, 0.018, 12, 96);
    ring.rotateX(Math.PI * 0.5);
    const pos = ring.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const r = Math.hypot(pos.getX(i), pos.getZ(i));
      const yLocal = pos.getY(i);
      const radialT = clamp01((r - (radius - 0.018)) / 0.036);
      const crownT = 1.0 - clamp01(Math.abs(yLocal) / 0.018);
      const blend = clamp01(radialT * 0.55 + crownT * 0.45);
      tempColor.copy(COVE_COLOR_OUTER).lerp(COVE_COLOR_INNER, blend);
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    ring.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    ring.translate(0, offsetY, 0);
    return ring;
  };

  const upper = buildRing(0.785, 1.06);
  const lower = buildRing(0.805, -1.06);
  const merged = mergeGeometries([upper, lower], false);
  upper.dispose();
  lower.dispose();
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}

interface PanelRig {
  root: THREE.Group;
  frontMesh: THREE.Mesh;
  frontMat: THREE.MeshPhysicalMaterial;
  accentMat: THREE.MeshStandardMaterial;
  cylAngle: number;
  hoverAmount: number;
}

/**
 * Ch. 07 Selected Works (progress 0.725 -> 0.927):
 * Fluted Doric obsidian rotunda with recessed museum lighting coves housing 6 gently curved
 * museum-glass vitrine plates that spiral up in Bridge 4, unfurl into a concave amphitheater
 * frieze, support spotlight hover/click inspection, and shatter downward in Bridge 5.
 */
export function createGalleryColumnAssembly(
  textures: StudioTextures,
): InteractiveGalleryAssembly {
  const group = new THREE.Group();
  group.name = 'gallery-column-assembly';
  // Keep visible initially so pre-warm & surface sampling capture all meshes cleanly.
  group.visible = true;

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: ENTER_BRIDGE.modeB,
    span: 2.65,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    direction: -1.0,
  });

  // =========================================================================
  // 1. Fluted Doric Obsidian Rotunda & Recessed Museum Lighting Coves
  // =========================================================================
  const columnGroup = new THREE.Group();
  columnGroup.name = 'gallery-column-core';
  group.add(columnGroup);

  const obsidianMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x151426,
        metalness: 0.82,
        roughness: 0.25,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.42, 0.42),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const brushedTitaniumTrimMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x6b678f,
        emissive: 0x38365a,
        emissiveIntensity: COLUMN_TRIM_EMISSIVE_BASE,
        metalness: 0.82,
        roughness: 0.24,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.3, 0.3),
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const columnTrimMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x6b678f,
        emissive: 0x38365a,
        emissiveIntensity: COLUMN_TRIM_EMISSIVE_BASE,
        metalness: 0.82,
        roughness: 0.24,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.3, 0.3),
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const topChamferCatchlightMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xb6b2d1,
        emissive: 0x4f4b73,
        emissiveIntensity: CATCHLIGHT_EMISSIVE_BASE,
        metalness: 0.88,
        roughness: 0.18,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.22, 0.22),
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const coveDiffuserMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        emissive: 0x9b87f5,
        emissiveIntensity: COVE_EMISSIVE_BASE,
        metalness: 0.08,
        roughness: 0.22,
        envMapIntensity: 0.9,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const smokedGlassCoreMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x18142c,
        emissive: 0x6e56cf,
        emissiveIntensity: GLASS_CORE_EMISSIVE_BASE,
        roughness: 0.09,
        metalness: 0.18,
        envMapIntensity: 1.35,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
      }),
      dissolveUniforms,
    ),
  );

  const innerLightRodMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x9b87f5,
        emissive: 0x6e56cf,
        emissiveIntensity: LIGHT_ROD_EMISSIVE_BASE,
        roughness: 0.2,
        metalness: 0.1,
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  // Fluted Doric obsidian shaft + stepped plinths merged into a single draw call
  const flutedGeo = createFlutedColumnGeometry();
  const bottomPlinthGeo = createSteppedPlinthGeometry(false);
  const topPlinthGeo = createSteppedPlinthGeometry(true);
  const mergedObsidianGeo = trackGeo(
    mergeGeometries([flutedGeo, bottomPlinthGeo, topPlinthGeo], false),
  );
  flutedGeo.dispose();
  bottomPlinthGeo.dispose();
  topPlinthGeo.dispose();
  mergedObsidianGeo.computeBoundingBox();
  mergedObsidianGeo.computeBoundingSphere();

  const columnObsidianMesh = new THREE.Mesh(mergedObsidianGeo, obsidianMat);
  columnObsidianMesh.name = 'column-fluted-obsidian';
  columnGroup.add(columnObsidianMesh);

  // Upper & lower recessed museum lighting coves (y = ±1.06) merged into 1 mesh
  const mergedCoveGeo = trackGeo(createLightingCovesGeometry());
  const coveMesh = new THREE.Mesh(mergedCoveGeo, coveDiffuserMat);
  coveMesh.name = 'column-lighting-coves';
  columnGroup.add(coveMesh);

  // Brushed titanium collar rings along plinth steps (4 rings merged into 1 mesh)
  const outerTrimBase = new THREE.TorusGeometry(1.242, 0.013, 8, 48);
  outerTrimBase.rotateX(Math.PI * 0.5);
  const innerTrimBase = new THREE.TorusGeometry(0.925, 0.012, 8, 48);
  innerTrimBase.rotateX(Math.PI * 0.5);

  const trimRingParts = [
    outerTrimBase.clone().translate(0, -1.43, 0),
    innerTrimBase.clone().translate(0, -1.2, 0),
    innerTrimBase.clone().translate(0, 1.192, 0),
    outerTrimBase.clone().translate(0, 1.353, 0),
  ];
  outerTrimBase.dispose();
  innerTrimBase.dispose();

  const mergedColumnTrimGeo = trackGeo(mergeGeometries(trimRingParts, false));
  for (const part of trimRingParts) {
    part.dispose();
  }
  mergedColumnTrimGeo.computeBoundingBox();
  mergedColumnTrimGeo.computeBoundingSphere();

  const columnTrimMesh = new THREE.Mesh(mergedColumnTrimGeo, columnTrimMat);
  columnTrimMesh.name = 'column-trim-rings';
  columnGroup.add(columnTrimMesh);

  const topChamferRingGeo = trackGeo(
    new THREE.TorusGeometry(1.322, 0.0085, 8, 48),
  );
  topChamferRingGeo.rotateX(Math.PI * 0.5);
  topChamferRingGeo.translate(0, 1.477, 0);
  topChamferRingGeo.computeBoundingBox();
  topChamferRingGeo.computeBoundingSphere();
  const topChamferRing = new THREE.Mesh(topChamferRingGeo, topChamferCatchlightMat);
  topChamferRing.name = 'column-top-chamfer-ring';
  columnGroup.add(topChamferRing);

  // Outer smoked-amethyst luminous glass sleeve
  const glassSleeveGeo = trackGeo(
    new THREE.CylinderGeometry(0.84, 0.86, 2.38, 48, 1, true),
  );
  const glassSleeveMesh = new THREE.Mesh(glassSleeveGeo, smokedGlassCoreMat);
  glassSleeveMesh.name = 'column-smoked-glass-core';
  columnGroup.add(glassSleeveMesh);

  // Inner #6E56CF luminous light rod visible through top/bottom glass necks
  const lightRodGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 2.48, 24, 1));
  const lightRodMesh = new THREE.Mesh(lightRodGeo, innerLightRodMat);
  lightRodMesh.name = 'column-amethyst-light-rod';
  columnGroup.add(lightRodMesh);

  // =========================================================================
  // 2. 6 Gently Curved Museum-Glass Exhibition Vitrines (radius 2.45)
  // =========================================================================
  const panelsGroup = new THREE.Group();
  panelsGroup.name = 'gallery-panels-group';
  group.add(panelsGroup);

  const frontPlateGeo = trackGeo(
    new THREE.PlaneGeometry(PANEL_WIDTH, PANEL_HEIGHT, 14, 1),
  );
  frontPlateGeo.translate(0, 0, 0.008);
  bendToCylinder(frontPlateGeo, PANEL_RADIUS);

  const backingSlabGeo = trackGeo(
    new THREE.BoxGeometry(PANEL_WIDTH + 0.04, PANEL_HEIGHT + 0.04, 0.036, 14, 1, 1),
  );
  backingSlabGeo.translate(0, 0, -0.015);
  bendToCylinder(backingSlabGeo, PANEL_RADIUS);

  // Outer dark brushed titanium frame
  const topRailGeo = createBeveledHorizontalRailGeometry(
    PANEL_WIDTH + 0.088,
    0.038,
    0.064,
    0.008,
    PANEL_HEIGHT * 0.5 + 0.019,
    -0.01,
    PANEL_RADIUS,
  );
  const bottomRailGeo = createBeveledHorizontalRailGeometry(
    PANEL_WIDTH + 0.088,
    0.038,
    0.064,
    0.008,
    -(PANEL_HEIGHT * 0.5 + 0.019),
    -0.01,
    PANEL_RADIUS,
  );
  const leftStileGeo = createBeveledVerticalStileGeometry(
    0.038,
    PANEL_HEIGHT,
    0.064,
    0.008,
    -(PANEL_WIDTH * 0.5 + 0.025),
    -0.01,
    PANEL_RADIUS,
  );
  const rightStileGeo = createBeveledVerticalStileGeometry(
    0.038,
    PANEL_HEIGHT,
    0.064,
    0.008,
    PANEL_WIDTH * 0.5 + 0.025,
    -0.01,
    PANEL_RADIUS,
  );
  const mergedFrameGeo = trackGeo(
    mergeGeometries([topRailGeo, bottomRailGeo, leftStileGeo, rightStileGeo], false),
  );
  topRailGeo.dispose();
  bottomRailGeo.dispose();
  leftStileGeo.dispose();
  rightStileGeo.dispose();
  mergedFrameGeo.computeBoundingBox();
  mergedFrameGeo.computeBoundingSphere();

  // Brushed platinum-lavender inner chamfer trim nestled around the glass artwork edge
  const innerTopTrimGeo = createBeveledHorizontalRailGeometry(
    PANEL_WIDTH + 0.022,
    0.012,
    0.024,
    0.004,
    PANEL_HEIGHT * 0.5 + 0.004,
    0.008,
    PANEL_RADIUS,
  );
  const innerBottomTrimGeo = createBeveledHorizontalRailGeometry(
    PANEL_WIDTH + 0.022,
    0.012,
    0.024,
    0.004,
    -(PANEL_HEIGHT * 0.5 + 0.004),
    0.008,
    PANEL_RADIUS,
  );
  const innerLeftTrimGeo = createBeveledVerticalStileGeometry(
    0.012,
    PANEL_HEIGHT - 0.004,
    0.024,
    0.004,
    -(PANEL_WIDTH * 0.5 + 0.005),
    0.008,
    PANEL_RADIUS,
  );
  const innerRightTrimGeo = createBeveledVerticalStileGeometry(
    0.012,
    PANEL_HEIGHT - 0.004,
    0.024,
    0.004,
    PANEL_WIDTH * 0.5 + 0.005,
    0.008,
    PANEL_RADIUS,
  );
  const mergedInnerTrimGeo = trackGeo(
    mergeGeometries(
      [innerTopTrimGeo, innerBottomTrimGeo, innerLeftTrimGeo, innerRightTrimGeo],
      false,
    ),
  );
  innerTopTrimGeo.dispose();
  innerBottomTrimGeo.dispose();
  innerLeftTrimGeo.dispose();
  innerRightTrimGeo.dispose();
  mergedInnerTrimGeo.computeBoundingBox();
  mergedInnerTrimGeo.computeBoundingSphere();

  const topClaspGeo = createBeveledClaspGeometry(
    PANEL_HEIGHT * 0.5 + 0.034,
    -0.014,
    PANEL_RADIUS,
  );
  const bottomClaspGeo = createBeveledClaspGeometry(
    -(PANEL_HEIGHT * 0.5 + 0.034),
    -0.014,
    PANEL_RADIUS,
  );
  const mergedClaspGeo = trackGeo(
    mergeGeometries([topClaspGeo, bottomClaspGeo], false),
  );
  topClaspGeo.dispose();
  bottomClaspGeo.dispose();
  mergedClaspGeo.computeBoundingBox();
  mergedClaspGeo.computeBoundingSphere();

  const accentFilletBase = new THREE.BoxGeometry(
    PANEL_WIDTH - 0.06,
    0.008,
    0.012,
    14,
    1,
    1,
  );
  accentFilletBase.translate(0, 0, 0.014);
  bendToCylinder(accentFilletBase, PANEL_RADIUS);

  const filletOffsetY = PANEL_HEIGHT * 0.5 - 0.002;
  const topFilletGeo = accentFilletBase.clone().translate(0, filletOffsetY, 0);
  const bottomFilletGeo = accentFilletBase.clone().translate(0, -filletOffsetY, 0);
  accentFilletBase.dispose();

  const mergedFilletGeo = trackGeo(
    mergeGeometries([topFilletGeo, bottomFilletGeo], false),
  );
  topFilletGeo.dispose();
  bottomFilletGeo.dispose();
  mergedFilletGeo.computeBoundingBox();
  mergedFilletGeo.computeBoundingSphere();

  const backingGlassMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x0e0f1f,
        emissive: 0x18142c,
        emissiveIntensity: 0.24,
        roughness: 0.12,
        metalness: 0.2,
        envMapIntensity: 1.3,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const titaniumFrameMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0x26253b,
        metalness: 0.88,
        roughness: 0.28,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.35, 0.35),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const innerTrimMat = trackMat(
    applyMorphDissolve(
      new THREE.MeshStandardMaterial({
        color: 0xb8b4d4,
        metalness: 0.92,
        roughness: 0.18,
        normalMap: textures.brushedNormal,
        normalScale: new THREE.Vector2(0.24, 0.24),
        roughnessMap: textures.brushedRoughness,
        envMapIntensity: 1.0,
        transparent: false,
        opacity: 1.0,
        depthWrite: true,
      }),
      dissolveUniforms,
    ),
  );

  const frameInstancedMesh = new THREE.InstancedMesh(
    mergedFrameGeo,
    titaniumFrameMat,
    GALLERY_PROJECT_IDS.length,
  );
  frameInstancedMesh.name = 'gallery-panel-frames';
  frameInstancedMesh.userData = { morphSampleWeight: 2.0 };
  frameInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  frameInstancedMesh.frustumCulled = false;
  panelsGroup.add(frameInstancedMesh);

  const innerTrimInstancedMesh = new THREE.InstancedMesh(
    mergedInnerTrimGeo,
    innerTrimMat,
    GALLERY_PROJECT_IDS.length,
  );
  innerTrimInstancedMesh.name = 'gallery-panel-inner-trim';
  innerTrimInstancedMesh.userData = { morphSampleWeight: 2.0 };
  innerTrimInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  innerTrimInstancedMesh.frustumCulled = false;
  panelsGroup.add(innerTrimInstancedMesh);

  const claspInstancedMesh = new THREE.InstancedMesh(
    mergedClaspGeo,
    brushedTitaniumTrimMat,
    GALLERY_PROJECT_IDS.length,
  );
  claspInstancedMesh.name = 'gallery-panel-clasps';
  claspInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  claspInstancedMesh.frustumCulled = false;
  panelsGroup.add(claspInstancedMesh);

  const panels: PanelRig[] = GALLERY_PROJECT_IDS.map((projectId, i) => {
    const panelRoot = new THREE.Group();
    panelRoot.name = `gallery-monolith-${projectId}`;
    panelsGroup.add(panelRoot);

    const panelTex = textures.panelTextures[projectId] ?? null;

    // Museum-glass sheen via MeshPhysicalMaterial clearcoat (no transmission)
    const frontMat = trackMat(
      applyMorphDissolve(
        new THREE.MeshPhysicalMaterial({
          map: panelTex,
          emissiveMap: panelTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: BASE_EMISSIVE,
          roughness: 0.24,
          metalness: 0.06,
          clearcoat: 0.88,
          clearcoatRoughness: 0.14,
          envMapIntensity: 0.85,
          transparent: false,
          opacity: 1.0,
          depthWrite: true,
        }),
        dissolveUniforms,
      ),
    );

    const accentMat = trackMat(
      applyMorphDissolve(
        new THREE.MeshStandardMaterial({
          color: 0x9d9ab5,
          emissive: 0x6e56cf,
          emissiveIntensity: BASE_FILLET_EMISSIVE,
          metalness: 0.85,
          roughness: 0.22,
          envMapIntensity: 1.0,
          transparent: false,
          opacity: 1.0,
          depthWrite: true,
        }),
        dissolveUniforms,
      ),
    );

    const frontMesh = new THREE.Mesh(frontPlateGeo, frontMat);
    frontMesh.name = `gallery-panel-${projectId}`;
    frontMesh.userData = {
      projectId,
      panelIndex: i,
      morphSampleWeight: 2.0,
    };
    panelRoot.add(frontMesh);

    const backingMesh = new THREE.Mesh(backingSlabGeo, backingGlassMat);
    backingMesh.name = `gallery-backing-${projectId}`;
    panelRoot.add(backingMesh);

    const filletMesh = new THREE.Mesh(mergedFilletGeo, accentMat);
    filletMesh.name = `gallery-fillets-${projectId}`;
    panelRoot.add(filletMesh);

    // Symmetric around +Z so panel indices 0..5 unfurl left-to-right without crossing
    const cylAngle = (i - 2.5) * (Math.PI / 3);

    return {
      root: panelRoot,
      frontMesh,
      frontMat,
      accentMat,
      cylAngle,
      hoverAmount: 0,
    };
  });

  const interactiveMeshes: THREE.Object3D[] = panels.map((p) => p.frontMesh);

  let hoveredIndex = -1;
  let hoverPresence = 0;
  let lastTime: number | null = null;

  function getInteractiveMeshes(): THREE.Object3D[] {
    return interactiveMeshes;
  }

  function setHoveredIndex(index: number): void {
    hoveredIndex = index;
  }

  function update(
    progress: number,
    time: number,
    pointer: PointerState,
    isMobile: boolean,
  ): void {
    if (progress < VISIBLE_START || progress > VISIBLE_END) {
      group.visible = false;
      lastTime = time;
      return;
    }
    group.visible = true;

    const dt =
      lastTime === null
        ? 0.016
        : Math.min(Math.max(time - lastTime, 0.001), 0.05);
    lastTime = time;

    // -----------------------------------------------------------------------
    // Choreography envelopes
    // -----------------------------------------------------------------------
    const riseT = smootherstep(RISE_START, RISE_END, progress);
    const recedeT = smoothstep(UNFURL_START, UNFURL_END, progress);
    const hoverActiveWeight =
      smoothstep(HOVER_IN_START, HOVER_IN_END, progress) *
      (1 - smoothstep(HOVER_OUT_START, HOVER_OUT_END, progress));

    const spiralYaw = lerp(-Math.PI * 1.1, 0, riseT);
    const baseY = lerp(-2.2, 0, riseT);
    const mobileColScale = isMobile ? 0.72 : 1.0;

    // -----------------------------------------------------------------------
    // Morph Dissolve v2 Uniforms (Bridge 4 entry / Bridge 5 descending shear)
    // -----------------------------------------------------------------------
    const settledCenterY = isMobile ? 0.55 : 0.22;
    dissolveUniforms.uMorphSpan.value = isMobile ? 2.85 : 2.65;

    if (progress < EXIT_BRIDGE.pStart) {
      const enterSpan = Math.max(ENTER_BRIDGE.pEnd - ENTER_BRIDGE.pStart, 1e-6);
      const morphT = clamp01((progress - ENTER_BRIDGE.pStart) / enterSpan);
      const { assembleB } = computeDissolveAmounts(morphT);
      dissolveUniforms.uMorphAmount.value = 1.0 - assembleB;
      dissolveUniforms.uMorphMode.value = ENTER_BRIDGE.modeB; // Y bottom -> top rise
      dissolveUniforms.uMorphDirection.value = -1.0;
      dissolveUniforms.uMorphCenter.value.set(
        0,
        lerp(baseY, settledCenterY, riseT),
        0,
      );
    } else {
      const exitSpan = Math.max(EXIT_BRIDGE.pEnd - EXIT_BRIDGE.pStart, 1e-6);
      const morphT = clamp01((progress - EXIT_BRIDGE.pStart) / exitSpan);
      const { dissolveA } = computeDissolveAmounts(morphT);
      dissolveUniforms.uMorphAmount.value = dissolveA;
      dissolveUniforms.uMorphMode.value = EXIT_BRIDGE.modeA; // Y top -> bottom shear
      dissolveUniforms.uMorphDirection.value = 1.0;
      dissolveUniforms.uMorphCenter.value.set(0, settledCenterY, 0);
    }

    // -----------------------------------------------------------------------
    // Recessed Fluted Rotunda Backdrop (stays alive at z = -2.85, dimmed 0.32)
    // -----------------------------------------------------------------------
    const backdropDim = lerp(1.0, BACKDROP_DIM_INTENSITY, recedeT);
    const colScale = mobileColScale * lerp(1.0, 0.86, recedeT);

    columnGroup.visible = true;
    columnGroup.position.set(0, baseY, lerp(0, -2.85, recedeT));
    columnGroup.rotation.y = spiralYaw + time * 0.08 * (1 - recedeT * 0.55);
    columnGroup.scale.set(colScale, colScale, colScale);

    // Keep full albedo & opaque depthWrite; soften only emissive accents as backdrop
    columnTrimMat.emissiveIntensity = COLUMN_TRIM_EMISSIVE_BASE * backdropDim;
    topChamferCatchlightMat.emissiveIntensity = CATCHLIGHT_EMISSIVE_BASE * backdropDim;
    coveDiffuserMat.emissiveIntensity =
      (COVE_EMISSIVE_BASE + 0.06 * Math.sin(time * 1.65)) * backdropDim;
    smokedGlassCoreMat.emissiveIntensity =
      (GLASS_CORE_EMISSIVE_BASE + 0.04 * Math.sin(time * 1.8)) * backdropDim;
    innerLightRodMat.emissiveIntensity =
      (LIGHT_ROD_EMISSIVE_BASE + 0.05 * Math.sin(time * 2.1)) * backdropDim;

    // -----------------------------------------------------------------------
    // 6 Curved Vitrine Panels (Carousel -> Concave Amphitheater Frieze)
    // Full opacity = 1.0, full albedo, full envMapIntensity, depthWrite = true
    // right through the Bridge 5 descending fracture shear.
    // -----------------------------------------------------------------------
    const hoverLerpFactor = 1 - Math.exp(-10 * dt);
    const anyHovered = hoveredIndex >= 0 && hoveredIndex < panels.length ? 1 : 0;
    hoverPresence = lerp(hoverPresence, anyHovered, hoverLerpFactor);

    for (let i = 0; i < panels.length; i++) {
      const panel = panels[i];
      const targetHover = i === hoveredIndex ? 1 : 0;
      panel.hoverAmount = lerp(panel.hoverAmount, targetHover, hoverLerpFactor);

      // Slight symmetric stagger: center pair peels first, outer pairs follow smoothly
      const stagger = 0.004 * Math.abs(i - 2.5);
      const panelUnfurl = smoothstep(
        UNFURL_START + stagger,
        UNFURL_END + stagger,
        progress,
      );

      // 1) Cylindrical column ring pose during Bridge 4 rise & spiral
      const cylTheta = panel.cylAngle + spiralYaw;
      const cylRadius = CAROUSEL_RADIUS * mobileColScale;
      const cylX = cylRadius * Math.sin(cylTheta);
      const cylY = baseY;
      const cylZ = cylRadius * Math.cos(cylTheta);
      const cylRotY = cylTheta;

      // 2) Concave amphitheater exhibition frieze pose (desktop wide arc vs mobile 2x3)
      let friezeX: number;
      let friezeY: number;
      let friezeZ: number;
      let friezeRotY: number;
      let friezeScale: number;

      if (isMobile) {
        const col = i % 2; // 0, 1
        const row = Math.floor(i / 2); // 0 (top), 1 (middle), 2 (bottom)
        const colNorm = col === 0 ? -0.5 : 0.5;
        friezeX = colNorm * 1.48;
        friezeY = row === 0 ? 1.88 : row === 1 ? 0.82 : -0.24;
        friezeZ = colNorm * colNorm * 0.22 - 0.18;
        friezeRotY = -colNorm * 0.12;
        friezeScale = 0.58;
      } else {
        const u = (i - 2.5) / 2.5; // -1 .. +1
        friezeX = u * 2.72;
        friezeY = 0.58;
        friezeZ = u * u * 0.36 - 0.22;
        friezeRotY = -u * 0.24;
        friezeScale = 0.84;
      }

      // 3) Smooth radial peel + spiral elevation flourish during unfurl
      const unfurlSine = Math.sin(panelUnfurl * Math.PI);
      const peelArc = unfurlSine * (isMobile ? 0.32 : 0.62);
      const spiralElevation = unfurlSine * (isMobile ? 0.14 : 0.22);

      let x = lerp(cylX, friezeX, panelUnfurl);
      let y = lerp(cylY, friezeY, panelUnfurl) + spiralElevation;
      let z = lerp(cylZ, friezeZ, panelUnfurl) + peelArc;
      const baseRotY = lerp(cylRotY, friezeRotY, panelUnfurl);

      // Gentle ambient museum suspension once unfurled
      y += Math.sin(time * 0.95 + i * 0.85) * 0.018 * panelUnfurl;

      // Hover spotlight: lift +0.32 along facing vector & flatten 35% toward camera
      const selfHover = panel.hoverAmount * hoverActiveWeight;
      const lift = HOVER_LIFT_Z * selfHover;
      x += Math.sin(baseRotY) * lift;
      z += Math.cos(baseRotY) * lift;
      const rotY = baseRotY * (1 - HOVER_FLATTEN_RATIO * selfHover);

      const baseScale = lerp(mobileColScale, friezeScale, panelUnfurl);
      panel.root.position.set(x, y, z);
      panel.root.rotation.set(0, rotY, 0);
      panel.root.scale.set(baseScale, baseScale, baseScale);
      panel.root.updateMatrix();

      frameInstancedMesh.setMatrixAt(i, panel.root.matrix);
      innerTrimInstancedMesh.setMatrixAt(i, panel.root.matrix);
      claspInstancedMesh.setMatrixAt(i, panel.root.matrix);

      // Spotlight emissive balance: brighten hovered, dim non-hovered siblings by 18%
      const otherHover = Math.max(0, hoverPresence - panel.hoverAmount) * hoverActiveWeight;
      const siblingScale = 1.0 - SIBLING_DIM_FACTOR * otherHover;

      panel.frontMat.emissiveIntensity = lerp(
        BASE_EMISSIVE * siblingScale,
        HOVER_EMISSIVE,
        selfHover,
      );
      panel.accentMat.emissiveIntensity = lerp(
        BASE_FILLET_EMISSIVE * siblingScale,
        HOVER_FILLET_EMISSIVE,
        selfHover,
      );
    }

    frameInstancedMesh.instanceMatrix.needsUpdate = true;
    innerTrimInstancedMesh.instanceMatrix.needsUpdate = true;
    claspInstancedMesh.instanceMatrix.needsUpdate = true;

    // Subtle pointer parallax damped smoothly across morph bridges
    const parallaxDamp = computeMorphParallaxDamping(progress);
    const parallaxStrength = (pointer.active ? 1 : 0.45) * parallaxDamp;
    group.rotation.y = pointer.smoothX * 0.052 * parallaxStrength;
    group.rotation.x = -pointer.smoothY * 0.03 * parallaxStrength;
  }

  function dispose(): void {
    frameInstancedMesh.dispose();
    innerTrimInstancedMesh.dispose();
    claspInstancedMesh.dispose();
    for (const geo of geometries) {
      geo.dispose();
    }
    for (const mat of materials) {
      mat.dispose();
    }
  }

  return {
    group,
    update,
    dispose,
    getInteractiveMeshes,
    setHoveredIndex,
  };
}
