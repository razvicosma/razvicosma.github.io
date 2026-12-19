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
 * Generates a translucent 512x256 retinal OCT B-scan cross-section with laminar
 * retinal bands (RNFL/GCL/INL/ELM/RPE), Gaussian drusen elevation ridges near center,
 * and subtle interferometric speckle grain in cool mist-indigo (#9B87F5 / #ECEAF4).
 */
function createOctSliceTexture(
  width = 512,
  height = 256,
  anisotropy = 4
): THREE.CanvasTexture {
  const data = new Uint8Array(width * height * 4);

  // Precompute 1D anatomical laminar contours and edge fade LUTs along x
  const yRNFL = new Float32Array(width);
  const yGCL = new Float32Array(width);
  const yINL = new Float32Array(width);
  const yOPL = new Float32Array(width);
  const yEZ = new Float32Array(width);
  const yRPE = new Float32Array(width);
  const yBruch = new Float32Array(width);
  const drusenStrength = new Float32Array(width);
  const hFadeTable = new Float32Array(width);
  const vFadeTable = new Float32Array(height);

  // Precompute 1D trig LUTs for choroidMottle so inner loop uses zero sin/cos calls
  const sinAx = new Float32Array(width);
  const cosAx = new Float32Array(width);
  const cosBx = new Float32Array(width);
  const sinBx = new Float32Array(width);

  const invWidthMinus1 = 1 / (width - 1);
  for (let x = 0; x < width; x++) {
    const u = x * invWidthMinus1;
    const centered = u - 0.5;
    const c2 = centered * centered;

    hFadeTable[x] = smoothstep(0.02, 0.14, u) * (1 - smoothstep(0.86, 0.98, u));
    sinAx[x] = Math.sin(x * 0.14);
    cosAx[x] = Math.cos(x * 0.14);
    cosBx[x] = Math.cos(x * 0.08);
    sinBx[x] = Math.sin(x * 0.08);

    // Gentle physiological retinal curvature & shallow central foveal pit
    const maculaCurve = 12 * c2;
    const fovealPit = 16 * Math.exp(-c2 / 0.011);

    // Smooth Gaussian drusen elevation domes near the center beneath RPE
    const du1 = u - 0.435;
    const du2 = u - 0.515;
    const du3 = u - 0.595;
    const d1 = 15 * Math.exp(-(du1 * du1) / 0.0011);
    const d2 = 21 * Math.exp(-(du2 * du2) / 0.0015);
    const d3 = 11 * Math.exp(-(du3 * du3) / 0.0009);
    const drusenBump = d1 + d2 + d3;

    // Subtle organic undulation
    const organic =
      1.8 * Math.sin(u * Math.PI * 7 + 0.4) + 1.1 * Math.sin(u * Math.PI * 15 + 1.3);

    const baseUpper = 68 + maculaCurve + fovealPit + organic * 0.55;
    yRNFL[x] = baseUpper;
    yGCL[x] = baseUpper + 18 * (1 - 0.68 * Math.exp(-c2 / 0.009));
    yINL[x] = yGCL[x] + 15 * (1 - 0.45 * Math.exp(-c2 / 0.012));
    yOPL[x] = yINL[x] + 14 - drusenBump * 0.12;

    // Bruch's membrane stays smooth underneath; RPE and EZ drape over the drusen domes
    const bruchBase = 168 + maculaCurve * 0.75 + organic * 0.35;
    yBruch[x] = bruchBase;
    yRPE[x] = bruchBase - 2.5 - drusenBump;
    yEZ[x] = yRPE[x] - 11.5;
    drusenStrength[x] = drusenBump > 1.5 ? Math.min(1, drusenBump / 16) : 0;
  }

  for (let y = 0; y < height; y++) {
    vFadeTable[y] = smoothstep(14, 52, y) * (1 - smoothstep(height - 54, height - 10, y));
  }

  // Inverse squared Gaussian widths and 11*sigma^2 cutoff thresholds (exp(-11) < 2e-5)
  const invRnfl2 = 1 / (4.8 * 4.8);
  const maxRnfl2 = 11 * (4.8 * 4.8);
  const invGcl2 = 1 / (6.2 * 6.2);
  const maxGcl2 = 11 * (6.2 * 6.2);
  const invInl2 = 1 / (4.5 * 4.5);
  const maxInl2 = 11 * (4.5 * 4.5);
  const invOpl2 = 1 / (3.8 * 3.8);
  const maxOpl2 = 11 * (3.8 * 3.8);
  const invEz2 = 1 / (2.6 * 2.6);
  const maxEz2 = 11 * (2.6 * 2.6);
  const invRpe2 = 1 / (3.6 * 3.6);
  const maxRpe2 = 11 * (3.6 * 3.6);
  const invBruch2 = 1 / (2.0 * 2.0);
  const maxBruch2 = 11 * (2.0 * 2.0);
  const invChoroidDepth = 1 / 24;

  // Fast inline xorshift32 PRNG for OCT interferometric speckle grain
  let rng = 0x9e3779b9;
  const nextRand = () => {
    rng ^= rng << 13;
    rng ^= rng >>> 17;
    rng ^= rng << 5;
    return ((rng >>> 0) & 0xffff) / 65535;
  };

  for (let y = 0; y < height; y++) {
    const vFade = vFadeTable[y];
    const sinAy = Math.sin(y * 0.19);
    const cosAy = Math.cos(y * 0.19);
    const cosBy = Math.cos(y * 0.11);
    const sinBy = Math.sin(y * 0.11);
    // Flip row index so flipY=false DataTexture matches CanvasTexture UV orientation
    const outRow = (height - 1 - y) * width;

    for (let x = 0; x < width; x++) {
      const edgeAlpha = vFade * hFadeTable[x];
      const idx = (outRow + x) * 4;

      if (edgeAlpha <= 0.002) {
        data[idx] = 14;
        data[idx + 1] = 15;
        data[idx + 2] = 31;
        data[idx + 3] = 0;
        continue;
      }

      const rnflY = yRNFL[x];
      const gclY = yGCL[x];
      const inlY = yINL[x];
      const oplY = yOPL[x];
      const ezY = yEZ[x];
      const rpeY = yRPE[x];
      const bruchY = yBruch[x];

      const dRnfl2 = (y - rnflY) * (y - rnflY);
      const dGcl2 = (y - gclY) * (y - gclY);
      const dInl2 = (y - inlY) * (y - inlY);
      const dOpl2 = (y - oplY) * (y - oplY);
      const dEz2 = (y - ezY) * (y - ezY);
      const dRpe2 = (y - rpeY) * (y - rpeY);
      const dBruch2 = (y - bruchY) * (y - bruchY);

      const rnfl = dRnfl2 < maxRnfl2 ? Math.exp(-dRnfl2 * invRnfl2) : 0;
      const gcl = dGcl2 < maxGcl2 ? Math.exp(-dGcl2 * invGcl2) : 0;
      const inl = dInl2 < maxInl2 ? Math.exp(-dInl2 * invInl2) : 0;
      const opl = dOpl2 < maxOpl2 ? Math.exp(-dOpl2 * invOpl2) : 0;
      const ez = dEz2 < maxEz2 ? Math.exp(-dEz2 * invEz2) : 0;
      const rpe = dRpe2 < maxRpe2 ? Math.exp(-dRpe2 * invRpe2) : 0;
      const bruch = dBruch2 < maxBruch2 ? Math.exp(-dBruch2 * invBruch2) : 0;

      // Sub-retinal drusen deposit dome fill between RPE and Bruch's membrane
      const drusenWeight = drusenStrength[x];
      const inDrusen =
        drusenWeight > 0 && y > rpeY && y < bruchY
          ? smoothstep(rpeY, rpeY + 3, y) *
            (1 - smoothstep(bruchY - 2.5, bruchY, y)) *
            drusenWeight
          : 0;

      // Subtle inner-retinal parenchymal haze between RNFL and EZ
      const tissueSpan =
        y > rnflY - 4 && y < rpeY + 4
          ? smoothstep(rnflY - 4, rnflY + 6, y) * (1 - smoothstep(ezY - 2, rpeY + 4, y))
          : 0;

      // Faint mottled choroidal stroma beneath Bruch's membrane
      let deepMistBase = 0;
      if (y > bruchY) {
        const belowBruch = Math.exp(-(y - bruchY) * invChoroidDepth);
        const sinTerm = sinAx[x] * cosAy + cosAx[x] * sinAy;
        const cosTerm = cosBx[x] * cosBy + sinBx[x] * sinBy;
        const choroidMottle = 0.5 + 0.5 * sinTerm * cosTerm;
        deepMistBase = belowBruch * (0.28 + 0.25 * choroidMottle);
      }

      const speckle = 0.8 + 0.4 * (nextRand() * 0.65 + nextRand() * 0.35);

      const brightBand = Math.min(1, (rnfl * 0.82 + ez * 0.78 + rpe * 1.05 + bruch * 0.42) * speckle);
      const midBand = Math.min(
        1,
        (gcl * 0.52 + inl * 0.38 + opl * 0.46 + inDrusen * 0.55 + tissueSpan * 0.16) * speckle
      );
      const deepMist = deepMistBase * speckle;

      // Palette blend: dark indigo base (#0E0F1F) -> electric iris (#9B87F5) -> cool mist pearl (#ECEAF4)
      const irisMix = Math.min(1, midBand * 0.9 + deepMist * 0.7);
      const pearlMix = Math.min(1, brightBand * 0.92);

      const r = 14 + irisMix * (155 - 14) + pearlMix * (236 - 155);
      const g = 15 + irisMix * (135 - 15) + pearlMix * (234 - 135);
      const b = 31 + irisMix * (245 - 31) + pearlMix * (244 - 245);

      const rawAlpha = Math.min(1, brightBand * 0.9 + midBand * 0.56 + deepMist * 0.34);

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
