import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  RETINA_DIMS,
  evaluateRetinalStrataInto,
  type RetinalStrata,
} from './retinaMath';

const TOP_PERIMETER_INSET = 0.006;
const SKIRT_PERIMETER_INSET = 0.006;
const DRUSEN_NORMALIZATION_HEIGHT = 0.28;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function createStrataScratch(): RetinalStrata {
  return {
    bottomY: 0,
    bruchY: 0,
    rpeY: 0,
    ezY: 0,
    onlY: 0,
    topY: 0,
    drusenAmp: 0,
  };
}

function createIndexArray(vertexCount: number, indexCount: number): Uint16Array | Uint32Array {
  return vertexCount > 65535 ? new Uint32Array(indexCount) : new Uint16Array(indexCount);
}

/**
 * High-resolution undulating segmented RPE top surface with steep clustered
 * drusen nodules and subtle tomographic contour attributes.
 *
 * Inset by `0.008` inside the cutaway walls to eliminate Z-fighting.
 */
export function createSegmentedRpeTopGeometry(
  segX = 128,
  segZ = 88,
): THREE.BufferGeometry {
  const cols = Math.max(1, Math.floor(segX));
  const rows = Math.max(1, Math.floor(segZ));
  const stride = cols + 1;
  const vertexCount = stride * (rows + 1);
  const indexCount = cols * rows * 6;

  const minX = -RETINA_DIMS.HALF_WIDTH + TOP_PERIMETER_INSET;
  const maxX = RETINA_DIMS.HALF_WIDTH - TOP_PERIMETER_INSET;
  const minZ = -RETINA_DIMS.HALF_DEPTH + TOP_PERIMETER_INSET;
  const maxZ = RETINA_DIMS.HALF_DEPTH - TOP_PERIMETER_INSET;
  const spanX = maxX - minX;
  const spanZ = maxZ - minZ;

  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const drusenHeights = new Float32Array(vertexCount);
  const terraceSteps = new Float32Array(vertexCount);
  const indices = createIndexArray(vertexCount, indexCount);

  const strata = createStrataScratch();
  const invCols = 1 / cols;
  const invRows = 1 / rows;
  const invDrusenNorm = 1 / DRUSEN_NORMALIZATION_HEIGHT;

  let vIdx = 0;
  for (let iz = 0; iz <= rows; iz++) {
    const v = iz * invRows;
    const z = minZ + v * spanZ;

    for (let ix = 0; ix <= cols; ix++) {
      const u = ix * invCols;
      const x = minX + u * spanX;

      evaluateRetinalStrataInto(x, z, strata);

      const p3 = vIdx * 3;
      positions[p3] = x;
      positions[p3 + 1] = strata.rpeY;
      positions[p3 + 2] = z;

      const p2 = vIdx * 2;
      uvs[p2] = u;
      uvs[p2 + 1] = v;

      drusenHeights[vIdx] = clamp01(strata.drusenAmp * invDrusenNorm);
      terraceSteps[vIdx] = strata.rpeY - strata.bruchY;

      vIdx++;
    }
  }

  let iIdx = 0;
  for (let iz = 0; iz < rows; iz++) {
    const rowStart = iz * stride;
    const nextRowStart = rowStart + stride;

    for (let ix = 0; ix < cols; ix++) {
      const a = rowStart + ix;
      const b = nextRowStart + ix;
      const c = nextRowStart + ix + 1;
      const d = rowStart + ix + 1;

      // CCW winding when viewed from +Y produces outward +Y normals.
      indices[iIdx++] = a;
      indices[iIdx++] = b;
      indices[iIdx++] = c;

      indices[iIdx++] = a;
      indices[iIdx++] = c;
      indices[iIdx++] = d;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute('aDrusenHeight', new THREE.BufferAttribute(drusenHeights, 1));
  geometry.setAttribute('aTerraceStep', new THREE.BufferAttribute(terraceSteps, 1));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return geometry;
}

interface SkirtEdgeParams {
  segments: number;
  xStart: number;
  zStart: number;
  xEnd: number;
  zEnd: number;
  normalX: number;
  normalZ: number;
  lipFace: number;
}

function buildSkirtEdgeGeometry(params: SkirtEdgeParams): THREE.BufferGeometry {
  const { segments, xStart, zStart, xEnd, zEnd, normalX, normalZ, lipFace } = params;
  const vertexCount = (segments + 1) * 2;
  const indexCount = segments * 6;

  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const lipFaces = new Float32Array(vertexCount);
  const lipDepths = new Float32Array(vertexCount);
  const indices = createIndexArray(vertexCount, indexCount);

  const strata = createStrataScratch();
  const invSegments = 1 / segments;
  const dx = xEnd - xStart;
  const dz = zEnd - zStart;
  const thickness = RETINA_DIMS.RPE_THICKNESS;

  for (let i = 0; i <= segments; i++) {
    const u = i * invSegments;
    const x = xStart + dx * u;
    const z = zStart + dz * u;

    evaluateRetinalStrataInto(x, z, strata);
    const topY = strata.rpeY;
    const bottomY = topY - thickness;

    const bIdx = i * 2;
    const tIdx = bIdx + 1;

    // Bottom edge vertex (aLipDepth = 0)
    const bp3 = bIdx * 3;
    positions[bp3] = x;
    positions[bp3 + 1] = bottomY;
    positions[bp3 + 2] = z;
    normals[bp3] = normalX;
    normals[bp3 + 1] = 0;
    normals[bp3 + 2] = normalZ;
    const bp2 = bIdx * 2;
    uvs[bp2] = u;
    uvs[bp2 + 1] = 0;
    lipFaces[bIdx] = lipFace;
    lipDepths[bIdx] = 0;

    // Top edge vertex (aLipDepth = 1)
    const tp3 = tIdx * 3;
    positions[tp3] = x;
    positions[tp3 + 1] = topY;
    positions[tp3 + 2] = z;
    normals[tp3] = normalX;
    normals[tp3 + 1] = 0;
    normals[tp3 + 2] = normalZ;
    const tp2 = tIdx * 2;
    uvs[tp2] = u;
    uvs[tp2 + 1] = 1;
    lipFaces[tIdx] = lipFace;
    lipDepths[tIdx] = 1;
  }

  let iIdx = 0;
  for (let i = 0; i < segments; i++) {
    const b0 = i * 2;
    const t0 = b0 + 1;
    const b1 = b0 + 2;
    const t1 = b0 + 3;

    // CCW winding with tangent x +Y matching the analytical outward face normal.
    indices[iIdx++] = b0;
    indices[iIdx++] = b1;
    indices[iIdx++] = t1;

    indices[iIdx++] = b0;
    indices[iIdx++] = t1;
    indices[iIdx++] = t0;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute('aLipFace', new THREE.BufferAttribute(lipFaces, 1));
  geometry.setAttribute('aLipDepth', new THREE.BufferAttribute(lipDepths, 1));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));

  return geometry;
}

/**
 * Continuous thick cross-section ribbon/skirt (`RPE_THICKNESS = 0.075`) wrapping
 * all 4 cutaway perimeter edges (`+Z`, `-Z`, `-X`, `+X`), inset by `0.004`.
 *
 * Face IDs stored in `aLipFace`:
 *   0 = +Z front, 1 = -Z back, 2 = -X left, 3 = +X right
 */
export function createSegmentedRpeSkirtGeometry(
  segX = 128,
  segZ = 88,
): THREE.BufferGeometry {
  const cols = Math.max(1, Math.floor(segX));
  const rows = Math.max(1, Math.floor(segZ));

  const halfX = RETINA_DIMS.HALF_WIDTH - SKIRT_PERIMETER_INSET;
  const halfZ = RETINA_DIMS.HALF_DEPTH - SKIRT_PERIMETER_INSET;

  const frontSkirt = buildSkirtEdgeGeometry({
    segments: cols,
    xStart: -halfX,
    zStart: halfZ,
    xEnd: halfX,
    zEnd: halfZ,
    normalX: 0,
    normalZ: 1,
    lipFace: 0,
  });

  const backSkirt = buildSkirtEdgeGeometry({
    segments: cols,
    xStart: halfX,
    zStart: -halfZ,
    xEnd: -halfX,
    zEnd: -halfZ,
    normalX: 0,
    normalZ: -1,
    lipFace: 1,
  });

  const leftSkirt = buildSkirtEdgeGeometry({
    segments: rows,
    xStart: -halfX,
    zStart: -halfZ,
    xEnd: -halfX,
    zEnd: halfZ,
    normalX: -1,
    normalZ: 0,
    lipFace: 2,
  });

  const rightSkirt = buildSkirtEdgeGeometry({
    segments: rows,
    xStart: halfX,
    zStart: halfZ,
    xEnd: halfX,
    zEnd: -halfZ,
    normalX: 1,
    normalZ: 0,
    lipFace: 3,
  });

  const edges = [frontSkirt, backSkirt, leftSkirt, rightSkirt];
  let merged: THREE.BufferGeometry | null = null;

  try {
    merged = mergeGeometries(edges, false);
  } finally {
    for (let i = 0; i < edges.length; i++) {
      edges[i].dispose();
    }
  }

  if (!merged) {
    throw new Error('Failed to merge segmented RPE perimeter skirt geometries.');
  }

  merged.computeBoundingBox();
  merged.computeBoundingSphere();

  return merged;
}
