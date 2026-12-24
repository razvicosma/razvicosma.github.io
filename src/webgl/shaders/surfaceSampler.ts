import * as THREE from 'three';
import { evalMorphFieldCPU, morphNoise3CPU } from './morphField';

export interface LocalSurfaceSampleResult {
  positions: Float32Array;
  normals: Float32Array;
  fields: Float32Array;
  center: THREE.Vector3;
  rmsRadius: number;
}

export interface PairedStratifiedBridgeBuffers {
  posA: Float32Array;
  normA: Float32Array;
  posB: Float32Array;
  normB: Float32Array;
  phase: Float32Array;
}

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _ab = new THREE.Vector3();
const _ac = new THREE.Vector3();
const _cross = new THREE.Vector3();
const _worldSample = new THREE.Vector3();
const _worldCenter = new THREE.Vector3();
const _instanceMat = new THREE.Matrix4();
const _worldMat = new THREE.Matrix4();
const _localMat = new THREE.Matrix4();
const _invRoot = new THREE.Matrix4();

const MIN_DETERMINANT = 1e-6;
const MIN_WORLD_DETERMINANT = 1e-9;
const MIN_TRIANGLE_AREA = 1e-9;
const MIN_NORMAL_LEN = 1e-6;
const MIN_TOTAL_AREA = 1e-8;
const FALLBACK_SHELL_RADIUS = 0.5;
const INITIAL_TRIANGLE_CAPACITY = 1024;
const GOLDEN_RATIO_CONJUGATE = 0.6180339887;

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

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0.5;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a | 0);
  let y = Math.abs(b | 0);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function shouldSkipObject(obj: THREE.Object3D): boolean {
  return (
    !obj.visible ||
    obj.userData?.skipMorphSample === true ||
    obj.userData?.skipSurfaceSample === true
  );
}

function getMeshSampleWeight(obj: THREE.Object3D): number {
  const raw = obj.userData?.morphSampleWeight;
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return raw > 0 ? raw : 0;
  }
  return 1.0;
}

interface TriangleBuffer {
  vertices: Float32Array;
  normals: Float32Array;
  areas: Float64Array;
  count: number;
  capacity: number;
  totalArea: number;
}

function createTriangleBuffer(withNormals: boolean): TriangleBuffer {
  return {
    vertices: new Float32Array(INITIAL_TRIANGLE_CAPACITY * 9),
    normals: withNormals ? new Float32Array(INITIAL_TRIANGLE_CAPACITY * 3) : new Float32Array(0),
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
  buf.vertices = nextVertices;

  if (buf.normals.length > 0) {
    const nextNormals = new Float32Array(nextCapacity * 3);
    nextNormals.set(buf.normals);
    buf.normals = nextNormals;
  }

  const nextAreas = new Float64Array(nextCapacity);
  nextAreas.set(buf.areas);
  buf.areas = nextAreas;
  buf.capacity = nextCapacity;
}

function appendGeometryTriangles(
  geometry: THREE.BufferGeometry,
  transform: THREE.Matrix4,
  detSign: number,
  areaWeight: number,
  buf: TriangleBuffer,
): void {
  if (areaWeight <= 0) return;

  const posAttr = geometry.attributes.position as
    | THREE.BufferAttribute
    | THREE.InterleavedBufferAttribute
    | undefined;
  if (!posAttr || posAttr.itemSize < 3 || posAttr.count < 3) return;

  const posCount = posAttr.count;
  const index = geometry.index;
  const triTotal = index ? Math.floor(index.count / 3) : Math.floor(posCount / 3);
  if (triTotal <= 0) return;

  const storeNormals = buf.normals.length > 0;
  const flipWinding = detSign < 0;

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

    _a.fromBufferAttribute(posAttr, i0).applyMatrix4(transform);
    _b.fromBufferAttribute(posAttr, i1).applyMatrix4(transform);
    _c.fromBufferAttribute(posAttr, i2).applyMatrix4(transform);

    if (!isFiniteVec3(_a) || !isFiniteVec3(_b) || !isFiniteVec3(_c)) continue;

    _ab.subVectors(_b, _a);
    _ac.subVectors(_c, _a);
    _cross.crossVectors(_ab, _ac);
    const crossLen = _cross.length();
    const area = 0.5 * crossLen;

    if (!Number.isFinite(area) || area <= MIN_TRIANGLE_AREA) continue;
    const weightedArea = area * areaWeight;
    if (!Number.isFinite(weightedArea) || weightedArea <= MIN_TRIANGLE_AREA) continue;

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

    if (storeNormals) {
      const nOffset = buf.count * 3;
      if (crossLen > MIN_NORMAL_LEN) {
        const invLen = (flipWinding ? -1 : 1) / crossLen;
        buf.normals[nOffset] = _cross.x * invLen;
        buf.normals[nOffset + 1] = _cross.y * invLen;
        buf.normals[nOffset + 2] = _cross.z * invLen;
      } else {
        buf.normals[nOffset] = 0;
        buf.normals[nOffset + 1] = 1;
        buf.normals[nOffset + 2] = 0;
      }
    }

    buf.totalArea += weightedArea;
    buf.areas[buf.count] = buf.totalArea;
    buf.count += 1;
  }
}

function collectWorldMeshTriangles(obj: THREE.Object3D, buf: TriangleBuffer): void {
  if (shouldSkipObject(obj)) return;

  const weight = getMeshSampleWeight(obj);
  if (weight > 0) {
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
          const det = _worldMat.determinant();
          if (Math.abs(det) < MIN_WORLD_DETERMINANT) continue;
          appendGeometryTriangles(geometry, _worldMat, det, weight, buf);
        }
      }
    } else {
      const maybeMesh = obj as THREE.Mesh;
      if (maybeMesh.isMesh && maybeMesh.geometry && hasFiniteMatrix(maybeMesh.matrixWorld)) {
        const det = maybeMesh.matrixWorld.determinant();
        if (Math.abs(det) >= MIN_WORLD_DETERMINANT) {
          appendGeometryTriangles(maybeMesh.geometry, maybeMesh.matrixWorld, det, weight, buf);
        }
      }
    }
  }

  const children = obj.children;
  for (let i = 0; i < children.length; i++) {
    collectWorldMeshTriangles(children[i], buf);
  }
}

function collectLocalMeshTriangles(
  obj: THREE.Object3D,
  invRoot: THREE.Matrix4,
  buf: TriangleBuffer,
): void {
  // Traversing top-down from rootGroup guarantees any skipped ancestor halts the whole subtree.
  if (shouldSkipObject(obj)) return;

  const weight = getMeshSampleWeight(obj);
  if (weight > 0) {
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
          _localMat.multiplyMatrices(invRoot, _worldMat);
          if (!hasFiniteMatrix(_localMat)) continue;
          const det = _localMat.determinant();
          if (!Number.isFinite(det) || Math.abs(det) < MIN_DETERMINANT) continue;
          appendGeometryTriangles(geometry, _localMat, det, weight, buf);
        }
      }
    } else {
      const maybeMesh = obj as THREE.Mesh;
      if (maybeMesh.isMesh && maybeMesh.geometry && hasFiniteMatrix(maybeMesh.matrixWorld)) {
        _localMat.multiplyMatrices(invRoot, maybeMesh.matrixWorld);
        if (hasFiniteMatrix(_localMat)) {
          const det = _localMat.determinant();
          if (Number.isFinite(det) && Math.abs(det) >= MIN_DETERMINANT) {
            appendGeometryTriangles(maybeMesh.geometry, _localMat, det, weight, buf);
          }
        }
      }
    }
  }

  const children = obj.children;
  for (let i = 0; i < children.length; i++) {
    collectLocalMeshTriangles(children[i], invRoot, buf);
  }
}

function populateSphericalFallback(
  positions: Float32Array,
  normals: Float32Array | null,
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
    const nx = sinPhi * Math.cos(theta);
    const ny = u;
    const nz = sinPhi * Math.sin(theta);
    const offset = i * 3;
    positions[offset] = cx + FALLBACK_SHELL_RADIUS * nx;
    positions[offset + 1] = cy + FALLBACK_SHELL_RADIUS * ny;
    positions[offset + 2] = cz + FALLBACK_SHELL_RADIUS * nz;
    if (normals) {
      normals[offset] = nx;
      normals[offset + 1] = ny;
      normals[offset + 2] = nz;
    }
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

  const buf = createTriangleBuffer(false);
  collectWorldMeshTriangles(group, buf);

  if (buf.count === 0 || buf.totalArea <= MIN_TOTAL_AREA || !Number.isFinite(buf.totalArea)) {
    populateSphericalFallback(rawSamples, null, sampleCount, group.position, rand);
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

/**
 * Samples `count` root-local surface points and unit outward face normals across all visible
 * Mesh and InstancedMesh descendants of `rootGroup`.
 *
 * Positions and normals are stored in `rootGroup` local space so particle morphs stay locked
 * to live moving/rotating scene rigs, while `fields` are evaluated in world space by default
 * (`worldSpaceField = true`) to match `morphDissolve.ts` exactly at capture pose.
 */
export function sampleGroupSurfaceLocalWithNormals(
  rootGroup: THREE.Object3D,
  count: number,
  seed: number,
  mode: number,
  span: number,
  noiseScale: number,
  worldSpaceField = true,
): LocalSurfaceSampleResult {
  const sampleCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  if (sampleCount === 0) {
    return {
      positions: new Float32Array(0),
      normals: new Float32Array(0),
      fields: new Float32Array(0),
      center: new THREE.Vector3(),
      rmsRadius: 0,
    };
  }

  const rand = createMulberry32(seed);
  const positions = new Float32Array(sampleCount * 3);
  const normals = new Float32Array(sampleCount * 3);
  const fields = new Float32Array(sampleCount);

  rootGroup.updateMatrixWorld(true);
  if (hasFiniteMatrix(rootGroup.matrixWorld) && Math.abs(rootGroup.matrixWorld.determinant()) >= MIN_WORLD_DETERMINANT) {
    _invRoot.copy(rootGroup.matrixWorld).invert();
  } else {
    _invRoot.identity();
  }

  const buf = createTriangleBuffer(true);
  collectLocalMeshTriangles(rootGroup, _invRoot, buf);

  const center = new THREE.Vector3();
  let rmsRadius = FALLBACK_SHELL_RADIUS;

  if (buf.count === 0 || buf.totalArea <= MIN_TOTAL_AREA || !Number.isFinite(buf.totalArea)) {
    populateSphericalFallback(positions, normals, sampleCount, center, rand);
  } else {
    const cdf = buf.areas;
    const vertices = buf.vertices;
    const triNormals = buf.normals;
    const triCount = buf.count;
    const totalArea = buf.totalArea;

    let sumX = 0;
    let sumY = 0;
    let sumZ = 0;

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
      const nOffset = lo * 3;
      const dstOffset = i * 3;

      const px = w0 * vertices[vOffset] + w1 * vertices[vOffset + 3] + w2 * vertices[vOffset + 6];
      const py = w0 * vertices[vOffset + 1] + w1 * vertices[vOffset + 4] + w2 * vertices[vOffset + 7];
      const pz = w0 * vertices[vOffset + 2] + w1 * vertices[vOffset + 5] + w2 * vertices[vOffset + 8];

      positions[dstOffset] = px;
      positions[dstOffset + 1] = py;
      positions[dstOffset + 2] = pz;

      normals[dstOffset] = triNormals[nOffset];
      normals[dstOffset + 1] = triNormals[nOffset + 1];
      normals[dstOffset + 2] = triNormals[nOffset + 2];

      sumX += px;
      sumY += py;
      sumZ += pz;
    }

    const invCount = 1 / sampleCount;
    center.set(sumX * invCount, sumY * invCount, sumZ * invCount);

    let sumSqDist = 0;
    for (let i = 0; i < sampleCount; i++) {
      const offset = i * 3;
      const dx = positions[offset] - center.x;
      const dy = positions[offset + 1] - center.y;
      const dz = positions[offset + 2] - center.z;
      sumSqDist += dx * dx + dy * dy + dz * dz;
    }
    const rms = Math.sqrt(sumSqDist * invCount);
    rmsRadius = Number.isFinite(rms) && rms > 1e-4 ? rms : FALLBACK_SHELL_RADIUS;
  }

  const useWorld = worldSpaceField && hasFiniteMatrix(rootGroup.matrixWorld);
  if (useWorld) {
    _worldCenter.copy(center).applyMatrix4(rootGroup.matrixWorld);
  } else {
    _worldCenter.copy(center);
  }

  for (let i = 0; i < sampleCount; i++) {
    const offset = i * 3;
    let fx = positions[offset];
    let fy = positions[offset + 1];
    let fz = positions[offset + 2];

    if (useWorld) {
      _worldSample.set(fx, fy, fz).applyMatrix4(rootGroup.matrixWorld);
      fx = _worldSample.x;
      fy = _worldSample.y;
      fz = _worldSample.z;
    }

    const fBase = evalMorphFieldCPU(
      fx,
      fy,
      fz,
      _worldCenter.x,
      _worldCenter.y,
      _worldCenter.z,
      span,
      mode,
    );
    const fNoise = morphNoise3CPU(fx * noiseScale, fy * noiseScale, fz * noiseScale) * 0.24;
    fields[i] = clamp01(fBase + fNoise);
  }

  return { positions, normals, fields, center, rmsRadius };
}

/**
 * Pairs source and destination surface samples along matching dissolve-front/azimuthal order
 * and scatters draw slots via a coprime golden-ratio Weyl permutation so overlapping translucent
 * bridge particles blend evenly across all progress values.
 */
export function pairAndStratifyBridgeSamples(
  src: LocalSurfaceSampleResult,
  dst: LocalSurfaceSampleResult,
  count: number,
): PairedStratifiedBridgeBuffers {
  const n = Math.min(
    Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0,
    Math.floor(src.positions.length / 3),
    Math.floor(dst.positions.length / 3),
    src.fields.length,
    dst.fields.length,
  );

  if (n === 0) {
    return {
      posA: new Float32Array(0),
      normA: new Float32Array(0),
      posB: new Float32Array(0),
      normB: new Float32Array(0),
      phase: new Float32Array(0),
    };
  }

  const keysA = new Float64Array(n);
  const keysB = new Float64Array(n);
  const orderA = new Int32Array(n);
  const orderB = new Int32Array(n);

  const invTwoPi = 1 / (Math.PI * 2);
  const scx = src.center.x;
  const scz = src.center.z;
  const dcx = dst.center.x;
  const dcz = dst.center.z;

  for (let i = 0; i < n; i++) {
    const o = i * 3;
    const azA = Math.atan2(src.positions[o + 2] - scz, src.positions[o] - scx) * invTwoPi;
    const azB = Math.atan2(dst.positions[o + 2] - dcz, dst.positions[o] - dcx) * invTwoPi;
    keysA[i] = 4.0 * src.fields[i] + 0.45 * azA;
    // Reversed so pieces land in the order the new object appears.
    keysB[i] = 4.0 * (1.0 - dst.fields[i]) + 0.45 * azB;
    orderA[i] = i;
    orderB[i] = i;
  }

  orderA.sort((a, b) => keysA[a] - keysA[b]);
  orderB.sort((a, b) => keysB[a] - keysB[b]);

  let step = Math.max(1, Math.round(n * GOLDEN_RATIO_CONJUGATE));
  if (n > 1) {
    while (gcd(step, n) !== 1) {
      step = (step + 1) % n;
      if (step === 0) step = 1;
    }
  } else {
    step = 1;
  }

  const posA = new Float32Array(n * 3);
  const normA = new Float32Array(n * 3);
  const posB = new Float32Array(n * 3);
  const normB = new Float32Array(n * 3);
  const phase = new Float32Array(n * 2);

  for (let k = 0; k < n; k++) {
    const dstSlot = (k * step) % n;
    const ia = orderA[k];
    const ib = orderB[k];

    const dst3 = dstSlot * 3;
    const a3 = ia * 3;
    const b3 = ib * 3;

    posA[dst3] = src.positions[a3];
    posA[dst3 + 1] = src.positions[a3 + 1];
    posA[dst3 + 2] = src.positions[a3 + 2];

    normA[dst3] = src.normals[a3];
    normA[dst3 + 1] = src.normals[a3 + 1];
    normA[dst3 + 2] = src.normals[a3 + 2];

    posB[dst3] = dst.positions[b3];
    posB[dst3 + 1] = dst.positions[b3 + 1];
    posB[dst3 + 2] = dst.positions[b3 + 2];

    normB[dst3] = dst.normals[b3];
    normB[dst3 + 1] = dst.normals[b3 + 1];
    normB[dst3 + 2] = dst.normals[b3 + 2];

    const birthT = 0.22 + 0.25 * src.fields[ia];
    const landT = Math.min(0.985, Math.max(0.54 + 0.24 * (1.0 - dst.fields[ib]), birthT + 0.26));

    const p2 = dstSlot * 2;
    phase[p2] = birthT;
    phase[p2 + 1] = landT;
  }

  return { posA, normA, posB, normB, phase };
}
