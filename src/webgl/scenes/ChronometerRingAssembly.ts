import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PointerState, SceneAssembly, StudioTextures } from '../types';
import {
  applyMorphDissolve,
  createMorphDissolveUniforms,
  type MorphDissolveUniforms,
} from '../shaders/morphDissolve';
import {
  MORPH_BRIDGES,
  computeDissolveAmounts,
  computeMorphParallaxDamping,
} from '../shaders/morphField';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Exact milestone dwell progress centers aligned to Ch. 03 Trajectory (`0.230–0.370`):
 * 0: TUM (0.258), 1: NTT DATA (0.288), 2: Bosch (0.318), 3: TUCN & Porto (0.346).
 */
const MILESTONE_CENTERS = [0.258, 0.288, 0.318, 0.346] as const;

function milestoneIndexFromProgress(p: number): number {
  const dwellHalf = 0.0055;
  if (p <= MILESTONE_CENTERS[0] + dwellHalf) return 0;
  if (p < MILESTONE_CENTERS[1] - dwellHalf) {
    return smoothstep(MILESTONE_CENTERS[0] + dwellHalf, MILESTONE_CENTERS[1] - dwellHalf, p);
  }
  if (p <= MILESTONE_CENTERS[1] + dwellHalf) return 1;
  if (p < MILESTONE_CENTERS[2] - dwellHalf) {
    return 1 + smoothstep(MILESTONE_CENTERS[1] + dwellHalf, MILESTONE_CENTERS[2] - dwellHalf, p);
  }
  if (p <= MILESTONE_CENTERS[2] + dwellHalf) return 2;
  if (p < MILESTONE_CENTERS[3] - dwellHalf) {
    return 2 + smoothstep(MILESTONE_CENTERS[2] + dwellHalf, MILESTONE_CENTERS[3] - dwellHalf, p);
  }
  return 3;
}

function normalizeForMerge(source: THREE.BufferGeometry): THREE.BufferGeometry {
  const g = source.index ? source.toNonIndexed() : source.clone();
  if (!g.getAttribute('normal')) {
    g.computeVertexNormals();
  }
  if (!g.getAttribute('uv')) {
    const count = g.getAttribute('position').count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  // Remove extraneous attributes so mergeGeometries never rejects a mismatch
  for (const key of Object.keys(g.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }
  return g;
}

function safeMerge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = parts.map(normalizeForMerge);
  const merged = mergeGeometries(normalized, false);
  for (const g of normalized) g.dispose();
  for (const g of parts) g.dispose();
  if (!merged) {
    throw new Error('ChronometerRingAssembly: failed to merge BufferGeometries');
  }
  return merged;
}

/**
 * Generates matched 1024x1024 albedo & bump textures for the recessed
 * 120-subdivision engraved azimuth chapter ring (`r = 1.78..1.98`).
 */
function createAzimuthChapterTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 1024;
  const cx = size * 0.5;
  const cy = size * 0.5;
  const rOuter = size * 0.5;
  const rInner = rOuter * (1.78 / 1.98);
  const rSpan = rOuter - rInner;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const actx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;

  // Base deep midnight-obsidian ring floor
  actx.fillStyle = '#0B0B17';
  actx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle concentric lathe-turned brushing bands across the channel
  for (let i = 0; i < 42; i++) {
    const t = i / 41;
    const rad = rInner + t * rSpan;
    const luma = 12 + (i % 3) * 3;
    actx.beginPath();
    actx.arc(cx, cy, rad, 0, Math.PI * 2);
    actx.strokeStyle = `rgba(${luma + 6}, ${luma + 5}, ${luma + 22}, 0.55)`;
    actx.lineWidth = 1.5;
    actx.stroke();

    const bumpVal = 120 + (i % 2) * 14;
    bctx.beginPath();
    bctx.arc(cx, cy, rad, 0, Math.PI * 2);
    bctx.strokeStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
    bctx.lineWidth = 1.2;
    bctx.stroke();
  }

  // Outer & inner recessed railway borders
  const rails: Array<{ frac: number; lw: number; aColor: string; bColor: string }> = [
    { frac: 0.94, lw: 2.2, aColor: '#6D688B', bColor: '#282828' },
    { frac: 0.89, lw: 1.0, aColor: '#3E3A5A', bColor: '#484848' },
    { frac: 0.08, lw: 1.6, aColor: '#5B5679', bColor: '#343434' },
    { frac: 0.03, lw: 2.0, aColor: '#2E2B46', bColor: '#222222' },
  ];
  for (const rail of rails) {
    const rad = rInner + rail.frac * rSpan;
    actx.beginPath();
    actx.arc(cx, cy, rad, 0, Math.PI * 2);
    actx.strokeStyle = rail.aColor;
    actx.lineWidth = rail.lw;
    actx.stroke();

    bctx.beginPath();
    bctx.arc(cx, cy, rad, 0, Math.PI * 2);
    bctx.strokeStyle = rail.bColor;
    bctx.lineWidth = rail.lw + 0.8;
    bctx.stroke();
  }

  // 120-subdivision engraved radial azimuth ticks (every 3 degrees)
  for (let i = 0; i < 120; i++) {
    const angle = (i / 120) * Math.PI * 2 - Math.PI * 0.5;
    const isHour = i % 10 === 0;
    const isMinute = i % 2 === 0;

    const rStart = rInner + rSpan * (isHour ? 0.24 : isMinute ? 0.42 : 0.62);
    const rEnd = rInner + rSpan * 0.92;

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    actx.beginPath();
    actx.moveTo(cx + cosA * rStart, cy + sinA * rStart);
    actx.lineTo(cx + cosA * rEnd, cy + sinA * rEnd);
    actx.strokeStyle = isHour ? '#C4BFE0' : isMinute ? '#7D789C' : '#413D5B';
    actx.lineWidth = isHour ? 2.6 : isMinute ? 1.5 : 1.0;
    actx.stroke();

    // Recessed engraving in bump map (dark = recessed groove)
    bctx.beginPath();
    bctx.moveTo(cx + cosA * rStart, cy + sinA * rStart);
    bctx.lineTo(cx + cosA * rEnd, cy + sinA * rEnd);
    bctx.strokeStyle = isHour ? '#181818' : isMinute ? '#383838' : '#565656';
    bctx.lineWidth = isHour ? 3.2 : isMinute ? 1.9 : 1.2;
    bctx.stroke();
  }

  // Subtle engraved degree numerals between cardinals (30, 60, 120, 150, 210, 240, 300, 330)
  const labelRadius = rInner + rSpan * 0.165;
  actx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';
  bctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
  bctx.textAlign = 'center';
  bctx.textBaseline = 'middle';

  for (let deg = 30; deg < 360; deg += 30) {
    if (deg % 90 === 0) continue; // Keep cardinal jewel positions clear
    const angle = (deg * Math.PI) / 180 - Math.PI * 0.5;
    const tx = cx + Math.cos(angle) * labelRadius;
    const ty = cy + Math.sin(angle) * labelRadius;
    const label = deg.toString().padStart(3, '0');

    actx.save();
    actx.translate(tx, ty);
    actx.rotate(angle + Math.PI * 0.5);
    actx.fillStyle = '#9D9AB5';
    actx.fillText(label, 0, 0);
    actx.restore();

    bctx.save();
    bctx.translate(tx, ty);
    bctx.rotate(angle + Math.PI * 0.5);
    bctx.fillStyle = '#2B2B2B';
    bctx.fillText(label, 0, 0);
    bctx.restore();
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = 4;
  albedo.needsUpdate = true;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.colorSpace = THREE.NoColorSpace;
  bump.anisotropy = 4;
  bump.needsUpdate = true;

  return { albedo, bump };
}

/**
 * Generates a soft radial violet-pearl detent flare texture for cardinal jewel lock-on.
 */
function createDetentFlareTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size * 0.5;

  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(236, 234, 244, 0.95)');
  grad.addColorStop(0.18, 'rgba(196, 181, 253, 0.72)');
  grad.addColorStop(0.42, 'rgba(155, 135, 245, 0.28)');
  grad.addColorStop(0.75, 'rgba(110, 86, 207, 0.06)');
  grad.addColorStop(1.0, 'rgba(110, 86, 207, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Delicate 4-point optical diffraction cross glint
  ctx.save();
  ctx.translate(half, half);
  ctx.globalCompositeOperation = 'lighter';
  const streakGrad = ctx.createLinearGradient(-half, 0, half, 0);
  streakGrad.addColorStop(0, 'rgba(196,181,253,0)');
  streakGrad.addColorStop(0.42, 'rgba(196,181,253,0.18)');
  streakGrad.addColorStop(0.5, 'rgba(236,234,244,0.65)');
  streakGrad.addColorStop(0.58, 'rgba(196,181,253,0.18)');
  streakGrad.addColorStop(1, 'rgba(196,181,253,0)');
  ctx.fillStyle = streakGrad;
  ctx.fillRect(-half, -1.5, size, 3);
  ctx.rotate(Math.PI * 0.5);
  ctx.fillRect(-half, -1.5, size, 3);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Averages seam normals on a closed LatheGeometry so theta=0 and theta=2*PI
 * join smoothly without a vertical shading crease.
 */
function smoothLatheSeamNormals(geo: THREE.BufferGeometry, radialSegments: number): void {
  geo.computeVertexNormals();
  const pos = geo.getAttribute('position');
  const norm = geo.getAttribute('normal');
  const ringCount = Math.floor(pos.count / (radialSegments + 1));
  if (ringCount <= 0) return;

  for (let i = 0; i < ringCount; i++) {
    const a = i;
    const b = radialSegments * ringCount + i;
    if (b >= pos.count) continue;
    const nx = norm.getX(a) + norm.getX(b);
    const ny = norm.getY(a) + norm.getY(b);
    const nz = norm.getZ(a) + norm.getZ(b);
    const len = Math.hypot(nx, ny, nz);
    if (len > 1e-6) {
      const inv = 1 / len;
      norm.setXYZ(a, nx * inv, ny * inv, nz * inv);
      norm.setXYZ(b, nx * inv, ny * inv, nz * inv);
    }
  }
  norm.needsUpdate = true;
}

/**
 * Builds the 3-spoke skeletonized chamfered tourbillon bridge spanning r = 0.22..0.94
 * with pierced stadium apertures inside each arm and flared mounting feet.
 */
function createSkeletonBridgeGeometry(
  rInnerHub: number,
  rOuter: number,
  depth: number,
  bevelSize: number,
  includeOuterAnchors: boolean,
): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // Central machined hub ring
  const hubShape = new THREE.Shape();
  hubShape.absarc(0, 0, rInnerHub, 0, Math.PI * 2, false);
  const hubHole = new THREE.Path();
  hubHole.absarc(0, 0, rInnerHub - 0.088, 0, Math.PI * 2, true);
  hubShape.holes.push(hubHole);

  const hubGeo = new THREE.ExtrudeGeometry(hubShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 32,
  });
  hubGeo.translate(0, 0, -depth * 0.5);
  parts.push(hubGeo);

  // Single sculpted pierced arm template along +Y
  const armShape = new THREE.Shape();
  const rStart = rInnerHub - 0.035;
  const rEnd = rOuter;
  armShape.moveTo(-0.072, rStart);
  armShape.bezierCurveTo(-0.088, rStart + 0.16, -0.076, rEnd - 0.18, -0.048, rEnd - 0.06);
  armShape.lineTo(-0.072, rEnd - 0.015);
  armShape.quadraticCurveTo(0, rEnd + 0.048, 0.072, rEnd - 0.015);
  armShape.lineTo(0.048, rEnd - 0.06);
  armShape.bezierCurveTo(0.076, rEnd - 0.18, 0.088, rStart + 0.16, 0.072, rStart);
  armShape.closePath();

  // Pierced elongated aperture revealing the escapement & balance wheel below
  const holeStart = rStart + 0.11;
  const holeEnd = rEnd - 0.135;
  const hole = new THREE.Path();
  hole.moveTo(-0.036, holeStart);
  hole.quadraticCurveTo(0, holeStart - 0.04, 0.036, holeStart);
  hole.lineTo(0.022, holeEnd);
  hole.quadraticCurveTo(0, holeEnd + 0.032, -0.022, holeEnd);
  hole.closePath();
  armShape.holes.push(hole);

  const armTemplate = new THREE.ExtrudeGeometry(armShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize: bevelSize * 0.85,
    bevelSegments: 2,
    curveSegments: 16,
  });
  armTemplate.translate(0, 0, -depth * 0.5);

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const arm = armTemplate.clone();
    arm.rotateZ(angle);
    parts.push(arm);

    if (includeOuterAnchors) {
      // Slender cantilevered anchor strut bridging r=0.92 into carriage inner shelf r=1.19
      const anchorShape = new THREE.Shape();
      anchorShape.moveTo(-0.034, rEnd - 0.02);
      anchorShape.lineTo(-0.026, 1.195);
      anchorShape.lineTo(0.026, 1.195);
      anchorShape.lineTo(0.034, rEnd - 0.02);
      anchorShape.closePath();

      const anchorGeo = new THREE.ExtrudeGeometry(anchorShape, {
        depth: depth * 0.88,
        bevelEnabled: true,
        bevelThickness: bevelSize * 0.7,
        bevelSize: bevelSize * 0.6,
        bevelSegments: 1,
      });
      anchorGeo.translate(0, 0, -depth * 0.44 - 0.008);
      anchorGeo.rotateZ(angle);
      parts.push(anchorGeo);
    }
  }
  armTemplate.dispose();

  return safeMerge(parts);
}

/**
 * Builds an authentic 15-tooth Swiss club-tooth horology escapement wheel (r = 0.56)
 * with 5 curved pierced spoke apertures.
 */
function createEscapementWheelGeometry(): THREE.BufferGeometry {
  const teeth = 15;
  const rRoot = 0.43;
  const rTip = 0.56;
  const step = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const base = i * step;
    const a0 = base;
    const a1 = base + step * 0.34; // leading club impulse rise
    const a2 = base + step * 0.48; // club tooth flat impulse tip
    const a3 = base + step * 0.60; // trailing undercut back to root
    const a4 = base + step * 0.82; // root floor notch

    const x0 = Math.cos(a0) * rRoot;
    const y0 = Math.sin(a0) * rRoot;
    if (i === 0) shape.moveTo(x0, y0);
    else shape.lineTo(x0, y0);

    // Swept forward-raked club tooth flank
    shape.lineTo(Math.cos(a1) * rTip, Math.sin(a1) * rTip);
    shape.lineTo(Math.cos(a2) * (rTip - 0.012), Math.sin(a2) * (rTip - 0.012));
    shape.lineTo(Math.cos(a3) * (rRoot + 0.018), Math.sin(a3) * (rRoot + 0.018));
    shape.lineTo(Math.cos(a4) * rRoot, Math.sin(a4) * rRoot);
  }
  shape.closePath();

  // Central arbor hole
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.075, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  // 5 skeletonized sector apertures leaving crisp radial spokes
  const spokeCount = 5;
  const sectorStep = (Math.PI * 2) / spokeCount;
  const rHoleIn = 0.145;
  const rHoleOut = 0.365;
  for (let i = 0; i < spokeCount; i++) {
    const mid = i * sectorStep;
    const halfSpanIn = 0.36;
    const halfSpanOut = 0.48;
    const hole = new THREE.Path();
    hole.absarc(0, 0, rHoleIn, mid - halfSpanIn, mid + halfSpanIn, false);
    hole.absarc(0, 0, rHoleOut, mid + halfSpanOut, mid - halfSpanOut, true);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.020,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.003,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.translate(0, 0, -0.010);
  return geo;
}

/**
 * Builds the poised concentric balance wheel (`r = 0.78`) merging rim, 3 slim spokes,
 * central staff hub, and 8 radial micro-poising timing weights into one draw call.
 */
function createBalanceWheelGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // Slim beveled balance rim revolved at r = 0.748..0.798
  const rimProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.748, -0.013),
    new THREE.Vector2(0.792, -0.013),
    new THREE.Vector2(0.798, -0.006),
    new THREE.Vector2(0.798, 0.006),
    new THREE.Vector2(0.792, 0.013),
    new THREE.Vector2(0.748, 0.013),
    new THREE.Vector2(0.742, 0.006),
    new THREE.Vector2(0.742, -0.006),
    new THREE.Vector2(0.748, -0.013),
  ];
  const rimGeo = new THREE.LatheGeometry(rimProfile, 72);
  rimGeo.rotateX(Math.PI * 0.5);
  parts.push(rimGeo);

  // Inner balance staff hub collar
  const hubGeo = new THREE.TorusGeometry(0.118, 0.014, 8, 28);
  parts.push(hubGeo);

  // 3 slim radial balance spokes connecting r = 0.118..0.752
  const spokeGeo = new THREE.BoxGeometry(0.018, 0.64, 0.012);
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const s = spokeGeo.clone();
    s.translate(0, 0.435, 0);
    s.rotateZ(angle);
    parts.push(s);
  }
  spokeGeo.dispose();

  // 8 merged micro-poising timing weights around outer balance rim
  const weightStemGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.022, 8);
  const weightHeadGeo = new THREE.CylinderGeometry(0.021, 0.018, 0.014, 8);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const sinA = Math.sin(angle);
    const cosA = Math.cos(angle);

    const stem = weightStemGeo.clone();
    stem.rotateZ(-angle);
    stem.translate(sinA * 0.805, cosA * 0.805, 0);
    parts.push(stem);

    const head = weightHeadGeo.clone();
    head.rotateZ(-angle);
    head.translate(sinA * 0.819, cosA * 0.819, 0);
    parts.push(head);
  }
  weightStemGeo.dispose();
  weightHeadGeo.dispose();

  return safeMerge(parts);
}

/**
 * Builds a coiled Archimedean balance hairspring floating cleanly above the balance hub.
 */
function createHairspringGeometry(): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  const turns = 3.5;
  const samples = 140;
  const rStart = 0.145;
  const rEnd = 0.365;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const theta = t * turns * Math.PI * 2;
    const r = lerp(rStart, rEnd, t);
    points.push(new THREE.Vector3(Math.cos(theta) * r, Math.sin(theta) * r, 0));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 128, 0.0042, 6, false);
}

/**
 * Builds a step-cut octagonal gemstone (pavilion + girdle + crown + flat table)
 * converted to non-indexed flat-faceted geometry for razor-sharp specular fire.
 */
function createFacetedGemGeometry(
  girdleRadius: number,
  tableRadius: number,
  crownHeight: number,
  pavilionDepth: number,
): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -pavilionDepth),
    new THREE.Vector2(girdleRadius * 0.58, -pavilionDepth * 0.52),
    new THREE.Vector2(girdleRadius, -0.004),
    new THREE.Vector2(girdleRadius, 0.005),
    new THREE.Vector2(girdleRadius * 0.84, crownHeight * 0.56),
    new THREE.Vector2(tableRadius, crownHeight),
    new THREE.Vector2(0.001, crownHeight),
  ];
  const raw = new THREE.LatheGeometry(profile, 8);
  const faceted = raw.toNonIndexed();
  raw.dispose();
  faceted.computeVertexNormals();
  return faceted;
}

/**
 * Builds a beveled trapezoidal baton tick geometry aligned along +Y for `tickInstances`.
 */
function createBatonTickGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  // Wider at outer bezel rim (+Y), tapering gracefully inward (-Y)
  shape.moveTo(-0.32, -0.5);
  shape.lineTo(0.32, -0.5);
  shape.lineTo(0.50, 0.5);
  shape.lineTo(-0.50, 0.5);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.08,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.36);
  return geo;
}

/**
 * Builds a sculpted C-clamp architectural index bridge profile in the YZ plane
 * (extruded along X) wrapping cleanly around the outer bezel rim at 12-o'clock.
 */
function createCClampSaddleGeometry(): THREE.BufferGeometry {
  // Local coordinates relative to anchor (0, 2.22, 0.16):
  // Bezel outer rim is at world y = 2.15 (local y = -0.07), z = -0.182..+0.182 (local z = -0.342..+0.022)
  // Cardinal jewel socket reaches world y = 2.161 at z <= 0.218 (local z <= 0.058)
  const shape = new THREE.Shape();
  // Outer silhouette in (x = localZ, y = localY)
  shape.moveTo(-0.392, -0.125); // rear lower jaw tip hugging outer flank
  shape.lineTo(-0.392, 0.036);
  shape.lineTo(-0.332, 0.102);  // rear top chamfer
  shape.lineTo(0.068, 0.106);   // top spine across bezel
  shape.lineTo(0.128, 0.064);   // front brow chamfer
  shape.lineTo(0.128, -0.058);  // front lower lip cleanly above socket radius
  shape.lineTo(0.068, -0.058);  // front inner jaw return (world z = 0.228, clears socket)
  shape.lineTo(0.052, -0.016);  // mechanical clearance pocket above bezel crown
  shape.lineTo(0.020, 0.016);
  shape.lineTo(-0.335, 0.016);  // inner ceiling cradling bezel rim
  shape.lineTo(-0.355, -0.125);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  // Center along X, then rotate so shape X -> local Z, shape Y -> local Y
  geo.translate(0, 0, -0.09);
  geo.rotateY(-Math.PI * 0.5);
  return geo;
}

export function createChronometerRingAssembly(textures: StudioTextures): SceneAssembly {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const dissolveMaterials: THREE.Material[] = [];
  const localTextures: THREE.CanvasTexture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };
  const trackDissolveMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    dissolveMaterials.push(mat);
    return mat;
  };
  const trackTex = <T extends THREE.CanvasTexture>(tex: T): T => {
    localTextures.push(tex);
    return tex;
  };

  // Procedural haute-horlogerie textures
  const azimuthTex = createAzimuthChapterTextures();
  trackTex(azimuthTex.albedo);
  trackTex(azimuthTex.bump);
  const detentFlareTex = trackTex(createDetentFlareTexture());

  const root = new THREE.Group();
  root.name = 'ChronometerRingAssembly';
  // Keep visible initially so engine pre-warm compiles all shaders at startup
  root.visible = true;

  const gyroPivot = new THREE.Group();
  root.add(gyroPivot);

  const indexBracketGroup = new THREE.Group();
  gyroPivot.add(indexBracketGroup);

  const wheelGroup = new THREE.Group();
  gyroPivot.add(wheelGroup);

  const gimbalGroup = new THREE.Group();
  gyroPivot.add(gimbalGroup);

  const tourbillonCageGroup = new THREE.Group();
  gimbalGroup.add(tourbillonCageGroup);

  const escapementGroup = new THREE.Group();
  escapementGroup.position.z = -0.028;
  tourbillonCageGroup.add(escapementGroup);

  const balanceWheelGroup = new THREE.Group();
  balanceWheelGroup.position.z = 0.012;
  tourbillonCageGroup.add(balanceWheelGroup);

  const vernierGroup = new THREE.Group();
  gimbalGroup.add(vernierGroup);

  // ---------------------------------------------------------------------------
  // 1. Precision Machined Outer Case (96 segs + 12 radial flank lug notches)
  // ---------------------------------------------------------------------------
  const outerProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.66, -0.145),
    new THREE.Vector2(1.74, -0.145),
    new THREE.Vector2(1.78, -0.100),
    new THREE.Vector2(1.98, -0.100),
    new THREE.Vector2(2.02, -0.182),
    new THREE.Vector2(2.11, -0.182),
    new THREE.Vector2(2.15, -0.132),
    new THREE.Vector2(2.15, -0.040),
    new THREE.Vector2(2.126, -0.016),
    new THREE.Vector2(2.126, 0.016),
    new THREE.Vector2(2.15, 0.040),
    new THREE.Vector2(2.15, 0.132),
    new THREE.Vector2(2.11, 0.182),
    new THREE.Vector2(2.02, 0.182),
    new THREE.Vector2(1.98, 0.088), // Recessed calibration channel floor
    new THREE.Vector2(1.78, 0.088),
    new THREE.Vector2(1.74, 0.150), // Inner raised flange lip
    new THREE.Vector2(1.66, 0.150),
    new THREE.Vector2(1.66, -0.145),
  ];

  const OUTER_SEGS = 96;
  const outerRingGeo = trackGeo(new THREE.LatheGeometry(outerProfile, OUTER_SEGS));

  // Carve 12 subtle machined radial lug indentations along the outer bezel flank (r = 2.15)
  const outerPos = outerRingGeo.getAttribute('position');
  for (let i = 0; i < outerPos.count; i++) {
    const x = outerPos.getX(i);
    const y = outerPos.getY(i);
    const z = outerPos.getZ(i);
    const r = Math.hypot(x, z);
    if (r >= 2.115 && Math.abs(y) <= 0.142) {
      const theta = Math.atan2(z, x);
      const flute = smoothstep(0.42, 0.99, Math.cos(12 * theta));
      if (flute > 0) {
        const verticalMask = 1 - smoothstep(0.085, 0.142, Math.abs(y));
        const indent = 0.036 * flute * verticalMask;
        const scale = (r - indent) / r;
        outerPos.setX(i, x * scale);
        outerPos.setZ(i, z * scale);
      }
    }
  }
  outerPos.needsUpdate = true;
  smoothLatheSeamNormals(outerRingGeo, OUTER_SEGS);

  const titaniumMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x222238,
      metalness: 0.93,
      roughness: 0.28,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.14, 0.14),
      roughnessMap: textures.brushedRoughness,
      envMapIntensity: 1.25,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );

  const platinumMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0xd0cce4,
      metalness: 0.96,
      roughness: 0.17,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.07, 0.07),
      envMapIntensity: 1.4,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );

  const outerRingMesh = new THREE.Mesh(outerRingGeo, titaniumMat);
  outerRingMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(outerRingMesh);

  // 12 recessed dark-rhodium lug pin inserts nestled inside the flank indentations
  const lugPinGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.095, 6));
  const lugPinInstances = new THREE.InstancedMesh(lugPinGeo, platinumMat, 12);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    dummy.position.set(Math.sin(angle) * 2.118, Math.cos(angle) * 2.118, 0);
    dummy.rotation.set(Math.PI * 0.5, 0, -angle);
    dummy.scale.set(0.65, 1.0, 1.15);
    dummy.updateMatrix();
    lugPinInstances.setMatrixAt(i, dummy.matrix);
  }
  lugPinInstances.instanceMatrix.needsUpdate = true;
  lugPinInstances.matrixAutoUpdate = false;
  lugPinInstances.updateMatrix();
  wheelGroup.add(lugPinInstances);

  // Chamfered iris accent trim ring along the inner bezel flange
  const trimRingGeo = trackGeo(new THREE.TorusGeometry(1.715, 0.011, 12, OUTER_SEGS));
  const trimMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x6e56cf,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.48,
      metalness: 0.85,
      roughness: 0.20,
      envMapIntensity: 1.2,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const trimRingMesh = new THREE.Mesh(trimRingGeo, trimMat);
  trimRingMesh.position.z = 0.156;
  wheelGroup.add(trimRingMesh);

  // Recessed engraved 120-subdivision azimuth chapter ring (`r = 1.78..1.98`)
  const azimuthRingGeo = trackGeo(new THREE.RingGeometry(1.78, 1.98, OUTER_SEGS, 1));
  const azimuthRingMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: azimuthTex.albedo,
      bumpMap: azimuthTex.bump,
      bumpScale: 0.012,
      metalness: 0.68,
      roughness: 0.36,
      envMapIntensity: 1.1,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const azimuthRingMesh = new THREE.Mesh(azimuthRingGeo, azimuthRingMat);
  azimuthRingMesh.position.z = 0.095;
  wheelGroup.add(azimuthRingMesh);

  // ---------------------------------------------------------------------------
  // 2. Smoked-Glass Optical Bezel Ring (96 segs, no transmission)
  // ---------------------------------------------------------------------------
  const glassProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.355, -0.075),
    new THREE.Vector2(1.645, -0.075),
    new THREE.Vector2(1.670, -0.045),
    new THREE.Vector2(1.670, 0.045),
    new THREE.Vector2(1.640, 0.088),
    new THREE.Vector2(1.395, 0.088),
    new THREE.Vector2(1.350, 0.052),
    new THREE.Vector2(1.350, -0.052),
    new THREE.Vector2(1.355, -0.075),
  ];

  const glassGeo = trackGeo(new THREE.LatheGeometry(glassProfile, OUTER_SEGS));
  const glassMat = trackDissolveMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x261c4e,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.14,
      roughness: 0.10,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      ior: 1.52,
      reflectivity: 0.92,
      envMapIntensity: 1.55,
      transparent: true,
      depthWrite: false,
      opacity: 0.52,
    }),
  );

  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.rotation.x = Math.PI * 0.5;
  wheelGroup.add(glassMesh);

  // ---------------------------------------------------------------------------
  // 3. 56 Instanced Beveled Trapezoidal Baton Ticks (skip 4 cardinals)
  // ---------------------------------------------------------------------------
  const TICK_COUNT = 60;
  const NON_CARDINAL_TICK_COUNT = TICK_COUNT - 4;
  const tickGeo = trackGeo(createBatonTickGeometry());
  const tickMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.90,
      roughness: 0.20,
      envMapIntensity: 1.35,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );

  const tickInstances = new THREE.InstancedMesh(tickGeo, tickMat, NON_CARDINAL_TICK_COUNT);
  const majorColor = new THREE.Color('#ECEAF4');
  const minorColor = new THREE.Color('#4A4668');
  const tickRadius = 1.88;

  let instanceIndex = 0;
  for (let i = 0; i < TICK_COUNT; i++) {
    if (i % 15 === 0) continue;

    const angle = (i / TICK_COUNT) * Math.PI * 2;
    const isMajor = i % 5 === 0;

    const length = isMajor ? 0.142 : 0.078;
    const width = isMajor ? 0.028 : 0.015;
    const depth = isMajor ? 0.036 : 0.022;

    dummy.position.set(Math.sin(angle) * tickRadius, Math.cos(angle) * tickRadius, 0.114);
    dummy.rotation.set(0, 0, -angle);
    dummy.scale.set(width, length, depth);
    dummy.updateMatrix();

    tickInstances.setMatrixAt(instanceIndex, dummy.matrix);
    tickInstances.setColorAt(instanceIndex, isMajor ? majorColor : minorColor);
    instanceIndex++;
  }
  tickInstances.instanceMatrix.needsUpdate = true;
  if (tickInstances.instanceColor) {
    tickInstances.instanceColor.needsUpdate = true;
  }
  tickInstances.matrixAutoUpdate = false;
  tickInstances.updateMatrix();
  wheelGroup.add(tickInstances);

  // ---------------------------------------------------------------------------
  // 4. 4 Cardinal Faceted Octagonal Milestone Jewels + Detent Halo Flares
  // ---------------------------------------------------------------------------
  const jewelGeo = trackGeo(createFacetedGemGeometry(0.068, 0.041, 0.030, 0.036));
  const socketProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.048, -0.022),
    new THREE.Vector2(0.106, -0.022),
    new THREE.Vector2(0.098, 0.012),
    new THREE.Vector2(0.084, 0.024),
    new THREE.Vector2(0.068, 0.024),
    new THREE.Vector2(0.062, -0.008),
    new THREE.Vector2(0.048, -0.022),
  ];
  const bezelSocketGeo = trackGeo(new THREE.LatheGeometry(socketProfile, 16));
  const clawGeo = trackGeo(new THREE.BoxGeometry(0.014, 0.028, 0.016));
  const flareGeo = trackGeo(new THREE.PlaneGeometry(0.38, 0.38));

  const jewelMats: THREE.MeshPhysicalMaterial[] = [];
  const jewelMeshes: THREE.Mesh[] = [];
  const jewelFlareMats: THREE.MeshBasicMaterial[] = [];
  const jewelFlareMeshes: THREE.Mesh[] = [];
  const jewelRadius = 2.055;

  const baseJewelColor = new THREE.Color('#6334A8');
  const activeJewelColor = new THREE.Color('#C4B5FD');
  const workColor = new THREE.Color();

  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI * 0.5;
    const x = Math.sin(angle) * jewelRadius;
    const y = Math.cos(angle) * jewelRadius;

    const socketGroup = new THREE.Group();
    socketGroup.position.set(x, y, 0.194);
    socketGroup.rotation.z = -angle;
    wheelGroup.add(socketGroup);

    const socket = new THREE.Mesh(bezelSocketGeo, titaniumMat);
    socket.rotation.x = Math.PI * 0.5;
    socketGroup.add(socket);

    // 4 delicate platinum micro-claws gripping each cardinal octagonal jewel
    for (let c = 0; c < 4; c++) {
      const ca = (c * Math.PI) / 2 + Math.PI / 4;
      const claw = new THREE.Mesh(clawGeo, platinumMat);
      claw.position.set(Math.cos(ca) * 0.066, Math.sin(ca) * 0.066, 0.024);
      claw.rotation.z = ca - Math.PI * 0.5;
      claw.rotation.x = -0.32;
      socketGroup.add(claw);
    }

    const jewelMat = trackDissolveMat(
      new THREE.MeshPhysicalMaterial({
        color: baseJewelColor.clone(),
        emissive: baseJewelColor.clone(),
        emissiveIntensity: 0.30,
        metalness: 0.12,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        ior: 1.77,
        reflectivity: 1.0,
        envMapIntensity: 1.7,
        flatShading: true,
        transparent: false,
        depthWrite: true,
        opacity: 1,
      }),
    );
    jewelMats.push(jewelMat);

    const jewel = new THREE.Mesh(jewelGeo, jewelMat);
    jewel.position.set(0, 0, 0.020);
    jewel.rotation.x = Math.PI * 0.5;
    jewel.rotation.y = Math.PI / 8;
    jewel.scale.set(0.95, 1.0, 1.24);
    socketGroup.add(jewel);
    jewelMeshes.push(jewel);

    // Additive detent halo flare (excluded from morph surface sampling)
    const flareMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: detentFlareTex,
        color: new THREE.Color('#C4B5FD'),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    jewelFlareMats.push(flareMat);

    const flareMesh = new THREE.Mesh(flareGeo, flareMat);
    flareMesh.position.set(0, 0, 0.056);
    flareMesh.userData.skipMorphSample = true;
    flareMesh.userData.skipSurfaceSample = true;
    socketGroup.add(flareMesh);
    jewelFlareMeshes.push(flareMesh);
  }

  // ---------------------------------------------------------------------------
  // 5. Sculpted 12-o'Clock C-Clamp Architectural Index Bridge at (0, 2.22, 0.16)
  // ---------------------------------------------------------------------------
  const clampAnchor = new THREE.Group();
  clampAnchor.position.set(0, 2.22, 0.16);
  indexBracketGroup.add(clampAnchor);

  const clampSaddleGeo = trackGeo(createCClampSaddleGeometry());
  const clampSaddleMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x161626,
      metalness: 0.92,
      roughness: 0.24,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.1, 0.1),
      envMapIntensity: 1.35,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const clampSaddleMesh = new THREE.Mesh(clampSaddleGeo, clampSaddleMat);
  clampAnchor.add(clampSaddleMesh);

  // Twin lateral machined clamping bolts on saddle cheeks
  const clampBoltGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.228, 6));
  const clampBoltMesh = new THREE.Mesh(clampBoltGeo, platinumMat);
  clampBoltMesh.rotation.z = Math.PI * 0.5;
  clampBoltMesh.position.set(0, 0.048, -0.085);
  clampAnchor.add(clampBoltMesh);

  // Platinum diamond-section fiducial lance needle pointing toward active jewel
  const needleGeo = trackGeo(new THREE.ConeGeometry(0.024, 0.125, 4));
  const needleMesh = new THREE.Mesh(needleGeo, platinumMat);
  needleMesh.position.set(0, -0.078, 0.098);
  needleMesh.rotation.set(0, Math.PI * 0.25, Math.PI);
  clampAnchor.add(needleMesh);

  // Recessed iris lock-on slit embedded in front brow of the C-clamp saddle
  const slitGeo = trackGeo(new THREE.BoxGeometry(0.016, 0.096, 0.014));
  const slitMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b87f5,
      emissive: new THREE.Color('#9B87F5'),
      emissiveIntensity: 0.95,
      metalness: 0.35,
      roughness: 0.16,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const slitMesh = new THREE.Mesh(slitGeo, slitMat);
  slitMesh.position.set(0, 0.012, 0.132);
  clampAnchor.add(slitMesh);

  // Soft additive slit lock-on glow strip (excluded from morph surface sampling)
  const slitGlowGeo = trackGeo(new THREE.PlaneGeometry(0.11, 0.22));
  const slitGlowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: detentFlareTex,
      color: new THREE.Color('#C4B5FD'),
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  const slitGlowMesh = new THREE.Mesh(slitGlowGeo, slitGlowMat);
  slitGlowMesh.position.set(0, 0.010, 0.144);
  slitGlowMesh.userData.skipMorphSample = true;
  slitGlowMesh.userData.skipSurfaceSample = true;
  clampAnchor.add(slitGlowMesh);

  // ---------------------------------------------------------------------------
  // 6. Open-Worked Swiss Tourbillon & Escapement Core
  // ---------------------------------------------------------------------------
  // Stepped beveled LatheGeometry carriage ring (`r = 1.18..1.28`, `72` segs)
  const carriageProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.180, -0.068),
    new THREE.Vector2(1.262, -0.068),
    new THREE.Vector2(1.282, -0.044),
    new THREE.Vector2(1.282, 0.044),
    new THREE.Vector2(1.260, 0.072),
    new THREE.Vector2(1.210, 0.072),
    new THREE.Vector2(1.196, 0.046),
    new THREE.Vector2(1.180, 0.038), // Inner stepped ledge receiving upper bridge anchors
    new THREE.Vector2(1.180, -0.068),
  ];
  const carriageGeo = trackGeo(new THREE.LatheGeometry(carriageProfile, 72));
  const gimbalMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x26243e,
      metalness: 0.92,
      roughness: 0.24,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.12, 0.12),
      envMapIntensity: 1.3,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const carriageMesh = new THREE.Mesh(carriageGeo, gimbalMat);
  carriageMesh.rotation.x = Math.PI * 0.5;
  gimbalGroup.add(carriageMesh);

  // Lower rear carriage sub-ring (`r = 0.86..0.94`) keeping center completely open
  const rearRingProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.860, -0.014),
    new THREE.Vector2(0.940, -0.014),
    new THREE.Vector2(0.940, 0.014),
    new THREE.Vector2(0.860, 0.014),
    new THREE.Vector2(0.860, -0.014),
  ];
  const rearRingGeo = trackGeo(new THREE.LatheGeometry(rearRingProfile, 60));
  const darkRhodiumMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x18162b,
      metalness: 0.90,
      roughness: 0.30,
      normalMap: textures.brushedNormal,
      normalScale: new THREE.Vector2(0.09, 0.09),
      envMapIntensity: 1.15,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const rearRingMesh = new THREE.Mesh(rearRingGeo, darkRhodiumMat);
  rearRingMesh.rotation.x = Math.PI * 0.5;
  rearRingMesh.position.z = -0.092;
  tourbillonCageGroup.add(rearRingMesh);

  // Lower 3-spoke skeletonized rear bridge (rotated 60° behind upper bridge for layered depth)
  const lowerBridgeGeo = trackGeo(createSkeletonBridgeGeometry(0.21, 0.92, 0.018, 0.004, true));
  const lowerBridgeMesh = new THREE.Mesh(lowerBridgeGeo, darkRhodiumMat);
  lowerBridgeMesh.position.z = -0.092;
  lowerBridgeMesh.rotation.z = Math.PI / 3;
  tourbillonCageGroup.add(lowerBridgeMesh);

  // 15-tooth club-tooth Swiss escapement wheel (`r = 0.56`)
  const escapementGeo = trackGeo(createEscapementWheelGeometry());
  const escapementMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x8d78df,
      emissive: new THREE.Color('#5A43B5'),
      emissiveIntensity: 0.22,
      metalness: 0.92,
      roughness: 0.20,
      envMapIntensity: 1.45,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const escapementMesh = new THREE.Mesh(escapementGeo, escapementMat);
  escapementGroup.add(escapementMesh);

  // Concentric poised balance wheel (`r = 0.78`, slim beveled rim + 8 merged poising weights)
  const balanceGeo = trackGeo(createBalanceWheelGeometry());
  const balanceMesh = new THREE.Mesh(balanceGeo, platinumMat);
  balanceWheelGroup.add(balanceMesh);

  // Coiled Archimedean hairspring nested above the balance staff hub
  const hairspringGeo = trackGeo(createHairspringGeometry());
  const hairspringMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0xa6a1cc,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.16,
      metalness: 0.94,
      roughness: 0.22,
      envMapIntensity: 1.35,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const hairspringMesh = new THREE.Mesh(hairspringGeo, hairspringMat);
  hairspringMesh.position.z = 0.016;
  balanceWheelGroup.add(hairspringMesh);

  // Upper 3-spoke skeletonized chamfered tourbillon bridge (`r = 0.22..0.94`, open pierced arms)
  const upperBridgeGeo = trackGeo(createSkeletonBridgeGeometry(0.22, 0.94, 0.020, 0.005, true));
  const upperBridgeMesh = new THREE.Mesh(upperBridgeGeo, platinumMat);
  upperBridgeMesh.position.z = 0.048;
  tourbillonCageGroup.add(upperBridgeMesh);

  // 3 blued-iris micro-screws anchoring the upper bridge tips
  const screwGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 10));
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const screw = new THREE.Mesh(screwGeo, trimMat);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(-Math.sin(angle) * 0.895, Math.cos(angle) * 0.895, 0.062);
    tourbillonCageGroup.add(screw);
  }

  // Central step-cut faceted ruby-amethyst jewel bearing in a 4-claw platinum-titanium collar
  const centerCollarGeo = trackGeo(new THREE.TorusGeometry(0.132, 0.017, 12, 36));
  const centerCollarMesh = new THREE.Mesh(centerCollarGeo, platinumMat);
  centerCollarMesh.position.z = 0.060;
  tourbillonCageGroup.add(centerCollarMesh);

  const centerClawGeo = trackGeo(new THREE.BoxGeometry(0.020, 0.046, 0.028));
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const claw = new THREE.Mesh(centerClawGeo, platinumMat);
    claw.position.set(Math.cos(angle) * 0.122, Math.sin(angle) * 0.122, 0.072);
    claw.rotation.z = angle - Math.PI * 0.5;
    claw.rotation.x = -0.34;
    tourbillonCageGroup.add(claw);
  }

  const centerJewelGeo = trackGeo(createFacetedGemGeometry(0.118, 0.064, 0.048, 0.056));
  const centerJewelMat = trackDissolveMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5B2E91'),
      emissive: new THREE.Color('#9B87F5'),
      emissiveIntensity: 0.44,
      metalness: 0.12,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.77,
      reflectivity: 1.0,
      envMapIntensity: 1.75,
      flatShading: true,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const centerJewelMesh = new THREE.Mesh(centerJewelGeo, centerJewelMat);
  centerJewelMesh.position.z = 0.058;
  centerJewelMesh.rotation.x = Math.PI * 0.5;
  centerJewelMesh.rotation.y = Math.PI / 8;
  tourbillonCageGroup.add(centerJewelMesh);

  // Subtle inner additive iris glint behind central ruby-amethyst bearing
  const centerGlowGeo = trackGeo(new THREE.PlaneGeometry(0.46, 0.46));
  const centerGlowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: detentFlareTex,
      color: new THREE.Color('#9B87F5'),
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  const centerGlowMesh = new THREE.Mesh(centerGlowGeo, centerGlowMat);
  centerGlowMesh.position.z = 0.018;
  centerGlowMesh.userData.skipMorphSample = true;
  centerGlowMesh.userData.skipSurfaceSample = true;
  tourbillonCageGroup.add(centerGlowMesh);

  // Slender iris-accented partial vernier arc gliding between balance wheel & carriage
  const vernierArcGeo = trackGeo(new THREE.TorusGeometry(1.045, 0.014, 10, 64, Math.PI * 1.35));
  const vernierMat = trackDissolveMat(
    new THREE.MeshStandardMaterial({
      color: 0x9b87f5,
      emissive: new THREE.Color('#6E56CF'),
      emissiveIntensity: 0.52,
      metalness: 0.78,
      roughness: 0.20,
      envMapIntensity: 1.25,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    }),
  );
  const vernierArcMesh = new THREE.Mesh(vernierArcGeo, vernierMat);
  vernierGroup.add(vernierArcMesh);

  // Twin faceted tapered gimbal trunnion needles along X axis
  const trunnionGeo = trackGeo(new THREE.CylinderGeometry(0.008, 0.020, 0.16, 6));
  const leftTrunnion = new THREE.Mesh(trunnionGeo, gimbalMat);
  leftTrunnion.rotation.z = Math.PI * 0.5;
  leftTrunnion.position.set(-1.312, 0, 0);
  gimbalGroup.add(leftTrunnion);

  const rightTrunnion = new THREE.Mesh(trunnionGeo, gimbalMat);
  rightTrunnion.rotation.z = -Math.PI * 0.5;
  rightTrunnion.position.set(1.312, 0, 0);
  gimbalGroup.add(rightTrunnion);

  // Inner core sleek faceted caliper needles along carriage Y axis
  const innerPinGeo = trackGeo(new THREE.CylinderGeometry(0.004, 0.015, 0.22, 4));
  const topPin = new THREE.Mesh(innerPinGeo, vernierMat);
  topPin.position.set(0, 1.115, 0);
  topPin.rotation.set(0, Math.PI * 0.25, Math.PI);
  gimbalGroup.add(topPin);

  const bottomPin = new THREE.Mesh(innerPinGeo, vernierMat);
  bottomPin.position.set(0, -1.115, 0);
  bottomPin.rotation.set(0, Math.PI * 0.25, 0);
  gimbalGroup.add(bottomPin);

  // ---------------------------------------------------------------------------
  // 7. World-Space Morph Dissolve Patching (ALL solid/glass/jewel/clamp/ticks)
  // ---------------------------------------------------------------------------
  const dissolveUniforms: MorphDissolveUniforms = createMorphDissolveUniforms({
    mode: MORPH_BRIDGES[0].modeB, // 2 = radial inward crystallize
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    peelAmp: 0.11,
    swirlAmp: 0.07,
    peelBand: 0.18,
    direction: -1.0,
  });

  // Dedicated uniforms for fine instanced baton ticks so they peel subtly (uMorphPeelAmp = 0.06)
  const tickDissolveUniforms: MorphDissolveUniforms = createMorphDissolveUniforms({
    mode: MORPH_BRIDGES[0].modeB,
    span: 2.6,
    noiseScale: 0.95,
    edgeWidth: 0.095,
    peelAmp: 0.06,
    swirlAmp: 0.035,
    peelBand: 0.16,
    direction: -1.0,
  });

  for (const mat of dissolveMaterials) {
    applyMorphDissolve(mat, dissolveUniforms, 'chronometer-v2');
  }
  applyMorphDissolve(tickMat, tickDissolveUniforms, 'chronometer-ticks-v2');

  // Dirty-tracking state to minimize redundant property updates
  const lastJewelWeights = [-1, -1, -1, -1];
  const entryBridge = MORPH_BRIDGES[0]; // 0.205 -> 0.260
  const exitBridge = MORPH_BRIDGES[1];  // 0.345 -> 0.400
  const entrySpan = Math.max(entryBridge.pEnd - entryBridge.pStart, 1e-6);
  const exitSpan = Math.max(exitBridge.pEnd - exitBridge.pStart, 1e-6);

  // ---------------------------------------------------------------------------
  // Choreography Update — Ch. 03 Trajectory (`0.230–0.370`)
  // ---------------------------------------------------------------------------
  function update(progress: number, time: number, pointer: PointerState, isMobile: boolean): void {
    const visible = progress >= 0.200 && progress <= 0.405;
    root.visible = visible;
    if (!visible) return;

    const entryMorphT = clamp01((progress - entryBridge.pStart) / entrySpan);
    const exitMorphT = clamp01((progress - exitBridge.pStart) / exitSpan);

    // Bridge 0 entry (0.205–0.260) vs Bridge 1 exit (0.345–0.400)
    let morphAmount = 0;
    let morphMode = entryBridge.modeB;
    let morphDirection = -1.0;

    if (progress <= entryBridge.pEnd) {
      morphAmount = 1.0 - computeDissolveAmounts(entryMorphT).assembleB;
      morphMode = entryBridge.modeB; // 2 = radial inward crystallize
      morphDirection = -1.0;
    } else if (progress >= exitBridge.pStart) {
      morphAmount = computeDissolveAmounts(exitMorphT).dissolveA;
      morphMode = exitBridge.modeA; // 1 = radial outward fracture
      morphDirection = 1.0;
    }

    // Active milestone tour & 4 crisp dwells: 0.258 (TUM), 0.288 (NTT), 0.318 (Bosch), 0.346 (TUCN)
    const milestoneIndex = milestoneIndexFromProgress(progress);
    const wheelAngle = milestoneIndex * Math.PI * 0.5;

    const enterSettle = smoothstep(entryBridge.pStart, entryBridge.pEnd, progress);
    const exitEase = smoothstep(exitBridge.pStart, exitBridge.pEnd, progress);

    const entrySpin = (1 - enterSettle) * -0.72;
    const exitSpin = exitEase * 0.62;
    wheelGroup.rotation.z = wheelAngle + entrySpin + exitSpin;

    // Counter-rotating & gently tilting gimbal carriage
    const tourT = clamp01((progress - 0.244) / (0.354 - 0.244));
    gimbalGroup.rotation.z = -wheelAngle * 0.40 - entrySpin * 0.45;
    gimbalGroup.rotation.x = Math.sin(tourT * Math.PI * 2 + time * 0.34) * 0.14 * (1 - exitEase * 0.68);
    gimbalGroup.rotation.y = Math.cos(tourT * Math.PI * 2 + time * 0.26) * 0.17 * (1 - exitEase * 0.68);

    // Tourbillon cage slow regal rotation
    tourbillonCageGroup.rotation.z = -wheelAngle * 0.16 - time * 0.08;

    // 15-tooth Swiss escapement wheel: smooth 4Hz beat impulse
    const beatTime = time * 4.0;
    const beatFrac = beatTime - Math.floor(beatTime);
    const escStep = Math.floor(beatTime) + smoothstep(0.0, 0.35, beatFrac);
    escapementGroup.rotation.z = -escStep * ((Math.PI * 2) / 15) * 0.5;

    // Poised balance wheel harmonic oscillation (±0.28 rad)
    balanceWheelGroup.rotation.z = 0.28 * Math.sin(time * 2.4);

    // Inner vernier arc gentle counter-precession
    vernierGroup.rotation.z = wheelAngle * 0.28 + time * 0.12;

    // Damped pointer parallax via Wave 1 bridge damper
    const parallaxDamp = computeMorphParallaxDamping(progress);
    const basePitch = lerp(-0.08, -Math.PI * 0.36, exitEase);
    gyroPivot.rotation.x = basePitch + pointer.smoothY * 0.14 * parallaxDamp;
    gyroPivot.rotation.y = pointer.smoothX * 0.20 * parallaxDamp;
    gyroPivot.rotation.z = -pointer.smoothX * 0.05 * parallaxDamp;

    // Responsive scale & position
    const mobileScale = isMobile ? 0.56 : 0.80;
    const enterScale = lerp(0.84, 1.0, enterSettle);
    const exitScale = lerp(1.0, 1.16, exitEase);
    root.scale.setScalar(mobileScale * enterScale * exitScale);

    const posX = isMobile ? 0 : lerp(0, 0.32, exitEase);
    const posY = isMobile ? lerp(0.68, 0.62, exitEase) : lerp(0.06, 0.14, exitEase);
    const posZ = lerp(-0.28, 0, enterSettle) + lerp(0, -0.18, exitEase);
    root.position.set(posX, posY, posZ);

    // Sync world-space morph dissolve uniforms (FULL opacity/albedo/depthWrite retained!)
    const worldSpan = 2.6;
    dissolveUniforms.uMorphAmount.value = morphAmount;
    dissolveUniforms.uMorphMode.value = morphMode;
    dissolveUniforms.uMorphDirection.value = morphDirection;
    dissolveUniforms.uMorphSpan.value = worldSpan;
    dissolveUniforms.uMorphCenter.value.copy(root.position);

    tickDissolveUniforms.uMorphAmount.value = morphAmount;
    tickDissolveUniforms.uMorphMode.value = morphMode;
    tickDissolveUniforms.uMorphDirection.value = morphDirection;
    tickDissolveUniforms.uMorphSpan.value = worldSpan;
    tickDissolveUniforms.uMorphCenter.value.copy(root.position);

    // Attenuate ONLY unpatched additive glow helpers during morph dissolve so they never float solo
    const glowVis = clamp01(1.0 - morphAmount * 1.25);

    // Update 4 cardinal octagonal jewels & detent halo flares + C-clamp lock-on slit
    const pulseWave = 0.12 + 0.035 * Math.sin(time * 2.8);
    let maxLockWeight = 0;

    for (let i = 0; i < 4; i++) {
      const dist = Math.abs(milestoneIndex - i);
      const activeWeight = clamp01(1 - dist * 1.55);
      if (activeWeight > maxLockWeight) maxLockWeight = activeWeight;

      const weightChanged = Math.abs(activeWeight - lastJewelWeights[i]) > 1e-4;
      if (weightChanged) {
        workColor.copy(baseJewelColor).lerp(activeJewelColor, activeWeight);
        const mat = jewelMats[i];
        mat.color.copy(workColor);
        mat.emissive.copy(workColor);
        mat.emissiveIntensity = lerp(0.30, 1.18, activeWeight);
        lastJewelWeights[i] = activeWeight;
      }

      const pulse = 1 + activeWeight * pulseWave;
      jewelMeshes[i].scale.set(0.95 * pulse, 1.0 * pulse, 1.24 * pulse);

      const flareMat = jewelFlareMats[i];
      flareMat.opacity = activeWeight * 0.68 * glowVis;
      const flareScale = lerp(0.75, 1.22 + 0.08 * Math.sin(time * 3.2), activeWeight);
      jewelFlareMeshes[i].scale.setScalar(flareScale);
    }

    // C-clamp iris lock-on slit reacts smoothly as each jewel docks at 12-o'clock
    workColor.copy(baseJewelColor).lerp(activeJewelColor, maxLockWeight);
    slitMat.color.copy(workColor);
    slitMat.emissive.copy(workColor);
    slitMat.emissiveIntensity = lerp(0.55, 1.45, maxLockWeight);
    slitGlowMat.opacity = lerp(0.14, 0.56, maxLockWeight) * glowVis;

    // Subtle heartbeat glow behind central ruby-amethyst bearing synced to escapement beat
    const heartPulse = 0.20 + 0.08 * (1 - smoothstep(0.0, 0.45, beatFrac));
    centerGlowMat.opacity = heartPulse * glowVis;
    centerJewelMat.emissiveIntensity = 0.40 + 0.14 * (1 - smoothstep(0.0, 0.45, beatFrac));
  }

  function dispose(): void {
    for (const geo of geometries) {
      geo.dispose();
    }
    for (const mat of materials) {
      mat.dispose();
    }
    for (const tex of localTextures) {
      tex.dispose();
    }
  }

  return {
    group: root,
    update,
    dispose,
  };
}
