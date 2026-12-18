import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  createMorphDissolveUniforms,
  patchMaterialsWithDissolve,
} from '../shaders/morphDissolve';
import type {
  InteractiveGalleryAssembly,
  PointerState,
  StudioTextures,
} from '../types';

const GALLERY_PROJECT_IDS = [
  'oct-3d-drusen',
  'energy-management-system',
  'icu-los-predictor',
  'ride-sharing-app',
  'fpga-mmx-embedded',
  'tropical-grandprix',
] as const;

const PANEL_RADIUS = 1.65;
const PANEL_WIDTH = 1.18;
const PANEL_HEIGHT = 1.82;
const BASE_EMISSIVE = 0.58;
const HOVER_EMISSIVE = 0.78;
const HOVER_LIFT_Z = 0.28;

const ENTER_START = 0.720;
const RISE_END = 0.768;
const UNFURL_START = 0.768;
const UNFURL_END = 0.816;
const COLUMN_FADE_START = 0.775;
const COLUMN_FADE_END = 0.815;
const DISSOLVE_START = 0.874;
const DISSOLVE_END = 0.935;

const VOID_OBSIDIAN_COLOR = new THREE.Color(0x07070d);
const OBSIDIAN_BASE_COLOR = new THREE.Color(0x151426);
const TRIM_BASE_COLOR = new THREE.Color(0x6b678f);
const CATCHLIGHT_BASE_COLOR = new THREE.Color(0xb6b2d1);
const LIGHT_ROD_BASE_COLOR = new THREE.Color(0x9b87f5);
const TITANIUM_FRAME_BASE_COLOR = new THREE.Color(0x26253b);

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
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
 * Builds a precision-chamfered horizontal titanium frame rail and bends it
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
  const geo = new THREE.BoxGeometry(width, height, depth, 12, 2, 2);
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
 * Builds a precision-chamfered vertical titanium frame stile and bends it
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
 * 24 height segments and 24 concave architectural flutes modulated radially.
 */
function createFlutedColumnGeometry(): THREE.BufferGeometry {
  const height = 2.04;
  const geo = new THREE.CylinderGeometry(0.72, 0.75, height, 96, 24, true);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.001) continue;

    const theta = Math.atan2(z, x);
    const v = clamp01((y + height * 0.5) / height);
    const endFade = smoothstep(0.0, 0.09, v) * (1 - smoothstep(0.91, 1.0, v));
    const entasis = 0.018 * Math.sin(v * Math.PI);
    const fluteWave = 0.5 + 0.5 * Math.cos(theta * 24);
    const fluteCut = 0.046 * Math.pow(fluteWave, 1.15) * endFade;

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

interface PanelRig {
  root: THREE.Group;
  frontMesh: THREE.Mesh;
  frontMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  cylAngle: number;
  hoverAmount: number;
}

/**
 * Scene 6 Signature Moment (progress 0.72 -> 0.93):
 * Tall fluted obsidian & smoked-amethyst glass column housing 6 curved
 * backlit museum vitrine panels that spiral upward, unfurl into a balanced
 * horizontal gallery arc, support hover/click inspection, and dissolve to horizon.
 */
export function createGalleryColumnAssembly(
  textures: StudioTextures,
): InteractiveGalleryAssembly {
  const group = new THREE.Group();
  group.name = 'gallery-column-assembly';
  group.visible = false;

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

  // =========================================================================
  // 1. Tall Fluted Obsidian & Smoked-Glass Column Core
  // =========================================================================
  const columnGroup = new THREE.Group();
  columnGroup.name = 'gallery-column-core';
  group.add(columnGroup);

  const obsidianMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x151426,
      metalness: 0.82,
      roughness: 0.25,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.42, 0.42),
      roughnessMap: textures.brushedRoughness,
      transparent: false,
      depthWrite: true,
    }),
  );

  const brushedTitaniumTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b678f,
      emissive: 0x38365a,
      emissiveIntensity: 0.26,
      metalness: 0.82,
      roughness: 0.24,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      transparent: false,
      depthWrite: true,
    }),
  );

  const columnTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b678f,
      emissive: 0x38365a,
      emissiveIntensity: 0.26,
      metalness: 0.82,
      roughness: 0.24,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      transparent: false,
      depthWrite: true,
    }),
  );

  const topChamferCatchlightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb6b2d1,
      emissive: 0x4f4b73,
      emissiveIntensity: 0.24,
      metalness: 0.88,
      roughness: 0.18,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.22, 0.22),
      transparent: false,
      depthWrite: true,
    }),
  );

  const smokedGlassCoreMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x18142c,
      emissive: 0x6e56cf,
      emissiveIntensity: 0.2,
      roughness: 0.09,
      metalness: 0.18,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    }),
  );

  const innerLightRodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b87f5,
      emissive: 0x6e56cf,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.1,
      transparent: false,
      depthWrite: true,
    }),
  );

  // Fluted obsidian shaft + stepped plinths merged into a single draw call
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

  // Outer smoked-amethyst luminous glass sleeve + top/bottom glass necks
  const glassSleeveGeo = trackGeo(
    new THREE.CylinderGeometry(0.84, 0.86, 2.38, 48, 1, true),
  );
  const glassSleeveMesh = new THREE.Mesh(glassSleeveGeo, smokedGlassCoreMat);
  glassSleeveMesh.name = 'column-smoked-glass-core';
  columnGroup.add(glassSleeveMesh);

  // Inner #6E56CF luminous light rod visible through top/bottom glass necks and glow
  const lightRodGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 2.48, 24, 1));
  const lightRodMesh = new THREE.Mesh(lightRodGeo, innerLightRodMat);
  lightRodMesh.name = 'column-amethyst-light-rod';
  columnGroup.add(lightRodMesh);

  // =========================================================================
  // 2. 6 Curved Glass Gallery Monolith Panels
  // =========================================================================
  const panelsGroup = new THREE.Group();
  panelsGroup.name = 'gallery-panels-group';
  group.add(panelsGroup);

  // Shared curved panel geometries (bent concentrically to radius 1.65)
  const frontPlateGeo = trackGeo(
    new THREE.PlaneGeometry(PANEL_WIDTH, PANEL_HEIGHT, 12, 1),
  );
  frontPlateGeo.translate(0, 0, 0.008);
  bendToCylinder(frontPlateGeo, PANEL_RADIUS);

  const backingSlabGeo = trackGeo(
    new THREE.BoxGeometry(PANEL_WIDTH + 0.04, PANEL_HEIGHT + 0.04, 0.036, 12, 1, 1),
  );
  backingSlabGeo.translate(0, 0, -0.015);
  bendToCylinder(backingSlabGeo, PANEL_RADIUS);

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
    12,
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
    new THREE.MeshStandardMaterial({
      color: 0x0e0f1f,
      emissive: 0x18142c,
      emissiveIntensity: 0.24,
      roughness: 0.12,
      metalness: 0.2,
      envMapIntensity: 1.3,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    }),
  );

  const titaniumFrameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x26253b,
      metalness: 0.88,
      roughness: 0.28,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.35, 0.35),
      roughnessMap: textures.brushedRoughness,
      transparent: false,
      depthWrite: true,
    }),
  );

  const dissolveUniforms = createMorphDissolveUniforms({
    mode: 0,
    span: 2.9,
    noiseScale: 1.55,
    edgeWidth: 0.095,
  });
  patchMaterialsWithDissolve(
    [
      obsidianMat,
      columnTrimMat,
      topChamferCatchlightMat,
      titaniumFrameMat,
      brushedTitaniumTrimMat,
      innerLightRodMat,
    ],
    dissolveUniforms,
    'gallery-v1',
  );

  const frameInstancedMesh = new THREE.InstancedMesh(
    mergedFrameGeo,
    titaniumFrameMat,
    GALLERY_PROJECT_IDS.length,
  );
  frameInstancedMesh.name = 'gallery-panel-frames';
  frameInstancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  frameInstancedMesh.frustumCulled = false;
  panelsGroup.add(frameInstancedMesh);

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

    const frontMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: panelTex,
        emissiveMap: panelTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: BASE_EMISSIVE,
        roughness: 0.28,
        metalness: 0.08,
        transparent: true,
        opacity: 1,
      }),
    );

    const accentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x9d9ab5,
        emissive: 0x6e56cf,
        emissiveIntensity: 0.24,
        metalness: 0.85,
        roughness: 0.22,
        transparent: true,
        opacity: 1,
      }),
    );

    const frontMesh = new THREE.Mesh(frontPlateGeo, frontMat);
    frontMesh.name = `gallery-panel-${projectId}`;
    frontMesh.userData = { projectId, panelIndex: i };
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
    if (progress < ENTER_START || progress > DISSOLVE_END) {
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
    // 0.720 -> 0.768: Column rise from y = -3.6 to 0 through Silicon plinth with spiral rotation
    const riseT = smootherstep(ENTER_START, RISE_END, progress);
    const entryFade = smootherstep(ENTER_START, 0.754, progress);

    // 0.768 -> 0.816: Column recedes/dims behind panels while plates unfurl
    const recedeT = smoothstep(UNFURL_START, UNFURL_END, progress);

    // 0.775 -> 0.815: Central fluted column & plinths fade smoothly to 0
    const columnFade = 1 - smoothstep(COLUMN_FADE_START, COLUMN_FADE_END, progress);

    // 0.874 -> 0.935: Dissolve smoothly into Horizon's exact blade crest
    const dissolveT = smoothstep(DISSOLVE_START, DISSOLVE_END, progress);
    const dissolveFade = 1 - smootherstep(0.898, DISSOLVE_END, progress);
    const globalOpacity = entryFade * dissolveFade;
    const fusionPulse = Math.sin(clamp01((progress - 0.880) / 0.050) * Math.PI);

    // Hover lift is active once the gallery frieze has substantially unfurled
    const hoverActiveWeight =
      smoothstep(0.79, 0.825, progress) * (1 - smoothstep(0.874, 0.902, progress));

    // Spiral sweep lands at 0 at progress = RISE_END so panels peel out cleanly
    const spiralYaw = lerp(-Math.PI * 1.15, 0, riseT);
    const baseY = lerp(-3.6, 0, riseT);
    const mobileColScale = isMobile ? 0.72 : 1.0;

    if (progress < 0.82) {
      dissolveUniforms.uMorphMode.value = 0;
      dissolveUniforms.uMorphAmount.value = 1.0 - entryFade;
      dissolveUniforms.uMorphCenter.value.set(0, baseY, 0);
    } else {
      dissolveUniforms.uMorphMode.value = 0;
      dissolveUniforms.uMorphAmount.value = smoothstep(0.892, DISSOLVE_END, progress);
      dissolveUniforms.uMorphCenter.value.set(0, isMobile ? 0.14 : -0.10, 0);
    }

    // -----------------------------------------------------------------------
    // Column Core State
    // -----------------------------------------------------------------------
    const columnDim = lerp(1.0, 0.24, recedeT);
    const columnOpacity = globalOpacity * columnDim * columnFade;
    const colScale = mobileColScale * lerp(1.0, 0.76, recedeT) * lerp(0.55, 1.0, columnFade);

    columnGroup.visible = columnOpacity > 0.002;
    columnGroup.position.set(
      0,
      baseY - dissolveT * 1.15,
      lerp(0, -2.55, recedeT),
    );
    columnGroup.rotation.y = spiralYaw + time * 0.08 * (1 - recedeT * 0.5);
    columnGroup.scale.set(
      colScale,
      colScale * lerp(1.0, 0.08, dissolveT),
      colScale,
    );

    obsidianMat.color.copy(VOID_OBSIDIAN_COLOR).lerp(OBSIDIAN_BASE_COLOR, columnOpacity);
    obsidianMat.envMapIntensity = columnOpacity;

    const columnTrimFade = globalOpacity * lerp(1.0, 0.45, recedeT) * columnFade;
    columnTrimMat.color.copy(VOID_OBSIDIAN_COLOR).lerp(TRIM_BASE_COLOR, columnTrimFade);
    columnTrimMat.envMapIntensity = columnTrimFade;
    columnTrimMat.emissiveIntensity = 0.26 * columnTrimFade;

    topChamferCatchlightMat.color
      .copy(VOID_OBSIDIAN_COLOR)
      .lerp(CATCHLIGHT_BASE_COLOR, columnTrimFade);
    topChamferCatchlightMat.envMapIntensity = columnTrimFade;
    topChamferCatchlightMat.emissiveIntensity = 0.24 * columnTrimFade;

    smokedGlassCoreMat.opacity =
      0.38 * globalOpacity * lerp(1.0, 0.35, recedeT) * columnFade;
    smokedGlassCoreMat.emissiveIntensity =
      (0.2 + 0.04 * Math.sin(time * 1.8)) * lerp(1.0, 0.3, recedeT) * columnFade;

    const rodFade = globalOpacity * lerp(1.0, 0.22, recedeT) * columnFade;
    innerLightRodMat.color.copy(VOID_OBSIDIAN_COLOR).lerp(LIGHT_ROD_BASE_COLOR, rodFade);
    innerLightRodMat.envMapIntensity = rodFade;
    innerLightRodMat.emissiveIntensity =
      (0.5 + 0.05 * Math.sin(time * 2.1)) * lerp(1.0, 0.25, recedeT) * columnFade;

    brushedTitaniumTrimMat.color
      .copy(VOID_OBSIDIAN_COLOR)
      .lerp(TRIM_BASE_COLOR, globalOpacity);
    brushedTitaniumTrimMat.envMapIntensity = globalOpacity;
    brushedTitaniumTrimMat.emissiveIntensity = 0.26 * globalOpacity;

    // -----------------------------------------------------------------------
    // Panels State (Cylindrical Carousel -> Curved Gallery Frieze -> Horizon Bar)
    // -----------------------------------------------------------------------
    backingGlassMat.opacity = 0.92 * globalOpacity;
    titaniumFrameMat.color
      .copy(VOID_OBSIDIAN_COLOR)
      .lerp(TITANIUM_FRAME_BASE_COLOR, globalOpacity);
    titaniumFrameMat.envMapIntensity = globalOpacity;

    const hoverLerpFactor = 1 - Math.exp(-10 * dt);

    for (let i = 0; i < panels.length; i++) {
      const panel = panels[i];
      const isHovered = i === hoveredIndex;
      const targetHover = isHovered ? 1 : 0;
      panel.hoverAmount = lerp(panel.hoverAmount, targetHover, hoverLerpFactor);

      // Slight symmetric stagger: center pair peels first, outer pairs follow smoothly
      const stagger = 0.005 * Math.abs(i - 2.5);
      const panelUnfurl = smoothstep(
        UNFURL_START + stagger,
        UNFURL_END + stagger,
        progress,
      );

      // 1) Cylindrical position during rise & spiral (0.736 -> 0.760)
      const cylTheta = panel.cylAngle + spiralYaw;
      const cylRadius = PANEL_RADIUS * mobileColScale;
      const cylX = cylRadius * Math.sin(cylTheta);
      const cylY = baseY;
      const cylZ = cylRadius * Math.cos(cylTheta);
      const cylRotY = cylTheta;

      // 2) Target gallery frieze pose (desktop wide curved arc vs mobile 2x3 arc)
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
        friezeZ = -0.18 - Math.abs(colNorm) * 0.18;
        friezeRotY = -colNorm * 0.08;
        friezeScale = 0.58;
      } else {
        const u = (i - 2.5) / 2.5; // -1 .. +1
        friezeX = u * 2.65;
        friezeY = 0.58;
        friezeZ = -Math.abs(u) * 0.42;
        friezeRotY = -u * 0.22;
        friezeScale = 0.84;
      }

      // 3) Smooth radial peel arc between cylinder and horizontal frieze
      const peelArc = Math.sin(panelUnfurl * Math.PI) * (isMobile ? 0.35 : 0.65);
      let x = lerp(cylX, friezeX, panelUnfurl);
      let y = lerp(cylY, friezeY, panelUnfurl);
      let z = lerp(cylZ, friezeZ, panelUnfurl) + peelArc;
      const rotY = lerp(cylRotY, friezeRotY, panelUnfurl);

      // Gentle ambient museum suspension once unfurled
      const ambientFloat =
        Math.sin(time * 0.95 + i * 0.85) * 0.018 * panelUnfurl * (1 - dissolveT);
      y += ambientFloat;

      // Hover forward lift along the panel's facing direction (+0.28 toward camera)
      const lift = HOVER_LIFT_Z * panel.hoverAmount * hoverActiveWeight;
      x += Math.sin(rotY) * lift;
      z += Math.cos(rotY) * lift;

      // 4) Dissolve and fuse onto Horizon's exact blade crest (0.874 -> 0.935)
      const horizonY = isMobile ? 0.14 : -0.10;
      const horizonZ = 0.0;
      const targetHorizonX = isMobile ? ((i - 2.5) / 2.5) * 1.55 : friezeX * 0.92;
      x = lerp(x, targetHorizonX, dissolveT);
      y = lerp(y, horizonY, dissolveT);
      z = lerp(z, horizonZ, dissolveT);

      const baseScale = lerp(mobileColScale, friezeScale, panelUnfurl);
      const scaleX = baseScale * lerp(1.0, 1.05, dissolveT);
      const scaleY = baseScale * lerp(1.0, 0.018, dissolveT);
      const scaleZ = baseScale * lerp(1.0, 0.28, dissolveT);

      panel.root.position.set(x, y, z);
      panel.root.rotation.set(0, lerp(rotY, 0, dissolveT), 0);
      panel.root.scale.set(scaleX, scaleY, scaleZ);
      panel.root.updateMatrix();

      frameInstancedMesh.setMatrixAt(i, panel.root.matrix);
      claspInstancedMesh.setMatrixAt(i, panel.root.matrix);

      // Plate emissive & opacity
      panel.frontMat.opacity = globalOpacity;
      panel.frontMat.depthWrite = globalOpacity > 0.45;
      panel.frontMat.emissiveIntensity =
        lerp(BASE_EMISSIVE, HOVER_EMISSIVE, panel.hoverAmount * hoverActiveWeight) *
        globalOpacity;

      panel.accentMat.opacity = globalOpacity;
      panel.accentMat.emissiveIntensity =
        lerp(0.24, 0.82, panel.hoverAmount * hoverActiveWeight) * globalOpacity +
        fusionPulse * 0.95;
    }

    frameInstancedMesh.instanceMatrix.needsUpdate = true;
    claspInstancedMesh.instanceMatrix.needsUpdate = true;

    // Subtle pointer parallax across the entire sculpture
    const parallaxStrength = (pointer.active ? 1 : 0.45) * (1 - dissolveT);
    group.rotation.y = pointer.smoothX * 0.052 * parallaxStrength;
    group.rotation.x = -pointer.smoothY * 0.03 * parallaxStrength;
  }

  function dispose(): void {
    frameInstancedMesh.dispose();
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
