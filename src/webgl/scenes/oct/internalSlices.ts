import * as THREE from 'three';
import type { MorphDissolveUniforms } from '../../shaders/morphDissolve';
import {
  RETINA_DIMS,
  evaluateRetinalStrataInto,
  type RetinalStrata,
} from './retinaMath';
import {
  createContouredSliceMaterial,
  createCurvedLaserMaterial,
} from './retinaShaders';

const SLICE_COUNT_DESKTOP = 24;
const SLICE_COUNT_MOBILE = 16;
const SLICE_SEG_X = 48;
const SLICE_SEG_Y = 1;

const SLICE_Z_INSET = 0.08;
const SLICE_Z_MIN = -RETINA_DIMS.HALF_DEPTH + SLICE_Z_INSET;
const SLICE_Z_MAX = RETINA_DIMS.HALF_DEPTH - SLICE_Z_INSET;
const SLICE_X_HALF = RETINA_DIMS.HALF_WIDTH - 0.015;
const SLICE_Y_INSET = 0.004;

const LASER_SEG_X = 56;
const LASER_SEG_Y = 1;
const LASER_X_HALF = RETINA_DIMS.HALF_WIDTH - 0.01;
const LASER_Z_MARGIN = 0.03;
const LASER_TOP_LIFT = 0.018;
const LASER_BOTTOM_DROP = 0.008;

const GLOBAL_OPACITY_RECONSTRUCT = 0.85;
const GLOBAL_OPACITY_RPE_REVEAL = 0.58;
const LASER_OPACITY_RECONSTRUCT = 0.92;
const LASER_OPACITY_RPE_REVEAL = 0.78;

const COORD_CURSOR_Y = -0.775;
const COORD_CURSOR_HALF_W = RETINA_DIMS.HALF_WIDTH + 0.12;
const CROSS_SCAN_SEG_Z = 32;

/**
 * Exact partition of physical slice indices 0..23 ordered so that:
 * - slots 0..4   (5): sparse anchor slices materialized first
 * - slots 5..15  (11): evenly interleaved mobile fill slices
 * - slots 16..23 (8): desktop-only dense fill slices (hidden when isMobile === true)
 */
const SLICE_SLOT_ORDER: readonly number[] = [
  // 5 sparse anchor slices
  0, 5, 11, 17, 23,
  // 11 evenly interleaved mobile slices
  2, 3, 6, 8, 9, 12, 14, 15, 18, 20, 21,
  // 8 desktop-only fill slices
  1, 4, 7, 10, 13, 16, 19, 22,
];

const SPARSE_SLOT_COUNT = 5;

interface SliceEntry {
  mesh: THREE.Mesh;
  geometry: THREE.PlaneGeometry;
  alphaArray: Float32Array;
  alphaAttr: THREE.BufferAttribute;
  isSparse: boolean;
  normZ: number;
  fillRank: number;
  slotIndex: number;
}

export interface InternalSlicesController {
  readonly group: THREE.Group;
  readonly sliceMeshes: THREE.Mesh[];
  readonly laserMesh: THREE.Mesh;
  update(
    reconstructT: number,
    rpeReveal: number,
    scanZ: number,
    elapsedTime: number,
    isMobile: boolean
  ): void;
  dispose(): void;
}

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function buildContouredSliceGeometry(
  z: number,
  normZ: number,
  isSparse: boolean,
  strata: RetinalStrata
): {
  geometry: THREE.PlaneGeometry;
  alphaArray: Float32Array;
  alphaAttr: THREE.BufferAttribute;
} {
  const geometry = new THREE.PlaneGeometry(1, 1, SLICE_SEG_X, SLICE_SEG_Y);
  const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
  const uvAttr = geometry.getAttribute('uv') as THREE.BufferAttribute;
  const vertexCount = posAttr.count;

  const sliceZArray = new Float32Array(vertexCount);
  const sliceIndexArray = new Float32Array(vertexCount);
  const isSparseArray = new Float32Array(vertexCount);
  const alphaArray = new Float32Array(vertexCount);

  const sparseFlag = isSparse ? 1.0 : 0.0;

  for (let i = 0; i < vertexCount; i++) {
    const u = uvAttr.getX(i);
    const v = uvAttr.getY(i);
    const x = THREE.MathUtils.lerp(-SLICE_X_HALF, SLICE_X_HALF, u);

    evaluateRetinalStrataInto(x, z, strata);

    const yBottom = strata.bottomY + SLICE_Y_INSET;
    const yTop = Math.max(yBottom + 0.02, strata.topY - SLICE_Y_INSET);
    const y = v > 0.5 ? yTop : yBottom;

    posAttr.setXYZ(i, x, y, 0);

    sliceZArray[i] = z;
    sliceIndexArray[i] = normZ;
    isSparseArray[i] = sparseFlag;
    alphaArray[i] = 0.0;
  }

  posAttr.needsUpdate = true;

  geometry.setAttribute('aSliceZ', new THREE.BufferAttribute(sliceZArray, 1));
  geometry.setAttribute('aSliceIndex', new THREE.BufferAttribute(sliceIndexArray, 1));
  geometry.setAttribute('aIsSparse', new THREE.BufferAttribute(isSparseArray, 1));

  const alphaAttr = new THREE.BufferAttribute(alphaArray, 1);
  alphaAttr.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('aSliceAlpha', alphaAttr);

  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return { geometry, alphaArray, alphaAttr };
}

function computeSliceAlpha(entry: SliceEntry, reconstructT: number): number {
  if (reconstructT <= 0) return 0;

  if (entry.isSparse) {
    // 5 sparse anchor slices materialize first across reconstructT ∈ [0.0, 0.34]
    const stagger = Math.abs(entry.normZ - 0.5) * 0.14;
    return smoothstep(stagger, stagger + 0.24, reconstructT);
  }

  // Dense interpolated slices fill progressively across reconstructT ∈ [0.20, 0.94]
  const start = 0.20 + entry.fillRank * 0.48;
  return smoothstep(start, start + 0.26, reconstructT);
}

export function createInternalRetinaSlices(
  octTexture: THREE.Texture,
  dissolveUniforms: MorphDissolveUniforms
): InternalSlicesController {
  const group = new THREE.Group();
  group.name = 'oct_internal_slices_group';

  const strata: RetinalStrata = {
    bottomY: 0,
    bruchY: 0,
    rpeY: 0,
    ezY: 0,
    onlY: 0,
    topY: 0,
    drusenAmp: 0,
  };

  // Shared contoured B-scan slice material (1 material for all 20 meshes)
  const sliceMaterial = createContouredSliceMaterial(octTexture, dissolveUniforms);
  const sliceEntries: SliceEntry[] = [];
  const sliceMeshes: THREE.Mesh[] = [];

  for (let slotIndex = 0; slotIndex < SLICE_COUNT_DESKTOP; slotIndex++) {
    const physIdx = SLICE_SLOT_ORDER[slotIndex];
    const normZ = physIdx / (SLICE_COUNT_DESKTOP - 1);
    const z = THREE.MathUtils.lerp(SLICE_Z_MIN, SLICE_Z_MAX, normZ);
    const isSparse = slotIndex < SPARSE_SLOT_COUNT;

    // Normalize fill rank inside mobile interleaved group (slots 5..11) and desktop group (slots 12..19)
    // so both mobile and desktop feel balanced as dense interpolation fills across reconstructT.
    let fillRank = 0;
    if (!isSparse) {
      if (slotIndex < SLICE_COUNT_MOBILE) {
        fillRank = (slotIndex - SPARSE_SLOT_COUNT) / (SLICE_COUNT_MOBILE - SPARSE_SLOT_COUNT - 1);
      } else {
        fillRank = (slotIndex - SLICE_COUNT_MOBILE) / (SLICE_COUNT_DESKTOP - SLICE_COUNT_MOBILE - 1);
      }
    }

    const { geometry, alphaArray, alphaAttr } = buildContouredSliceGeometry(
      z,
      normZ,
      isSparse,
      strata
    );

    const mesh = new THREE.Mesh(geometry, sliceMaterial);
    mesh.name = `oct_internal_slice_${physIdx}`;
    mesh.position.z = z;
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.userData.skipMorphSample = true;
    mesh.userData.skipSurfaceSample = true;

    group.add(mesh);
    sliceMeshes.push(mesh);
    sliceEntries.push({
      mesh,
      geometry,
      alphaArray,
      alphaAttr,
      isSparse,
      normZ,
      fillRank,
      slotIndex,
    });
  }

  // Curved sweeping B-scan laser interrogation sheet (local z = 0, positioned at scanZ)
  const laserGeometry = new THREE.PlaneGeometry(1, 1, LASER_SEG_X, LASER_SEG_Y);
  const laserPosAttr = laserGeometry.getAttribute('position') as THREE.BufferAttribute;
  laserPosAttr.setUsage(THREE.DynamicDrawUsage);
  const laserUvAttr = laserGeometry.getAttribute('uv') as THREE.BufferAttribute;
  const laserVertexCount = laserPosAttr.count;

  const laserColumnCount = LASER_SEG_X + 1;
  const laserColX = new Float32Array(laserColumnCount);
  const laserTopIndices = new Int16Array(laserColumnCount).fill(-1);
  const laserBottomIndices = new Int16Array(laserColumnCount).fill(-1);

  for (let i = 0; i < laserVertexCount; i++) {
    const u = laserUvAttr.getX(i);
    const v = laserUvAttr.getY(i);
    const col = Math.min(LASER_SEG_X, Math.max(0, Math.round(u * LASER_SEG_X)));
    const x = THREE.MathUtils.lerp(-LASER_X_HALF, LASER_X_HALF, col / LASER_SEG_X);

    laserColX[col] = x;
    laserPosAttr.setXYZ(i, x, 0, 0);

    if (v > 0.5) {
      laserTopIndices[col] = i;
    } else {
      laserBottomIndices[col] = i;
    }
  }

  const laserMaterial = createCurvedLaserMaterial(dissolveUniforms);
  const laserMesh = new THREE.Mesh(laserGeometry, laserMaterial);
  laserMesh.name = 'oct_curved_laser_sheet';
  laserMesh.renderOrder = 5;
  laserMesh.frustumCulled = false;
  laserMesh.userData.skipMorphSample = true;
  laserMesh.userData.skipSurfaceSample = true;

  function updateLaserProfile(z: number): void {
    const posArray = laserPosAttr.array as Float32Array;
    for (let col = 0; col < laserColumnCount; col++) {
      const x = laserColX[col];
      evaluateRetinalStrataInto(x, z, strata);

      const yBottom = strata.bottomY - LASER_BOTTOM_DROP;
      const yTop = Math.max(yBottom + 0.04, strata.topY + LASER_TOP_LIFT);

      const topIdx = laserTopIndices[col];
      const botIdx = laserBottomIndices[col];
      if (topIdx >= 0) posArray[topIdx * 3 + 1] = yTop;
      if (botIdx >= 0) posArray[botIdx * 3 + 1] = yBottom;
    }
    laserPosAttr.needsUpdate = true;
    laserMesh.position.z = z;
  }

  updateLaserProfile(0);
  laserGeometry.computeBoundingBox();
  laserGeometry.computeBoundingSphere();

  group.add(laserMesh);

  // Moving Z-axis scan cursor line gliding along the coordinate floor
  const zCursorGeo = new THREE.BufferGeometry();
  zCursorGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [-COORD_CURSOR_HALF_W, COORD_CURSOR_Y, 0, COORD_CURSOR_HALF_W, COORD_CURSOR_Y, 0],
      3
    )
  );
  const zCursorMat = new THREE.LineBasicMaterial({
    color: 0xc4b5fd,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const movingAxisLine = new THREE.Line(zCursorGeo, zCursorMat);
  movingAxisLine.name = 'oct_moving_z_cursor';
  movingAxisLine.renderOrder = 5;
  movingAxisLine.frustumCulled = false;
  movingAxisLine.userData.skipMorphSample = true;
  movingAxisLine.userData.skipSurfaceSample = true;
  group.add(movingAxisLine);

  // Moving X-axis cross-scan hairline gliding smoothly over the curved top ILM contour
  const crossPos = new Float32Array((CROSS_SCAN_SEG_Z + 1) * 3);
  const crossGeo = new THREE.BufferGeometry();
  const crossPosAttr = new THREE.BufferAttribute(crossPos, 3);
  crossPosAttr.setUsage(THREE.DynamicDrawUsage);
  crossGeo.setAttribute('position', crossPosAttr);
  const crossMat = new THREE.LineBasicMaterial({
    color: 0x9b87f5,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
  });
  const crossScanLine = new THREE.Line(crossGeo, crossMat);
  crossScanLine.name = 'oct_moving_x_cross_scan';
  crossScanLine.renderOrder = 5;
  crossScanLine.frustumCulled = false;
  crossScanLine.userData.skipMorphSample = true;
  crossScanLine.userData.skipSurfaceSample = true;
  group.add(crossScanLine);

  function updateCrossScanProfile(x: number): void {
    const arr = crossPosAttr.array as Float32Array;
    for (let i = 0; i <= CROSS_SCAN_SEG_Z; i++) {
      const tz = i / CROSS_SCAN_SEG_Z;
      const z = THREE.MathUtils.lerp(-RETINA_DIMS.HALF_DEPTH, RETINA_DIMS.HALF_DEPTH, tz);
      evaluateRetinalStrataInto(x, z, strata);
      arr[i * 3] = x;
      arr[i * 3 + 1] = strata.topY + 0.024;
      arr[i * 3 + 2] = z;
    }
    crossPosAttr.needsUpdate = true;
  }
  updateCrossScanProfile(0);

  // Dirty-checking state (zero per-frame allocations, zero VBO churn on plateaus)
  let lastReconstructT = -1;
  let lastIsMobile: boolean | null = null;
  let lastScanZ = 0;
  let lastScanX = 0;
  const prevAlphas = new Float32Array(SLICE_COUNT_DESKTOP).fill(-1);

  const sliceUniforms = sliceMaterial.uniforms;
  const laserUniforms = laserMaterial.uniforms;
  const minScanZ = -RETINA_DIMS.HALF_DEPTH + LASER_Z_MARGIN;
  const maxScanZ = RETINA_DIMS.HALF_DEPTH - LASER_Z_MARGIN;

  function update(
    reconstructT: number,
    rpeReveal: number,
    scanZ: number,
    elapsedTime: number,
    isMobile: boolean
  ): void {
    const clampedReconstruct = clamp01(reconstructT);
    const clampedReveal = clamp01(rpeReveal);
    const clampedScanZ = THREE.MathUtils.clamp(scanZ, minScanZ, maxScanZ);

    // Gently reduce slice opacity as the glowing purple segmented RPE takes center stage
    const globalOpacity = THREE.MathUtils.lerp(
      GLOBAL_OPACITY_RECONSTRUCT,
      GLOBAL_OPACITY_RPE_REVEAL,
      clampedReveal
    );

    if (sliceUniforms.uGlobalOpacity) {
      sliceUniforms.uGlobalOpacity.value = globalOpacity;
    }
    if (sliceUniforms.uTime) {
      sliceUniforms.uTime.value = elapsedTime;
    }
    if (sliceUniforms.uScanZ) {
      sliceUniforms.uScanZ.value = clampedScanZ;
    }

    if (laserUniforms.uTime) {
      laserUniforms.uTime.value = elapsedTime;
    }
    if (laserUniforms.uOpacity) {
      laserUniforms.uOpacity.value = THREE.MathUtils.lerp(
        LASER_OPACITY_RECONSTRUCT,
        LASER_OPACITY_RPE_REVEAL,
        clampedReveal
      );
    }

    // Update per-slice alpha buffer only when reconstructT or viewport tier changes
    if (
      Math.abs(clampedReconstruct - lastReconstructT) > 1e-4 ||
      isMobile !== lastIsMobile
    ) {
      lastReconstructT = clampedReconstruct;
      lastIsMobile = isMobile;

      for (let i = 0; i < SLICE_COUNT_DESKTOP; i++) {
        const entry = sliceEntries[i];
        const allowed = !isMobile || entry.slotIndex < SLICE_COUNT_MOBILE;
        const alpha = allowed ? computeSliceAlpha(entry, clampedReconstruct) : 0;

        entry.mesh.visible = allowed && alpha > 0.002;

        if (Math.abs(alpha - prevAlphas[i]) > 1e-4) {
          prevAlphas[i] = alpha;
          const arr = entry.alphaArray;
          arr.fill(alpha);
          entry.alphaAttr.needsUpdate = true;
        }
      }
    }

    // Update laser sheet Y contour & moving coordinate rail cursor only when scanZ changes
    if (Math.abs(clampedScanZ - lastScanZ) > 1e-4) {
      lastScanZ = clampedScanZ;
      updateLaserProfile(clampedScanZ);
      movingAxisLine.position.z = clampedScanZ;
    }

    // Smooth counter-phase X cross-scan line gliding over the curved ILM bowl
    const scanX = Math.sin(elapsedTime * 0.31 + 0.9) * (RETINA_DIMS.HALF_WIDTH * 0.84);
    if (Math.abs(scanX - lastScanX) > 2e-3) {
      lastScanX = scanX;
      updateCrossScanProfile(scanX);
    }

    zCursorMat.opacity = THREE.MathUtils.lerp(0.75, 0.56, clampedReveal) * Math.max(0.25, clampedReconstruct);
    crossMat.opacity = THREE.MathUtils.lerp(0.58, 0.44, clampedReveal) * Math.max(0.25, clampedReconstruct);
  }

  function dispose(): void {
    for (let i = 0; i < sliceEntries.length; i++) {
      sliceEntries[i].geometry.dispose();
    }
    sliceMaterial.dispose();
    laserGeometry.dispose();
    laserMaterial.dispose();
    zCursorGeo.dispose();
    zCursorMat.dispose();
    crossGeo.dispose();
    crossMat.dispose();
  }

  return {
    group,
    sliceMeshes,
    laserMesh,
    update,
    dispose,
  };
}
