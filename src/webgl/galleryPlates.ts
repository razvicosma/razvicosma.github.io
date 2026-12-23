import * as THREE from 'three';

const DESIGN_WIDTH = 640;
const DESIGN_HEIGHT = 960;
const PLATE_WIDTH = 768;
const PLATE_HEIGHT = 1152;

const PALETTE = {
  voidObsidian: '#07070D',
  backdropTop: '#0B0B17',
  backdropMid: '#131126',
  backdropBottom: '#090A14',
  midnightIndigo: '#0E0F1F',
  velvetPlum: '#18142C',
  coolMistPearl: '#ECEAF4',
  silverLavender: '#9D9AB5',
  smokedAmethyst: '#6E56CF',
  electricIris: '#9B87F5',
  softVioletGlow: '#C4B5FD',
  frameStroke: 'rgba(196, 181, 253, 0.38)',
  hairlineSoft: 'rgba(196, 181, 253, 0.26)',
  gridLine: 'rgba(157, 154, 181, 0.22)',
} as const;

const FONT_SERIF = '"Playfair Display", "Cormorant Garamond", Georgia, "Times New Roman", serif';
const FONT_MONO = '"JetBrains Mono", "SF Mono", "Fira Code", ui-monospace, Menlo, monospace';
const FONT_SANS = '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';

interface PlateSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metaLeft: string;
  metaRight: string;
  drawDiagram: (ctx: CanvasRenderingContext2D) => void;
}

const STAGE = {
  x: 48,
  y: 216,
  w: 544,
  h: 522,
} as const;

function createBackdropAndFrame(
  ctx: CanvasRenderingContext2D,
  spec: PlateSpec,
): void {
  // Base smoked obsidian gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, DESIGN_HEIGHT);
  bgGrad.addColorStop(0, PALETTE.backdropTop);
  bgGrad.addColorStop(0.48, PALETTE.backdropMid);
  bgGrad.addColorStop(1, PALETTE.backdropBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

  // Subtle smoked amethyst studio aura behind diagram center
  const auraGrad = ctx.createRadialGradient(
    DESIGN_WIDTH * 0.5,
    DESIGN_HEIGHT * 0.46,
    24,
    DESIGN_WIDTH * 0.5,
    DESIGN_HEIGHT * 0.46,
    360,
  );
  auraGrad.addColorStop(0, 'rgba(110, 86, 207, 0.15)');
  auraGrad.addColorStop(0.55, 'rgba(24, 20, 44, 0.08)');
  auraGrad.addColorStop(1, 'rgba(7, 7, 13, 0)');
  ctx.fillStyle = auraGrad;
  ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

  // Edge studio vignette
  const vignette = ctx.createRadialGradient(
    DESIGN_WIDTH * 0.5,
    DESIGN_HEIGHT * 0.5,
    DESIGN_WIDTH * 0.28,
    DESIGN_WIDTH * 0.5,
    DESIGN_HEIGHT * 0.5,
    DESIGN_HEIGHT * 0.64,
  );
  vignette.addColorStop(0, 'rgba(7, 7, 13, 0)');
  vignette.addColorStop(1, 'rgba(7, 7, 13, 0.52)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

  // Crisp 1px inset hairline frame
  const inset = 24;
  const frameW = DESIGN_WIDTH - inset * 2;
  const frameH = DESIGN_HEIGHT - inset * 2;
  ctx.strokeStyle = PALETTE.frameStroke;
  ctx.lineWidth = 1;
  ctx.strokeRect(inset + 0.5, inset + 0.5, frameW - 1, frameH - 1);

  // Corner registration ticks
  const tickLen = 12;
  const corners: Array<[number, number, number, number]> = [
    [inset, inset, 1, 1],
    [DESIGN_WIDTH - inset, inset, -1, 1],
    [inset, DESIGN_HEIGHT - inset, 1, -1],
    [DESIGN_WIDTH - inset, DESIGN_HEIGHT - inset, -1, -1],
  ];
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.78)';
  ctx.lineWidth = 1.25;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * tickLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * tickLen, cy);
    ctx.stroke();

    // Fine outer micro-fiducial
    ctx.beginPath();
    ctx.moveTo(cx - dx * 6, cy);
    ctx.lineTo(cx - dx * 2, cy);
    ctx.moveTo(cx, cy - dy * 6);
    ctx.lineTo(cx, cy - dy * 2);
    ctx.stroke();
  }

  // Header: Monospace index + plate calibration rule
  ctx.save();
  ctx.font = `600 18px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(spec.index, 48, 68);

  // Index pill / divider tick
  ctx.strokeStyle = 'rgba(155, 135, 245, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(84, 68);
  ctx.lineTo(132, 68);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.textAlign = 'right';
  ctx.fillText(`PLATE // ${spec.index}`, DESIGN_WIDTH - 48, 68);

  // Editorial Serif Title
  ctx.font = `700 36px ${FONT_SERIF}`;
  ctx.fillStyle = PALETTE.coolMistPearl;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(spec.title, 48, 128);

  // Monospace Subtitle
  ctx.font = `500 13px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText(spec.subtitle, 49, 162);

  // Header separator hairline with left violet accent
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(48, 192.5);
  ctx.lineTo(DESIGN_WIDTH - 48, 192.5);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.electricIris;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, 192.5);
  ctx.lineTo(96, 192.5);
  ctx.stroke();

  // Middle 55% recessed diagram stage
  ctx.fillStyle = 'rgba(7, 7, 13, 0.48)';
  ctx.fillRect(STAGE.x, STAGE.y, STAGE.w, STAGE.h);
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.26)';
  ctx.lineWidth = 1;
  ctx.strokeRect(STAGE.x + 0.5, STAGE.y + 0.5, STAGE.w - 1, STAGE.h - 1);

  // Subtle stage corner ticks
  const st = 7;
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.45)';
  const stageCorners: Array<[number, number, number, number]> = [
    [STAGE.x, STAGE.y, 1, 1],
    [STAGE.x + STAGE.w, STAGE.y, -1, 1],
    [STAGE.x, STAGE.y + STAGE.h, 1, -1],
    [STAGE.x + STAGE.w, STAGE.y + STAGE.h, -1, -1],
  ];
  for (const [sx, sy, dx, dy] of stageCorners) {
    ctx.beginPath();
    ctx.moveTo(sx, sy + dy * st);
    ctx.lineTo(sx, sy);
    ctx.lineTo(sx + dx * st, sy);
    ctx.stroke();
  }

  // Footer hairline & concise architectural spec strip
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(48, 762.5);
  ctx.lineTo(DESIGN_WIDTH - 48, 762.5);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(157, 154, 181, 0.82)';
  ctx.textAlign = 'left';
  ctx.fillText('SYSTEM SPECIFICATION', 48, 796);
  ctx.fillText('ARCHITECTURE', 332, 796);

  ctx.font = `500 13px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.coolMistPearl;
  ctx.fillText(spec.metaLeft, 48, 822);
  ctx.fillText(spec.metaRight, 332, 822);

  // Bottom registration ruler
  const rulerY = 890;
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.34)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(48, rulerY);
  ctx.lineTo(220, rulerY);
  ctx.stroke();

  for (let i = 0; i <= 8; i++) {
    const tx = 48 + i * 21.5;
    const h = i % 4 === 0 ? 6 : 3;
    ctx.beginPath();
    ctx.moveTo(tx, rulerY - h);
    ctx.lineTo(tx, rulerY + 1);
    ctx.stroke();
  }

  ctx.font = `500 10px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(157, 154, 181, 0.75)';
  ctx.textAlign = 'right';
  ctx.fillText(spec.id.toUpperCase(), DESIGN_WIDTH - 48, rulerY + 3);
  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Plate 01: OCT 3D DRUSEN
 * Stacked volumetric waveform retinal B-scan curves + RPE drusen contour elevation map.
 */
function drawOctDrusenDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  // Subtle calibration grid in stage
  ctx.strokeStyle = PALETTE.gridLine;
  ctx.lineWidth = 1;
  for (let gx = STAGE.x + 48; gx < STAGE.x + STAGE.w; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, STAGE.y);
    ctx.lineTo(gx + 0.5, STAGE.y + STAGE.h);
    ctx.stroke();
  }

  // Top section label
  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('VOLUMETRIC B-SCAN STACK // Z = 01..14', STAGE.x + 22, STAGE.y + 28);

  // Stacked volumetric retinal B-scan waveforms (back-to-front)
  const sliceCount = 14;
  const baseLeft = STAGE.x + 40;
  const baseWidth = STAGE.w - 92;
  const steps = 96;

  for (let s = 0; s < sliceCount; s++) {
    const tSlice = s / (sliceCount - 1); // 0 = rear, 1 = front
    const offsetX = (1 - tSlice) * 24;
    const baseY = STAGE.y + 108 + tSlice * 168;

    const rpePoints: Array<[number, number]> = [];
    const ilmPoints: Array<[number, number]> = [];

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = baseLeft + offsetX + u * baseWidth;

      // Drusen dome elevation concentrated around center-left & center-right macular peaks
      const da = (u - 0.41) / 0.085;
      const db = (u - 0.62) / 0.075;
      const dc = (u - 0.27) / 0.06;
      const domeA = 34 * Math.exp(-(da * da));
      const domeB = 22 * Math.exp(-(db * db));
      const domeC = 12 * Math.exp(-(dc * dc));
      const sliceEnvelope = 0.35 + 0.65 * Math.sin(Math.PI * (0.15 + 0.72 * tSlice));
      const microRipple = Math.sin(u * 28 + s * 0.9) * 1.6;

      const rpeY = baseY - (domeA + domeB + domeC) * sliceEnvelope + microRipple;

      // Inner Limiting Membrane (foveal pit dip)
      const df = (u - 0.5) / 0.14;
      const foveaDip = 20 * Math.exp(-(df * df));
      const ilmY = baseY - 34 + foveaDip * (0.5 + 0.5 * tSlice) + Math.cos(u * 18 + s) * 1.1;

      rpePoints.push([x, rpeY]);
      ilmPoints.push([x, ilmY]);
    }

    // Occlusion fill beneath RPE curve so front slices cleanly mask rear curves
    ctx.beginPath();
    ctx.moveTo(rpePoints[0][0], rpePoints[0][1]);
    for (let i = 1; i < rpePoints.length; i++) {
      ctx.lineTo(rpePoints[i][0], rpePoints[i][1]);
    }
    ctx.lineTo(rpePoints[rpePoints.length - 1][0], baseY + 26);
    ctx.lineTo(rpePoints[0][0], baseY + 26);
    ctx.closePath();
    ctx.fillStyle = 'rgba(11, 11, 23, 0.9)';
    ctx.fill();

    // Subtle upper ILM curve for select slices
    if (s % 2 === 0 || s === sliceCount - 1) {
      ctx.beginPath();
      ctx.moveTo(ilmPoints[0][0], ilmPoints[0][1]);
      for (let i = 1; i < ilmPoints.length; i++) {
        ctx.lineTo(ilmPoints[i][0], ilmPoints[i][1]);
      }
      ctx.strokeStyle =
        s === sliceCount - 1 ? 'rgba(157, 154, 181, 0.66)' : 'rgba(157, 154, 181, 0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // RPE drusen contour waveform stroke
    ctx.beginPath();
    ctx.moveTo(rpePoints[0][0], rpePoints[0][1]);
    for (let i = 1; i < rpePoints.length; i++) {
      ctx.lineTo(rpePoints[i][0], rpePoints[i][1]);
    }
    if (s === sliceCount - 1) {
      ctx.strokeStyle = PALETTE.coolMistPearl;
      ctx.lineWidth = 2.1;
    } else if (s >= sliceCount - 5) {
      ctx.strokeStyle = PALETTE.electricIris;
      ctx.lineWidth = 1.4;
    } else {
      ctx.strokeStyle = PALETTE.smokedAmethyst;
      ctx.lineWidth = 1.1;
    }
    ctx.stroke();
  }

  // Divider into RPE Drusen Contour Elevation Map
  const mapTop = STAGE.y + 306;
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(STAGE.x + 20, mapTop);
  ctx.lineTo(STAGE.x + STAGE.w - 20, mapTop);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('RPE SURFACE', STAGE.x + 22, mapTop + 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('ILLUSTRATIVE', STAGE.x + STAGE.w - 22, mapTop + 24);
  ctx.textAlign = 'left';

  // Topographic contour map canvas
  const boxX = STAGE.x + 36;
  const boxY = mapTop + 38;
  const boxW = STAGE.w - 72;
  const boxH = 152;
  ctx.fillStyle = 'rgba(14, 15, 31, 0.72)';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = 'rgba(155, 135, 245, 0.36)';
  ctx.strokeRect(boxX + 0.5, boxY + 0.5, boxW - 1, boxH - 1);

  // Crosshair axes inside contour map
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.26)';
  ctx.beginPath();
  ctx.moveTo(boxX + boxW * 0.5, boxY);
  ctx.lineTo(boxX + boxW * 0.5, boxY + boxH);
  ctx.moveTo(boxX, boxY + boxH * 0.5);
  ctx.lineTo(boxX + boxW, boxY + boxH * 0.5);
  ctx.stroke();

  // Draw two nested elliptical topographic drusen domes
  const contourCenters = [
    { cx: boxX + boxW * 0.4, cy: boxY + boxH * 0.52, rx: 98, ry: 56, rings: 6, angle: -0.18 },
    { cx: boxX + boxW * 0.67, cy: boxY + boxH * 0.46, rx: 68, ry: 42, rings: 5, angle: 0.22 },
  ];

  for (const peak of contourCenters) {
    for (let r = peak.rings; r >= 1; r--) {
      const ratio = r / peak.rings;
      ctx.save();
      ctx.translate(peak.cx, peak.cy);
      ctx.rotate(peak.angle);
      ctx.beginPath();
      // Slight organic harmonic perturbation on contour loops
      const segs = 48;
      for (let i = 0; i <= segs; i++) {
        const theta = (i / segs) * Math.PI * 2;
        const wobble = 1 + 0.06 * Math.sin(theta * 3 + r) + 0.04 * Math.cos(theta * 2);
        const px = Math.cos(theta) * peak.rx * ratio * wobble;
        const py = Math.sin(theta) * peak.ry * ratio * wobble;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      if (r === 1) {
        ctx.fillStyle = 'rgba(236, 234, 244, 0.16)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.coolMistPearl;
        ctx.lineWidth = 1.5;
      } else if (r <= 3) {
        ctx.strokeStyle = PALETTE.electricIris;
        ctx.lineWidth = 1.2;
      } else {
        ctx.strokeStyle = 'rgba(110, 86, 207, 0.78)';
        ctx.lineWidth = 1;
      }
      ctx.stroke();
      ctx.restore();
    }

    // Center crosshair dot
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.beginPath();
    ctx.arc(peak.cx, peak.cy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Plate 02: ENERGY SYSTEM
 * Microservice node topology graph: Traefik -> Auth/Device/Monitoring/Chat -> RabbitMQ & Postgres.
 */
function drawEnergyTopologyDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  // Subtle architectural grid dots
  ctx.fillStyle = 'rgba(157, 154, 181, 0.25)';
  for (let gx = STAGE.x + 28; gx < STAGE.x + STAGE.w - 16; gx += 28) {
    for (let gy = STAGE.y + 28; gy < STAGE.y + STAGE.h - 16; gy += 28) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('SERVICE MESH TOPOLOGY // AMQP + REST', STAGE.x + 22, STAGE.y + 28);

  const drawNode = (
    x: number,
    y: number,
    w: number,
    h: number,
    title: string,
    sub: string,
    accent = false,
  ): void => {
    ctx.fillStyle = accent ? 'rgba(24, 20, 44, 0.94)' : 'rgba(14, 15, 31, 0.94)';
    drawRoundedRect(ctx, x, y, w, h, 4);
    ctx.fill();

    ctx.strokeStyle = accent ? PALETTE.electricIris : 'rgba(196, 181, 253, 0.46)';
    ctx.lineWidth = accent ? 1.5 : 1;
    ctx.stroke();

    // Small status dot
    ctx.fillStyle = accent ? PALETTE.coolMistPearl : PALETTE.electricIris;
    ctx.beginPath();
    ctx.arc(x + 12, y + 14, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `600 13px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.textAlign = 'center';
    ctx.fillText(title, x + w / 2, y + h * 0.48);

    ctx.font = `500 10px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.silverLavender;
    ctx.fillText(sub, x + w / 2, y + h * 0.78);
    ctx.textAlign = 'left';
  };

  const drawPort = (x: number, y: number): void => {
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  };

  // Tier 1: Traefik
  const traefik = { x: STAGE.x + 172, y: STAGE.y + 52, w: 200, h: 56 };
  // Tier 2: Auth, Device, Monitoring, Chat
  const tier2Y = STAGE.y + 188;
  const cardW = 114;
  const cardH = 72;
  const gap = 16;
  const startX = STAGE.x + (STAGE.w - (cardW * 4 + gap * 3)) / 2;
  const services = [
    { title: 'AUTH', sub: 'JWT · RBAC', x: startX, accent: false },
    { title: 'DEVICE', sub: 'FASTAPI · IOT', x: startX + (cardW + gap), accent: false },
    { title: 'MONITOR', sub: 'ALERTS', x: startX + (cardW + gap) * 2, accent: false },
    { title: 'CHAT', sub: 'PHI-3 LLM', x: startX + (cardW + gap) * 3, accent: true },
  ];

  // Tier 3: RabbitMQ & Postgres
  const tier3Y = STAGE.y + 382;
  const busW = 216;
  const busH = 68;
  const rabbit = { x: STAGE.x + 44, y: tier3Y, w: busW, h: busH };
  const postgres = { x: STAGE.x + STAGE.w - 44 - busW, y: tier3Y, w: busW, h: busH };

  // Draw fine silver-indigo hairlines: Traefik -> Tier 2
  const busYTop = STAGE.y + 146;
  const tCenterX = traefik.x + traefik.w / 2;
  const tBottomY = traefik.y + traefik.h;

  ctx.strokeStyle = 'rgba(196, 181, 253, 0.56)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(tCenterX, tBottomY);
  ctx.lineTo(tCenterX, busYTop);
  ctx.moveTo(services[0].x + cardW / 2, busYTop);
  ctx.lineTo(services[3].x + cardW / 2, busYTop);
  for (const svc of services) {
    const sx = svc.x + cardW / 2;
    ctx.moveTo(sx, busYTop);
    ctx.lineTo(sx, tier2Y);
  }
  ctx.stroke();

  // Draw Tier 2 -> Tier 3 routing
  const lowerBusA = STAGE.y + 314; // Event bus for RabbitMQ
  const lowerBusB = STAGE.y + 340; // DB bus for Postgres

  // Event bus lines (Device, Monitor, Chat -> RabbitMQ)
  ctx.strokeStyle = 'rgba(155, 135, 245, 0.74)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (const idx of [1, 2, 3]) {
    const sx = services[idx].x + cardW / 2 - 12;
    ctx.moveTo(sx, tier2Y + cardH);
    ctx.lineTo(sx, lowerBusA);
  }
  ctx.moveTo(rabbit.x + rabbit.w * 0.45, lowerBusA);
  ctx.lineTo(services[3].x + cardW / 2 - 12, lowerBusA);
  ctx.moveTo(rabbit.x + rabbit.w * 0.45, lowerBusA);
  ctx.lineTo(rabbit.x + rabbit.w * 0.45, rabbit.y);
  ctx.stroke();

  // Persistence lines (Auth, Device, Monitor -> Postgres)
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.54)';
  ctx.lineWidth = 1.1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  for (const idx of [0, 1, 2]) {
    const sx = services[idx].x + cardW / 2 + 14;
    ctx.moveTo(sx, tier2Y + cardH);
    ctx.lineTo(sx, lowerBusB);
  }
  ctx.moveTo(services[0].x + cardW / 2 + 14, lowerBusB);
  ctx.lineTo(postgres.x + postgres.w * 0.55, lowerBusB);
  ctx.moveTo(postgres.x + postgres.w * 0.55, lowerBusB);
  ctx.lineTo(postgres.x + postgres.w * 0.55, postgres.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Sync link RabbitMQ <-> Postgres
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.52)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(rabbit.x + rabbit.w, rabbit.y + rabbit.h / 2);
  ctx.lineTo(postgres.x, postgres.y + postgres.h / 2);
  ctx.stroke();

  // Draw Nodes on top of lines
  drawNode(traefik.x, traefik.y, traefik.w, traefik.h, 'TRAEFIK', 'REVERSE PROXY · JWT', true);
  drawPort(tCenterX, tBottomY);

  for (const svc of services) {
    drawNode(svc.x, tier2Y, cardW, cardH, svc.title, svc.sub, svc.accent);
    drawPort(svc.x + cardW / 2, tier2Y);
  }

  drawNode(rabbit.x, rabbit.y, rabbit.w, rabbit.h, 'RABBITMQ', 'AMQP EVENT BROKER', true);
  drawNode(postgres.x, postgres.y, postgres.w, postgres.h, 'POSTGRES', 'RELATIONAL STORE', false);
  drawPort(rabbit.x + rabbit.w * 0.45, rabbit.y);
  drawPort(postgres.x + postgres.w * 0.55, postgres.y);

  // Subtle inline protocol annotations
  ctx.font = `500 10px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('HTTP ROUTE', tCenterX + 10, STAGE.y + 132);
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('QUEUE', rabbit.x + 12, lowerBusA - 7);
  ctx.fillText('SQL', postgres.x + postgres.w - 40, lowerBusB - 7);

  ctx.restore();
}

/**
 * Plate 03: ICU PREDICTOR
 * Cardiac vital-trend telemetry waveform + horizontal LIME feature attribution bars.
 */
function drawIcuPredictorDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  // Upper telemetry viewport
  const scopeX = STAGE.x + 24;
  const scopeY = STAGE.y + 44;
  const scopeW = STAGE.w - 48;
  const scopeH = 166;

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('CARDIAC TELEMETRY // ECG + SPO2', scopeX, STAGE.y + 28);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('ILLUSTRATIVE', scopeX + scopeW, STAGE.y + 28);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(11, 11, 23, 0.72)';
  ctx.fillRect(scopeX, scopeY, scopeW, scopeH);
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.32)';
  ctx.lineWidth = 1;
  ctx.strokeRect(scopeX + 0.5, scopeY + 0.5, scopeW - 1, scopeH - 1);

  // Oscilloscope grid
  ctx.strokeStyle = PALETTE.gridLine;
  for (let gx = scopeX + 36; gx < scopeX + scopeW; gx += 36) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, scopeY);
    ctx.lineTo(gx + 0.5, scopeY + scopeH);
    ctx.stroke();
  }
  for (let gy = scopeY + 33; gy < scopeY + scopeH; gy += 33) {
    ctx.beginPath();
    ctx.moveTo(scopeX, gy + 0.5);
    ctx.lineTo(scopeX + scopeW, gy + 0.5);
    ctx.stroke();
  }

  // ECG P-QRS-T synthetic waveform
  const ecgBaseY = scopeY + 72;
  ctx.beginPath();
  const sampleCount = 260;
  for (let i = 0; i <= sampleCount; i++) {
    const u = i / sampleCount;
    const x = scopeX + 8 + u * (scopeW - 16);
    const phase = (u * 4.4) % 1; // ~4.4 cardiac cycles

    let dy = 0;
    if (phase > 0.12 && phase < 0.22) {
      // P wave
      dy = -8 * Math.sin(((phase - 0.12) / 0.1) * Math.PI);
    } else if (phase >= 0.27 && phase < 0.31) {
      // Q dip
      dy = 10 * ((phase - 0.27) / 0.04);
    } else if (phase >= 0.31 && phase < 0.35) {
      // R peak
      const t = (phase - 0.31) / 0.04;
      dy = 10 - 62 * (t < 0.5 ? t * 2 : (1 - t) * 2);
    } else if (phase >= 0.35 && phase < 0.4) {
      // S dip
      const t = (phase - 0.35) / 0.05;
      dy = 16 * Math.sin(t * Math.PI);
    } else if (phase >= 0.5 && phase < 0.68) {
      // T wave
      dy = -14 * Math.sin(((phase - 0.5) / 0.18) * Math.PI);
    }
    const y = ecgBaseY + dy;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(155, 135, 245, 0.46)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.coolMistPearl;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Secondary SpO2 / Plethysmograph pulse wave
  const plethBaseY = scopeY + 132;
  ctx.beginPath();
  for (let i = 0; i <= sampleCount; i++) {
    const u = i / sampleCount;
    const x = scopeX + 8 + u * (scopeW - 16);
    const phase = (u * 4.4 + 0.85) % 1;
    const p0 = (phase - 0.24) / 0.11;
    const p1 = (phase - 0.48) / 0.14;
    const pulse =
      Math.exp(-(p0 * p0)) * 20 +
      Math.exp(-(p1 * p1)) * 8;
    const y = plethBaseY - pulse;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = PALETTE.electricIris;
  ctx.lineWidth = 1.35;
  ctx.stroke();

  // Lower LIME Feature Attribution section
  const limeTop = STAGE.y + 236;
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(scopeX, limeTop);
  ctx.lineTo(scopeX + scopeW, limeTop);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('LIME FEATURE ATTRIBUTION // XGBOOST', scopeX, limeTop + 26);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('ILLUSTRATIVE', scopeX + scopeW, limeTop + 26);
  ctx.textAlign = 'left';

  const axisX = STAGE.x + 336;
  const barScale = 148; // +/- 1.0 weight scale
  const rowsStart = limeTop + 56;
  const rowStep = 34;

  // Vertical zero-axis
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.46)';
  ctx.beginPath();
  ctx.moveTo(axisX + 0.5, limeTop + 40);
  ctx.lineTo(axisX + 0.5, rowsStart + rowStep * 5 + 22);
  ctx.stroke();

  ctx.font = `500 10px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(157, 154, 181, 0.82)';
  ctx.textAlign = 'center';
  ctx.fillText('0.00', axisX, rowsStart + rowStep * 5 + 36);
  ctx.fillText('-0.5', axisX - barScale * 0.5, rowsStart + rowStep * 5 + 36);
  ctx.fillText('+0.5', axisX + barScale * 0.5, rowsStart + rowStep * 5 + 36);
  ctx.textAlign = 'left';

  // Real model features; the bar lengths are illustrative.
  const features: Array<{ label: string; weight: number }> = [
    { label: 'MIN O2 SATURATION', weight: 0.68 },
    { label: 'AGE', weight: 0.34 },
    { label: 'RESP. RATE SLOPE', weight: 0.35 },
    { label: 'MAX HEART RATE', weight: -0.48 },
    { label: 'MEAN TEMPERATURE', weight: -0.4 },
    { label: 'MEAN SYSTOLIC BP', weight: -0.24 },
  ];

  features.forEach((feat, idx) => {
    const ry = rowsStart + idx * rowStep;

    // Subtle horizontal guide
    ctx.strokeStyle = 'rgba(157, 154, 181, 0.19)';
    ctx.beginPath();
    ctx.moveTo(scopeX, ry + 7);
    ctx.lineTo(scopeX + scopeW, ry + 7);
    ctx.stroke();

    // Feature label
    ctx.font = `500 11px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.textAlign = 'left';
    ctx.fillText(feat.label, scopeX, ry + 11);

    const barW = Math.abs(feat.weight) * barScale;
    const barH = 12;
    const bx = feat.weight >= 0 ? axisX : axisX - barW;

    ctx.fillStyle =
      feat.weight >= 0 ? 'rgba(155, 135, 245, 0.36)' : 'rgba(110, 86, 207, 0.32)';
    ctx.fillRect(bx, ry + 1, barW, barH);

    ctx.strokeStyle = feat.weight >= 0 ? PALETTE.softVioletGlow : PALETTE.smokedAmethyst;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(bx + 0.5, ry + 1.5, barW - 1, barH - 1);

    // Numeric weight readout
    const valStr = `${feat.weight >= 0 ? '+' : ''}${feat.weight.toFixed(2)}`;
    ctx.font = `500 11px ${FONT_MONO}`;
    ctx.fillStyle = feat.weight >= 0 ? PALETTE.softVioletGlow : PALETTE.silverLavender;
    if (feat.weight >= 0) {
      ctx.textAlign = 'left';
      ctx.fillText(valStr, bx + barW + 8, ry + 11);
    } else {
      ctx.textAlign = 'right';
      ctx.fillText(valStr, bx - 8, ry + 11);
    }
  });

  ctx.restore();
}

interface QuadPoint {
  x: number;
  y: number;
}

interface QuadNode {
  x: number;
  y: number;
  w: number;
  h: number;
  depth: number;
  point: QuadPoint | null;
  children: QuadNode[] | null;
}

function insertQuadNode(node: QuadNode, pt: QuadPoint, maxDepth: number): void {
  if (node.children !== null) {
    for (const child of node.children) {
      if (
        pt.x >= child.x &&
        pt.x <= child.x + child.w &&
        pt.y >= child.y &&
        pt.y <= child.y + child.h
      ) {
        insertQuadNode(child, pt, maxDepth);
        return;
      }
    }
    return;
  }

  if (node.point === null || node.depth >= maxDepth) {
    node.point = pt;
    return;
  }

  const hw = node.w / 2;
  const hh = node.h / 2;
  const d = node.depth + 1;
  node.children = [
    { x: node.x, y: node.y, w: hw, h: hh, depth: d, point: null, children: null },
    { x: node.x + hw, y: node.y, w: hw, h: hh, depth: d, point: null, children: null },
    { x: node.x, y: node.y + hh, w: hw, h: hh, depth: d, point: null, children: null },
    { x: node.x + hw, y: node.y + hh, w: hw, h: hh, depth: d, point: null, children: null },
  ];

  const existing = node.point;
  node.point = null;
  insertQuadNode(node, existing, maxDepth);
  insertQuadNode(node, pt, maxDepth);
}

/**
 * Plate 04: RIDE SHARING
 * Recursive Point Quadtree spatial partition subdivision grid with highlighted proximity query radius.
 */
function drawQuadtreeDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('POINT QUADTREE SPATIAL PARTITION', STAGE.x + 24, STAGE.y + 28);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('RADIUS SEARCH', STAGE.x + STAGE.w - 24, STAGE.y + 28);
  ctx.textAlign = 'left';

  const gridSize = 420;
  const gx = STAGE.x + (STAGE.w - gridSize) / 2;
  const gy = STAGE.y + 48;

  ctx.fillStyle = 'rgba(11, 11, 23, 0.78)';
  ctx.fillRect(gx, gy, gridSize, gridSize);
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.52)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(gx + 0.5, gy + 0.5, gridSize - 1, gridSize - 1);

  // Deterministic normalized driver coordinates
  const coords: Array<[number, number]> = [
    [0.14, 0.18],
    [0.24, 0.32],
    [0.39, 0.21],
    [0.72, 0.16],
    [0.85, 0.28],
    [0.64, 0.34],
    [0.17, 0.61],
    [0.31, 0.74],
    [0.19, 0.84],
    [0.81, 0.79],
    [0.69, 0.86],
    [0.88, 0.62],
    // Dense focal cluster near proximity query
    [0.44, 0.43],
    [0.49, 0.51],
    [0.54, 0.47],
    [0.58, 0.55],
    [0.47, 0.61],
    [0.61, 0.46],
    [0.52, 0.64],
    [0.38, 0.53],
    [0.66, 0.59],
    [0.42, 0.57],
  ];

  const root: QuadNode = {
    x: gx,
    y: gy,
    w: gridSize,
    h: gridSize,
    depth: 0,
    point: null,
    children: null,
  };

  const points: QuadPoint[] = coords.map(([nx, ny]) => ({
    x: gx + nx * gridSize,
    y: gy + ny * gridSize,
  }));

  for (const pt of points) {
    insertQuadNode(root, pt, 5);
  }

  // Draw recursive subdivision lines
  const drawSubdivisions = (node: QuadNode): void => {
    if (!node.children) return;
    const midX = node.x + node.w / 2;
    const midY = node.y + node.h / 2;
    const alpha = Math.max(0.24, 0.58 - node.depth * 0.08);
    ctx.strokeStyle = `rgba(196, 181, 253, ${alpha.toFixed(2)})`;
    ctx.lineWidth = node.depth === 0 ? 1.2 : 1;
    ctx.beginPath();
    ctx.moveTo(midX, node.y);
    ctx.lineTo(midX, node.y + node.h);
    ctx.moveTo(node.x, midY);
    ctx.lineTo(node.x + node.w, midY);
    ctx.stroke();

    for (const child of node.children) {
      drawSubdivisions(child);
    }
  };
  drawSubdivisions(root);

  // Proximity query circle
  const queryX = gx + 0.51 * gridSize;
  const queryY = gy + 0.53 * gridSize;
  const queryR = 0.175 * gridSize;

  const queryGlow = ctx.createRadialGradient(queryX, queryY, 6, queryX, queryY, queryR);
  queryGlow.addColorStop(0, 'rgba(155, 135, 245, 0.22)');
  queryGlow.addColorStop(1, 'rgba(110, 86, 207, 0.05)');
  ctx.fillStyle = queryGlow;
  ctx.beginPath();
  ctx.arc(queryX, queryY, queryR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = PALETTE.softVioletGlow;
  ctx.lineWidth = 1.4;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(queryX, queryY, queryR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Render driver nodes and query connections
  let matchedCount = 0;
  for (const pt of points) {
    const dist = Math.hypot(pt.x - queryX, pt.y - queryY);
    const matched = dist <= queryR;

    if (matched) {
      matchedCount++;
      ctx.strokeStyle = 'rgba(236, 234, 244, 0.46)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(queryX, queryY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();

      ctx.strokeStyle = PALETTE.electricIris;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = PALETTE.coolMistPearl;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(157, 154, 181, 0.78)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Query origin crosshair
  ctx.strokeStyle = PALETTE.coolMistPearl;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(queryX - 7, queryY);
  ctx.lineTo(queryX + 7, queryY);
  ctx.moveTo(queryX, queryY - 7);
  ctx.lineTo(queryX, queryY + 7);
  ctx.stroke();

  // Footer legend inside stage
  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText(`POINTS IN RADIUS: ${matchedCount}`, gx, gy + gridSize + 28);

  ctx.restore();
}

/**
 * Plate 05: SILICON & EMBEDDED
 * Parallel 64-bit SIMD MMX datapath block diagram + clock timing waveform traces.
 */
function drawSiliconMmxDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('64-BIT SIMD MMX DATAPATH // 4×16-BIT LANES', STAGE.x + 22, STAGE.y + 28);

  const laneCount = 4;
  const laneW = 104;
  const laneGap = 18;
  const totalW = laneCount * laneW + (laneCount - 1) * laneGap;
  const startX = STAGE.x + (STAGE.w - totalW) / 2;

  // Source Register MMX_A (64-bit packed 4x16)
  const regAY = STAGE.y + 48;
  const regH = 34;
  ctx.fillStyle = 'rgba(14, 15, 31, 0.9)';
  ctx.fillRect(startX, regAY, totalW, regH);
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.56)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(startX + 0.5, regAY + 0.5, totalW - 1, regH - 1);

  // Source Register MMX_B
  const regBY = STAGE.y + 102;
  ctx.fillRect(startX, regBY, totalW, regH);
  ctx.strokeRect(startX + 0.5, regBY + 0.5, totalW - 1, regH - 1);

  const slices = ['[63:48]', '[47:32]', '[31:16]', '[15:00]'];
  const aluY = STAGE.y + 172;
  const aluH = 44;
  const outY = STAGE.y + 248;

  // Output Register MMX_OUT
  ctx.fillStyle = 'rgba(24, 20, 44, 0.94)';
  ctx.fillRect(startX, outY, totalW, regH);
  ctx.strokeStyle = PALETTE.electricIris;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(startX + 0.5, outY + 0.5, totalW - 1, regH - 1);

  for (let i = 0; i < laneCount; i++) {
    const lx = startX + i * (laneW + laneGap);
    const center = lx + laneW / 2;

    // Partition lines inside registers
    if (i > 0) {
      const divX = lx - laneGap / 2;
      ctx.strokeStyle = 'rgba(157, 154, 181, 0.38)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(divX, regAY);
      ctx.lineTo(divX, regAY + regH);
      ctx.moveTo(divX, regBY);
      ctx.lineTo(divX, regBY + regH);
      ctx.moveTo(divX, outY);
      ctx.lineTo(divX, outY + regH);
      ctx.stroke();
    }

    ctx.font = `500 10px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.textAlign = 'center';
    ctx.fillText(`A${3 - i} ${slices[i]}`, center, regAY + 21);
    ctx.fillText(`B${3 - i} ${slices[i]}`, center, regBY + 21);
    ctx.fillStyle = PALETTE.softVioletGlow;
    ctx.fillText(`OUT${3 - i}`, center, outY + 21);

    // Parallel bus drops into ALU lanes
    ctx.strokeStyle = 'rgba(196, 181, 253, 0.54)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(center - 18, regAY + regH);
    ctx.lineTo(center - 18, aluY);
    ctx.moveTo(center + 18, regBY + regH);
    ctx.lineTo(center + 18, aluY);
    ctx.moveTo(center, aluY + aluH);
    ctx.lineTo(center, outY);
    ctx.stroke();

    // ALU execution trapezoid block
    ctx.fillStyle = 'rgba(14, 15, 31, 0.96)';
    ctx.beginPath();
    ctx.moveTo(lx + 4, aluY);
    ctx.lineTo(lx + laneW - 4, aluY);
    ctx.lineTo(lx + laneW - 14, aluY + aluH);
    ctx.lineTo(lx + 14, aluY + aluH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.electricIris;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.font = `600 11px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.fillText(`ALU ${3 - i}`, center, aluY + 20);
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.silverLavender;
    ctx.fillText('PADDW', center, aluY + 34);
  }
  ctx.textAlign = 'left';

  // Lower Clock Timing Waveform Traces
  const waveTop = STAGE.y + 312;
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(STAGE.x + 22, waveTop);
  ctx.lineTo(STAGE.x + STAGE.w - 22, waveTop);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('SYNCHRONOUS TIMING TRACE // 100 MHZ', STAGE.x + 22, waveTop + 24);

  const labelX = STAGE.x + 22;
  const traceX = STAGE.x + 114;
  const traceW = STAGE.w - 138;
  const cycleCount = 6;
  const cycleW = traceW / cycleCount;

  // Vertical rising clock edge markers
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.26)';
  ctx.setLineDash([3, 3]);
  for (let c = 0; c <= cycleCount; c++) {
    const cx = traceX + c * cycleW;
    ctx.beginPath();
    ctx.moveTo(cx, waveTop + 40);
    ctx.lineTo(cx, waveTop + 190);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Channel 1: CLK
  const clkY = waveTop + 58;
  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('CLK', labelX, clkY + 4);
  ctx.strokeStyle = PALETTE.silverLavender;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let c = 0; c < cycleCount; c++) {
    const x0 = traceX + c * cycleW;
    const xm = x0 + cycleW * 0.5;
    const x1 = x0 + cycleW;
    if (c === 0) ctx.moveTo(x0, clkY + 10);
    ctx.lineTo(x0, clkY - 10);
    ctx.lineTo(xm, clkY - 10);
    ctx.lineTo(xm, clkY + 10);
    ctx.lineTo(x1, clkY + 10);
  }
  ctx.stroke();

  // Channel 2: SIMD_EN
  const enY = waveTop + 100;
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('SIMD_EN', labelX, enY + 4);
  ctx.strokeStyle = PALETTE.electricIris;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(traceX, enY + 10);
  ctx.lineTo(traceX + cycleW, enY + 10);
  ctx.lineTo(traceX + cycleW, enY - 10);
  ctx.lineTo(traceX + cycleW * 5, enY - 10);
  ctx.lineTo(traceX + cycleW * 5, enY + 10);
  ctx.lineTo(traceX + traceW, enY + 10);
  ctx.stroke();

  // Channel 3: VALID
  const valY = waveTop + 142;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('VALID', labelX, valY + 4);
  ctx.strokeStyle = PALETTE.softVioletGlow;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(traceX, valY + 10);
  ctx.lineTo(traceX + cycleW * 2, valY + 10);
  ctx.lineTo(traceX + cycleW * 2, valY - 10);
  ctx.lineTo(traceX + cycleW * 5.4, valY - 10);
  ctx.lineTo(traceX + cycleW * 5.4, valY + 10);
  ctx.lineTo(traceX + traceW, valY + 10);
  ctx.stroke();

  // Channel 4: DATA[63:0] hex bus envelope
  const busY = waveTop + 182;
  ctx.fillStyle = PALETTE.coolMistPearl;
  ctx.fillText('DATA64', labelX, busY + 4);
  const words = ['IDLE', '0x4A10', '0x8F2C', '0xC4B5', '0xECEA', 'SYNC'];
  ctx.strokeStyle = PALETTE.coolMistPearl;
  ctx.lineWidth = 1.25;
  for (let c = 0; c < cycleCount; c++) {
    const x0 = traceX + c * cycleW;
    const x1 = x0 + cycleW;
    const bevel = 5;
    ctx.beginPath();
    ctx.moveTo(x0, busY);
    ctx.lineTo(x0 + bevel, busY - 11);
    ctx.lineTo(x1 - bevel, busY - 11);
    ctx.lineTo(x1, busY);
    ctx.lineTo(x1 - bevel, busY + 11);
    ctx.lineTo(x0 + bevel, busY + 11);
    ctx.closePath();
    ctx.fillStyle = c >= 1 && c <= 4 ? 'rgba(155, 135, 245, 0.14)' : 'rgba(14, 15, 31, 0.6)';
    ctx.fill();
    ctx.stroke();

    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.coolMistPearl;
    ctx.textAlign = 'center';
    ctx.fillText(words[c], (x0 + x1) / 2, busY + 3);
  }
  ctx.textAlign = 'left';

  ctx.restore();
}

/**
 * Plate 06: GRAND PRIX 3D
 * Architectural perspective wireframe track spline & aerodynamic silhouette projection grid.
 */
function drawGrandPrixDiagram(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(STAGE.x + 1, STAGE.y + 1, STAGE.w - 2, STAGE.h - 2);
  ctx.clip();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('PERSPECTIVE TRACK SPLINE // OPENGL 3D', STAGE.x + 22, STAGE.y + 28);

  // Perspective ground grid in upper half
  const horizonY = STAGE.y + 56;
  const vanishX = STAGE.x + STAGE.w * 0.5;
  const groundBottom = STAGE.y + 286;

  ctx.strokeStyle = 'rgba(157, 154, 181, 0.24)';
  ctx.lineWidth = 1;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(vanishX + i * 24, horizonY);
    ctx.lineTo(vanishX + i * 84, groundBottom);
    ctx.stroke();
  }
  for (let r = 0; r <= 6; r++) {
    const t = Math.pow(r / 6, 1.7);
    const ry = horizonY + t * (groundBottom - horizonY);
    ctx.beginPath();
    ctx.moveTo(STAGE.x + 20, ry);
    ctx.lineTo(STAGE.x + STAGE.w - 20, ry);
    ctx.stroke();
  }

  // Generate closed 3D circuit spline & project with perspective
  const splinePts = 120;
  const innerScreen: Array<[number, number]> = [];
  const outerScreen: Array<[number, number]> = [];
  const centerScreen: Array<[number, number]> = [];

  for (let i = 0; i <= splinePts; i++) {
    const theta = (i / splinePts) * Math.PI * 2;
    // Closed Grand Prix circuit parametric curve
    const rad =
      1 +
      0.24 * Math.cos(theta * 2) -
      0.16 * Math.sin(theta * 3) +
      0.1 * Math.cos(theta * 4 + 0.6);
    const wx = Math.cos(theta) * rad * 185;
    const wz = Math.sin(theta) * rad * 145;
    const wy = Math.sin(theta * 2 + 0.5) * 18; // elevation undulation

    // Tangent for track ribbon width
    const dt = 0.01;
    const rad2 =
      1 +
      0.24 * Math.cos((theta + dt) * 2) -
      0.16 * Math.sin((theta + dt) * 3) +
      0.1 * Math.cos((theta + dt) * 4 + 0.6);
    const tx = Math.cos(theta + dt) * rad2 * 185 - wx;
    const tz = Math.sin(theta + dt) * rad2 * 145 - wz;
    const tLen = Math.hypot(tx, tz) || 1;
    const nx = -tz / tLen;
    const nz = tx / tLen;

    const project = (px: number, py: number, pz: number): [number, number] => {
      // Tilt plane forward (pitch ~ 58 deg)
      const cosP = 0.54;
      const sinP = 0.84;
      const ry = py * cosP - pz * sinP;
      const rz = py * sinP + pz * cosP + 460;
      const scale = 390 / rz;
      return [vanishX + px * scale, STAGE.y + 178 + ry * scale * 0.85];
    };

    const halfWidth = 17;
    centerScreen.push(project(wx, wy, wz));
    innerScreen.push(project(wx - nx * halfWidth, wy, wz - nz * halfWidth));
    outerScreen.push(project(wx + nx * halfWidth, wy, wz + nz * halfWidth));
  }

  // Wireframe track cross-ribs
  ctx.strokeStyle = 'rgba(110, 86, 207, 0.66)';
  ctx.lineWidth = 1;
  for (let i = 0; i < splinePts; i += 3) {
    ctx.beginPath();
    ctx.moveTo(innerScreen[i][0], innerScreen[i][1]);
    ctx.lineTo(outerScreen[i][0], outerScreen[i][1]);
    ctx.stroke();
  }

  // Outer & Inner track splines
  const drawPoly = (pts: Array<[number, number]>, color: string, width: number, dashed = false): void => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  drawPoly(outerScreen, PALETTE.coolMistPearl, 1.5);
  drawPoly(innerScreen, PALETTE.electricIris, 1.3);
  drawPoly(centerScreen, 'rgba(196, 181, 253, 0.56)', 1, true);

  // Apex node callout
  const apex = centerScreen[18];
  ctx.fillStyle = PALETTE.coolMistPearl;
  ctx.beginPath();
  ctx.arc(apex[0], apex[1], 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = `500 10px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.softVioletGlow;
  ctx.fillText('T1 APEX', apex[0] + 8, apex[1] - 6);

  // Lower Aerodynamic Silhouette Projection Grid
  const aeroTop = STAGE.y + 306;
  ctx.strokeStyle = PALETTE.hairlineSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(STAGE.x + 22, aeroTop);
  ctx.lineTo(STAGE.x + STAGE.w - 22, aeroTop);
  ctx.stroke();

  ctx.font = `500 11px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.silverLavender;
  ctx.fillText('AERODYNAMIC SILHOUETTE PROJECTION GRID', STAGE.x + 22, aeroTop + 24);

  const gridX = STAGE.x + 30;
  const gridY = aeroTop + 38;
  const gridW = STAGE.w - 60;
  const gridH = 152;

  ctx.fillStyle = 'rgba(11, 11, 23, 0.72)';
  ctx.fillRect(gridX, gridY, gridW, gridH);
  ctx.strokeStyle = 'rgba(157, 154, 181, 0.30)';
  ctx.strokeRect(gridX + 0.5, gridY + 0.5, gridW - 1, gridH - 1);

  // Orthographic projection grid
  ctx.strokeStyle = PALETTE.gridLine;
  for (let gx = gridX + 32; gx < gridX + gridW; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, gridY);
    ctx.lineTo(gx + 0.5, gridY + gridH);
    ctx.stroke();
  }
  for (let gy = gridY + 25; gy < gridY + gridH; gy += 25) {
    ctx.beginPath();
    ctx.moveTo(gridX, gy + 0.5);
    ctx.lineTo(gridX + gridW, gy + 0.5);
    ctx.stroke();
  }

  // Open-wheel aerodynamic chassis wireframe profile (left-facing)
  const floorY = gridY + 118;
  const ox = gridX + 66;
  ctx.strokeStyle = PALETTE.coolMistPearl;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  // Nose cone -> monocoque -> halo/airbox -> engine cover -> rear wing
  ctx.moveTo(ox + 10, floorY - 6);
  ctx.lineTo(ox + 72, floorY - 14);
  ctx.lineTo(ox + 148, floorY - 28);
  ctx.lineTo(ox + 178, floorY - 46); // Halo / cockpit
  ctx.lineTo(ox + 216, floorY - 48); // Airbox intake
  ctx.lineTo(ox + 306, floorY - 28); // Engine cowling
  ctx.lineTo(ox + 332, floorY - 52); // Rear wing endplate top
  ctx.lineTo(ox + 354, floorY - 52);
  ctx.lineTo(ox + 346, floorY - 10);
  ctx.lineTo(ox + 10, floorY - 6);
  ctx.stroke();

  // Front & rear wheel projection circles
  const wheels = [
    { cx: ox + 78, cy: floorY - 18, r: 22 },
    { cx: ox + 294, cy: floorY - 20, r: 24 },
  ];
  for (const w of wheels) {
    ctx.fillStyle = 'rgba(11, 11, 23, 0.9)';
    ctx.beginPath();
    ctx.arc(w.cx, w.cy, w.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.softVioletGlow;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(157, 154, 181, 0.56)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(w.cx, w.cy, w.r * 0.48, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Laminar airflow streamlines curving over chassis
  const streamOffsets = [0, 14, 28];
  streamOffsets.forEach((offset, idx) => {
    const sy = floorY - 34 - offset;
    ctx.strokeStyle = idx === 0 ? PALETTE.electricIris : 'rgba(196, 181, 253, 0.54)';
    ctx.lineWidth = idx === 0 ? 1.3 : 1;
    ctx.beginPath();
    ctx.moveTo(gridX + 14, sy + 18);
    ctx.bezierCurveTo(
      ox + 84,
      sy + 12,
      ox + 178,
      sy - 26 + offset * 0.25,
      gridX + gridW - 14,
      sy - 14,
    );
    ctx.stroke();
  });

  ctx.restore();
}

const PLATE_SPECS: readonly PlateSpec[] = [
  {
    id: 'oct-3d-drusen',
    index: '01',
    title: 'OCT 3D DRUSEN',
    subtitle: 'RESUNET · DINOV3 · RPE',
    metaLeft: '3D VOLUMETRIC SEGMENTATION',
    metaRight: 'MACULAR OCT · RPE LAYER',
    drawDiagram: drawOctDrusenDiagram,
  },
  {
    id: 'energy-management-system',
    index: '02',
    title: 'ENERGY SYSTEM',
    subtitle: 'FASTAPI · RABBITMQ · PHI-3',
    metaLeft: 'DISTRIBUTED MICROSERVICES',
    metaRight: 'TRAEFIK · AMQP · POSTGRES',
    drawDiagram: drawEnergyTopologyDiagram,
  },
  {
    id: 'icu-los-predictor',
    index: '03',
    title: 'ICU PREDICTOR',
    subtitle: 'MIMIC-III · XGBOOST · LIME',
    metaLeft: 'CLINICAL LOS REGRESSION',
    metaRight: 'MIMIC-III · LIME XAI',
    drawDiagram: drawIcuPredictorDiagram,
  },
  {
    id: 'ride-sharing-app',
    index: '04',
    title: 'RIDE SHARING',
    subtitle: 'QUADTREE · SPRING · VAADIN',
    metaLeft: 'SPATIAL PROXIMITY INDEX',
    metaRight: 'SPRING BOOT · VAADIN UI',
    drawDiagram: drawQuadtreeDiagram,
  },
  {
    id: 'fpga-mmx-embedded',
    index: '05',
    title: 'SILICON & EMBEDDED',
    subtitle: 'VHDL MMX · MIPS · C++',
    metaLeft: '64-BIT SIMD VHDL CORE',
    metaRight: 'FPGA · MIPS · C++',
    drawDiagram: drawSiliconMmxDiagram,
  },
  {
    id: 'tropical-grandprix',
    index: '06',
    title: 'GRAND PRIX 3D',
    subtitle: 'C++ · OPENGL · BLENDER',
    metaLeft: 'REAL-TIME 3D RENDERER',
    metaRight: 'C++ · OPENGL · SHADERS',
    drawDiagram: drawGrandPrixDiagram,
  },
];

export interface GalleryPlateOptions {
  isMobile?: boolean;
  maxAnisotropy?: number;
  resolutionScale?: number;
}

const MOBILE_PLATE_SCALE = 512 / PLATE_WIDTH;

function resolvePlateScale(options: GalleryPlateOptions): number {
  if (options.resolutionScale !== undefined && Number.isFinite(options.resolutionScale)) {
    return Math.max(0.5, Math.min(1, options.resolutionScale));
  }
  if (options.isMobile !== undefined) {
    return options.isMobile ? MOBILE_PLATE_SCALE : 1;
  }
  if (typeof window !== 'undefined') {
    const isNarrowViewport = window.innerWidth < 768;
    const isLowDprTouch =
      typeof navigator !== 'undefined' &&
      navigator.maxTouchPoints > 0 &&
      (window.devicePixelRatio || 1) <= 1.5;
    if (isNarrowViewport || isLowDprTouch) {
      return MOBILE_PLATE_SCALE;
    }
  }
  return 1;
}

function resolvePlateAnisotropy(maxAnisotropy = 4): number {
  if (!Number.isFinite(maxAnisotropy)) return 4;
  return Math.max(1, Math.min(4, Math.floor(maxAnisotropy)));
}

function renderPlateTexture(
  spec: PlateSpec,
  options: GalleryPlateOptions = {},
): THREE.CanvasTexture {
  const scale = resolvePlateScale(options);
  const anisotropy = resolvePlateAnisotropy(options.maxAnisotropy);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(PLATE_WIDTH * scale);
  canvas.height = Math.round(PLATE_HEIGHT * scale);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(`Unable to acquire 2D context for gallery plate "${spec.id}"`);
  }

  const drawScaleX = canvas.width / DESIGN_WIDTH;
  const drawScaleY = canvas.height / DESIGN_HEIGHT;
  ctx.scale(drawScaleX, drawScaleY);

  createBackdropAndFrame(ctx, spec);
  spec.drawDiagram(ctx);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  const baseDispose = texture.dispose.bind(texture);
  texture.dispose = () => {
    baseDispose();
    canvas.width = 0;
    canvas.height = 0;
  };

  return texture;
}

export function createGalleryPlateTexture(
  projectId: string,
  options: GalleryPlateOptions = {},
): THREE.CanvasTexture {
  const spec = PLATE_SPECS.find((entry) => entry.id === projectId);
  if (!spec) {
    throw new Error(`Unknown gallery plate id "${projectId}"`);
  }
  return renderPlateTexture(spec, options);
}

export function createPanelTextures(
  options: GalleryPlateOptions = {},
): Record<string, THREE.CanvasTexture> {
  const textures: Record<string, THREE.CanvasTexture> = {};
  for (const spec of PLATE_SPECS) {
    textures[spec.id] = renderPlateTexture(spec, options);
  }
  return textures;
}
