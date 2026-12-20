import * as THREE from 'three';
import type { StudioTextures } from './types';

type PBRTextureSet = Pick<
  StudioTextures,
  'brushedNormal' | 'brushedRoughness' | 'circuitBump' | 'octSlice' | 'particle'
>;

interface TextureOptions {
  wrapS: THREE.Wrapping;
  wrapT: THREE.Wrapping;
  anisotropy?: number;
  colorSpace?: THREE.ColorSpace;
}

function clampAnisotropy(maxAnisotropy = 4): number {
  if (!Number.isFinite(maxAnisotropy)) return 4;
  return Math.max(1, Math.min(4, Math.floor(maxAnisotropy)));
}

/**
 * Deterministic 32-bit PRNG (Mulberry32) so procedural textures remain consistent across loads.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCanvas2D(width: number, height: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to acquire 2D canvas context for procedural PBR texture');
  }
  return { canvas, ctx };
}

function finalizeDataTexture(
  data: Uint8Array,
  width: number,
  height: number,
  { wrapS, wrapT, anisotropy = 4, colorSpace = THREE.NoColorSpace }: TextureOptions
): THREE.CanvasTexture {
  const texture = new THREE.DataTexture(
    data,
    width,
    height,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  texture.wrapS = wrapS;
  texture.wrapT = wrapT;
  texture.anisotropy = anisotropy;
  texture.colorSpace = colorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.flipY = false;
  texture.unpackAlignment = 4;
  texture.needsUpdate = true;
  return texture as unknown as THREE.CanvasTexture;
}

function finalizeCanvasTexture(
  canvas: HTMLCanvasElement,
  { wrapS, wrapT, anisotropy = 4, colorSpace = THREE.NoColorSpace }: TextureOptions
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = wrapS;
  texture.wrapT = wrapT;
  texture.anisotropy = anisotropy;
  texture.colorSpace = colorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;

  const baseDispose = texture.dispose.bind(texture);
  texture.dispose = () => {
    baseDispose();
    canvas.width = 0;
    canvas.height = 0;
  };

  return texture;
}

function clampByte(value: number): number {
  if (value <= 0) return 0;
  if (value >= 255) return 255;
  return value | 0;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Circular multi-pass box blur on a power-of-two 1D buffer to eliminate
 * high-frequency sample noise while preserving seamless tiling.
 */
function smoothCircular1D(
  buffer: Float32Array,
  size: number,
  radius: number,
  passes: number
): Float32Array {
  const mask = size - 1;
  const kernelSize = radius * 2 + 1;
  let src = new Float32Array(buffer);
  let dst = new Float32Array(size);

  for (let pass = 0; pass < passes; pass++) {
    for (let i = 0; i < size; i++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += src[(i + k) & mask];
      }
      dst[i] = sum / kernelSize;
    }
    const tmp = src;
    src = dst;
    dst = tmp;
  }

  return src;
}

/**
 * Generates a coherent, seamlessly tileable 512x512 anisotropic height field
 * using low-frequency multi-octave sinusoids and soft-smoothed brushed grain bands
 * so bevels and curved LatheGeometry render silky reflections with zero stipple aliasing.
 */
function buildBrushedMetalField(size: number): Float32Array {
  const rand = createSeededRandom(0x51a701);
  const mask = size - 1;
  const bandCount = 6;
  const waveforms = new Float32Array(bandCount * size);
  const rawX = new Float32Array(size);

  // Build 6 smooth, seamless 1D horizontal streak profiles (zero high-frequency x-noise)
  for (let w = 0; w < bandCount; w++) {
    for (let x = 0; x < size; x++) {
      rawX[x] = rand() * 2 - 1;
    }
    const smoothedX = smoothCircular1D(rawX, size, 9, 3);
    const baseOffset = w * size;
    const p1 = rand() * Math.PI * 2;
    const p2 = rand() * Math.PI * 2;
    const p3 = rand() * Math.PI * 2;

    for (let x = 0; x < size; x++) {
      const u = (2 * Math.PI * x) / size;
      const harmonic =
        0.45 * Math.sin(u * 1 + p1) +
        0.32 * Math.sin(u * 2 + p2) +
        0.23 * Math.sin(u * 4 + p3);
      waveforms[baseOffset + x] = smoothedX[x] * 1.15 + harmonic * 0.45;
    }
  }

  // Smooth multi-octave vertical brushed band profile + heavily smoothed soft grain
  const rawY = new Float32Array(size);
  for (let y = 0; y < size; y++) {
    rawY[y] = rand() * 2 - 1;
  }
  const smoothedY = smoothCircular1D(rawY, size, 4, 3);

  const rowGroove = new Float32Array(size);
  const yHarmonics = [
    { freq: 3, amp: 0.34, phase: 0.4 },
    { freq: 7, amp: 0.24, phase: 1.9 },
    { freq: 13, amp: 0.16, phase: 3.1 },
    { freq: 21, amp: 0.11, phase: 0.8 },
    { freq: 31, amp: 0.07, phase: 2.5 },
  ];

  for (let y = 0; y < size; y++) {
    const v = (2 * Math.PI * y) / size;
    let bands = 0;
    for (const h of yHarmonics) {
      bands += h.amp * Math.sin(v * h.freq + h.phase);
    }
    rowGroove[y] = bands * 0.72 + smoothedY[y] * 0.85;
  }

  // Precompute continuous vertical blending envelopes so adjacent rows transition smoothly
  const bandPhasesX = new Int32Array(bandCount);
  for (let w = 0; w < bandCount; w++) {
    bandPhasesX[w] = ((rand() * size) | 0) & mask;
  }

  const field = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const rowOffset = y * size;
    const v = (2 * Math.PI * y) / size;
    const groove = rowGroove[y];

    const w0 = 0.5 + 0.5 * Math.sin(v * 2 + 0.3);
    const w1 = 0.5 + 0.5 * Math.cos(v * 3 + 1.4);
    const w2 = 0.5 + 0.5 * Math.sin(v * 5 + 2.6);
    const w3 = 0.5 + 0.5 * Math.cos(v * 8 + 0.9);
    const w4 = 0.5 + 0.5 * Math.sin(v * 11 + 4.1);
    const w5 = 0.5 + 0.5 * Math.cos(v * 15 + 2.2);
    const invWeightSum = 1 / (w0 + w1 + w2 + w3 + w4 + w5);

    const p0 = bandPhasesX[0];
    const p1 = bandPhasesX[1];
    const p2 = bandPhasesX[2];
    const p3 = bandPhasesX[3];
    const p4 = bandPhasesX[4];
    const p5 = bandPhasesX[5];

    for (let x = 0; x < size; x++) {
      const streak =
        (w0 * waveforms[0 * size + ((x + p0) & mask)] +
          w1 * waveforms[1 * size + ((x + p1) & mask)] +
          w2 * waveforms[2 * size + ((x + p2) & mask)] +
          w3 * waveforms[3 * size + ((x + p3) & mask)] +
          w4 * waveforms[4 * size + ((x + p4) & mask)] +
          w5 * waveforms[5 * size + ((x + p5) & mask)]) *
        invWeightSum;

      field[rowOffset + x] = groove * 0.68 + streak * 0.32;
    }
  }

  return field;
}

function createBrushedNormalTexture(
  field: Float32Array,
  size: number,
  anisotropy: number
): THREE.CanvasTexture {
  const data = new Uint8Array(size * size * 4);
  const mask = size - 1;

  // Low-slope anisotropic tangent-space weights prevent stipple aliasing on curved bevels
  const strengthX = 0.08;
  const strengthY = 0.36;

  for (let y = 0; y < size; y++) {
    const row = y * size;
    const rowUp = ((y - 1) & mask) * size;
    const rowDown = ((y + 1) & mask) * size;
    // Flip row index so flipY=false DataTexture matches CanvasTexture UV orientation
    const outRow = (size - 1 - y) * size;

    for (let x = 0; x < size; x++) {
      const xLeft = (x - 1) & mask;
      const xRight = (x + 1) & mask;

      const dX = (field[row + xRight] - field[row + xLeft]) * strengthX;
      const dY = (field[rowDown + x] - field[rowUp + x]) * strengthY;

      // Tangent-space normal centered around (128, 128 + dy, 255)
      const invLen = 1 / Math.sqrt(dX * dX + dY * dY + 1);
      const nx = -dX * invLen;
      const ny = -dY * invLen;
      const nz = invLen;

      const idx = (outRow + x) * 4;
      data[idx] = clampByte(128 + nx * 127);
      data[idx + 1] = clampByte(128 + ny * 127);
      data[idx + 2] = clampByte(128 + nz * 127);
      data[idx + 3] = 255;
    }
  }

  return finalizeDataTexture(data, size, size, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    anisotropy,
    colorSpace: THREE.NoColorSpace,
  });
}

function createBrushedRoughnessTexture(
  field: Float32Array,
  fieldSize: number,
  anisotropy: number
): THREE.CanvasTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const mask = fieldSize - 1;

  // Remap roughnessMap into [0.68, 1.00] because Three.js multiplies material.roughness * roughnessMap.g;
  // paired with assembly roughness 0.24-0.34 this produces honed obsidian & satin dark titanium highlights
  const minRoughness = 0.68;
  const spanRoughness = 0.32;

  for (let y = 0; y < size; y++) {
    const sy0 = (y * 2) & mask;
    const sy1 = (sy0 + 1) & mask;
    const row0 = sy0 * fieldSize;
    const row1 = sy1 * fieldSize;
    const sheetBand = 0.5 + 0.5 * Math.sin((2 * Math.PI * 2 * y) / size + 0.8);
    const bandOffset = (sheetBand - 0.5) * 0.2;
    const outRow = (size - 1 - y) * size;

    for (let x = 0; x < size; x++) {
      const sx0 = (x * 2) & mask;
      const sx1 = (sx0 + 1) & mask;
      const h =
        (field[row0 + sx0] + field[row0 + sx1] + field[row1 + sx0] + field[row1 + sx1]) * 0.25;
      const normalized = Math.max(0, Math.min(1, 0.5 + h * 0.35 + bandOffset));
      const byteVal = clampByte((minRoughness + normalized * spanRoughness) * 255);

      const idx = (outRow + x) * 4;
      data[idx] = byteVal;
      data[idx + 1] = byteVal;
      data[idx + 2] = byteVal;
      data[idx + 3] = 255;
    }
  }

  return finalizeDataTexture(data, size, size, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    anisotropy,
    colorSpace: THREE.NoColorSpace,
  });
}

/**
 * Draws an architectural grayscale micro-circuit bump map with orthogonal + 45-deg
 * chamfered bus lines, micro-via pads, and IC pad clusters.
 */
function createCircuitBumpTexture(size = 512, anisotropy = 4): THREE.CanvasTexture {
  const { canvas, ctx } = createCanvas2D(size, size);
  const rand = createSeededRandom(0xc14c01);

  // Base dark obsidian substrate bump elevation (deep etched recess for crisp grazing rim contrast)
  ctx.fillStyle = 'rgb(10, 10, 10)';
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural micro-grid lines
  ctx.strokeStyle = 'rgb(22, 22, 22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < size; i += 32) {
    ctx.moveTo(i + 0.5, 0);
    ctx.lineTo(i + 0.5, size);
    ctx.moveTo(0, i + 0.5);
    ctx.lineTo(size, i + 0.5);
  }
  ctx.stroke();

  // Repeat primitives across tile boundaries only when bounding box intersects wrapped tile
  const withTileWrap = (
    minX: number,
    minY: number,
    maxX: number,
    maxY: number,
    draw: (ox: number, oy: number) => void
  ) => {
    for (let oy = -size; oy <= size; oy += size) {
      if (maxY + oy < 0 || minY + oy > size) continue;
      for (let ox = -size; ox <= size; ox += size) {
        if (maxX + ox < 0 || minX + ox > size) continue;
        draw(ox, oy);
      }
    }
  };

  // Subtle chamfered ground-plane copper pour zones
  const pours = [
    { x: 24, y: 24, w: 120, h: 96, c: 16 },
    { x: 296, y: 40, w: 168, h: 112, c: 20 },
    { x: 56, y: 280, w: 156, h: 140, c: 18 },
    { x: 320, y: 312, w: 144, h: 132, c: 16 },
  ];
  ctx.fillStyle = 'rgb(30, 30, 30)';
  ctx.strokeStyle = 'rgb(76, 76, 76)';
  ctx.lineWidth = 1.35;
  for (const p of pours) {
    ctx.beginPath();
    ctx.moveTo(p.x + p.c, p.y);
    ctx.lineTo(p.x + p.w, p.y);
    ctx.lineTo(p.x + p.w, p.y + p.h - p.c);
    ctx.lineTo(p.x + p.w - p.c, p.y + p.h);
    ctx.lineTo(p.x, p.y + p.h);
    ctx.lineTo(p.x, p.y + p.c);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Orthogonal + 45-degree chamfered bus trace bundles
  const drawChamferedBus = (
    points: ReadonlyArray<readonly [number, number]>,
    lanes: number,
    pitch: number,
    width: number,
    brightness: number
  ) => {
    ctx.strokeStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
    ctx.lineWidth = width;
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'square';

    let baseMinX = Infinity;
    let baseMinY = Infinity;
    let baseMaxX = -Infinity;
    let baseMaxY = -Infinity;
    for (let i = 0; i < points.length; i++) {
      const [px, py] = points[i];
      if (px < baseMinX) baseMinX = px;
      if (py < baseMinY) baseMinY = py;
      if (px > baseMaxX) baseMaxX = px;
      if (py > baseMaxY) baseMaxY = py;
    }

    const halfSpan = ((lanes - 1) * pitch) / 2;
    const drawVia = (vx: number, vy: number) => {
      withTileWrap(vx - 4, vy - 4, vx + 4, vy + 4, (ox, oy) => {
        ctx.fillStyle = 'rgb(236, 236, 236)';
        ctx.beginPath();
        ctx.arc(vx + ox, vy + oy, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgb(6, 6, 6)';
        ctx.beginPath();
        ctx.arc(vx + ox, vy + oy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    for (let lane = 0; lane < lanes; lane++) {
      const offset = lane * pitch - halfSpan;
      const pad = width;
      withTileWrap(
        baseMinX + offset - pad,
        baseMinY + offset - pad,
        baseMaxX + offset + pad,
        baseMaxY + offset + pad,
        (ox, oy) => {
          ctx.beginPath();
          for (let i = 0; i < points.length; i++) {
            const [px, py] = points[i];
            const x = px + offset + ox;
            const y = py + offset + oy;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      );

      const [sx, sy] = points[0];
      const [ex, ey] = points[points.length - 1];
      drawVia(sx + offset, sy + offset);
      drawVia(ex + offset, ey + offset);
    }
  };

  // Primary & secondary architectural signal buses (orthogonal + 45° chamfer segments)
  drawChamferedBus(
    [
      [48, 80],
      [160, 80],
      [208, 128],
      [208, 240],
      [256, 288],
      [384, 288],
    ],
    5,
    6,
    2.1,
    224
  );

  drawChamferedBus(
    [
      [80, 448],
      [80, 336],
      [128, 288],
      [128, 192],
      [176, 144],
      [304, 144],
    ],
    4,
    5.5,
    1.8,
    198
  );

  drawChamferedBus(
    [
      [368, 48],
      [368, 144],
      [416, 192],
      [416, 368],
      [368, 416],
      [240, 416],
    ],
    4,
    5.5,
    1.75,
    206
  );

  drawChamferedBus(
    [
      [16, 208],
      [96, 208],
      [128, 240],
      [128, 256],
      [288, 256],
      [336, 208],
      [480, 208],
    ],
    3,
    5,
    1.5,
    178
  );

  // Seamless cross-border fine signal traces
  drawChamferedBus(
    [
      [240, -32],
      [240, 48],
      [272, 80],
      [272, 176],
    ],
    3,
    5,
    1.4,
    172
  );

  drawChamferedBus(
    [
      [-32, 384],
      [48, 384],
      [80, 352],
      [192, 352],
      [224, 384],
      [224, 480],
    ],
    3,
    5,
    1.4,
    172
  );

  // IC pad clusters (QFN-style perimeter pads + central thermal pad + BGA matrix)
  const drawQFNCluster = (cx: number, cy: number, halfSize: number, padsPerSide: number) => {
    // Die outline & recessed cavity
    ctx.fillStyle = 'rgb(36, 36, 36)';
    ctx.fillRect(cx - halfSize, cy - halfSize, halfSize * 2, halfSize * 2);
    ctx.strokeStyle = 'rgb(118, 118, 118)';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(cx - halfSize, cy - halfSize, halfSize * 2, halfSize * 2);

    // Central thermal ground pad
    const inner = halfSize * 0.48;
    ctx.fillStyle = 'rgb(190, 190, 190)';
    ctx.fillRect(cx - inner, cy - inner, inner * 2, inner * 2);

    // Perimeter IC pin pads
    ctx.fillStyle = 'rgb(242, 242, 242)';
    const span = halfSize * 1.44;
    const step = span / Math.max(1, padsPerSide - 1);
    for (let i = 0; i < padsPerSide; i++) {
      const p = -span / 2 + i * step;
      ctx.fillRect(cx + p - 2.2, cy - halfSize - 6, 4.4, 8);
      ctx.fillRect(cx + p - 2.2, cy + halfSize - 2, 4.4, 8);
      ctx.fillRect(cx - halfSize - 6, cy + p - 2.2, 8, 4.4);
      ctx.fillRect(cx + halfSize - 2, cy + p - 2.2, 8, 4.4);
    }
  };

  drawQFNCluster(104, 80, 26, 6);
  drawQFNCluster(384, 384, 30, 7);

  // Subtle BGA micro-pad matrix cluster
  const bgaX = 336;
  const bgaY = 96;
  ctx.strokeStyle = 'rgb(94, 94, 94)';
  ctx.lineWidth = 1.1;
  ctx.strokeRect(bgaX - 10, bgaY - 10, 84, 84);
  for (let gy = 0; gy < 6; gy++) {
    for (let gx = 0; gx < 6; gx++) {
      const px = bgaX + gx * 12.5;
      const py = bgaY + gy * 12.5;
      ctx.fillStyle = (gx + gy) % 3 === 0 ? 'rgb(236, 236, 236)' : 'rgb(190, 190, 190)';
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Scattered architectural micro-vias along grid intersections
  for (let i = 0; i < 42; i++) {
    const vx = 16 + ((rand() * 30) | 0) * 16;
    const vy = 16 + ((rand() * 30) | 0) * 16;
    const outerR = 2.8 + rand() * 1.3;
    ctx.fillStyle = 'rgb(220, 220, 220)';
    ctx.beginPath();
    ctx.arc(vx, vy, outerR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgb(6, 6, 6)';
    ctx.beginPath();
    ctx.arc(vx, vy, outerR * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeCanvasTexture(canvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    anisotropy,
    colorSpace: THREE.NoColorSpace,
  });
}

/**
 * Generates a clinical monochrome-silver / cool mist-pearl 512x256 retinal OCT B-scan
 * cross-section (#0E1018 -> #5A5F72 -> #B8BAC8 -> #ECEAF4) with a whisper-subtle
 * smoked-amethyst tint on the undulating RPE band & shadowed drusen interiors.
 * Features concave top macula curvature, straighter bottom edge, fibrous RNFL/GCL/IPL/INL/OPL
 * stratification, unmistakable dark hyporeflective ONL band, razor-bright EZ line,
 * multiple crisp drusen elevations, mottled vascular choroidal lacunae fading to void black,
 * and fine interferometric OCT speckle grain.
 */
function createOctSliceTexture(
  width = 512,
  height = 256,
  anisotropy = 4
): THREE.CanvasTexture {
  const data = new Uint8Array(width * height * 4);

  // Deterministic PRNG (xorshift32) for clinical speckle, smooth value noise, and lacunae layout
  let rng = 0x9e3779b9;
  const nextRand = () => {
    rng ^= rng << 13;
    rng ^= rng >>> 17;
    rng ^= rng << 5;
    return ((rng >>> 0) & 0xffff) / 65535;
  };

  // Build deterministic 2D lattice value noise for organic isotropic choroid/tissue mottling (no striping!)
  const gridW = 64;
  const gridH = 32;
  const noiseGrid = new Float32Array(gridW * gridH);
  for (let i = 0; i < noiseGrid.length; i++) noiseGrid[i] = nextRand();

  const sampleNoise = (nx: number, ny: number): number => {
    const gx = ((nx % gridW) + gridW) % gridW;
    const gy = ((ny % gridH) + gridH) % gridH;
    const x0 = gx | 0;
    const y0 = gy | 0;
    const x1 = (x0 + 1) % gridW;
    const y1 = (y0 + 1) % gridH;
    const fx = gx - x0;
    const fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const row0 = y0 * gridW;
    const row1 = y1 * gridW;
    const v00 = noiseGrid[row0 + x0];
    const v10 = noiseGrid[row0 + x1];
    const v01 = noiseGrid[row1 + x0];
    const v11 = noiseGrid[row1 + x1];
    const top = v00 + (v10 - v00) * sx;
    const bot = v01 + (v11 - v01) * sx;
    return top + (bot - top) * sy;
  };

  const sampleFbm = (x: number, y: number): number =>
    sampleNoise(x * 0.055, y * 0.085) * 0.52 +
    sampleNoise(x * 0.13 + 17.3, y * 0.19 + 9.1) * 0.30 +
    sampleNoise(x * 0.29 + 41.7, y * 0.39 + 23.4) * 0.18;

  // Precompute 1D anatomical laminar contours and edge fade LUTs along x
  const yRNFL = new Float32Array(width);
  const yGCL = new Float32Array(width);
  const yIPL = new Float32Array(width);
  const yINL = new Float32Array(width);
  const yOPL = new Float32Array(width);
  const yELM = new Float32Array(width);
  const yEZ = new Float32Array(width);
  const yRPE = new Float32Array(width);
  const yBruch = new Float32Array(width);
  const rnflScale = new Float32Array(width);
  const gclScale = new Float32Array(width);
  const drusenStrength = new Float32Array(width);
  const drusenSlope = new Float32Array(width);
  const aScanJitter = new Float32Array(width);
  const hFadeTable = new Float32Array(width);
  const vFadeTable = new Float32Array(height);

  // Subtle column-level A-scan optical attenuation variation
  let prevAScan = 1.0;
  for (let x = 0; x < width; x++) {
    const raw = 0.90 + 0.20 * nextRand();
    prevAScan = prevAScan * 0.55 + raw * 0.45;
    aScanJitter[x] = prevAScan;
  }

  const invWidthMinus1 = 1 / (width - 1);
  for (let x = 0; x < width; x++) {
    const u = x * invWidthMinus1;
    const centered = u - 0.5;
    const c2 = centered * centered;

    hFadeTable[x] = smoothstep(0.015, 0.11, u) * (1 - smoothstep(0.89, 0.985, u));

    // Concave sweeping top curvature vs flatter/straighter bottom Bruch's datum
    const topConcave = -64 * c2;
    const foveaNarrow = Math.exp(-c2 / 0.0085);
    const fovealPit = 22 * foveaNarrow;
    const absOffset = Math.abs(centered) - 0.16;
    const parafoveaPeak = Math.exp(-(absOffset * absOffset) / 0.016);

    // Organic physiological micro-undulation along ILM
    const organicTop =
      1.6 * Math.sin(u * Math.PI * 5 + 0.5) +
      0.9 * Math.sin(u * Math.PI * 11 + 1.9) +
      (sampleNoise(x * 0.09, 2.4) - 0.5) * 2.1;

    // Asymmetric, clinically authentic drusen elevations (1 broad hero dome, confluent shoulders,
    // minor satellite bump — avoids repetitive sinusoidal look)
    const du1 = u - 0.355;
    const du2 = u - 0.445;
    const du3 = u - 0.518;
    const du4 = u - 0.625;
    const du5 = u - 0.265;
    const d1 = 9.5 * Math.exp(-(du1 * du1) / 0.00085);
    const d2 = 16.5 * Math.exp(-(du2 * du2) / 0.0022);
    const d3 = 20.5 * Math.exp(-(du3 * du3) / 0.0014);
    const d4 = 12.0 * Math.exp(-(du4 * du4) / 0.0013);
    const d5 = 4.0 * Math.exp(-(du5 * du5) / 0.00075);
    const microRpe = (sampleNoise(x * 0.08 + 5.1, 14.2) - 0.5) * 1.9;
    const drusenBump = Math.min(28, d1 + d2 + d3 + d4 + d5);

    // Slightly lower inner-retinal contour so the inner complex, dark ONL, and photoreceptors balance naturally
    const baseUpper = 72 + topConcave + fovealPit + organicTop;
    const rnflThick =
      (10.5 + 4.0 * Math.exp(-((u - 0.13) * (u - 0.13)) / 0.055)) * (1 - 0.78 * foveaNarrow);
    const gclThick = (14.5 + 4.5 * parafoveaPeak) * (1 - 0.74 * foveaNarrow);
    const iplThick = (11.5 + 2.5 * parafoveaPeak) * (1 - 0.68 * foveaNarrow);
    const inlThick = (9.5 + 1.5 * parafoveaPeak) * (1 - 0.60 * foveaNarrow);
    const oplThick = 6.5 * (1 - 0.35 * foveaNarrow);

    yRNFL[x] = baseUpper;
    yGCL[x] = yRNFL[x] + rnflThick;
    yIPL[x] = yGCL[x] + gclThick * 0.82;
    yINL[x] = yIPL[x] + iplThick * 0.85;
    yOPL[x] = yINL[x] + inlThick + oplThick * 0.45 - drusenBump * 0.16;

    rnflScale[x] = Math.max(0.20, 1 - 0.76 * foveaNarrow);
    gclScale[x] = Math.max(0.24, 1 - 0.66 * foveaNarrow);

    // Flatter, straighter Bruch's membrane underneath with subtle organic micro-variation
    const bruchBase =
      174 - 10 * c2 + 0.85 * Math.sin(u * Math.PI * 4 + 0.3) + (sampleNoise(x * 0.06, 22.8) - 0.5) * 1.4;
    yBruch[x] = bruchBase;
    yRPE[x] = bruchBase - 2.6 - drusenBump + microRpe * (0.45 + 0.55 * Math.min(1, drusenBump / 10));
    yEZ[x] = yRPE[x] - (8.8 - 1.5 * Math.min(1, drusenBump / 24)) + microRpe * 0.25;
    yELM[x] = yEZ[x] - 5.2;
    drusenStrength[x] = drusenBump > 1.2 ? Math.min(1, drusenBump / 14) : 0;
  }

  for (let x = 1; x < width - 1; x++) {
    drusenSlope[x] = Math.min(1, Math.abs(yRPE[x + 1] - yRPE[x - 1]) * 0.42);
  }

  for (let y = 0; y < height; y++) {
    vFadeTable[y] = smoothstep(8, 30, y) * (1 - smoothstep(height - 30, height - 4, y));
  }

  // Distribute Sattler's (upper smaller) & Haller's (deeper larger) vascular lacunae UNIFORMLY across full width
  const sattlerCount = 18;
  const hallerCount = 16;
  const lacunaCount = sattlerCount + hallerCount;
  const lacCx = new Float32Array(lacunaCount);
  const lacCy = new Float32Array(lacunaCount);
  const lacInvRx2 = new Float32Array(lacunaCount);
  const lacInvRy2 = new Float32Array(lacunaCount);
  const lacMinY = new Float32Array(lacunaCount);
  const lacMaxY = new Float32Array(lacunaCount);
  const lacMinX = new Float32Array(lacunaCount);
  const lacMaxX = new Float32Array(lacunaCount);
  const lacDepth = new Float32Array(lacunaCount);

  for (let i = 0; i < lacunaCount; i++) {
    const isHaller = i >= sattlerCount;
    const tierIdx = isHaller ? i - sattlerCount : i;
    const tierTotal = isHaller ? hallerCount : sattlerCount;
    const jitter = (nextRand() - 0.5) * 0.65;
    const cx = 28 + ((tierIdx + 0.5 + jitter) / tierTotal) * (width - 56);
    const clampedX = Math.max(0, Math.min(width - 1, Math.round(cx)));
    const bY = yBruch[clampedX];
    const rx = isHaller ? 13 + nextRand() * 14 : 6.5 + nextRand() * 6.5;
    const ry = isHaller ? 6.5 + nextRand() * 6.0 : 3.4 + nextRand() * 3.0;
    const cy = isHaller
      ? bY + 26 + nextRand() * 20
      : bY + 9.5 + nextRand() * 11;

    lacCx[i] = cx;
    lacCy[i] = cy;
    lacInvRx2[i] = 1 / (rx * rx);
    lacInvRy2[i] = 1 / (ry * ry);
    lacMinX[i] = cx - rx * 1.25;
    lacMaxX[i] = cx + rx * 1.25;
    lacMinY[i] = cy - ry * 1.25;
    lacMaxY[i] = cy + ry * 1.25;
    lacDepth[i] = isHaller ? 0.85 + nextRand() * 0.14 : 0.72 + nextRand() * 0.20;
  }

  // Inverse squared Gaussian widths and 11*sigma^2 cutoff thresholds
  const invIlm2 = 1 / (1.8 * 1.8);
  const maxIlm2 = 11 * (1.8 * 1.8);
  const invRnfl2 = 1 / (5.2 * 5.2);
  const maxRnfl2 = 11 * (5.2 * 5.2);
  const invGcl2 = 1 / (5.8 * 5.8);
  const maxGcl2 = 11 * (5.8 * 5.8);
  const invIpl2 = 1 / (4.8 * 4.8);
  const maxIpl2 = 11 * (4.8 * 4.8);
  const invInl2 = 1 / (3.8 * 3.8);
  const maxInl2 = 11 * (3.8 * 3.8);
  const invOpl2 = 1 / (2.8 * 2.8);
  const maxOpl2 = 11 * (2.8 * 2.8);
  const invElm2 = 1 / (1.45 * 1.45);
  const maxElm2 = 11 * (1.45 * 1.45);
  const invEz2 = 1 / (1.65 * 1.65);
  const maxEz2 = 11 * (1.65 * 1.65);
  const invRpe2 = 1 / (3.0 * 3.0);
  const maxRpe2 = 11 * (3.0 * 3.0);
  const invBruch2 = 1 / (1.5 * 1.5);
  const maxBruch2 = 11 * (1.5 * 1.5);
  const invChoroidDepth = 1 / 42;

  for (let y = 0; y < height; y++) {
    const vFade = vFadeTable[y];
    const fineBandShimmer = 0.92 + 0.08 * Math.sin(y * 1.65 + 0.4);
    const outRow = (height - 1 - y) * width;

    // Collect active lacuna indices for this scanline
    const activeLacs: number[] = [];
    for (let i = 0; i < lacunaCount; i++) {
      if (y >= lacMinY[i] && y <= lacMaxY[i]) {
        activeLacs.push(i);
      }
    }
    const activeLacCount = activeLacs.length;

    let prevSpeckle = 1.0;

    for (let x = 0; x < width; x++) {
      const edgeAlpha = vFade * hFadeTable[x];
      const idx = (outRow + x) * 4;

      if (edgeAlpha <= 0.002) {
        data[idx] = 14;
        data[idx + 1] = 16;
        data[idx + 2] = 24;
        data[idx + 3] = 0;
        continue;
      }

      const rnflY = yRNFL[x];
      const gclY = yGCL[x];
      const iplY = yIPL[x];
      const inlY = yINL[x];
      const oplY = yOPL[x];
      const elmY = yELM[x];
      const ezY = yEZ[x];
      const rpeY = yRPE[x];
      const bruchY = yBruch[x];

      const dRnfl = y - rnflY;
      const dGcl = y - gclY;
      const dIpl = y - iplY;
      const dInl = y - inlY;
      const dOpl = y - oplY;
      const dElm = y - elmY;
      const dEz = y - ezY;
      const dRpe = y - rpeY;
      const dBruch = y - bruchY;

      const dRnfl2 = dRnfl * dRnfl;
      const dGcl2 = dGcl * dGcl;
      const dIpl2 = dIpl * dIpl;
      const dInl2 = dInl * dInl;
      const dOpl2 = dOpl * dOpl;
      const dElm2 = dElm * dElm;
      const dEz2 = dEz * dEz;
      const dRpe2 = dRpe * dRpe;
      const dBruch2 = dBruch * dBruch;

      const ilm = dRnfl2 < maxIlm2 ? Math.exp(-dRnfl2 * invIlm2) : 0;
      const rnfl =
        dRnfl2 < maxRnfl2 ? Math.exp(-((dRnfl - 2.4) * (dRnfl - 2.4)) * invRnfl2) * rnflScale[x] : 0;
      const gcl = dGcl2 < maxGcl2 ? Math.exp(-dGcl2 * invGcl2) * gclScale[x] : 0;
      const ipl = dIpl2 < maxIpl2 ? Math.exp(-dIpl2 * invIpl2) : 0;
      const inl = dInl2 < maxInl2 ? Math.exp(-dInl2 * invInl2) : 0;
      const opl = dOpl2 < maxOpl2 ? Math.exp(-dOpl2 * invOpl2) : 0;
      const elm = dElm2 < maxElm2 ? Math.exp(-dElm2 * invElm2) : 0;
      const ez = dEz2 < maxEz2 ? Math.exp(-dEz2 * invEz2) : 0;
      const rpe = dRpe2 < maxRpe2 ? Math.exp(-dRpe2 * invRpe2) : 0;
      const bruch = dBruch2 < maxBruch2 ? Math.exp(-dBruch2 * invBruch2) : 0;

      // Evaluate organic isotropic FBM tissue mottling only where tissue actually exists
      let tissueMottle = 0.5;
      if (y > rnflY - 3 && y < 246) {
        tissueMottle = sampleFbm(x, y);
      }

      // Delicate horizontal nerve-fiber striations across RNFL & IPL
      const fiberStria =
        0.74 + 0.26 * (Math.sin(dRnfl * 1.85 + tissueMottle * 2.2) * fineBandShimmer);

      // Sub-retinal drusen deposit dome interiors beneath undulating RPE
      const drusenWeight = drusenStrength[x];
      let inDrusen = 0;
      if (drusenWeight > 0 && y > rpeY && y < bruchY) {
        const innerFill =
          smoothstep(rpeY + 0.5, rpeY + 4.0, y) * (1 - smoothstep(bruchY - 2.0, bruchY + 0.2, y));
        inDrusen = innerFill * drusenWeight * (0.28 + 0.42 * tissueMottle);
      }

      // Continuous inner-retinal parenchymal matrix spanning ILM -> OPL so layers fuse organically
      let innerParenchyma = 0;
      if (y > rnflY - 2 && y < oplY + 4) {
        innerParenchyma =
          smoothstep(rnflY - 1, rnflY + 4, y) * (1 - smoothstep(oplY - 0.5, oplY + 4.0, y));
      }

      // Unmistakable dark hyporeflective Outer Nuclear Layer (ONL) chasm
      let onlDarkMask = 0;
      if (y > oplY - 1 && y < elmY + 2) {
        onlDarkMask =
          smoothstep(oplY, oplY + 5.0, y) * (1 - smoothstep(elmY - 3.5, elmY + 1.5, y));
      }

      // Subtle hyporeflective separation inside INL so IPL/INL/OPL stack reads like real SD-OCT
      const inlTrough = 1 - 0.44 * inl;

      // Mottled dark vascular choroidal stroma + soft organic oval dark vessel lacunae
      let choroidStroma = 0;
      let choroidShadow = 0;
      if (y > bruchY - 0.5) {
        const depth = y - bruchY;
        const belowBruch = Math.exp(-depth * invChoroidDepth);
        const bottomFade = 1 - smoothstep(208, 248, y);

        // Choriocapillaris bright thin rim just beneath Bruch's + mottled stroma below
        const choriocap = Math.exp(-depth * 0.22) * 0.35;
        const mottle = 0.22 + 0.92 * tissueMottle;

        let maxLac = 0;
        for (let k = 0; k < activeLacCount; k++) {
          const i = activeLacs[k];
          if (x < lacMinX[i] || x > lacMaxX[i]) continue;
          const dx = x - lacCx[i];
          const dy = y - lacCy[i];
          const normR2 = dx * dx * lacInvRx2[i] + dy * dy * lacInvRy2[i];
          if (normR2 < 1.38) {
            const warp = (tissueMottle - 0.5) * 0.36;
            const dNorm = Math.sqrt(Math.max(0, normR2)) + warp;
            const oval = (1 - smoothstep(0.24, 0.96, dNorm)) * lacDepth[i];
            if (oval > maxLac) maxLac = oval;
          }
        }

        // Authentic optical posterior shadowing beneath steep drusen flanks
        const drusenAtten = 1 - 0.28 * drusenWeight - 0.22 * drusenSlope[x];
        const stromaOpen = 1 - maxLac * 0.88;
        choroidStroma =
          belowBruch * bottomFade * (choriocap + mottle * 0.62) * stromaOpen * drusenAtten;
        choroidShadow = belowBruch * bottomFade * maxLac;
      }

      // Fine clinical interferometric OCT speckle with Rayleigh-like micro-glints & subtle horizontal cohesion
      const r1 = nextRand();
      const r2 = nextRand();
      const r3 = nextRand();
      const rawSpeckle = 0.58 + 0.86 * (r1 * r2 * 0.42 + r3 * 0.58);
      const speckle = (prevSpeckle * 0.30 + rawSpeckle * 0.70) * aScanJitter[x];
      prevSpeckle = rawSpeckle;

      // Specular outer & inner boundary bands (ILM, razor-bright EZ, luminous RPE, subtle ELM/Bruch)
      const peakSpec =
        ilm * 0.92 +
        ez * 1.18 +
        rpe * 1.12 +
        elm * 0.40 +
        bruch * 0.50;
      const brightBand = Math.min(1, peakSpec * speckle);

      // Continuously filled, delicately striated inner retina (RNFL -> GCL -> IPL -> INL -> OPL)
      const innerBands =
        (rnfl * 0.78 * fiberStria +
          gcl * 0.36 * inlTrough +
          ipl * 0.58 * fiberStria +
          opl * 0.62 +
          innerParenchyma * (0.28 + 0.16 * tissueMottle) * inlTrough) *
        (1 - onlDarkMask * 0.88);

      // Unmistakable dark ONL carries sparse fine clinical speckle (looks like real retina, not dead void)
      const onlNoise = onlDarkMask * (0.048 + 0.042 * tissueMottle) * rawSpeckle;
      const midBand = Math.min(1, (innerBands + onlNoise) * speckle);
      const drusenInterior = Math.min(1, inDrusen * speckle);
      const choroidSignal = Math.min(1, choroidStroma * (0.78 + 0.44 * rawSpeckle));

      // Monochrome clinical silver / cool mist-pearl luminance ramp:
      // #0E1018 (14,16,24) -> #5A5F72 (90,95,114) -> #B8BAC8 (184,186,200) -> #ECEAF4 (236,234,244)
      const intensity = Math.min(
        1,
        Math.max(
          brightBand * 0.98,
          midBand * 0.80 + choroidSignal * 0.64 + drusenInterior * 0.38
        )
      );

      let r = 14;
      let g = 16;
      let b = 24;

      if (intensity < 0.36) {
        const t = intensity / 0.36;
        r = 14 + t * (90 - 14);
        g = 16 + t * (95 - 16);
        b = 24 + t * (114 - 24);
      } else if (intensity < 0.72) {
        const t = (intensity - 0.36) / 0.36;
        r = 90 + t * (184 - 90);
        g = 95 + t * (186 - 95);
        b = 114 + t * (200 - 114);
      } else {
        const t = (intensity - 0.72) / 0.28;
        r = 184 + t * (236 - 184);
        g = 186 + t * (234 - 186);
        b = 200 + t * (244 - 200);
      }

      // Whisper-subtle smoked-amethyst tint (~14–16%) strictly on the undulating RPE band
      const rpeTintMix = Math.min(0.18, rpe * 0.16);
      if (rpeTintMix > 0.002) {
        r = r * (1 - rpeTintMix) + 128 * rpeTintMix;
        g = g * (1 - rpeTintMix) + 98 * rpeTintMix;
        b = b * (1 - rpeTintMix) + 216 * rpeTintMix;
      }

      // Dark-amethyst shadowed drusen interiors underneath elevated RPE arches
      if (drusenInterior > 0.01) {
        const druseMix = Math.min(0.55, drusenInterior * 0.75);
        r = r * (1 - druseMix) + 46 * druseMix;
        g = g * (1 - druseMix) + 37 * druseMix;
        b = b * (1 - druseMix) + 74 * druseMix;
      }

      // Deepen choroidal vessel lacunae lumens smoothly toward void obsidian-black
      if (choroidShadow > 0.02) {
        const cav = 1 - Math.min(0.90, choroidShadow * 0.90);
        r *= cav;
        g *= cav;
        b *= cav;
      }

      // Strong anatomical alpha hierarchy
      const rawAlpha = Math.min(
        1,
        brightBand * 0.96 +
          midBand * 0.74 +
          choroidSignal * 0.68 +
          drusenInterior * 0.54 +
          onlDarkMask * 0.16
      );

      data[idx] = clampByte(r);
      data[idx + 1] = clampByte(g);
      data[idx + 2] = clampByte(b);
      data[idx + 3] = clampByte(rawAlpha * edgeAlpha * 255);
    }
  }

  return finalizeDataTexture(data, width, height, {
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    anisotropy,
    colorSpace: THREE.SRGBColorSpace,
  });
}

/**
 * Generates a crisp 64x64 radial soft-falloff luminous orb sprite (#FFFFFF core
 * fading smoothly to alpha = 0 at the radius edge) for WebGL Points.
 */
function createParticleTexture(size = 64): THREE.CanvasTexture {
  const data = new Uint8Array(size * size * 4);
  const center = (size - 1) / 2;
  const invRadius = 1 / (size * 0.48);
  const invRadiusSq = invRadius * invRadius;

  for (let y = 0; y < size; y++) {
    const dy = y - center;
    const dy2 = dy * dy;
    const row = y * size;

    for (let x = 0; x < size; x++) {
      const dx = x - center;
      const distSq = (dx * dx + dy2) * invRadiusSq;

      let alpha = 0;
      if (distSq < 1) {
        const dist = Math.sqrt(distSq);
        // Combine bright central pinpoint core with smooth outer halo reaching 0 at edge
        const core = Math.exp(-distSq * 18);
        const halo = Math.pow(1 - dist, 2.4) * 0.65;
        const edgeClip = 1 - smoothstep(0.84, 1.0, dist);
        alpha = Math.min(1, (core + halo) * edgeClip);
      }

      const idx = (row + x) * 4;
      data[idx] = 255;
      data[idx + 1] = 255;
      data[idx + 2] = 255;
      data[idx + 3] = clampByte(alpha * 255);
    }
  }

  return finalizeDataTexture(data, size, size, {
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    anisotropy: 1,
    colorSpace: THREE.SRGBColorSpace,
  });
}

/**
 * Procedurally synthesizes all studio PBR & translucent WebGL textures using direct
 * typed-array DataTextures where possible and bounded canvas cleanup for vector maps.
 */
export function createPBRTextures(maxAnisotropy = 4): PBRTextureSet {
  const anisotropy = clampAnisotropy(maxAnisotropy);
  const metalSize = 512;
  const metalField = buildBrushedMetalField(metalSize);

  return {
    brushedNormal: createBrushedNormalTexture(metalField, metalSize, anisotropy),
    brushedRoughness: createBrushedRoughnessTexture(metalField, metalSize, anisotropy),
    circuitBump: createCircuitBumpTexture(512, anisotropy),
    octSlice: createOctSliceTexture(512, 256, anisotropy),
    particle: createParticleTexture(64),
  };
}
