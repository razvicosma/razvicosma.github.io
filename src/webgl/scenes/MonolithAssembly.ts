import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  MORPH_BRIDGES,
  clamp01,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  smootherstep,
  smoothstep,
} from '../shaders/morphField';
import {
  applyMorphDissolve,
  createMorphDissolveUniforms,
  type MorphDissolveUniforms,
} from '../shaders/morphDissolve';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';

const LAMELLA_COUNT = 18;
const DIFFRACTION_RIB_COUNT = 12;
const RING_MID_NOTCH_COUNT = 24;
const KERF_YS: readonly number[] = [-0.76, 0.0, 0.76];
const KERF_HALF_WIDTH = 0.035;
const KERF_DEPTH = 0.036;
const RIDGE_X = 0.28;
const RIDGE_HEIGHT = 0.065;
const SHELL_CORE_DEPTH = 0.46;
const SHELL_BEVEL_THICKNESS = 0.14;
const SHELL_BEVEL_SIZE = 0.085;
const SHELL_CAP_Z = SHELL_CORE_DEPTH * 0.5 + SHELL_BEVEL_THICKNESS; // 0.37
const SHELL_TARGET_HEIGHT = 3.8;
const GLASS_PROGRAM_CACHE_KEY = 'monolith-glass-diffraction-v1';

// Right-shell (+X) outer shoulder contour & inner aperture contour in unscaled shape XY
const SHELL_OUTER_PTS: ReadonlyArray<[number, number]> = [
  [0.03, -1.78],
  [0.34, -1.78],
  [0.54, -1.56],
  [0.54, -0.96],
  [0.46, -0.82],
  [0.46, -0.46],
  [0.56, -0.32],
  [0.56, 0.34],
  [0.46, 0.48],
  [0.46, 0.84],
  [0.54, 0.98],
  [0.54, 1.54],
  [0.24, 1.78],
  [0.03, 1.78],
];

const SHELL_INNER_PTS: ReadonlyArray<[number, number]> = [
  [0.03, 1.78],
  [0.03, 0.88],
  [0.18, 0.72],
  [0.18, -0.72],
  [0.03, -0.88],
  [0.03, -1.78],
];

function requireMergedGeometry(
  parts: THREE.BufferGeometry[],
  label: string
): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const part of parts) {
    part.dispose();
  }
  if (!merged) {
    throw new Error(`MonolithAssembly: failed to merge ${label}`);
  }
  return merged;
}

/** Compute the sculpted dihedral ridge + horizontal kerf offset along |Z| at (x, y). */
function evalShellSurfaceOffset(x: number, y: number): number {
  const ax = Math.abs(x);
  let ridge = 0;
  if (ax <= RIDGE_X) {
    ridge = RIDGE_HEIGHT * clamp01((ax - 0.03) / (RIDGE_X - 0.03));
  } else {
    ridge = RIDGE_HEIGHT * clamp01((0.56 - ax) / (0.56 - RIDGE_X));
  }

  let kerf = 0;
  for (let i = 0; i < KERF_YS.length; i++) {
    const dy = Math.abs(y - KERF_YS[i]);
    if (dy < KERF_HALF_WIDTH) {
      const kt = 1.0 - dy / KERF_HALF_WIDTH;
      if (kt > kerf) kerf = kt;
    }
  }

  return ridge - kerf * KERF_DEPTH;
}

/**
 * Exact plane-triangle slicer for non-indexed geometries so dihedral ridge and
 * horizontal kerf channels align cleanly along straight architectural creases.
 */
function sliceNonIndexedByPlane(
  source: THREE.BufferGeometry,
  axis: 0 | 1,
  planeValue: number
): THREE.BufferGeometry {
  const posAttr = source.attributes.position;
  const uvAttr = source.attributes.uv;
  const triCount = Math.floor(posAttr.count / 3);
  const outPos: number[] = [];
  const outUv: number[] = [];
  const hasUv = Boolean(uvAttr);
  const eps = 1e-6;

  const pushVert = (x: number, y: number, z: number, u: number, v: number): void => {
    outPos.push(x, y, z);
    if (hasUv) outUv.push(u, v);
  };

  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    const i1 = i0 + 1;
    const i2 = i0 + 2;

    const verts: Array<[number, number, number, number, number, number]> = [
      [
        posAttr.getX(i0),
        posAttr.getY(i0),
        posAttr.getZ(i0),
        hasUv ? uvAttr.getX(i0) : 0,
        hasUv ? uvAttr.getY(i0) : 0,
        (axis === 0 ? posAttr.getX(i0) : posAttr.getY(i0)) - planeValue,
      ],
      [
        posAttr.getX(i1),
        posAttr.getY(i1),
        posAttr.getZ(i1),
        hasUv ? uvAttr.getX(i1) : 0,
        hasUv ? uvAttr.getY(i1) : 0,
        (axis === 0 ? posAttr.getX(i1) : posAttr.getY(i1)) - planeValue,
      ],
      [
        posAttr.getX(i2),
        posAttr.getY(i2),
        posAttr.getZ(i2),
        hasUv ? uvAttr.getX(i2) : 0,
        hasUv ? uvAttr.getY(i2) : 0,
        (axis === 0 ? posAttr.getX(i2) : posAttr.getY(i2)) - planeValue,
      ],
    ];

    const posSide: number[] = [];
    const negSide: number[] = [];
    for (let k = 0; k < 3; k++) {
      if (verts[k][5] >= eps) posSide.push(k);
      else if (verts[k][5] <= -eps) negSide.push(k);
    }

    if (posSide.length === 0 || negSide.length === 0) {
      for (let k = 0; k < 3; k++) {
        pushVert(verts[k][0], verts[k][1], verts[k][2], verts[k][3], verts[k][4]);
      }
      continue;
    }

    // Identify the lone vertex index (preserving cyclic order a, b, c)
    let loneIdx = -1;
    if (posSide.length === 1 && negSide.length === 2) loneIdx = posSide[0];
    else if (negSide.length === 1 && posSide.length === 2) loneIdx = negSide[0];

    if (loneIdx === -1) {
      // One vertex lies directly on the plane, the other two straddle it
      const zeroIdx = posSide[0] !== 0 && negSide[0] !== 0 ? 0 : posSide[0] !== 1 && negSide[0] !== 1 ? 1 : 2;
      const bIdx = (zeroIdx + 1) % 3;
      const cIdx = (zeroIdx + 2) % 3;
      const a = verts[zeroIdx];
      const b = verts[bIdx];
      const c = verts[cIdx];
      const tbc = b[5] / (b[5] - c[5]);
      const mx = b[0] + (c[0] - b[0]) * tbc;
      const my = b[1] + (c[1] - b[1]) * tbc;
      const mz = b[2] + (c[2] - b[2]) * tbc;
      const mu = b[3] + (c[3] - b[3]) * tbc;
      const mv = b[4] + (c[4] - b[4]) * tbc;

      pushVert(a[0], a[1], a[2], a[3], a[4]);
      pushVert(b[0], b[1], b[2], b[3], b[4]);
      pushVert(mx, my, mz, mu, mv);

      pushVert(a[0], a[1], a[2], a[3], a[4]);
      pushVert(mx, my, mz, mu, mv);
      pushVert(c[0], c[1], c[2], c[3], c[4]);
      continue;
    }

    const a = verts[loneIdx];
    const b = verts[(loneIdx + 1) % 3];
    const c = verts[(loneIdx + 2) % 3];
    const tab = a[5] / (a[5] - b[5]);
    const tac = a[5] / (a[5] - c[5]);

    const abx = a[0] + (b[0] - a[0]) * tab;
    const aby = a[1] + (b[1] - a[1]) * tab;
    const abz = a[2] + (b[2] - a[2]) * tab;
    const abu = a[3] + (b[3] - a[3]) * tab;
    const abv = a[4] + (b[4] - a[4]) * tab;

    const acx = a[0] + (c[0] - a[0]) * tac;
    const acy = a[1] + (c[1] - a[1]) * tac;
    const acz = a[2] + (c[2] - a[2]) * tac;
    const acu = a[3] + (c[3] - a[3]) * tac;
    const acv = a[4] + (c[4] - a[4]) * tac;

    pushVert(a[0], a[1], a[2], a[3], a[4]);
    pushVert(abx, aby, abz, abu, abv);
    pushVert(acx, acy, acz, acu, acv);

    pushVert(abx, aby, abz, abu, abv);
    pushVert(b[0], b[1], b[2], b[3], b[4]);
    pushVert(c[0], c[1], c[2], c[3], c[4]);

    pushVert(abx, aby, abz, abu, abv);
    pushVert(c[0], c[1], c[2], c[3], c[4]);
    pushVert(acx, acy, acz, acu, acv);
  }

  const next = new THREE.BufferGeometry();
  next.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
  if (hasUv) {
    next.setAttribute('uv', new THREE.Float32BufferAttribute(outUv, 2));
  }
  source.dispose();
  return next;
}

/**
 * Compute area-weighted crease normals (~24 deg threshold) so the dihedral ridge
 * and horizontal kerf grooves hold razor-crisp machined specular edges.
 */
function computeCreaseNormals(geometry: THREE.BufferGeometry, cosThreshold = 0.91): void {
  const pos = geometry.attributes.position;
  const count = pos.count;
  const triCount = Math.floor(count / 3);

  const faceNormals = new Float32Array(triCount * 3);
  const faceAreas = new Float32Array(triCount);
  const buckets = new Map<string, number[]>();

  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    const i1 = i0 + 1;
    const i2 = i0 + 2;

    const ax = pos.getX(i0);
    const ay = pos.getY(i0);
    const az = pos.getZ(i0);
    const e1x = pos.getX(i1) - ax;
    const e1y = pos.getY(i1) - ay;
    const e1z = pos.getZ(i1) - az;
    const e2x = pos.getX(i2) - ax;
    const e2y = pos.getY(i2) - ay;
    const e2z = pos.getZ(i2) - az;

    const cx = e1y * e2z - e1z * e2y;
    const cy = e1z * e2x - e1x * e2z;
    const cz = e1x * e2y - e1y * e2x;
    const len = Math.hypot(cx, cy, cz);

    const t3 = t * 3;
    if (len > 1e-8) {
      faceNormals[t3] = cx / len;
      faceNormals[t3 + 1] = cy / len;
      faceNormals[t3 + 2] = cz / len;
      faceAreas[t] = len;
    } else {
      faceNormals[t3] = 0;
      faceNormals[t3 + 1] = 0;
      faceNormals[t3 + 2] = 1;
      faceAreas[t] = 0;
    }

    for (let k = 0; k < 3; k++) {
      const vi = i0 + k;
      const key = `${Math.round(pos.getX(vi) * 1000)},${Math.round(pos.getY(vi) * 1000)},${Math.round(pos.getZ(vi) * 1000)}`;
      let list = buckets.get(key);
      if (!list) {
        list = [];
        buckets.set(key, list);
      }
      list.push(t);
    }
  }

  const normals = new Float32Array(count * 3);
  for (let t = 0; t < triCount; t++) {
    const t3 = t * 3;
    const fnx = faceNormals[t3];
    const fny = faceNormals[t3 + 1];
    const fnz = faceNormals[t3 + 2];

    for (let k = 0; k < 3; k++) {
      const vi = t * 3 + k;
      const key = `${Math.round(pos.getX(vi) * 1000)},${Math.round(pos.getY(vi) * 1000)},${Math.round(pos.getZ(vi) * 1000)}`;
      const adj = buckets.get(key);

      let sx = 0;
      let sy = 0;
      let sz = 0;
      if (adj) {
        for (let j = 0; j < adj.length; j++) {
          const ot = adj[j];
          const ot3 = ot * 3;
          const onx = faceNormals[ot3];
          const ony = faceNormals[ot3 + 1];
          const onz = faceNormals[ot3 + 2];
          if (fnx * onx + fny * ony + fnz * onz >= cosThreshold) {
            const w = faceAreas[ot];
            sx += onx * w;
            sy += ony * w;
            sz += onz * w;
          }
        }
      }

      const slen = Math.hypot(sx, sy, sz);
      const v3 = vi * 3;
      if (slen > 1e-8) {
        normals[v3] = sx / slen;
        normals[v3 + 1] = sy / slen;
        normals[v3 + 2] = sz / slen;
      } else {
        normals[v3] = fnx;
        normals[v3 + 1] = fny;
        normals[v3 + 2] = fnz;
      }
    }
  }

  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
}

/** Assign normal-based triplanar brushed UVs: (abs(nx) > abs(nz) ? z : x, y). */
function assignTriplanarBrushedUVs(geometry: THREE.BufferGeometry, scale = 0.45): void {
  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  if (!pos || !norm) return;

  let uv = geometry.attributes.uv as THREE.BufferAttribute | undefined;
  if (!uv || uv.count !== pos.count) {
    uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);
    geometry.setAttribute('uv', uv);
  }

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = norm.getX(i);
    const nz = norm.getZ(i);
    const u = (Math.abs(nx) > Math.abs(nz) ? z : x) * scale;
    const v = y * scale;
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
}

/**
 * Build a sculpted half-shell profile in the XY plane with proper CCW winding
 * for either the right (+1) or left (-1) side so normals always face outward.
 */
function createShellShape(side: 1 | -1): THREE.Shape {
  const rawPts: ReadonlyArray<[number, number]> = [
    ...SHELL_OUTER_PTS,
    ...SHELL_INNER_PTS.slice(1, SHELL_INNER_PTS.length - 1),
  ];

  const pts =
    side === 1
      ? rawPts
      : rawPts
          .slice()
          .reverse()
          .map(([x, y]): [number, number] => [-x, y]);

  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  return shape;
}

function createShellGeometry(side: 1 | -1): {
  geometry: THREE.BufferGeometry;
  scaleY: number;
} {
  const shape = createShellShape(side);
  const extruded = new THREE.ExtrudeGeometry(shape, {
    depth: SHELL_CORE_DEPTH,
    bevelEnabled: true,
    bevelThickness: SHELL_BEVEL_THICKNESS,
    bevelSize: SHELL_BEVEL_SIZE,
    bevelSegments: 3,
    curveSegments: 8,
  });

  extruded.translate(0, 0, -SHELL_CORE_DEPTH * 0.5);
  extruded.computeBoundingBox();

  let scaleY = 1.0;
  if (extruded.boundingBox) {
    const height = extruded.boundingBox.max.y - extruded.boundingBox.min.y;
    if (height > 0) {
      scaleY = SHELL_TARGET_HEIGHT / height;
      extruded.scale(1, scaleY, 1);
    }
  }

  let sculpted: THREE.BufferGeometry = extruded.toNonIndexed();
  extruded.dispose();

  // Slice straight architectural seams for the vertical dihedral ridge and 3 kerf channels
  sculpted = sliceNonIndexedByPlane(sculpted, 0, side * RIDGE_X);
  for (let k = 0; k < KERF_YS.length; k++) {
    const ky = KERF_YS[k];
    sculpted = sliceNonIndexedByPlane(sculpted, 1, ky - KERF_HALF_WIDTH);
    sculpted = sliceNonIndexedByPlane(sculpted, 1, ky);
    sculpted = sliceNonIndexedByPlane(sculpted, 1, ky + KERF_HALF_WIDTH);
  }

  // Displace front & back armor faces along Z with the dihedral ridge and kerfs
  const pos = sculpted.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const faceMask = smoothstep(0.18, 0.30, Math.abs(z));
    if (faceMask > 0) {
      const zDir = z >= 0 ? 1 : -1;
      const offset = evalShellSurfaceOffset(x, y) * faceMask;
      pos.setZ(i, z + zDir * offset);
    }
  }
  pos.needsUpdate = true;

  computeCreaseNormals(sculpted, 0.91);
  assignTriplanarBrushedUVs(sculpted, 0.45);
  sculpted.computeBoundingSphere();
  return { geometry: sculpted, scaleY };
}

/** Build a merged front+back filleted tube hugging a shell contour on the sculpted surface. */
function createShellContourTubeGeometry(
  basePts: ReadonlyArray<[number, number]>,
  side: 1 | -1,
  scaleY: number,
  radius: number,
  xNudge: number,
  zBias: number,
  tubularSegments: number,
  radialSegments: number
): THREE.BufferGeometry {
  const scaled: Array<[number, number]> = basePts.map(([x, y]) => [
    (x + xNudge) * side,
    y * scaleY,
  ]);

  // Insert micro-fillet points around sharp architectural corners to prevent kinks
  const filleted: Array<[number, number]> = [];
  const chamfer = 0.022;
  for (let i = 0; i < scaled.length; i++) {
    const curr = scaled[i];
    if (i > 0 && i < scaled.length - 1) {
      const prev = scaled[i - 1];
      const next = scaled[i + 1];
      const dPrev = Math.hypot(curr[0] - prev[0], curr[1] - prev[1]);
      const dNext = Math.hypot(next[0] - curr[0], next[1] - curr[1]);
      const cPrev = Math.min(chamfer, dPrev * 0.28);
      const cNext = Math.min(chamfer, dNext * 0.28);

      if (dPrev > 1e-4) {
        filleted.push([
          curr[0] - ((curr[0] - prev[0]) / dPrev) * cPrev,
          curr[1] - ((curr[1] - prev[1]) / dPrev) * cPrev,
        ]);
      }
      if (dNext > 1e-4) {
        filleted.push([
          curr[0] + ((next[0] - curr[0]) / dNext) * cNext,
          curr[1] + ((next[1] - curr[1]) / dNext) * cNext,
        ]);
      }
    } else {
      filleted.push(curr);
    }
  }

  const sides: THREE.BufferGeometry[] = [];
  for (const zSign of [1, -1] as const) {
    const curvePts = filleted.map(([x, y]) => {
      const z = zSign * (SHELL_CAP_Z + zBias + evalShellSurfaceOffset(x, y));
      return new THREE.Vector3(x, y, z);
    });
    const curve = new THREE.CatmullRomCurve3(curvePts, false, 'centripetal', 0.08);
    sides.push(new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false));
  }

  return requireMergedGeometry(sides, 'shell contour tube');
}

function createHexCoreGeometry(): THREE.BufferGeometry {
  const radius = 0.36;
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const rawHex = new THREE.ExtrudeGeometry(shape, {
    depth: 2.32,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.065,
    bevelSegments: 3,
    curveSegments: 1,
  });
  rawHex.translate(0, 0, -1.16);
  rawHex.rotateX(Math.PI / 2);

  // Non-indexed flat facet normals so every crystal plane flashes crisp softbox reflections
  const flatHex = rawHex.toNonIndexed();
  rawHex.dispose();
  flatHex.computeVertexNormals();
  flatHex.computeBoundingSphere();
  return flatHex;
}

function createDiffractionRibsGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const ribRadius = 0.145;
  for (let i = 0; i < DIFFRACTION_RIB_COUNT; i++) {
    const angle = (i / DIFFRACTION_RIB_COUNT) * Math.PI * 2;
    const rib = new THREE.BoxGeometry(0.010, 2.10, 0.085);
    rib.translate(0, 0, ribRadius);
    rib.rotateY(angle);
    parts.push(rib);
  }
  const merged = requireMergedGeometry(parts, 'diffraction ribs');
  merged.computeBoundingSphere();
  return merged;
}

function createSteppedRingGeometry(
  innerR: number,
  outerR: number,
  halfHeight: number,
  hasGroove: boolean
): THREE.LatheGeometry {
  const midR = innerR + (outerR - innerR) * 0.55;
  const bevel = Math.min(0.025, halfHeight * 0.32);

  const profile: THREE.Vector2[] = [
    new THREE.Vector2(innerR + bevel, -halfHeight),
    new THREE.Vector2(midR, -halfHeight),
    new THREE.Vector2(midR, -halfHeight * 0.62),
    new THREE.Vector2(outerR - bevel, -halfHeight * 0.62),
    new THREE.Vector2(outerR, -halfHeight * 0.62 + bevel),
  ];

  const lipOut = outerR + 0.014;
  const lipChamfer = 0.008;

  if (hasGroove) {
    profile.push(
      new THREE.Vector2(outerR, -halfHeight * 0.24),
      new THREE.Vector2(outerR - 0.032, -halfHeight * 0.15),
      new THREE.Vector2(outerR - 0.032, halfHeight * 0.15),
      new THREE.Vector2(outerR, halfHeight * 0.24)
    );
  } else {
    profile.push(
      new THREE.Vector2(outerR, -halfHeight * 0.22),
      new THREE.Vector2(lipOut, -halfHeight * 0.22 + lipChamfer),
      new THREE.Vector2(lipOut, halfHeight * 0.22 - lipChamfer),
      new THREE.Vector2(outerR, halfHeight * 0.22)
    );
  }

  profile.push(
    new THREE.Vector2(outerR, halfHeight * 0.62 - bevel),
    new THREE.Vector2(outerR - bevel, halfHeight * 0.62),
    new THREE.Vector2(midR, halfHeight * 0.62),
    new THREE.Vector2(midR, halfHeight),
    new THREE.Vector2(innerR + bevel, halfHeight),
    new THREE.Vector2(innerR, halfHeight - bevel),
    new THREE.Vector2(innerR, -halfHeight + bevel),
    new THREE.Vector2(innerR + bevel, -halfHeight)
  );

  const geometry = new THREE.LatheGeometry(profile, 56);
  geometry.computeVertexNormals();
  assignTriplanarBrushedUVs(geometry, 0.45);
  return geometry;
}

/** 24 precision vernier micro-index notches seated inside ringMid's outer groove. */
function createRingMidNotchesGeometry(outerR: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < RING_MID_NOTCH_COUNT; i++) {
    const isCardinal = i % 6 === 0;
    const angle = (i / RING_MID_NOTCH_COUNT) * Math.PI * 2;
    const notchH = isCardinal ? 0.068 : 0.042;
    const notchW = isCardinal ? 0.014 : 0.010;
    const notchD = isCardinal ? 0.028 : 0.022;
    const notch = new THREE.BoxGeometry(notchW, notchH, notchD);
    notch.translate(0, 0, outerR - 0.012);
    notch.rotateY(angle);
    parts.push(notch);
  }
  const merged = requireMergedGeometry(parts, 'ringMid notches');
  merged.computeBoundingSphere();
  return merged;
}

function createLamellaGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.2, -0.075);
  shape.lineTo(0.16, -0.075);
  shape.lineTo(0.23, -0.02);
  shape.lineTo(0.23, 0.02);
  shape.lineTo(0.16, 0.075);
  shape.lineTo(-0.2, 0.075);
  shape.lineTo(-0.24, 0.032);
  shape.lineTo(-0.24, -0.032);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.008,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -0.011);
  geometry.rotateX(Math.PI / 2);
  geometry.computeVertexNormals();
  assignTriplanarBrushedUVs(geometry, 0.65);
  return geometry;
}

/**
 * Patch the smoked-amethyst optical glass core with BOTH world-space morph dissolve v2
 * AND Fresnel chromatic rim dispersion (#6E56CF -> #C4B5FD -> #ECEAF4) + traveling
 * internal diffraction bands (zero pow(0) NaNs).
 */
function patchGlassCoreMaterial(
  material: THREE.MeshPhysicalMaterial,
  dissolveUniforms: MorphDissolveUniforms,
  timeUniform: { value: number }
): void {
  applyMorphDissolve(material, dissolveUniforms, 'glass');
  const dissolveCompile = material.onBeforeCompile;

  material.customProgramCacheKey = () => GLASS_PROGRAM_CACHE_KEY;
  material.onBeforeCompile = (shader, renderer) => {
    dissolveCompile.call(material, shader, renderer);
    shader.uniforms.uDiffTime = timeUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying float vGlassLocalY;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\nvGlassLocalY = position.y;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nuniform float uDiffTime;\nvarying float vGlassLocalY;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
#include <emissivemap_fragment>
{
  float gVLen = length(vViewPosition);
  vec3 gViewDir = gVLen > 0.0001 ? vViewPosition / gVLen : vec3(0.0, 0.0, 1.0);
  float gNLen = length(normal);
  vec3 gNormal = gNLen > 0.0001 ? normal / gNLen : vec3(0.0, 0.0, 1.0);
  float gNdotV = clamp(abs(dot(gNormal, gViewDir)), 0.0, 1.0);
  float gOm = 1.0 - gNdotV;
  float gFresnel = gOm * gOm * gOm;

  vec3 dispDeep = vec3(0.431, 0.337, 0.812);
  vec3 dispMid  = vec3(0.769, 0.710, 0.992);
  vec3 dispHigh = vec3(0.925, 0.918, 0.957);
  vec3 dispColor = gFresnel < 0.5
    ? mix(dispDeep, dispMid, gFresnel * 2.0)
    : mix(dispMid, dispHigh, (gFresnel - 0.5) * 2.0);

  float diffWaveA = sin(vGlassLocalY * 14.0 - uDiffTime * 1.4);
  float diffWaveB = sin(vGlassLocalY * 22.0 + uDiffTime * 0.9 + gOm * 3.14159265);
  float diffBand = smoothstep(0.35, 1.0, diffWaveA) * 0.65
    + smoothstep(0.55, 1.0, diffWaveB) * 0.35;

  totalEmissiveRadiance += dispColor * (gFresnel * 0.82 + diffBand * (0.14 + 0.28 * gFresnel));
}
`
      );
  };

  material.needsUpdate = true;
}

export function createMonolithAssembly(textures: StudioTextures): SceneAssembly {
  const group = new THREE.Group();
  group.name = 'MonolithAssembly';

  const pivotGroup = new THREE.Group();
  pivotGroup.name = 'MonolithPivot';
  group.add(pivotGroup);

  const solidGroup = new THREE.Group();
  solidGroup.name = 'MonolithSolids';
  pivotGroup.add(solidGroup);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Shared synchronized morph dissolve uniforms for Bridge 0 (Monolith -> Chronometer)
  const bridge0 = MORPH_BRIDGES[0];
  const dissolveUniforms = createMorphDissolveUniforms({
    mode: bridge0.modeA,
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    peelAmp: 0.14,
    swirlAmp: 0.09,
    peelBand: 0.18,
    direction: 1.0,
  });
  const glassDiffTimeUniform = { value: 0 };

  // 1. Faceted Satin-Obsidian Armor Shells + Recessed Iris Waveguide + Chamfer Catchlight Rib
  const rightShellBuilt = createShellGeometry(1);
  const leftShellBuilt = createShellGeometry(-1);
  geometries.push(rightShellBuilt.geometry, leftShellBuilt.geometry);

  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a192b,
    emissive: new THREE.Color('#131126'),
    emissiveIntensity: 0.20,
    metalness: 0.80,
    roughness: 0.30,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.20, 0.20),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.55,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(shellMaterial);
  applyMorphDissolve(shellMaterial, dissolveUniforms);

  const shellRight = new THREE.Mesh(rightShellBuilt.geometry, shellMaterial);
  shellRight.name = 'MonolithShellRight';
  const shellLeft = new THREE.Mesh(leftShellBuilt.geometry, shellMaterial);
  shellLeft.name = 'MonolithShellLeft';
  solidGroup.add(shellLeft, shellRight);

  // Recessed luminous iris inner seam tracing both shell aperture edges
  const seamGeoRight = createShellContourTubeGeometry(
    SHELL_INNER_PTS,
    1,
    rightShellBuilt.scaleY,
    0.011,
    0.004,
    -0.006,
    72,
    8
  );
  const seamGeoLeft = createShellContourTubeGeometry(
    SHELL_INNER_PTS,
    -1,
    leftShellBuilt.scaleY,
    0.011,
    0.004,
    -0.006,
    72,
    8
  );
  geometries.push(seamGeoRight, seamGeoLeft);

  const seamMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9B87F5'),
    emissive: new THREE.Color('#9B87F5'),
    emissiveIntensity: 0.80,
    roughness: 0.18,
    metalness: 0.22,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(seamMaterial);
  applyMorphDissolve(seamMaterial, dissolveUniforms);

  const seamRight = new THREE.Mesh(seamGeoRight, seamMaterial);
  seamRight.name = 'MonolithInnerWaveguideRight';
  const seamLeft = new THREE.Mesh(seamGeoLeft, seamMaterial);
  seamLeft.name = 'MonolithInnerWaveguideLeft';
  shellRight.add(seamRight);
  shellLeft.add(seamLeft);

  // Brushed silver-lavender chamfer catchlight rib along both outer shoulder contours
  const ribGeoRight = createShellContourTubeGeometry(
    SHELL_OUTER_PTS,
    1,
    rightShellBuilt.scaleY,
    0.0075,
    0.002,
    -0.002,
    96,
    8
  );
  const ribGeoLeft = createShellContourTubeGeometry(
    SHELL_OUTER_PTS,
    -1,
    leftShellBuilt.scaleY,
    0.0075,
    0.002,
    -0.002,
    96,
    8
  );
  geometries.push(ribGeoRight, ribGeoLeft);

  const chamferRibMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#B8B4D4'),
    metalness: 0.94,
    roughness: 0.18,
    envMapIntensity: 1.65,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(chamferRibMaterial);
  applyMorphDissolve(chamferRibMaterial, dissolveUniforms);

  const ribRight = new THREE.Mesh(ribGeoRight, chamferRibMaterial);
  ribRight.name = 'MonolithChamferRibRight';
  const ribLeft = new THREE.Mesh(ribGeoLeft, chamferRibMaterial);
  ribLeft.name = 'MonolithChamferRibLeft';
  shellRight.add(ribRight);
  shellLeft.add(ribLeft);

  // 2. Optical Glass Diffraction Core + Central Filament + 12 Radial Diffraction Ribs
  const hexCoreGeo = createHexCoreGeometry();
  geometries.push(hexCoreGeo);

  const glassCoreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x513fa0,
    emissive: new THREE.Color('#2a1f58'),
    emissiveIntensity: 0.32,
    roughness: 0.10,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.0,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
  });
  materials.push(glassCoreMaterial);
  patchGlassCoreMaterial(glassCoreMaterial, dissolveUniforms, glassDiffTimeUniform);

  const glassCore = new THREE.Mesh(hexCoreGeo, glassCoreMaterial);
  glassCore.name = 'OpticalGlassCore';
  glassCore.renderOrder = 2;
  solidGroup.add(glassCore);

  const filamentGeo = new THREE.CylinderGeometry(0.025, 0.025, 2.75, 16);
  geometries.push(filamentGeo);

  const filamentMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9B87F5'),
    emissive: new THREE.Color('#9B87F5'),
    emissiveIntensity: 1.0,
    roughness: 0.15,
    metalness: 0.1,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(filamentMaterial);
  applyMorphDissolve(filamentMaterial, dissolveUniforms);

  const opticalFilament = new THREE.Mesh(filamentGeo, filamentMaterial);
  opticalFilament.name = 'OpticalCoreFilament';
  opticalFilament.renderOrder = 1;
  glassCore.add(opticalFilament);

  const diffRibsGeo = createDiffractionRibsGeometry();
  geometries.push(diffRibsGeo);

  const diffRibsMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7C69DB'),
    emissive: new THREE.Color('#6E56CF'),
    emissiveIntensity: 0.42,
    metalness: 0.86,
    roughness: 0.20,
    envMapIntensity: 1.5,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(diffRibsMaterial);
  applyMorphDissolve(diffRibsMaterial, dissolveUniforms);

  const diffRibsMesh = new THREE.Mesh(diffRibsGeo, diffRibsMaterial);
  diffRibsMesh.name = 'OpticalDiffractionRibs';
  diffRibsMesh.renderOrder = 1;
  glassCore.add(diffRibsMesh);

  // 3. Precision-Lathed Titanium Calibration Rings (56 radial segments + 24 micro-index notches on ringMid)
  const ringTopGeo = createSteppedRingGeometry(0.45, 0.62, 0.11, false);
  const ringMidGeo = createSteppedRingGeometry(0.49, 0.74, 0.15, true);
  const ringMidNotchesGeo = createRingMidNotchesGeometry(0.74);
  geometries.push(ringTopGeo, ringMidGeo, ringMidNotchesGeo);

  const ringMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2b2844'),
    metalness: 0.86,
    roughness: 0.26,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.12, 0.12),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.35,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(ringMaterial);
  applyMorphDissolve(ringMaterial, dissolveUniforms);

  function buildCalibrationRing(
    name: string,
    geometry: THREE.LatheGeometry,
    baseY: number
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, ringMaterial);
    mesh.name = name;
    mesh.position.y = baseY;
    solidGroup.add(mesh);
    return mesh;
  }

  const ringTop = buildCalibrationRing('CalibrationRingTop', ringTopGeo, 0.76);
  const ringMid = buildCalibrationRing('CalibrationRingMid', ringMidGeo, 0.0);
  const ringBot = buildCalibrationRing('CalibrationRingBottom', ringTopGeo, -0.76);

  const ringMidNotches = new THREE.Mesh(ringMidNotchesGeo, chamferRibMaterial);
  ringMidNotches.name = 'CalibrationRingMidNotches';
  ringMid.add(ringMidNotches);

  // 4. Instanced Signal Lamellae (18 wafers alternating obsidian indigo & #9B87F5 iris tint)
  const lamellaGeo = createLamellaGeometry();
  geometries.push(lamellaGeo);

  // Base color is pure white so instanceColor multiplies cleanly without crushing obsidian or iris tints
  const lamellaMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.85,
    roughness: 0.18,
    emissive: new THREE.Color('#6E56CF'),
    emissiveIntensity: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.14,
    normalMap: textures.brushedNormal,
    normalScale: new THREE.Vector2(0.08, 0.08),
    roughnessMap: textures.brushedRoughness,
    envMapIntensity: 1.65,
    transparent: false,
    opacity: 1.0,
    depthWrite: true,
  });
  materials.push(lamellaMaterial);
  applyMorphDissolve(lamellaMaterial, dissolveUniforms);

  const lamellaeMesh = new THREE.InstancedMesh(lamellaGeo, lamellaMaterial, LAMELLA_COUNT);
  lamellaeMesh.name = 'SignalLamellae';
  lamellaeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  solidGroup.add(lamellaeMesh);

  // Precomputed static lookup tables & alternating obsidian/iris instance colors
  const lamellaNormIdx = new Float32Array(LAMELLA_COUNT);
  const lamellaCosFan = new Float32Array(LAMELLA_COUNT);
  const lamellaSinFan = new Float32Array(LAMELLA_COUNT);
  const lamellaYRest = new Float32Array(LAMELLA_COUNT);
  const lamellaYExplode = new Float32Array(LAMELLA_COUNT);
  const lamellaFanYaw = new Float32Array(LAMELLA_COUNT);
  const lamellaRestYawBase = new Float32Array(LAMELLA_COUNT);

  const obsidianTint = new THREE.Color('#2B2848');
  const irisTint = new THREE.Color('#9B87F5');

  for (let i = 0; i < LAMELLA_COUNT; i++) {
    const norm = i / (LAMELLA_COUNT - 1) - 0.5;
    const fanAngle = (i / LAMELLA_COUNT) * Math.PI * 2 + 0.35;
    lamellaNormIdx[i] = norm;
    lamellaCosFan[i] = Math.cos(fanAngle);
    lamellaSinFan[i] = Math.sin(fanAngle);
    lamellaYRest[i] = norm * 1.64;
    lamellaYExplode[i] = norm * 2.42;
    lamellaFanYaw[i] = -fanAngle + Math.PI * 0.5;
    lamellaRestYawBase[i] = norm * 0.32;

    lamellaeMesh.setColorAt(i, i % 2 === 1 ? irisTint : obsidianTint);
  }
  if (lamellaeMesh.instanceColor) {
    lamellaeMesh.instanceColor.needsUpdate = true;
  }

  // Pre-allocated scratch objects & cached state for zero-GC updates
  const lamellaDummy = new THREE.Object3D();
  const centerScratch = new THREE.Vector3();
  let lastTime = Number.NaN;
  let lastExplodeT = Number.NaN;
  let lastIdleAtten = Number.NaN;
  let lastIsMobile: boolean | null = null;

  function update(
    progress: number,
    time: number,
    pointer: PointerState,
    isMobile: boolean
  ): void {
    const p = clamp01(progress);

    if (p >= 0.265) {
      group.visible = false;
      return;
    }
    group.visible = true;

    // Smooth 4-stratum explosion (0.085 -> 0.170), full showcase across 0.170 -> 0.205+
    const explodeT = smootherstep(0.085, 0.170, p);

    // Desktop: generous top/bottom headroom clearing SCROLL TO EXPLORE;
    // Mobile: high & scaled down cleanly so exploded shells clear the 2x2 Scene 2 pillar grid
    if (isMobile) {
      group.position.set(0, 0.92 + 0.14 * explodeT, 0);
      group.scale.setScalar(0.72 - 0.18 * explodeT);
      lastIsMobile = true;
    } else if (lastIsMobile !== false) {
      group.position.set(0, 0.06, 0);
      group.scale.setScalar(0.90);
      lastIsMobile = false;
    }

    // Bridge 0 exit dissolve (0.205 -> 0.260, mode 0: Y bottom->top, direction: +1.0)
    const morphT = clamp01((p - bridge0.pStart) / (bridge0.pEnd - bridge0.pStart));
    const dissolveAmt = computeDissolveAmounts(morphT).dissolveA;

    dissolveUniforms.uMorphAmount.value = dissolveAmt;
    dissolveUniforms.uMorphMode.value = bridge0.modeA;
    dissolveUniforms.uMorphDirection.value = 1.0;

    if (group.parent) {
      group.updateWorldMatrix(true, false);
      group.getWorldPosition(centerScratch);
    } else {
      centerScratch.copy(group.position);
    }
    dissolveUniforms.uMorphCenter.value.copy(centerScratch);

    // Advance glass core internal diffraction bands
    glassDiffTimeUniform.value = time;

    // Attenuate idle breathing cleanly to 0 by p = 0.200
    const idleAtten = 1.0 - smoothstep(0.140, 0.200, p);
    pivotGroup.position.y = Math.sin(time * 0.85) * 0.055 * idleAtten;

    // Damp pointer parallax cleanly across morph bridge window
    const parallaxDamp = computeMorphParallaxDamping(p);
    const pointerMix = (pointer.active ? 1.0 : 0.35) * parallaxDamp;
    const tiltAtten = 1.0 - 0.55 * explodeT;
    const pointerYaw = pointer.smoothX * 0.22 * pointerMix * tiltAtten;
    const pointerPitch = pointer.smoothY * 0.14 * pointerMix * tiltAtten;

    const baseYaw = 0.24;
    const earlyYaw = baseYaw + 0.35 * smoothstep(0.0, 0.11, p);
    const scrollYaw = earlyYaw * (1.0 - explodeT) + Math.PI * explodeT;

    pivotGroup.rotation.y =
      scrollYaw + pointerYaw + Math.sin(time * 0.42) * 0.04 * (1.0 - explodeT) * idleAtten;
    pivotGroup.rotation.x =
      pointerPitch + Math.cos(time * 0.38) * 0.025 * (1.0 - explodeT) * idleAtten;

    // Luminance ramp on recessed aperture optical waveguide (0.80 -> 1.35 with explode)
    seamMaterial.emissiveIntensity = 0.80 + 0.55 * explodeT;

    // Stratum 1: Outer chamfered shells widen cleanly (1.28 spread, -0.18 Z)
    const shellSpreadX = 0.015 + 1.265 * explodeT;
    const shellOffsetZ = -0.18 * explodeT;
    shellLeft.position.set(-shellSpreadX, 0, shellOffsetZ);
    shellLeft.rotation.z = 0.08 * explodeT;
    shellRight.position.set(shellSpreadX, 0, shellOffsetZ);
    shellRight.rotation.z = -0.08 * explodeT;

    // Stratum 2: Optical glass diffraction core steps proud to z = +0.22
    glassCore.position.set(0, 0.06 * explodeT, 0.22 * explodeT);
    glassCore.rotation.y = -0.45 * explodeT + time * 0.12;

    // Stratum 3: 3 precision-lathed titanium calibration rings telescope & gimbal-tilt
    ringTop.position.y = 0.76 + 0.58 * explodeT;
    ringTop.scale.setScalar(1.0 + 0.14 * explodeT);
    ringTop.rotation.set(0.22 * explodeT, time * 0.18, -0.14 * explodeT);

    ringMid.position.y = 0;
    ringMid.scale.setScalar(1.0 + 0.20 * explodeT);
    ringMid.rotation.set(-0.18 * explodeT, -time * 0.14, 0.16 * explodeT);

    ringBot.position.y = -0.76 - 0.58 * explodeT;
    ringBot.scale.setScalar(1.0 + 0.14 * explodeT);
    ringBot.rotation.set(0.22 * explodeT, time * 0.16, 0.14 * explodeT);

    // Stratum 4: 18 instanced lamellae tighten to radius 0.78 (zero shell collision)
    const lamellaeDirty =
      Math.abs(time - lastTime) >= 1e-5 ||
      Math.abs(explodeT - lastExplodeT) >= 1e-5 ||
      Math.abs(idleAtten - lastIdleAtten) >= 1e-5;

    if (lamellaeDirty) {
      const lamellaRadius = 0.78 * explodeT;
      const bladeScale = 1.0 + 0.20 * explodeT;
      const lamellaBreathAmp = 0.014 * (1.0 - explodeT * 0.5) * idleAtten;
      const timeBreath = time * 1.4;
      const timeYaw = time * 0.7;
      const rotXExplode = 0.10 * explodeT;
      const rotZExplode = 0.26 * explodeT;

      for (let i = 0; i < LAMELLA_COUNT; i++) {
        const cosFan = lamellaCosFan[i];
        const sinFan = lamellaSinFan[i];
        const yRest = lamellaYRest[i];
        const yBreath = Math.sin(timeBreath + i * 0.45) * lamellaBreathAmp;

        lamellaDummy.position.set(
          cosFan * lamellaRadius,
          yRest + (lamellaYExplode[i] - yRest) * explodeT + yBreath,
          sinFan * lamellaRadius
        );

        const restYaw = lamellaRestYawBase[i] + Math.sin(timeYaw + i * 0.25) * 0.04 * idleAtten;
        lamellaDummy.rotation.set(
          0.18 + rotXExplode * cosFan,
          restYaw + (lamellaFanYaw[i] - restYaw) * explodeT,
          rotZExplode * sinFan
        );

        lamellaDummy.scale.set(bladeScale, 1.0, bladeScale);
        lamellaDummy.updateMatrix();
        lamellaeMesh.setMatrixAt(i, lamellaDummy.matrix);
      }
      lamellaeMesh.instanceMatrix.needsUpdate = true;
      lastTime = time;
      lastExplodeT = explodeT;
      lastIdleAtten = idleAtten;
    }
  }

  function dispose(): void {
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
  };
}
