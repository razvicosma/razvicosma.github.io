import * as THREE from 'three';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import { createMorphDissolveUniforms } from '../shaders/morphDissolve';
import {
  MORPH_BRIDGES,
  clamp01,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
  smoothstep,
} from '../shaders/morphField';
import { COUNT, HX, HZ, NOISE_SIZE, NX, NZ, ROW, SCAN_BOTTOM, SCAN_TOP, buildNoiseVolume, buildRetinaField, type RetinaField } from './retinaField';
import { LAYERS, createRetinaMaterial, type RetinaUniforms } from './retinaShaders';

const ENTRY_BRIDGE = MORPH_BRIDGES[1];
const EXIT_BRIDGE = MORPH_BRIDGES[2];
const VISIBLE_MIN_P = 0.34;
const VISIBLE_MAX_P = 0.53;

/** The story runs over this part of the film; everything below is a function of t alone. */
export const STORY_START_P = 0.392;
export const STORY_END_P = 0.478;

/** Input slices per scan, as in the project (NUM_SLICES = 25). */
const SPARSE = 25;
const RPE = 4;
/** Height of each segmented layer in the exploded view, relative to the RPE. */
const LIFT = [0, 1.05, 0.69, 0.36, 0, 0];
/** Story beats in t. The rebuild is about one flick of the wheel. */
const SCAN = [0.08, 0.24] as const;
const WASH = [0.26, 0.35] as const;
const SPLIT_AT = [0, 0.35, 0.365, 0.38, 0, 0];
/** Each layer lifts off and fades in a short beat. The RPE stays. */
const OFF_AT = [WASH[1], 0.58, 0.65, 0.72, 9, WASH[1]];
const OFF_LENGTH = 0.06;
const OFF_LIFT = 0.22;

interface Frame {
  t: number;
  yaw: number;
  pitch: number;
  scale: number;
  x: number;
  y: number;
}

/** Staging keys. The film camera is not touched, so the module moves the object instead. */
const DESKTOP: readonly Frame[] = [
  { t: 0, yaw: 0.84, pitch: 0.18, scale: 0.84, x: 0.92, y: 0.4 },
  { t: 0.16, yaw: 0.72, pitch: 0.24, scale: 0.84, x: 0.92, y: 0.4 },
  { t: 0.26, yaw: 0.55, pitch: 0.31, scale: 0.84, x: 0.92, y: 0.42 },
  { t: 0.36, yaw: 0.5, pitch: 0.32, scale: 0.82, x: 0.86, y: 0.34 },
  { t: 0.48, yaw: 0.48, pitch: 0.31, scale: 0.82, x: 0.74, y: 0.06 },
  { t: 0.6, yaw: 0.48, pitch: 0.32, scale: 0.82, x: 0.72, y: 0.08 },
  { t: 0.74, yaw: 0.48, pitch: 0.35, scale: 0.88, x: 0.66, y: 0.36 },
  { t: 0.88, yaw: 0.5, pitch: 0.36, scale: 1.0, x: 0.6, y: 0.56 },
  { t: 1, yaw: 0.52, pitch: 0.36, scale: 1.06, x: 0.62, y: 0.64 },
];
const MOBILE: readonly Frame[] = [
  { t: 0, yaw: 0.84, pitch: 0.18, scale: 0.5, x: 0, y: 0.76 },
  { t: 0.16, yaw: 0.72, pitch: 0.24, scale: 0.5, x: 0, y: 0.76 },
  { t: 0.26, yaw: 0.55, pitch: 0.31, scale: 0.5, x: 0, y: 0.8 },
  { t: 0.36, yaw: 0.5, pitch: 0.33, scale: 0.47, x: -0.08, y: 0.76 },
  { t: 0.48, yaw: 0.48, pitch: 0.33, scale: 0.4, x: -0.35, y: 0.52 },
  { t: 0.6, yaw: 0.48, pitch: 0.35, scale: 0.4, x: -0.35, y: 0.54 },
  { t: 0.74, yaw: 0.48, pitch: 0.38, scale: 0.45, x: -0.32, y: 0.7 },
  { t: 0.88, yaw: 0.5, pitch: 0.4, scale: 0.53, x: 0, y: 0.78 },
  { t: 1, yaw: 0.52, pitch: 0.4, scale: 0.55, x: 0, y: 0.8 },
];

const FRAME_KEYS = ['yaw', 'pitch', 'scale', 'x', 'y'] as const;

/** Catmull-Rom through the keys: no stop at every key, exact at each one. */
function sampleFrames(frames: readonly Frame[], t: number, out: Frame): void {
  let i = 0;
  while (i < frames.length - 2 && t > frames[i + 1].t) i++;
  const a = frames[i];
  const b = frames[i + 1];
  const before = frames[Math.max(0, i - 1)];
  const after = frames[Math.min(frames.length - 1, i + 2)];
  const span = b.t - a.t;
  const u = clamp01((t - a.t) / span);
  const u2 = u * u;
  const u3 = u2 * u;
  for (const key of FRAME_KEYS) {
    const ma = before === a ? 0 : ((b[key] - before[key]) / (b.t - before.t)) * span;
    const mb = after === b ? 0 : ((after[key] - a[key]) / (after.t - a.t)) * span;
    out[key] = a[key] * (2 * u3 - 3 * u2 + 1) + ma * (u3 - 2 * u2 + u) + b[key] * (3 * u2 - 2 * u3) + mb * (u3 - u2);
  }
}

type Edge = (k: number, x: number, z: number) => number;

/** Vertical wall strip along grid points, between two height functions. */
class StripBuilder {
  readonly position: number[] = [];
  readonly normal: number[] = [];
  readonly index: number[] = [];

  add(axis: 'x' | 'z', fixed: number, sign: number, step: number, low: Edge, high: Edge): void {
    const n = axis === 'x' ? NX : NZ;
    let prev = -1;
    for (let s = 0; s <= n; s += step) {
      const i = axis === 'x' ? s : fixed;
      const j = axis === 'x' ? fixed : s;
      const k = j * ROW + i;
      const x = (i / NX) * 2 * HX - HX;
      const z = (j / NZ) * 2 * HZ - HZ;
      const at = this.position.length / 3;
      const y0 = low(k, x, z);
      this.position.push(x, y0, z, x, Math.max(y0, high(k, x, z)), z);
      for (let q = 0; q < 2; q++) this.normal.push(axis === 'x' ? 0 : sign, 0, axis === 'x' ? sign : 0);
      if (prev >= 0) {
        const flip = axis === 'x' ? sign > 0 : sign < 0;
        if (flip) this.index.push(prev, at, prev + 1, prev + 1, at, at + 1);
        else this.index.push(prev, prev + 1, at, at, prev + 1, at + 1);
      }
      prev = at;
    }
  }

  build(): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    geometry.setIndex(this.index);
    return geometry;
  }
}

function buildSlab(top: Float32Array, bottom: Float32Array, occlusion: Float32Array, step: number): THREE.BufferGeometry {
  const cols = NX / step + 1;
  const rows = NZ / step + 1;
  const walls = new StripBuilder();
  const low: Edge = (k) => bottom[k];
  const high: Edge = (k) => top[k];
  walls.add('x', NZ, 1, step, low, high);
  walls.add('x', 0, -1, step, low, high);
  walls.add('z', 0, -1, step, low, high);
  walls.add('z', NX, 1, step, low, high);

  const wallCount = walls.position.length / 3;
  const total = cols * rows + wallCount;
  const position = new Float32Array(total * 3);
  const normal = new Float32Array(total * 3);
  const bake = new Float32Array(total * 3);
  const index = new Uint32Array((cols - 1) * (rows - 1) * 6 + walls.index.length);
  const ex = (2 * HX) / NX;
  const ez = (2 * HZ) / NZ;

  let v = 0;
  for (let j = 0; j <= NZ; j += step) {
    for (let i = 0; i <= NX; i += step, v++) {
      const k = j * ROW + i;
      const il = Math.max(0, i - step);
      const ir = Math.min(NX, i + step);
      const jl = Math.max(0, j - step);
      const jr = Math.min(NZ, j + step);
      const gx = (top[j * ROW + ir] - top[j * ROW + il]) / ((ir - il) * ex);
      const gz = (top[jr * ROW + i] - top[jl * ROW + i]) / ((jr - jl) * ez);
      const inv = 1 / Math.hypot(gx, 1, gz);
      position[v * 3] = i * ex - HX;
      position[v * 3 + 1] = top[k];
      position[v * 3 + 2] = j * ez - HZ;
      normal[v * 3] = -gx * inv;
      normal[v * 3 + 1] = inv;
      normal[v * 3 + 2] = -gz * inv;
      bake[v * 3] = occlusion[k];
      bake[v * 3 + 1] = 1;
      bake[v * 3 + 2] = 1;
    }
  }
  position.set(walls.position, v * 3);
  normal.set(walls.normal, v * 3);

  let n = 0;
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = j * cols + i;
      index[n++] = a;
      index[n++] = a + cols;
      index[n++] = a + 1;
      index[n++] = a + 1;
      index[n++] = a + cols;
      index[n++] = a + cols + 1;
    }
  }
  for (const w of walls.index) index[n++] = w + v;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  geometry.setAttribute('aBake', new THREE.BufferAttribute(bake, 3));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  return geometry;
}

function packHeights(maps: readonly Float32Array[]): THREE.DataTexture {
  const data = new Uint16Array(COUNT * 4);
  for (let c = 0; c < 4; c++) {
    const map = maps[c];
    for (let k = 0; k < COUNT; k++) data[k * 4 + c] = THREE.DataUtils.toHalfFloat(map[k]);
  }
  const texture = new THREE.DataTexture(data, NX + 1, NZ + 1, THREE.RGBAFormat, THREE.HalfFloatType);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** Name label: canvas text on a sprite of constant screen size. */
function createLabel(text: string, color: string): { sprite: THREE.Sprite; draw(): void; dispose(): void } {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, opacity: 0, fog: false, sizeAttenuation: false });
  const sprite = new THREE.Sprite(material);
  sprite.center.set(0, 0.5);
  sprite.renderOrder = 20;
  sprite.userData.skipMorphSample = true;
  const draw = (): void => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 512, 64);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, 32);
    ctx.lineTo(56, 32);
    ctx.stroke();
    ctx.font = "500 30px 'JetBrains Mono', ui-monospace, Menlo, monospace";
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D9D5EC';
    ctx.fillText(text, 74, 34);
    texture.needsUpdate = true;
  };
  draw();
  return {
    sprite,
    draw,
    dispose: () => {
      texture.dispose();
      material.dispose();
    },
  };
}

export interface RetinaOptions {
  /** Off in the lab page: the neighbouring chapters are not there to morph from and to. */
  morph?: boolean;
  labels?: boolean;
  /** Built ahead by the loader, in small steps. */
  field?: RetinaField;
  noise?: Uint8Array<ArrayBuffer>;
}

export interface RetinaAssembly extends SceneAssembly {
  setLabelsVisible(visible: boolean): void;
  readonly buildMs: number;
}

export function createOctVolumeAssembly(_textures?: StudioTextures, options: RetinaOptions = {}): RetinaAssembly {
  const started = performance.now();
  const useMorph = options.morph !== false;
  let labelsOn = options.labels !== false;
  const lowPower = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;

  const field = options.field ?? buildRetinaField();
  const s = field.surfaces;
  const heightsA = packHeights([s[0], s[1], s[2], s[3]]);
  const heightsB = packHeights([s[4], s[5], s[6], field.drusen]);
  const noise = new THREE.Data3DTexture(options.noise ?? buildNoiseVolume(), NOISE_SIZE, NOISE_SIZE, NOISE_SIZE);
  noise.wrapS = noise.wrapT = noise.wrapR = THREE.RepeatWrapping;
  noise.minFilter = THREE.LinearMipmapLinearFilter;
  noise.magFilter = THREE.LinearFilter;
  noise.generateMipmaps = true;
  noise.needsUpdate = true;

  const group = new THREE.Group();
  group.name = 'OctVolumeAssembly';
  const root = new THREE.Group();
  root.name = 'OctVolumeRoot';
  group.add(root);

  const morph = createMorphDissolveUniforms({ mode: ENTRY_BRIDGE.modeB, span: 2.65, noiseScale: 0.95, edgeWidth: 0.04, direction: -1 });
  const shared: RetinaUniforms = {
    uH0: { value: heightsA },
    uH1: { value: heightsB },
    uNoise: { value: noise },
    uLabel: { value: LAYERS.map((l) => new THREE.Color(l.color)) },
    uScan: { value: HZ },
    uWash: { value: 0 },
    uHaze: { value: 1 },
    uBeam: { value: 1 },
  };
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const addMesh = (name: string, geometry: THREE.BufferGeometry, material: THREE.Material, order: number, weight: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    if (weight > 0) mesh.userData.morphSampleWeight = weight;
    else mesh.userData.skipMorphSample = true;
    geometries.push(geometry);
    materials.push(material);
    root.add(mesh);
    return mesh;
  };

  // Six solid slabs make the grey volume. The outer two are not segmented: they clear away as the colours arrive.
  const slabs = LAYERS.map((layer, i) => {
    const step = i === RPE ? (lowPower ? 2 : 1) : lowPower ? 3 : 2;
    const geometry = buildSlab(s[i], s[i + 1], field.occlusion[i], step);
    const material = createRetinaMaterial('SLAB', shared, morph, { uIndex: { value: i } });
    return addMesh(`oct_layer_${layer.name}`, geometry, material, 2 + i, i === RPE ? 3 : 1);
  });

  // Vitreous and fading signal on the outer faces of the volume.
  const vitreous = new StripBuilder();
  const tail = new StripBuilder();
  const ceiling: Edge = () => SCAN_TOP;
  const floor: Edge = () => SCAN_BOTTOM;
  const ilm: Edge = (k) => s[0][k];
  const base: Edge = (k) => s[6][k];
  vitreous.add('x', 0, -1, 6, ilm, ceiling);
  vitreous.add('z', 0, -1, 6, ilm, ceiling);
  vitreous.add('z', NX, 1, 6, ilm, ceiling);
  tail.add('z', 0, -1, 6, floor, base);
  tail.add('z', NX, 1, 6, floor, base);
  const wallMaterial = createRetinaMaterial('WALL', shared, morph);
  const hazeBack = addMesh('oct_vitreous', vitreous.build(), wallMaterial, 1, 0);
  const hazeSide = addMesh('oct_signal_tail', tail.build(), wallMaterial, 9, 0);

  // The moving scan plane is itself a live B-scan and closes the volume behind it.
  const scanGeometry = new THREE.PlaneGeometry(2 * HX, SCAN_TOP - SCAN_BOTTOM);
  scanGeometry.translate(0, (SCAN_TOP + SCAN_BOTTOM) / 2, 0);
  const scanMaterial = createRetinaMaterial('SECTION', shared, morph);
  const scanPlane = addMesh('oct_scan_plane', scanGeometry, scanMaterial, 10, 0);

  // The sparse input: 25 B-scans standing in space.
  const sliceCore = new StripBuilder();
  const sliceHaze = new StripBuilder();
  for (let n = 0; n < SPARSE; n++) {
    const j = Math.round((n / (SPARSE - 1)) * NZ);
    sliceHaze.add('x', j, 1, 4, ilm, ceiling);
    sliceHaze.add('x', j, 1, 4, floor, base);
    sliceCore.add('x', j, 1, 4, base, ilm);
  }
  const sliceCoreMaterial = createRetinaMaterial('SLICE', shared, morph);
  sliceCoreMaterial.depthWrite = true;
  const sliceHazeMaterial = createRetinaMaterial('SLICE', shared, morph);
  const slices = addMesh('oct_sparse_slices', sliceCore.build(), sliceCoreMaterial, 11, 3);
  const slicesHaze = addMesh('oct_sparse_haze', sliceHaze.build(), sliceHazeMaterial, 12, 0);

  // Only the RPE is named: the other colours group several anatomical layers.
  const label = createLabel(LAYERS[RPE].name, LAYERS[RPE].color);
  group.add(label.sprite);
  let disposed = false;
  if (document.fonts) {
    void document.fonts.load("500 30px 'JetBrains Mono'").then(() => {
      if (!disposed) label.draw();
    });
  }

  const pose: Frame = { t: 0, yaw: 0, pitch: 0, scale: 1, x: 0, y: 0 };
  const anchor = new THREE.Vector3();
  const buildMs = performance.now() - started;

  function update(progress: number, _time: number, pointer: PointerState, isMobile: boolean): void {
    group.visible = progress >= VISIBLE_MIN_P && progress <= VISIBLE_MAX_P;
    if (!group.visible) return;

    let dissolve = 0;
    if (useMorph) {
      if (progress < EXIT_BRIDGE.pStart) {
        const e = clamp01((progress - ENTRY_BRIDGE.pStart) / (ENTRY_BRIDGE.pEnd - ENTRY_BRIDGE.pStart));
        dissolve = 1 - computeDissolveAmounts(e).assembleB;
        morph.uMorphMode.value = ENTRY_BRIDGE.modeB;
      } else {
        const e = clamp01((progress - EXIT_BRIDGE.pStart) / (EXIT_BRIDGE.pEnd - EXIT_BRIDGE.pStart));
        dissolve = computeDissolveAmounts(e).dissolveA;
        morph.uMorphMode.value = EXIT_BRIDGE.modeA;
      }
    }
    morph.uMorphAmount.value = dissolve;
    const alive = dissolve < 0.999;

    const t = clamp01((progress - STORY_START_P) / (STORY_END_P - STORY_START_P));
    const scanLinear = clamp01((t - SCAN[0]) / (SCAN[1] - SCAN[0]));
    const scanT = smoothstep(0, 1, scanLinear) * 0.4 + scanLinear * 0.6;
    const scanning = scanT > 0;
    const complete = scanT >= 1;
    const scan = -HZ + 2 * HZ * scanT;
    shared.uScan.value = complete ? HZ + 0.0008 : scan;
    shared.uBeam.value = smoothstep(SCAN[0] - 0.03, SCAN[0], t) * (1 - smoothstep(SCAN[1] - 0.005, SCAN[1] + 0.02, t));
    const washT = clamp01((t - WASH[0]) / (WASH[1] - WASH[0]));
    shared.uWash.value = smoothstep(0, 1, washT) * 0.75 + washT * 0.25;
    shared.uHaze.value = 1 - smoothstep(WASH[0] + 0.01, WASH[1], t);

    sampleFrames(isMobile ? MOBILE : DESKTOP, t, pose);
    if (!isMobile) {
      // Room for the labels on squarer windows.
      const narrow = clamp01((1.6 - window.innerWidth / window.innerHeight) / 0.27);
      pose.scale *= 1 - 0.24 * narrow;
      pose.x -= 0.16 * narrow;
      pose.y += 0.16 * narrow;
    }
    const damp = computeMorphParallaxDamping(progress);
    group.scale.setScalar(pose.scale);
    group.position.set(pose.x, pose.y, 0);
    root.rotation.set(pose.pitch - pointer.smoothY * 0.07 * damp, pose.yaw + pointer.smoothX * 0.12 * damp, 0);
    morph.uMorphCenter.value.copy(group.position);

    for (let i = 0; i < slabs.length; i++) {
      const segmented = i >= 1 && i <= RPE;
      const split = i === RPE || !segmented ? 0 : smoothstep(SPLIT_AT[i], SPLIT_AT[i] + 0.12, t);
      const off = segmented ? clamp01((t - OFF_AT[i]) / OFF_LENGTH) : 0;
      const material = slabs[i].material as THREE.ShaderMaterial;
      slabs[i].visible = alive && scanning && (segmented ? off < 1 : t < OFF_AT[i]);
      slabs[i].position.y = LIFT[i] * split + OFF_LIFT * off * off;
      // A fading layer is drawn last, over the layers it uncovers.
      slabs[i].renderOrder = off > 0 ? 15 : 2 + i;
      material.depthWrite = off === 0;
      material.uniforms.uFade.value = 1 - smoothstep(0, 1, off);

      if (i !== RPE) continue;
      const named = labelsOn && alive && segmented;
      const alpha = named ? smoothstep(0.45, 0.49, t) * (1 - smoothstep(0.84, 0.88, t)) : 0;
      const { sprite } = label;
      sprite.visible = alpha > 0.01;
      if (sprite.visible) {
        const corner = COUNT - 1;
        anchor.set(HX, (s[i][corner] + s[i + 1][corner]) * 0.5 + slabs[i].position.y, HZ);
        anchor.applyEuler(root.rotation);
        sprite.position.copy(anchor);
        sprite.material.opacity = alpha * 0.9;
        const width = isMobile ? 0.19 : 0.2;
        sprite.scale.set(width / pose.scale, width / 8 / pose.scale, 1);
      }
    }

    const haze = alive && shared.uHaze.value > 0.005;
    hazeBack.visible = haze && scanning;
    hazeSide.visible = haze && scanning;
    scanPlane.visible = haze && scanning;
    scanMaterial.uniforms.uCore.value = t < WASH[0] ? 1 : 0; // the slab fronts behind it are identical by then
    slices.visible = alive && !complete;
    slicesHaze.visible = alive && !complete;
  }

  return {
    group,
    update,
    buildMs,
    setLabelsVisible(visible) {
      labelsOn = visible;
    },
    dispose() {
      disposed = true;
      for (const g of geometries) g.dispose();
      for (const m of new Set(materials)) m.dispose();
      label.dispose();
      heightsA.dispose();
      heightsB.dispose();
      noise.dispose();
    },
  };
}
