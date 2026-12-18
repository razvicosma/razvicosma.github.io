import * as THREE from 'three';

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _ab = new THREE.Vector3();
const _ac = new THREE.Vector3();
const _cross = new THREE.Vector3();
const _instanceMat = new THREE.Matrix4();
const _worldMat = new THREE.Matrix4();

const MIN_DETERMINANT = 1e-9;
const MIN_TRIANGLE_AREA = 1e-9;
const MIN_TOTAL_AREA = 1e-8;
const FALLBACK_SHELL_RADIUS = 0.5;
const INITIAL_TRIANGLE_CAPACITY = 1024;

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hasFiniteMatrix(matrix: THREE.Matrix4): boolean {
  const e = matrix.elements;
  for (let i = 0; i < 16; i++) {
    if (!Number.isFinite(e[i])) return false;
  }
  return true;
}

function isFiniteVec3(v: THREE.Vector3): boolean {
  return Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
}

interface TriangleBuffer {
  vertices: Float32Array;
  areas: Float64Array;
  count: number;
  capacity: number;
  totalArea: number;
}

function createTriangleBuffer(): TriangleBuffer {
  return {
    vertices: new Float32Array(INITIAL_TRIANGLE_CAPACITY * 9),
    areas: new Float64Array(INITIAL_TRIANGLE_CAPACITY),
    count: 0,
    capacity: INITIAL_TRIANGLE_CAPACITY,
    totalArea: 0,
  };
}

function ensureTriangleCapacity(buf: TriangleBuffer): void {
  if (buf.count < buf.capacity) return;
  const nextCapacity = buf.capacity * 2;
  const nextVertices = new Float32Array(nextCapacity * 9);
  nextVertices.set(buf.vertices);
  const nextAreas = new Float64Array(nextCapacity);
  nextAreas.set(buf.areas);
  buf.vertices = nextVertices;
  buf.areas = nextAreas;
  buf.capacity = nextCapacity;
}

function appendGeometryTriangles(
  geometry: THREE.BufferGeometry,
  worldMatrix: THREE.Matrix4,
  buf: TriangleBuffer,
): void {
  const posAttr = geometry.attributes.position as
    | THREE.BufferAttribute
    | THREE.InterleavedBufferAttribute
    | undefined;
  if (!posAttr || posAttr.itemSize < 3 || posAttr.count < 3) return;

  const posCount = posAttr.count;
  const index = geometry.index;
  const triTotal = index ? Math.floor(index.count / 3) : Math.floor(posCount / 3);
  if (triTotal <= 0) return;

  for (let t = 0; t < triTotal; t++) {
    const base = t * 3;
    const i0 = index ? index.getX(base) : base;
    const i1 = index ? index.getX(base + 1) : base + 1;
    const i2 = index ? index.getX(base + 2) : base + 2;

    if (
      i0 < 0 || i0 >= posCount ||
      i1 < 0 || i1 >= posCount ||
      i2 < 0 || i2 >= posCount
    ) {
      continue;
    }

    _a.fromBufferAttribute(posAttr, i0).applyMatrix4(worldMatrix);
    _b.fromBufferAttribute(posAttr, i1).applyMatrix4(worldMatrix);
    _c.fromBufferAttribute(posAttr, i2).applyMatrix4(worldMatrix);

    if (!isFiniteVec3(_a) || !isFiniteVec3(_b) || !isFiniteVec3(_c)) continue;

    _ab.subVectors(_b, _a);
    _ac.subVectors(_c, _a);
    _cross.crossVectors(_ab, _ac);
    const area = 0.5 * _cross.length();

    if (!Number.isFinite(area) || area <= MIN_TRIANGLE_AREA) continue;

    ensureTriangleCapacity(buf);
    const vOffset = buf.count * 9;
    buf.vertices[vOffset] = _a.x;
    buf.vertices[vOffset + 1] = _a.y;
    buf.vertices[vOffset + 2] = _a.z;
    buf.vertices[vOffset + 3] = _b.x;
    buf.vertices[vOffset + 4] = _b.y;
    buf.vertices[vOffset + 5] = _b.z;
    buf.vertices[vOffset + 6] = _c.x;
    buf.vertices[vOffset + 7] = _c.y;
    buf.vertices[vOffset + 8] = _c.z;

    buf.totalArea += area;
    buf.areas[buf.count] = buf.totalArea;
    buf.count += 1;
  }
}

function collectMeshTriangles(obj: THREE.Object3D, buf: TriangleBuffer): void {
  if (!obj.visible || obj.userData?.skipMorphSample === true) return;

  const maybeInstanced = obj as THREE.InstancedMesh;
  if (maybeInstanced.isInstancedMesh) {
    const geometry = maybeInstanced.geometry;
    const instanceMatrix = maybeInstanced.instanceMatrix;
    if (geometry && instanceMatrix && hasFiniteMatrix(maybeInstanced.matrixWorld)) {
      const instanceTotal = Math.min(maybeInstanced.count, instanceMatrix.count);
      for (let i = 0; i < instanceTotal; i++) {
        maybeInstanced.getMatrixAt(i, _instanceMat);
        if (!hasFiniteMatrix(_instanceMat)) continue;
        _worldMat.multiplyMatrices(maybeInstanced.matrixWorld, _instanceMat);
        if (!hasFiniteMatrix(_worldMat)) continue;
        if (Math.abs(_worldMat.determinant()) < MIN_DETERMINANT) continue;
        appendGeometryTriangles(geometry, _worldMat, buf);
      }
    }
  } else {
    const maybeMesh = obj as THREE.Mesh;
    if (maybeMesh.isMesh && maybeMesh.geometry && hasFiniteMatrix(maybeMesh.matrixWorld)) {
      if (Math.abs(maybeMesh.matrixWorld.determinant()) >= MIN_DETERMINANT) {
        appendGeometryTriangles(maybeMesh.geometry, maybeMesh.matrixWorld, buf);
      }
    }
  }

  const children = obj.children;
  for (let i = 0; i < children.length; i++) {
    collectMeshTriangles(children[i], buf);
  }
}

function populateSphericalFallback(
  out: Float32Array,
  sampleCount: number,
  center: THREE.Vector3,
  rand: () => number,
): void {
  const cx = Number.isFinite(center.x) ? center.x : 0;
  const cy = Number.isFinite(center.y) ? center.y : 0;
  const cz = Number.isFinite(center.z) ? center.z : 0;

  for (let i = 0; i < sampleCount; i++) {
    const u = rand() * 2 - 1;
    const theta = rand() * Math.PI * 2;
    const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));
    const r = FALLBACK_SHELL_RADIUS;
    const offset = i * 3;
    out[offset] = cx + r * sinPhi * Math.cos(theta);
    out[offset + 1] = cy + r * u;
    out[offset + 2] = cz + r * sinPhi * Math.sin(theta);
  }
}

function sortSpatiallyCoherent(unsorted: Float32Array, sampleCount: number): Float32Array {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  for (let i = 0; i < sampleCount; i++) {
    const offset = i * 3;
    const x = unsorted[offset];
    const y = unsorted[offset + 1];
    const z = unsorted[offset + 2];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }

  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;

  const keys = new Float64Array(sampleCount);
  const order = new Int32Array(sampleCount);

  for (let i = 0; i < sampleCount; i++) {
    const offset = i * 3;
    const x = unsorted[offset];
    const y = unsorted[offset + 1];
    const z = unsorted[offset + 2];
    keys[i] = Math.atan2(z - cz, x - cx) * 0.55 + (y - cy) * 1.15;
    order[i] = i;
  }

  order.sort((a, b) => keys[a] - keys[b]);

  const sorted = new Float32Array(sampleCount * 3);
  for (let i = 0; i < sampleCount; i++) {
    const srcOffset = order[i] * 3;
    const dstOffset = i * 3;
    sorted[dstOffset] = unsorted[srcOffset];
    sorted[dstOffset + 1] = unsorted[srcOffset + 1];
    sorted[dstOffset + 2] = unsorted[srcOffset + 2];
  }

  return sorted;
}

/**
 * Samples `count` world-space surface points across all visible Mesh and InstancedMesh
 * descendants of `group`, weighted strictly by world-space triangle area and ordered
 * coherently along a helical/azimuthal key to avoid criss-crossing during particle morphs.
 */
export function sampleGroupSurface(
  group: THREE.Object3D,
  count: number,
  seed = 1337,
): Float32Array {
  const sampleCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  if (sampleCount === 0) return new Float32Array(0);

  const rand = createMulberry32(seed);
  const rawSamples = new Float32Array(sampleCount * 3);

  group.updateMatrixWorld(true);

  const buf = createTriangleBuffer();
  collectMeshTriangles(group, buf);

  if (buf.count === 0 || buf.totalArea <= MIN_TOTAL_AREA || !Number.isFinite(buf.totalArea)) {
    populateSphericalFallback(rawSamples, sampleCount, group.position, rand);
    return sortSpatiallyCoherent(rawSamples, sampleCount);
  }

  const cdf = buf.areas;
  const vertices = buf.vertices;
  const triCount = buf.count;
  const totalArea = buf.totalArea;

  for (let i = 0; i < sampleCount; i++) {
    const target = rand() * totalArea;
    let lo = 0;
    let hi = triCount - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (cdf[mid] < target) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }

    const r1 = rand();
    const r2 = rand();
    const su = Math.sqrt(r1);
    const w0 = 1 - su;
    const w1 = su * (1 - r2);
    const w2 = su * r2;

    const vOffset = lo * 9;
    const dstOffset = i * 3;
    rawSamples[dstOffset] =
      w0 * vertices[vOffset] + w1 * vertices[vOffset + 3] + w2 * vertices[vOffset + 6];
    rawSamples[dstOffset + 1] =
      w0 * vertices[vOffset + 1] + w1 * vertices[vOffset + 4] + w2 * vertices[vOffset + 7];
    rawSamples[dstOffset + 2] =
      w0 * vertices[vOffset + 2] + w1 * vertices[vOffset + 5] + w2 * vertices[vOffset + 8];
  }

  return sortSpatiallyCoherent(rawSamples, sampleCount);
}
