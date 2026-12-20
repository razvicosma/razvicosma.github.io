import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  RETINA_DIMS,
  evaluateRetinalStrataInto,
  evaluateTopIlmHeight,
  type RetinalStrata,
} from './retinaMath';

const DRUSEN_NORM_SCALE = 1 / 0.28;
const NORMAL_EPS = 0.01;
const MIN_SPAN = 0.05;

interface WallConfig {
  readonly faceId: number;
  readonly segments: number;
  readonly startX: number;
  readonly endX: number;
  readonly startZ: number;
  readonly endZ: number;
  readonly normalX: number;
  readonly normalZ: number;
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

function createIndexArray(vertexCount: number, indexCount: number): Uint16Array | Uint32Array {
  return vertexCount > 65535 ? new Uint32Array(indexCount) : new Uint16Array(indexCount);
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

/**
 * Curved concave ILM top surface spanning x ∈ [-HALF_WIDTH, +HALF_WIDTH],
 * z ∈ [-HALF_DEPTH, +HALF_DEPTH] with CCW winding viewed from +Y and exact
 * central-difference outward (+Y) vertex normals.
 *
 * Custom attributes:
 * - `aFoveaMask`: float, 1.0 near central fovea fading smoothly to 0.0 at rim
 * - `aDrusenUnder`: float, clamp01(strata.drusenAmp / 0.28)
 */
export function createRetinaTopSurfaceGeometry(segX = 112, segZ = 72): THREE.BufferGeometry {
  const cols = Math.max(1, Math.floor(segX));
  const rows = Math.max(1, Math.floor(segZ));
  const vxCount = cols + 1;
  const vzCount = rows + 1;
  const vertexCount = vxCount * vzCount;
  const indexCount = cols * rows * 6;

  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const foveaMask = new Float32Array(vertexCount);
  const drusenUnder = new Float32Array(vertexCount);
  const indices = createIndexArray(vertexCount, indexCount);

  const { HALF_WIDTH, HALF_DEPTH, WIDTH, DEPTH } = RETINA_DIMS;
  const invHalfWidth = 1 / HALF_WIDTH;
  const invHalfDepth = 1 / HALF_DEPTH;
  const invTwoEps = 1 / (2 * NORMAL_EPS);
  const strata = createStrataScratch();

  let vi = 0;
  for (let iz = 0; iz <= rows; iz++) {
    const v = iz / rows;
    const z = -HALF_DEPTH + v * DEPTH;
    const nz = z * invHalfDepth;
    const nzTerm = nz / 0.86;
    const nzTerm2 = nzTerm * nzTerm;

    for (let ix = 0; ix <= cols; ix++) {
      const u = ix / cols;
      const x = -HALF_WIDTH + u * WIDTH;
      const nx = x * invHalfWidth;
      const nxTerm = nx / 0.88;

      evaluateRetinalStrataInto(x, z, strata);
      const y = evaluateTopIlmHeight(x, z);

      const dHdx = (evaluateTopIlmHeight(x + NORMAL_EPS, z) - evaluateTopIlmHeight(x - NORMAL_EPS, z)) * invTwoEps;
      const dHdz = (evaluateTopIlmHeight(x, z + NORMAL_EPS) - evaluateTopIlmHeight(x, z - NORMAL_EPS)) * invTwoEps;

      // Cross product tZ × tX = (0, dHdz, 1) × (1, dHdx, 0) = (-dHdx, 1, -dHdz)
      const nLen = Math.hypot(dHdx, 1, dHdz);
      const invLen = 1 / nLen;

      const pIdx = vi * 3;
      positions[pIdx] = x;
      positions[pIdx + 1] = y;
      positions[pIdx + 2] = z;

      normals[pIdx] = -dHdx * invLen;
      normals[pIdx + 1] = invLen;
      normals[pIdx + 2] = -dHdz * invLen;

      const uvIdx = vi * 2;
      uvs[uvIdx] = u;
      uvs[uvIdx + 1] = v;

      // Elliptical macular window: 1.0 over central fovea, guaranteed 0.0 along outer rim
      const r = Math.sqrt(nxTerm * nxTerm + nzTerm2);
      foveaMask[vi] = 1 - smoothstep(0.38, 0.96, r);
      drusenUnder[vi] = clamp01(strata.drusenAmp * DRUSEN_NORM_SCALE);

      vi++;
    }
  }

  let ii = 0;
  for (let iz = 0; iz < rows; iz++) {
    const rowOffset = iz * vxCount;
    const nextRowOffset = rowOffset + vxCount;

    for (let ix = 0; ix < cols; ix++) {
      const a = rowOffset + ix;
      const b = a + 1;
      const c = nextRowOffset + ix;
      const d = c + 1;

      // CCW winding when viewed from +Y: (c - a) × (b - a) = +Y
      indices[ii++] = a;
      indices[ii++] = c;
      indices[ii++] = b;

      indices[ii++] = b;
      indices[ii++] = c;
      indices[ii++] = d;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute('aFoveaMask', new THREE.BufferAttribute(foveaMask, 1));
  geometry.setAttribute('aDrusenUnder', new THREE.BufferAttribute(drusenUnder, 1));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return geometry;
}

function buildPerimeterWall(config: WallConfig, rows: number, strata: RetinalStrata): THREE.BufferGeometry {
  const cols = config.segments;
  const colVerts = cols + 1;
  const rowVerts = rows + 1;
  const vertexCount = colVerts * rowVerts;
  const indexCount = cols * rows * 6;

  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const aStratT = new Float32Array(vertexCount);
  const aRpeT = new Float32Array(vertexCount);
  const aBruchT = new Float32Array(vertexCount);
  const aEzT = new Float32Array(vertexCount);
  const aOnlT = new Float32Array(vertexCount);
  const aDrusenAmp = new Float32Array(vertexCount);
  const aWallFace = new Float32Array(vertexCount);
  const indices = createIndexArray(vertexCount, indexCount);

  const dx = config.endX - config.startX;
  const dz = config.endZ - config.startZ;
  const { normalX, normalZ, faceId } = config;

  for (let col = 0; col <= cols; col++) {
    const u = col / cols;
    const x = config.startX + dx * u;
    const z = config.startZ + dz * u;

    evaluateRetinalStrataInto(x, z, strata);

    const { bottomY, topY, rpeY, bruchY, ezY, onlY, drusenAmp } = strata;
    const rawHeight = topY - bottomY;
    const span = Math.max(MIN_SPAN, rawHeight);
    const invSpan = 1 / span;

    const rpeT = (rpeY - bottomY) * invSpan;
    const bruchT = (bruchY - bottomY) * invSpan;
    const ezT = (ezY - bottomY) * invSpan;
    const onlT = (onlY - bottomY) * invSpan;
    const drusenNorm = clamp01(drusenAmp * DRUSEN_NORM_SCALE);

    for (let row = 0; row <= rows; row++) {
      const t = row / rows;
      const vi = row * colVerts + col;
      const pIdx = vi * 3;
      const uvIdx = vi * 2;

      positions[pIdx] = x;
      positions[pIdx + 1] = bottomY + rawHeight * t;
      positions[pIdx + 2] = z;

      normals[pIdx] = normalX;
      normals[pIdx + 1] = 0;
      normals[pIdx + 2] = normalZ;

      uvs[uvIdx] = u;
      uvs[uvIdx + 1] = t;

      aStratT[vi] = t;
      aRpeT[vi] = rpeT;
      aBruchT[vi] = bruchT;
      aEzT[vi] = ezT;
      aOnlT[vi] = onlT;
      aDrusenAmp[vi] = drusenNorm;
      aWallFace[vi] = faceId;
    }
  }

  let ii = 0;
  for (let row = 0; row < rows; row++) {
    const rowOffset = row * colVerts;
    const nextRowOffset = rowOffset + colVerts;

    for (let col = 0; col < cols; col++) {
      const a = rowOffset + col;
      const b = a + 1;
      const c = nextRowOffset + col;
      const d = c + 1;

      // Wall travel direction × (+Y) equals the outward normal for all 4 walls
      indices[ii++] = a;
      indices[ii++] = b;
      indices[ii++] = c;

      indices[ii++] = b;
      indices[ii++] = d;
      indices[ii++] = c;
    }
  }

  const wall = new THREE.BufferGeometry();
  wall.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  wall.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  wall.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  wall.setAttribute('aStratT', new THREE.BufferAttribute(aStratT, 1));
  wall.setAttribute('aRpeT', new THREE.BufferAttribute(aRpeT, 1));
  wall.setAttribute('aBruchT', new THREE.BufferAttribute(aBruchT, 1));
  wall.setAttribute('aEzT', new THREE.BufferAttribute(aEzT, 1));
  wall.setAttribute('aOnlT', new THREE.BufferAttribute(aOnlT, 1));
  wall.setAttribute('aDrusenAmp', new THREE.BufferAttribute(aDrusenAmp, 1));
  wall.setAttribute('aWallFace', new THREE.BufferAttribute(aWallFace, 1));
  wall.setIndex(new THREE.BufferAttribute(indices, 1));

  return wall;
}

/**
 * Builds and merges all 4 contoured vertical tissue cutaway walls wrapping
 * the exact perimeter (+Z front, -Z back, -X left, +X right) with outward CCW
 * winding and per-column normalized retinal layer strata attributes.
 *
 * Custom attributes:
 * - `aStratT`: normalized vertical coordinate t ∈ [0, 1]
 * - `aRpeT`, `aBruchT`, `aEzT`, `aOnlT`: layer boundaries normalized against span
 * - `aDrusenAmp`: clamp01(strata.drusenAmp / 0.28)
 * - `aWallFace`: 0 = +Z front, 1 = -Z back, 2 = -X left, 3 = +X right
 */
export function createRetinaCutawayWallsGeometry(
  segX = 112,
  segZ = 72,
  segY = 28,
): THREE.BufferGeometry {
  const colsX = Math.max(1, Math.floor(segX));
  const colsZ = Math.max(1, Math.floor(segZ));
  const rows = Math.max(1, Math.floor(segY));
  const { HALF_WIDTH, HALF_DEPTH } = RETINA_DIMS;

  const wallsConfig: readonly WallConfig[] = [
    // 0: +Z front wall (travel +X -> (+X) × (+Y) = +Z)
    {
      faceId: 0,
      segments: colsX,
      startX: -HALF_WIDTH,
      endX: HALF_WIDTH,
      startZ: HALF_DEPTH,
      endZ: HALF_DEPTH,
      normalX: 0,
      normalZ: 1,
    },
    // 1: -Z back wall (travel -X -> (-X) × (+Y) = -Z)
    {
      faceId: 1,
      segments: colsX,
      startX: HALF_WIDTH,
      endX: -HALF_WIDTH,
      startZ: -HALF_DEPTH,
      endZ: -HALF_DEPTH,
      normalX: 0,
      normalZ: -1,
    },
    // 2: -X left wall (travel +Z -> (+Z) × (+Y) = -X)
    {
      faceId: 2,
      segments: colsZ,
      startX: -HALF_WIDTH,
      endX: -HALF_WIDTH,
      startZ: -HALF_DEPTH,
      endZ: HALF_DEPTH,
      normalX: -1,
      normalZ: 0,
    },
    // 3: +X right wall (travel -Z -> (-Z) × (+Y) = +X)
    {
      faceId: 3,
      segments: colsZ,
      startX: HALF_WIDTH,
      endX: HALF_WIDTH,
      startZ: HALF_DEPTH,
      endZ: -HALF_DEPTH,
      normalX: 1,
      normalZ: 0,
    },
  ];

  const strata = createStrataScratch();
  const perWallGeometries: THREE.BufferGeometry[] = [];

  try {
    for (let i = 0; i < wallsConfig.length; i++) {
      perWallGeometries.push(buildPerimeterWall(wallsConfig[i], rows, strata));
    }

    const merged = mergeGeometries(perWallGeometries, false);
    if (!merged) {
      throw new Error('Failed to merge retinal cutaway wall geometries.');
    }

    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    return merged;
  } finally {
    for (let i = 0; i < perWallGeometries.length; i++) {
      perWallGeometries[i].dispose();
    }
  }
}
