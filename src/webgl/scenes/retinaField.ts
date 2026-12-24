/**
 * One shared set of retinal height functions. The B-scans, the grey volume and every
 * separated slab read the same grid, so they match exactly. Procedural, no patient data.
 */

export const HX = 1.75;
export const HZ = 1.55;
export const NX = 240;
export const NZ = 210;
export const ROW = NX + 1;
export const COUNT = ROW * (NZ + 1);
/** Vertical extent of a B-scan: vitreous above, fading signal below. */
export const SCAN_TOP = 0.78;
export const SCAN_BOTTOM = -1.12;

/** Boundaries from top to bottom; slab i lies between surfaces i and i + 1. */
export interface RetinaField {
  surfaces: Float32Array[];
  drusen: Float32Array;
  /** Ambient occlusion per surface, 0..1. */
  occlusion: Float32Array[];
}

function mulberry(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth value noise, -1..1. */
function noise2(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let fx = x - ix;
  let fy = y - iy;
  fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return (a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy) * 2 - 1;
}

/** Three running box blurs, close to a Gaussian. */
function blur(src: Float32Array, radius: number): Float32Array {
  let a = src.slice();
  let b = new Float32Array(COUNT);
  const norm = 1 / (radius * 2 + 1);
  for (let pass = 0; pass < 2; pass++) {
    for (const [lines, length, step, stride] of [
      [NZ + 1, ROW, 1, ROW],
      [ROW, NZ + 1, ROW, 1],
    ]) {
      const last = length - 1;
      for (let l = 0; l < lines; l++) {
        const o = l * stride;
        let sum = 0;
        for (let k = -radius; k <= radius; k++) sum += a[o + Math.min(last, Math.max(0, k)) * step];
        for (let i = 0; i < length; i++) {
          b[o + i * step] = sum * norm;
          sum += a[o + Math.min(last, i + radius + 1) * step] - a[o + Math.max(0, i - radius) * step];
        }
      }
      [a, b] = [b, a];
    }
  }
  return a;
}

function buildDrusen(): Float32Array {
  const rand = mulberry(20417);
  const gauss = (): number => (rand() + rand() + rand() - 1.5) * 1.15;
  const field = new Float32Array(COUNT);
  const P = 3.2;

  const add = (cx: number, cz: number, amp: number, radius: number): void => {
    const reach = radius * 3;
    const angle = rand() * Math.PI;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const stretch = 1 + rand() * 0.55;
    const lobe = rand() * Math.PI * 2;
    const lobeAmp = 0.1 + rand() * 0.16;
    const sharp = 2.3 + rand() * 0.5; // above 2 gives a rounded dome
    const i0 = Math.max(0, Math.ceil(((cx - reach + HX) / (2 * HX)) * NX));
    const i1 = Math.min(NX, Math.floor(((cx + reach + HX) / (2 * HX)) * NX));
    const j0 = Math.max(0, Math.ceil(((cz - reach + HZ) / (2 * HZ)) * NZ));
    const j1 = Math.min(NZ, Math.floor(((cz + reach + HZ) / (2 * HZ)) * NZ));
    for (let j = j0; j <= j1; j++) {
      const dz = (j / NZ) * 2 * HZ - HZ - cz;
      for (let i = i0; i <= i1; i++) {
        const dx = (i / NX) * 2 * HX - HX - cx;
        const u = (dx * ca + dz * sa) / stretch;
        const v = -dx * sa + dz * ca;
        const theta = Math.atan2(v, u);
        const r = (Math.sqrt(u * u + v * v) / radius) * (1 + lobeAmp * Math.sin(3 * theta + lobe) + lobeAmp * 0.6 * Math.sin(2 * theta - lobe));
        if (r > 3) continue;
        const h = amp * Math.max(0, Math.exp(-0.62 * Math.pow(r, sharp)) - 0.02);
        if (h <= 0) continue;
        field[j * ROW + i] += Math.pow(h, P);
      }
    }
  };

  // Main field: a confluent band that runs in front of the fovea.
  for (let n = 0; n < 74; n++) {
    const s = rand();
    const spread = 0.31 * (0.5 + Math.sin(s * Math.PI) * 0.8);
    const size = Math.pow(rand(), 1.7);
    add(
      -1.12 + s * 1.95 + gauss() * spread * 0.7,
      -0.02 + s * 0.72 + Math.sin(s * 5) * 0.09 + gauss() * spread,
      0.035 + size * 0.165,
      0.045 + size * 0.062 + rand() * 0.02,
    );
  }
  // Second, smaller field behind it.
  for (let n = 0; n < 17; n++) {
    const size = Math.pow(rand(), 1.5);
    add(-0.58 + gauss() * 0.42, -1.02 + gauss() * 0.17, 0.03 + size * 0.12, 0.05 + size * 0.06);
  }
  // Isolated small deposits.
  for (let n = 0; n < 30; n++) {
    add((rand() * 2 - 1) * 1.55, (rand() * 2 - 1) * 1.35, 0.015 + rand() * rand() * 0.07, 0.035 + rand() * 0.03);
  }
  for (let k = 0; k < COUNT; k++) field[k] = Math.pow(field[k], 1 / P);
  return blur(field, 2); // soften the creases where deposits meet
}

function bakeOcclusion(h: Float32Array): Float32Array {
  const near = blur(h, 3);
  const wide = blur(h, 9);
  const out = new Float32Array(COUNT);
  for (let k = 0; k < COUNT; k++) {
    const cavity = Math.max(0, near[k] - h[k]) * 26 + Math.max(0, wide[k] - h[k]) * 11;
    out[k] = 1 / (1 + cavity);
  }
  return out;
}

function finish<T>(steps: Generator<void, T>): T {
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
  }
}

export const buildRetinaField = (): RetinaField => finish(retinaFieldSteps());

/** The same field, pausing often enough to keep the page responsive. */
export function* retinaFieldSteps(): Generator<void, RetinaField> {
  const drusen = buildDrusen();
  yield;
  const soft = blur(drusen, 5);
  const wide = blur(drusen, 11);
  const s = Array.from({ length: 7 }, () => new Float32Array(COUNT));

  for (let j = 0; j <= NZ; j++) {
    if (j % 8 === 0) yield;
    const z = (j / NZ) * 2 * HZ - HZ;
    for (let i = 0; i <= NX; i++) {
      const x = (i / NX) * 2 * HX - HX;
      const k = j * ROW + i;
      const nx = x / HX;
      const nz = z / HZ;
      const w1 = noise2(x * 0.9 + 3.1, z * 0.9 + 7.7);
      const w2 = noise2(x * 2.1 + 11.3, z * 2.3 + 1.9);
      const w3 = noise2(x * 5.2 + 5.9, z * 6.1 + 4.2);
      const w4 = noise2(x * 13 + 1.3, z * 15 + 9.4);

      // The eye is a bowl: the corners rise, one side more than the other.
      const bruch = -0.2 + 0.1 * nx * nx + 0.07 * nz * nz + 0.05 * nx * Math.max(0, nx) * (1 - nz) + 0.02 * w1 + 0.006 * w2;

      const dx = x - 0.16;
      const dz = z + 0.32;
      const r2 = dx * dx + dz * dz;
      const pit = Math.exp(-r2 / 0.072);
      const pitWide = Math.exp(-r2 / 0.34);
      const rim = Math.exp(-Math.pow(Math.sqrt(r2) - 0.62, 2) / 0.09);

      const rpeTop = bruch + 0.052 + 0.002 * w4 + drusen[k];
      const onlRest = bruch + 0.052 + 0.158 + 0.03 * pitWide + 0.42 * soft[k] + 0.006 * w3 + 0.0025 * w4;
      const onlMin = rpeTop + 0.05;
      const mix = onlRest - onlMin;
      const onl = 0.5 * (onlRest + onlMin + Math.sqrt(mix * mix + 0.0009));
      const inlRest = bruch + 0.21 + 0.108 * (1 - 0.72 * pit) + 0.03 * pitWide + 0.2 * wide[k] + 0.008 * w2 + 0.003 * w3;
      const spare = inlRest - onl - 0.03;
      const inl = onl + 0.03 + 0.5 * (spare + Math.sqrt(spare * spare + 0.0006));
      const gcl = inl + 0.185 * (1 - 0.6 * pitWide * 0.35 - 0.8 * pit) + 0.03 * rim + 0.012 * w2 - 0.1 * wide[k];
      const ilm = gcl + (0.052 + 0.018 * nx) * (1 - 0.88 * pit) + 0.014 * w1 * (1 - pit) + 0.002 * w3;

      s[5][k] = bruch;
      s[4][k] = rpeTop;
      s[3][k] = onl;
      s[2][k] = inl;
      s[1][k] = gcl;
      s[0][k] = Math.max(ilm, gcl + 0.008);
      s[6][k] = bruch - 0.36 - 0.05 * w2 - 0.018 * w3 - 0.03 * w1;
    }
  }
  const occlusion: Float32Array[] = [];
  for (const surface of s.slice(0, 6)) {
    yield;
    occlusion.push(bakeOcclusion(surface));
  }
  return { surfaces: s, drusen, occlusion };
}

/** 64^3 tiling noise. R: speckle, G: smooth noise, B: distance to vessel centres, A: soft speckle. */
export const NOISE_SIZE = 64;

export const buildNoiseVolume = (): Uint8Array<ArrayBuffer> => finish(noiseVolumeSteps());

/** The same volume, pausing after every slice. */
export function* noiseVolumeSteps(): Generator<void, Uint8Array<ArrayBuffer>> {
  const N = NOISE_SIZE;
  const rand = mulberry(77);
  const out = new Uint8Array(N * N * N * 4);
  const raw = new Float32Array(N * N * N);
  for (let k = 0; k < raw.length; k++) raw[k] = rand();

  const lattice = (size: number): Float32Array => Float32Array.from({ length: size ** 3 }, rand);
  const L1 = 8;
  const L2 = 16;
  const g1 = lattice(L1);
  const g2 = lattice(L2);
  const axis = (L: number): { a: Int32Array; b: Int32Array; f: Float32Array } => {
    const a = new Int32Array(N);
    const b = new Int32Array(N);
    const f = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const p = (i / N) * L;
      a[i] = Math.floor(p);
      b[i] = (a[i] + 1) % L;
      const t = p - a[i];
      f[i] = t * t * (3 - 2 * t);
    }
    return { a, b, f };
  };
  const a1 = axis(L1);
  const a2 = axis(L2);
  const sample = (g: Float32Array, L: number, q: typeof a1, x: number, y: number, z: number): number => {
    const fx = q.f[x];
    const fy = q.f[y];
    const fz = q.f[z];
    const row = (yy: number, zz: number): number => {
      const o = (zz * L + yy) * L;
      return g[o + q.a[x]] * (1 - fx) + g[o + q.b[x]] * fx;
    };
    const lo = row(q.a[y], q.a[z]) * (1 - fy) + row(q.b[y], q.a[z]) * fy;
    const hi = row(q.a[y], q.b[z]) * (1 - fy) + row(q.b[y], q.b[z]) * fy;
    return lo * (1 - fz) + hi * fz;
  };

  // Worley cells: one vessel centre per cell, each with its own calibre.
  const C = 6;
  const cs = N / C;
  const px = lattice(C);
  const py = lattice(C);
  const pz = lattice(C);
  const size = lattice(C);
  const wrap = (v: number): number => (v + N) % N;

  for (let z = 0, k = 0; z < N; z++) {
    yield;
    const cz = Math.floor(z / cs);
    for (let y = 0; y < N; y++) {
      const cy = Math.floor(y / cs);
      for (let x = 0; x < N; x++, k++) {
        const cx = Math.floor(x / cs);
        let best = 9;
        for (let oz = -1; oz <= 1; oz++) {
          const gz = (cz + oz + C) % C;
          for (let oy = -1; oy <= 1; oy++) {
            const gy = (cy + oy + C) % C;
            for (let ox = -1; ox <= 1; ox++) {
              const gx = (cx + ox + C) % C;
              const c = (gz * C + gy) * C + gx;
              const dx = (cx + ox + px[c]) * cs - x;
              const dy = (cy + oy + py[c]) * cs - y;
              const dz = (cz + oz + pz[c]) * cs - z;
              const d = (dx * dx + dy * dy + dz * dz) / (0.35 + 0.9 * size[c]);
              if (d < best * cs * cs) best = d / (cs * cs);
            }
          }
        }
        const o = k * 4;
        out[o] = raw[k] * 255;
        out[o + 1] = (sample(g1, L1, a1, x, y, z) * 0.68 + sample(g2, L2, a2, x, y, z) * 0.32) * 255;
        out[o + 2] = Math.min(1, Math.sqrt(best)) * 255;
        out[o + 3] =
          (raw[k] * 0.4 +
            (raw[wrap(x + 1) + (y + z * N) * N] + raw[wrap(x - 1) + (y + z * N) * N]) * 0.18 +
            (raw[x + (wrap(y + 1) + z * N) * N] + raw[x + (wrap(y - 1) + z * N) * N]) * 0.12) *
          255;
      }
    }
  }
  return out;
}
