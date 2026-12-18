import { FEATURED_WORKS } from '../data/cv';
import {
  SCENES,
  SCENE2_PILLARS,
  SCENE4_MILESTONES,
  SCENE7_RECOGNITION_ITEMS,
} from '../data/scenes';
import type { HeadlineParts, SceneConfig } from '../data/types';

interface CachedFilmHUD {
  hudRoot: HTMLElement;
  overlays: HTMLElement[];
  copyAnchors: (HTMLElement | null)[];
  eyebrows: (HTMLElement | null)[];
  headlineSpans: (HTMLElement | null)[];
  copyBlocks: (HTMLElement | null)[];
  overlayOpacityStr: string[];
  overlayTransformStr: string[];
  overlayVisible: (boolean | null)[];
  overlayActive: (boolean | null)[];
  eyebrowTransformStr: string[];
  eyebrowOpacityStr: string[];
  headlineSpanTransformStr: string[];
  copyBlockTransformStr: string[];
  copyBlockOpacityStr: string[];
  pillars: HTMLElement[];
  pillarIndices: number[];
  pillarDirX: number[];
  pillarOpacityStr: string[];
  pillarTransformStr: string[];
  pillarVisible: (boolean | null)[];
  milestones: HTMLElement[];
  milestoneCenters: number[];
  milestoneOpacityStr: string[];
  milestoneVisible: (boolean | null)[];
  milestoneTransformStr: string[];
  milestoneActive: (boolean | null)[];
  galleryBtns: HTMLButtonElement[];
  chapterIndex: HTMLElement | null;
  chapterName: HTMLElement | null;
  chapterFill: HTMLElement | null;
  reducedMotionQuery: MediaQueryList;
  lastProgress: number;
  lastActiveScene: number;
  lastIsScene6Active: boolean | null;
  lastChapterFillStr: string;
  lastPillarsActive: boolean | null;
  lastMilestoneIndex: number;
  lastHoveredIndex: number;
  lastHudTailOpacity: string;
}

const FADE_EDGE = 0.028;
const FADE_OUT_EDGE = 0.026;
const OVERLAP_PAD = 0.008;
const PILLAR_IN_START = 0.14;
const PILLAR_IN_STEP = 0.014;
const PILLAR_IN_DURATION = 0.035;
const PILLAR_OUT_START = 0.252;
const PILLAR_OUT_STEP = 0.008;
const PILLAR_OUT_DURATION = 0.03;
const HUD_TAIL_START = 0.968;
const HUD_TAIL_DURATION = 0.032;

let hudCache: CachedFilmHUD | null = null;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep01(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function renderHeadline(headline: HeadlineParts): string {
  let before = escapeHtml(headline.before);
  if (before.includes('Răzvan-Claudiu ')) {
    before = before.replace(
      'Răzvan-Claudiu ',
      '<span class="nowrap-phrase">Răzvan-Claudiu</span> '
    );
  }
  const italic = escapeHtml(headline.italic);
  const after = headline.after ? escapeHtml(headline.after) : '';
  return `<span class="reveal-line"><span>${before}<em>${italic}</em>${after}</span></span>`;
}

function renderSceneSpecificOverlay(scene: SceneConfig): string {
  switch (scene.id) {
    case 'scene-1':
      return `
        <div class="scroll-cue" aria-hidden="true">
          <span class="scroll-cue-label">Scroll to explore</span>
          <span class="scroll-cue-line"></span>
        </div>
      `;

    case 'scene-2':
      return `
        <div class="pillar-callouts" aria-label="Core engineering disciplines">
          ${SCENE2_PILLARS.map(
            (pillar) => `
              <div class="pillar-callout pillar-callout--${pillar.side}" data-side="${pillar.side}">
                <span class="pillar-index">${escapeHtml(pillar.index)}</span>
                <span class="pillar-title">${escapeHtml(pillar.title)}</span>
                <span class="pillar-detail">${escapeHtml(pillar.detail)}</span>
                <span class="pillar-rule" aria-hidden="true"></span>
              </div>
            `
          ).join('')}
        </div>
      `;

    case 'scene-4':
      return `
        <div class="milestone-callouts" aria-label="Engineering and academic milestones">
          ${SCENE4_MILESTONES.map(
            (milestone, milestoneIdx) => `
              <article
                class="milestone-callout milestone-callout--${milestone.side}"
                data-milestone-index="${milestoneIdx}"
                data-milestone-id="${escapeHtml(milestone.id)}"
                data-side="${milestone.side}"
                data-center="${milestone.progressCenter}"
              >
                <span class="milestone-period">${escapeHtml(milestone.period)}</span>
                <h3 class="milestone-organization">${escapeHtml(milestone.organization)}</h3>
                <p class="milestone-role">${escapeHtml(milestone.role)}</p>
                <p class="milestone-detail">${escapeHtml(milestone.detail)}</p>
              </article>
            `
          ).join('')}
        </div>
      `;

    case 'scene-6':
      return `
        <div class="gallery-strip">
          <div class="gallery-strip-list" role="group" aria-label="Selected engineering works">
            ${FEATURED_WORKS.map(
              (work, panelIdx) => `
                <button
                  type="button"
                  class="gallery-strip-btn"
                  data-project-id="${escapeHtml(work.projectId)}"
                  data-panel-index="${panelIdx}"
                  aria-label="${escapeHtml(
                    `${work.indexLabel} ${work.shortTitle} — ${work.subtitle}. Inspect project`
                  )}"
                >
                  <span class="gallery-tab-index">${escapeHtml(work.indexLabel)}</span>
                  <span class="gallery-strip-title">${escapeHtml(work.shortTitle)}</span>
                </button>
              `
            ).join('')}
          </div>
          <p class="gallery-hint">Select a glass plate or button to inspect architecture</p>
        </div>
      `;

    case 'scene-7':
      return `
        <div class="recognition-strip" role="list" aria-label="Awards and community recognition">
          ${SCENE7_RECOGNITION_ITEMS.map(
            (item) => `<span class="recognition-item" role="listitem">${escapeHtml(item)}</span>`
          ).join('')}
        </div>
      `;

    default:
      return '';
  }
}

function renderOpticalRingMotif(): string {
  return `
    <svg class="fallback-motif fallback-motif--ring" viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-ring-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.38" />
          <stop offset="48%" stop-color="#6E56CF" stop-opacity="0.18" />
          <stop offset="82%" stop-color="#18142C" stop-opacity="0.06" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-prism-edge" x1="18%" y1="10%" x2="82%" y2="90%">
          <stop offset="0%" stop-color="#ECEAF4" stop-opacity="0.86" />
          <stop offset="35%" stop-color="#C4B5FD" stop-opacity="0.72" />
          <stop offset="70%" stop-color="#9B87F5" stop-opacity="0.46" />
          <stop offset="100%" stop-color="#6E56CF" stop-opacity="0.78" />
        </linearGradient>
        <linearGradient id="motif-prism-facet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C4B5FD" stop-opacity="0.22" />
          <stop offset="50%" stop-color="#6E56CF" stop-opacity="0.10" />
          <stop offset="100%" stop-color="#18142C" stop-opacity="0.36" />
        </linearGradient>
        <linearGradient id="motif-specular-arc" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stop-color="#ECEAF4" stop-opacity="0.92" />
          <stop offset="45%" stop-color="#C4B5FD" stop-opacity="0.56" />
          <stop offset="100%" stop-color="#9B87F5" stop-opacity="0" />
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="102" fill="url(#motif-ring-aura)" />
      <circle cx="110" cy="110" r="95" stroke="rgba(157, 154, 181, 0.24)" stroke-width="1" />
      <circle cx="110" cy="110" r="88" stroke="rgba(196, 181, 253, 0.16)" stroke-width="0.75" />
      <circle cx="110" cy="110" r="80" stroke="rgba(155, 135, 245, 0.24)" stroke-width="0.75" stroke-dasharray="2 6" />
      <!-- Specular rim arcs -->
      <path d="M 32 58 A 95 95 0 0 1 154 26" stroke="url(#motif-specular-arc)" stroke-width="1.65" stroke-linecap="round" />
      <path d="M 188 162 A 95 95 0 0 1 66 194" stroke="url(#motif-specular-arc)" stroke-width="1.25" stroke-linecap="round" opacity="0.72" />
      <path d="M 48 148 A 74 74 0 0 1 78 44" stroke="rgba(196, 181, 253, 0.42)" stroke-width="1" stroke-linecap="round" />
      <!-- Outer chamfered prism -->
      <polygon
        points="82,40 138,40 180,82 180,138 138,180 82,180 40,138 40,82"
        fill="rgba(24, 20, 44, 0.44)"
        stroke="url(#motif-prism-edge)"
        stroke-width="1.25"
      />
      <!-- Layered chamfered facet planes -->
      <polygon
        points="82,40 138,40 128,66 92,66"
        fill="url(#motif-prism-facet)"
        stroke="rgba(196, 181, 253, 0.26)"
        stroke-width="0.75"
      />
      <polygon
        points="138,40 180,82 154,92 128,66"
        fill="rgba(155, 135, 245, 0.14)"
        stroke="rgba(196, 181, 253, 0.34)"
        stroke-width="0.75"
      />
      <polygon
        points="40,82 82,40 92,66 66,92"
        fill="rgba(236, 234, 244, 0.08)"
        stroke="rgba(236, 234, 244, 0.28)"
        stroke-width="0.75"
      />
      <polygon
        points="180,138 138,180 128,154 154,128"
        fill="rgba(110, 86, 207, 0.16)"
        stroke="rgba(155, 135, 245, 0.26)"
        stroke-width="0.75"
      />
      <polygon
        points="82,180 40,138 66,128 92,154"
        fill="rgba(24, 20, 44, 0.56)"
        stroke="rgba(155, 135, 245, 0.22)"
        stroke-width="0.75"
      />
      <!-- Inner rotated prism bevel -->
      <polygon
        points="110,54 150,70 166,110 150,150 110,166 70,150 54,110 70,70"
        fill="rgba(14, 15, 31, 0.32)"
        stroke="rgba(155, 135, 245, 0.34)"
        stroke-width="0.85"
      />
      <polygon
        points="92,66 128,66 154,92 154,128 128,154 92,154 66,128 66,92"
        fill="rgba(110, 86, 207, 0.12)"
        stroke="rgba(196, 181, 253, 0.52)"
        stroke-width="1"
      />
      <!-- Optical aperture core -->
      <circle cx="110" cy="110" r="30" stroke="rgba(155, 135, 245, 0.62)" stroke-width="1" stroke-dasharray="4 4" />
      <circle cx="110" cy="110" r="18" stroke="rgba(196, 181, 253, 0.32)" stroke-width="0.75" />
      <circle cx="110" cy="110" r="11" fill="rgba(110, 86, 207, 0.32)" stroke="rgba(236, 234, 244, 0.78)" stroke-width="1.15" />
      <circle cx="110" cy="110" r="3.2" fill="#ECEAF4" />
      <g stroke="rgba(196, 181, 253, 0.46)" stroke-width="1">
        <line x1="110" y1="8" x2="110" y2="24" />
        <line x1="110" y1="196" x2="110" y2="212" />
        <line x1="8" y1="110" x2="24" y2="110" />
        <line x1="196" y1="110" x2="212" y2="110" />
        <line x1="161" y1="22" x2="155" y2="32" />
        <line x1="198" y1="59" x2="188" y2="65" />
        <line x1="198" y1="161" x2="188" y2="155" />
        <line x1="161" y1="198" x2="155" y2="188" />
        <line x1="59" y1="198" x2="65" y2="188" />
        <line x1="22" y1="161" x2="32" y2="155" />
        <line x1="22" y1="59" x2="32" y2="65" />
        <line x1="59" y1="22" x2="65" y2="32" />
      </g>
    </svg>
  `;
}

function renderRetinalStrataMotif(): string {
  return `
    <svg class="fallback-motif fallback-motif--strata" viewBox="0 0 280 128" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-strata-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.32" />
          <stop offset="55%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#0E0F1F" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-strata-wave" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#6E56CF" stop-opacity="0.24" />
          <stop offset="50%" stop-color="#C4B5FD" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#9B87F5" stop-opacity="0.28" />
        </linearGradient>
        <linearGradient id="motif-strata-fill" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#0E0F1F" stop-opacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="140" cy="60" rx="122" ry="48" fill="url(#motif-strata-glow)" />
      <polygon
        points="20,16 260,16 270,26 270,102 260,112 20,112 10,102 10,26"
        stroke="rgba(157, 154, 181, 0.22)"
        stroke-width="1"
      />
      <path d="M16 90 C 70 86, 108 56, 140 54 C 172 52, 210 84, 264 90 L 264 106 L 16 106 Z" fill="url(#motif-strata-fill)" />
      <path d="M16 90 C 70 86, 108 56, 140 54 C 172 52, 210 84, 264 90" stroke="url(#motif-strata-wave)" stroke-width="1.4" />
      <path d="M16 74 C 76 72, 104 42, 140 40 C 176 38, 204 72, 264 74" stroke="rgba(155, 135, 245, 0.52)" stroke-width="1.1" />
      <path d="M16 58 C 82 58, 108 28, 140 26 C 172 24, 198 58, 264 58" stroke="rgba(196, 181, 253, 0.34)" stroke-width="1" stroke-dasharray="3 4" />
      <line x1="140" y1="16" x2="140" y2="112" stroke="rgba(196, 181, 253, 0.28)" stroke-width="1" />
      <g stroke="rgba(157, 154, 181, 0.32)" stroke-width="1">
        <line x1="56" y1="106" x2="56" y2="112" />
        <line x1="98" y1="106" x2="98" y2="112" />
        <line x1="182" y1="106" x2="182" y2="112" />
        <line x1="224" y1="106" x2="224" y2="112" />
      </g>
      <circle cx="140" cy="40" r="6" fill="rgba(110, 86, 207, 0.35)" stroke="#C4B5FD" stroke-width="1" />
      <circle cx="140" cy="40" r="2.2" fill="#ECEAF4" />
    </svg>
  `;
}

function renderSiliconLatticeMotif(): string {
  return `
    <svg class="fallback-motif fallback-motif--lattice" viewBox="0 0 260 128" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-lattice-glow" cx="30%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.30" />
          <stop offset="55%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-lattice-bus" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#C4B5FD" stop-opacity="0.32" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="56" fill="url(#motif-lattice-glow)" />
      <polygon
        points="34,24 94,24 104,34 104,94 94,104 34,104 24,94 24,34"
        fill="rgba(24, 20, 44, 0.56)"
        stroke="rgba(155, 135, 245, 0.56)"
        stroke-width="1.2"
      />
      <polygon
        points="46,38 82,38 90,46 90,82 82,90 46,90 38,82 38,46"
        fill="rgba(110, 86, 207, 0.16)"
        stroke="rgba(196, 181, 253, 0.68)"
        stroke-width="1"
      />
      <g stroke="rgba(196, 181, 253, 0.42)" stroke-width="1">
        <line x1="48" y1="16" x2="48" y2="24" />
        <line x1="64" y1="16" x2="64" y2="24" />
        <line x1="80" y1="16" x2="80" y2="24" />
        <line x1="48" y1="104" x2="48" y2="112" />
        <line x1="64" y1="104" x2="64" y2="112" />
        <line x1="80" y1="104" x2="80" y2="112" />
      </g>
      <path d="M104 64 H 178 M132 64 C 154 64, 158 34, 192 34 M132 64 C 154 64, 158 94, 192 94" stroke="url(#motif-lattice-bus)" stroke-width="1.15" />
      <circle cx="204" cy="34" r="11" fill="rgba(24, 20, 44, 0.72)" stroke="rgba(196, 181, 253, 0.64)" stroke-width="1.1" />
      <circle cx="222" cy="64" r="15" fill="rgba(110, 86, 207, 0.22)" stroke="rgba(155, 135, 245, 0.72)" stroke-width="1.2" />
      <circle cx="204" cy="94" r="11" fill="rgba(24, 20, 44, 0.72)" stroke="rgba(110, 86, 207, 0.78)" stroke-width="1.1" />
      <circle cx="204" cy="34" r="2.5" fill="#C4B5FD" />
      <circle cx="222" cy="64" r="3" fill="#ECEAF4" />
      <circle cx="204" cy="94" r="2.5" fill="#9B87F5" />
    </svg>
  `;
}

function renderHorizonMotif(): string {
  return `
    <svg class="fallback-motif fallback-motif--horizon" viewBox="0 0 320 104" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="motif-horizon-aura" cx="50%" cy="76%" r="55%">
          <stop offset="0%" stop-color="#9B87F5" stop-opacity="0.34" />
          <stop offset="48%" stop-color="#6E56CF" stop-opacity="0.14" />
          <stop offset="100%" stop-color="#07070D" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="motif-horizon-arc" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#6E56CF" stop-opacity="0.12" />
          <stop offset="50%" stop-color="#C4B5FD" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#6E56CF" stop-opacity="0.12" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="78" rx="140" ry="48" fill="url(#motif-horizon-aura)" />
      <path d="M18 78 Q 160 12 302 78" stroke="url(#motif-horizon-arc)" stroke-width="1.35" />
      <path d="M52 78 Q 160 36 268 78" stroke="rgba(155, 135, 245, 0.42)" stroke-width="1" stroke-dasharray="4 5" />
      <polygon
        points="116,78 144,50 176,50 204,78"
        fill="rgba(24, 20, 44, 0.42)"
        stroke="rgba(196, 181, 253, 0.34)"
        stroke-width="1"
      />
      <line x1="16" y1="78" x2="304" y2="78" stroke="rgba(157, 154, 181, 0.34)" stroke-width="1" />
      <g stroke="rgba(196, 181, 253, 0.42)" stroke-width="1">
        <line x1="160" y1="16" x2="160" y2="26" />
        <line x1="92" y1="38" x2="96" y2="46" />
        <line x1="228" y1="38" x2="224" y2="46" />
      </g>
      <circle cx="160" cy="45" r="7" fill="rgba(110, 86, 207, 0.34)" stroke="rgba(196, 181, 253, 0.68)" stroke-width="1" />
      <circle cx="160" cy="45" r="2.6" fill="#ECEAF4" />
    </svg>
  `;
}

function renderFallbackChapter(scene: SceneConfig, index: number, totalLabel: string): string {
  const HeadingTag = index === 0 ? 'h1' : 'h2';
  const isHero = index === 0;
  const isWide =
    scene.id === 'scene-2' ||
    scene.id === 'scene-4' ||
    scene.id === 'scene-6' ||
    scene.id === 'scene-7';

  const headerMarkup = `
    <p class="fallback-eyebrow">${escapeHtml(scene.chapter)} / ${totalLabel} · ${escapeHtml(scene.label)}</p>
    <${HeadingTag} class="fallback-headline">${renderHeadline(scene.headline)}</${HeadingTag}>
    <div class="fallback-copy">
      ${scene.copy.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
    </div>
  `;

  let extraMetaMarkup = '';
  let visualMarkup = '';

  switch (scene.id) {
    case 'scene-1':
      visualMarkup = `<div class="fallback-visual" aria-hidden="true">${renderOpticalRingMotif()}</div>`;
      break;

    case 'scene-2':
      extraMetaMarkup = `
        <div class="fallback-pillars" aria-label="Core engineering disciplines">
          ${SCENE2_PILLARS.map(
            (pillar) => `
              <div class="fallback-pillar-card">
                <span class="pillar-index">${escapeHtml(pillar.index)}</span>
                <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
                <p class="pillar-detail">${escapeHtml(pillar.detail)}</p>
              </div>
            `
          ).join('')}
        </div>
      `;
      break;

    case 'scene-3':
      visualMarkup = `<div class="fallback-visual" aria-hidden="true">${renderRetinalStrataMotif()}</div>`;
      break;

    case 'scene-4':
      extraMetaMarkup = `
        <div class="fallback-milestones" aria-label="Engineering and academic milestones">
          ${SCENE4_MILESTONES.map(
            (milestone) => `
              <article class="fallback-milestone-card">
                <span class="milestone-period">${escapeHtml(milestone.period)}</span>
                <h3 class="milestone-organization">${escapeHtml(milestone.organization)}</h3>
                <p class="milestone-role">${escapeHtml(milestone.role)}</p>
                <p class="milestone-detail">${escapeHtml(milestone.detail)}</p>
              </article>
            `
          ).join('')}
        </div>
      `;
      break;

    case 'scene-5':
      visualMarkup = `<div class="fallback-visual" aria-hidden="true">${renderSiliconLatticeMotif()}</div>`;
      break;

    case 'scene-6':
      extraMetaMarkup = `
        <div class="fallback-gallery" role="group" aria-label="Selected engineering works">
          ${FEATURED_WORKS.map(
            (work) => `
              <button
                type="button"
                class="fallback-project-btn"
                data-project-id="${escapeHtml(work.projectId)}"
                aria-label="${escapeHtml(
                  `${work.indexLabel} ${work.shortTitle} — ${work.subtitle}. Inspect project`
                )}"
              >
                <span class="fallback-index">${escapeHtml(work.indexLabel)} · ${escapeHtml(work.category)}</span>
                <span class="fallback-project-title">${escapeHtml(work.shortTitle)}</span>
                <span class="fallback-project-subtitle">${escapeHtml(work.subtitle)}</span>
              </button>
            `
          ).join('')}
        </div>
      `;
      break;

    case 'scene-7':
      extraMetaMarkup = `
        <div class="fallback-recognition" role="list" aria-label="Awards and community recognition">
          ${SCENE7_RECOGNITION_ITEMS.map(
            (item) => `<span class="recognition-item" role="listitem">${escapeHtml(item)}</span>`
          ).join('')}
        </div>
        <div class="fallback-visual" aria-hidden="true">${renderHorizonMotif()}</div>
      `;
      break;

    default:
      break;
  }

  const chapterClasses = [
    'fallback-chapter',
    `fallback-chapter--${escapeHtml(scene.id)}`,
    isHero ? 'fallback-chapter--hero' : '',
    isWide ? 'fallback-chapter--wide' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <article class="${chapterClasses}" data-scene-index="${index}">
      <div class="fallback-chapter-inner">
        <div class="fallback-meta">
          ${headerMarkup}
          ${extraMetaMarkup}
        </div>
        ${visualMarkup}
      </div>
    </article>
  `;
}

function buildHudCache(hudRoot: HTMLElement): CachedFilmHUD {
  const overlays = Array.from(
    hudRoot.querySelectorAll<HTMLElement>('.scene-overlay')
  );
  const copyAnchors = overlays.map((overlay) =>
    overlay.querySelector<HTMLElement>('.scene-copy-anchor')
  );
  const eyebrows = overlays.map((overlay) =>
    overlay.querySelector<HTMLElement>('.scene-eyebrow')
  );
  const headlineSpans = overlays.map((overlay) =>
    overlay.querySelector<HTMLElement>('.reveal-line > span')
  );
  const copyBlocks = overlays.map((overlay) =>
    overlay.querySelector<HTMLElement>('.scene-copy')
  );
  const scene2Overlay =
    hudRoot.querySelector<HTMLElement>(
      '.scene-overlay--scene-2, [data-scene-id="scene-2"]'
    ) ??
    overlays[1] ??
    null;
  const pillars = scene2Overlay
    ? Array.from(scene2Overlay.querySelectorAll<HTMLElement>('.pillar-callout'))
    : [];
  const pillarIndices = pillars.map((_, idx) => idx);
  const pillarDirX = pillars.map((el, idx) =>
    el.classList.contains('pillar-callout--right') ||
    el.dataset.side === 'right' ||
    (!el.classList.contains('pillar-callout--left') && idx % 2 === 1)
      ? 12
      : -12
  );
  const milestones = Array.from(
    hudRoot.querySelectorAll<HTMLElement>('.milestone-callout')
  );
  const milestoneCenters = milestones.map((el, idx) => {
    const raw = Number(el.dataset.center);
    return Number.isFinite(raw) ? raw : (SCENE4_MILESTONES[idx]?.progressCenter ?? 0.5);
  });
  const galleryBtns = Array.from(
    hudRoot.querySelectorAll<HTMLButtonElement>('.gallery-strip-btn')
  );

  return {
    hudRoot,
    overlays,
    copyAnchors,
    eyebrows,
    headlineSpans,
    copyBlocks,
    overlayOpacityStr: new Array<string>(overlays.length).fill(''),
    overlayTransformStr: new Array<string>(overlays.length).fill(''),
    overlayVisible: new Array<boolean | null>(overlays.length).fill(null),
    overlayActive: new Array<boolean | null>(overlays.length).fill(null),
    eyebrowTransformStr: new Array<string>(overlays.length).fill(''),
    eyebrowOpacityStr: new Array<string>(overlays.length).fill(''),
    headlineSpanTransformStr: new Array<string>(overlays.length).fill(''),
    copyBlockTransformStr: new Array<string>(overlays.length).fill(''),
    copyBlockOpacityStr: new Array<string>(overlays.length).fill(''),
    pillars,
    pillarIndices,
    pillarDirX,
    pillarOpacityStr: new Array<string>(pillars.length).fill(''),
    pillarTransformStr: new Array<string>(pillars.length).fill(''),
    pillarVisible: new Array<boolean | null>(pillars.length).fill(null),
    milestones,
    milestoneCenters,
    milestoneOpacityStr: new Array<string>(milestones.length).fill(''),
    milestoneVisible: new Array<boolean | null>(milestones.length).fill(null),
    milestoneTransformStr: new Array<string>(milestones.length).fill(''),
    milestoneActive: new Array<boolean | null>(milestones.length).fill(null),
    galleryBtns,
    chapterIndex: document.getElementById('chapter-index'),
    chapterName: document.getElementById('chapter-name'),
    chapterFill: document.getElementById('chapter-fill'),
    reducedMotionQuery: window.matchMedia('(prefers-reduced-motion: reduce)'),
    lastProgress: Number.NaN,
    lastActiveScene: -1,
    lastIsScene6Active: null,
    lastChapterFillStr: '',
    lastPillarsActive: null,
    lastMilestoneIndex: -1,
    lastHoveredIndex: -2,
    lastHudTailOpacity: '',
  };
}

export function renderFilmOverlays(
  hudRoot: HTMLElement,
  fallbackRoot: HTMLElement,
  onSelectWork: (projectId: string) => void,
  onHoverWork: (index: number) => void
): void {
  const totalLabel = String(SCENES.length).padStart(2, '0');

  hudRoot.innerHTML = SCENES.map((scene, index) => {
    const HeadingTag = index === 0 ? 'h1' : 'h2';
    const eyebrowText = scene.eyebrow
      ? escapeHtml(scene.eyebrow)
      : `${escapeHtml(scene.chapter)} / ${escapeHtml(scene.label)}`;
    const sceneClasses = [
      'scene-overlay',
      `scene-overlay--${escapeHtml(scene.id)}`,
      index === 0 ? 'scene-overlay--hero' : '',
      index === 5 ? 'scene-overlay--gallery' : '',
      index === 0 ? 'is-active' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <section
        class="${sceneClasses}"
        data-scene-index="${index}"
        data-scene="${index + 1}"
        data-scene-id="${escapeHtml(scene.id)}"
        aria-hidden="${index === 0 ? 'false' : 'true'}"
      >
        <div class="scene-copy-anchor">
          <p class="scene-eyebrow">${eyebrowText}</p>
          <${HeadingTag} class="scene-headline">${renderHeadline(scene.headline)}</${HeadingTag}>
          <div class="scene-copy">
            ${scene.copy.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
          </div>
        </div>
        ${renderSceneSpecificOverlay(scene)}
      </section>
    `;
  }).join('');

  fallbackRoot.innerHTML = `
    <div class="fallback-narrative">
      ${SCENES.map((scene, index) => renderFallbackChapter(scene, index, totalLabel)).join('')}
    </div>
  `;

  hudCache = buildHudCache(hudRoot);

  hudCache.galleryBtns.forEach((btn, idx) => {
    const projectId = btn.dataset.projectId ?? FEATURED_WORKS[idx]?.projectId ?? '';
    btn.addEventListener('click', () => {
      if (projectId) {
        onSelectWork(projectId);
      }
    });
    btn.addEventListener('mouseenter', () => {
      onHoverWork(idx);
    });
    btn.addEventListener('focus', () => {
      onHoverWork(idx);
    });
    btn.addEventListener('mouseleave', () => {
      onHoverWork(-1);
    });
    btn.addEventListener('blur', () => {
      onHoverWork(-1);
    });
  });

  const fallbackWorkBtns = Array.from(
    fallbackRoot.querySelectorAll<HTMLButtonElement>('.fallback-project-btn')
  );
  fallbackWorkBtns.forEach((btn) => {
    const projectId = btn.dataset.projectId ?? '';
    btn.addEventListener('click', () => {
      if (projectId) {
        onSelectWork(projectId);
      }
    });
  });

  updateFilmHUD(0, -1);
}

export function updateFilmHUD(progress: number, hoveredPanelIndex = -1): void {
  if (!hudCache) {
    const hudRoot = document.getElementById('film-hud');
    if (!hudRoot) return;
    hudCache = buildHudCache(hudRoot);
  }

  const cache = hudCache;
  const p = Number.isFinite(progress) ? clamp01(progress) : 0;
  const progressChanged = p !== cache.lastProgress;
  const hoverChanged = hoveredPanelIndex !== cache.lastHoveredIndex;

  if (!progressChanged && !hoverChanged) {
    return;
  }

  if (progressChanged) {
    cache.lastProgress = p;

    let activeScene = SCENES.length - 1;
    for (let i = 0; i < SCENES.length; i += 1) {
      const scene = SCENES[i];
      const isLast = i === SCENES.length - 1;
      if (p >= scene.start && (isLast ? p <= scene.end : p < scene.end)) {
        activeScene = i;
        break;
      }
    }

    const sceneChanged = activeScene !== cache.lastActiveScene;
    const reducedMotion = cache.reducedMotionQuery.matches;

    for (let i = 0; i < cache.overlays.length; i += 1) {
      const overlay = cache.overlays[i];
      const scene = SCENES[i];
      if (!scene) continue;

      const isFirst = i === 0;
      const isLast = i === SCENES.length - 1;
      const winStart = isFirst ? 0 : scene.start - OVERLAP_PAD;
      const winEnd = isLast ? 1 : scene.end + OVERLAP_PAD;
      const isActive = i === activeScene;

      let inAlpha = 0;
      let outAlpha = 0;
      let opacity = 0;

      if (p >= winStart && p <= winEnd) {
        inAlpha = isFirst ? 1 : smoothstep01((p - winStart) / FADE_EDGE);
        outAlpha = isLast ? 1 : smoothstep01((winEnd - p) / FADE_OUT_EDGE);
        opacity = Math.min(inAlpha, outAlpha);
      } else if (p < winStart) {
        inAlpha = 0;
        outAlpha = 1;
      } else {
        inAlpha = 1;
        outAlpha = 0;
      }

      const opacityStr =
        opacity === 0 ? '0' : opacity === 1 ? '1' : opacity.toFixed(3);
      if (opacityStr !== cache.overlayOpacityStr[i]) {
        overlay.style.opacity = opacityStr;
        cache.overlayOpacityStr[i] = opacityStr;
      }

      const prevVisible = cache.overlayVisible[i];
      const visible = opacity > 0.005;
      if (visible !== prevVisible) {
        overlay.style.visibility = visible ? 'visible' : 'hidden';
        cache.overlayVisible[i] = visible;
      }

      if (visible || prevVisible !== false) {
        const copyAnchor = cache.copyAnchors[i];
        if (copyAnchor) {
          const enterOffset = reducedMotion ? 0 : (1 - inAlpha) * 20;
          const exitOffset = reducedMotion ? 0 : (1 - outAlpha) * -14;
          const rawY = enterOffset + exitOffset;
          const y = Math.abs(rawY) < 0.05 ? 0 : rawY;
          const scale = reducedMotion ? 1 : 0.985 + 0.015 * opacity;
          const transformStr = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          if (transformStr !== cache.overlayTransformStr[i]) {
            copyAnchor.style.transform = transformStr;
            cache.overlayTransformStr[i] = transformStr;
          }
        }

        const inEye = smoothstep01(inAlpha / 0.72);
        const inHead = smoothstep01((inAlpha - 0.10) / 0.85);
        const outHead = outAlpha;
        const inBody = smoothstep01((inAlpha - 0.22) / 0.78);

        const eyebrow = cache.eyebrows[i];
        if (eyebrow) {
          const eyeYRaw = reducedMotion ? 0 : (1 - inEye) * 10;
          const eyeY = Math.abs(eyeYRaw) < 0.05 ? 0 : eyeYRaw;
          const eyeTransformStr = `translate3d(0, ${eyeY.toFixed(1)}px, 0)`;
          if (eyeTransformStr !== cache.eyebrowTransformStr[i]) {
            eyebrow.style.transform = eyeTransformStr;
            cache.eyebrowTransformStr[i] = eyeTransformStr;
          }

          const eyeAlpha = Math.min(inEye, outAlpha);
          const eyeOpacityStr =
            eyeAlpha === 0 ? '0' : eyeAlpha === 1 ? '1' : eyeAlpha.toFixed(3);
          if (eyeOpacityStr !== cache.eyebrowOpacityStr[i]) {
            eyebrow.style.opacity = eyeOpacityStr;
            cache.eyebrowOpacityStr[i] = eyeOpacityStr;
          }
        }

        const headlineSpan = cache.headlineSpans[i];
        if (headlineSpan) {
          const headPctRaw = reducedMotion
            ? 0
            : (1 - inHead) * 105 + (1 - outHead) * -65;
          const headPct = Math.abs(headPctRaw) < 0.05 ? 0 : headPctRaw;
          const headTransformStr = `translate3d(0, ${headPct.toFixed(1)}%, 0)`;
          if (headTransformStr !== cache.headlineSpanTransformStr[i]) {
            headlineSpan.style.transform = headTransformStr;
            cache.headlineSpanTransformStr[i] = headTransformStr;
          }
        }

        const copyBlock = cache.copyBlocks[i];
        if (copyBlock) {
          const bodyYRaw = reducedMotion ? 0 : (1 - inBody) * 14;
          const bodyY = Math.abs(bodyYRaw) < 0.05 ? 0 : bodyYRaw;
          const bodyTransformStr = `translate3d(0, ${bodyY.toFixed(1)}px, 0)`;
          if (bodyTransformStr !== cache.copyBlockTransformStr[i]) {
            copyBlock.style.transform = bodyTransformStr;
            cache.copyBlockTransformStr[i] = bodyTransformStr;
          }

          const bodyAlpha = Math.min(inBody, outAlpha);
          const bodyOpacityStr =
            bodyAlpha === 0 ? '0' : bodyAlpha === 1 ? '1' : bodyAlpha.toFixed(3);
          if (bodyOpacityStr !== cache.copyBlockOpacityStr[i]) {
            copyBlock.style.opacity = bodyOpacityStr;
            cache.copyBlockOpacityStr[i] = bodyOpacityStr;
          }
        }
      }

      if (isActive !== cache.overlayActive[i]) {
        overlay.classList.toggle('is-active', isActive);
        overlay.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        overlay.style.pointerEvents = isActive ? '' : 'none';
        cache.overlayActive[i] = isActive;
      }
    }

    if (sceneChanged) {
      const isScene6Active = activeScene === 5;
      if (isScene6Active !== cache.lastIsScene6Active) {
        for (let i = 0; i < cache.galleryBtns.length; i += 1) {
          cache.galleryBtns[i].tabIndex = isScene6Active ? 0 : -1;
        }
        cache.lastIsScene6Active = isScene6Active;
      }

      const activeConfig = SCENES[activeScene];
      if (activeConfig) {
        if (cache.chapterIndex) {
          cache.chapterIndex.textContent = `${activeConfig.chapter} / ${String(SCENES.length).padStart(2, '0')}`;
        }
        if (cache.chapterName) {
          cache.chapterName.textContent = activeConfig.label;
        }
      }

      cache.lastActiveScene = activeScene;
    }

    if (cache.chapterFill) {
      const fillStr = `scaleX(${p.toFixed(4)})`;
      if (fillStr !== cache.lastChapterFillStr) {
        cache.chapterFill.style.transform = fillStr;
        cache.lastChapterFillStr = fillStr;
      }
    }

    if (cache.pillars.length > 0) {
      const maxPillarIdx = cache.pillarIndices[cache.pillarIndices.length - 1] ?? 0;
      const pillarsWindowStart = PILLAR_IN_START;
      const pillarsWindowEnd =
        PILLAR_OUT_START + maxPillarIdx * PILLAR_OUT_STEP + PILLAR_OUT_DURATION;
      const inPillarsWindow = p >= pillarsWindowStart && p <= pillarsWindowEnd;

      if (inPillarsWindow) {
        for (let i = 0; i < cache.pillars.length; i += 1) {
          const el = cache.pillars[i];
          const idx = cache.pillarIndices[i];
          const dirX = cache.pillarDirX[i];
          const pInStart = PILLAR_IN_START + idx * PILLAR_IN_STEP;
          const pOutEnd =
            PILLAR_OUT_START + idx * PILLAR_OUT_STEP + PILLAR_OUT_DURATION;

          let alpha = 0;
          if (p >= pInStart && p <= pOutEnd) {
            const inA = smoothstep01((p - pInStart) / PILLAR_IN_DURATION);
            const outA = smoothstep01((pOutEnd - p) / PILLAR_OUT_DURATION);
            alpha = Math.min(inA, outA);
          }

          const pOpacityStr =
            alpha === 0 ? '0' : alpha === 1 ? '1' : alpha.toFixed(3);
          if (pOpacityStr !== cache.pillarOpacityStr[i]) {
            el.style.opacity = pOpacityStr;
            cache.pillarOpacityStr[i] = pOpacityStr;
          }

          const pVisible = alpha > 0.005;
          if (pVisible !== cache.pillarVisible[i]) {
            el.style.visibility = pVisible ? 'visible' : 'hidden';
            cache.pillarVisible[i] = pVisible;
          }

          const tx = reducedMotion ? 0 : (1 - alpha) * dirX;
          const ty = reducedMotion ? 0 : (1 - alpha) * 10;
          const pTransformStr = `translate3d(${(Math.abs(tx) < 0.05 ? 0 : tx).toFixed(1)}px, ${(Math.abs(ty) < 0.05 ? 0 : ty).toFixed(1)}px, 0)`;
          if (pTransformStr !== cache.pillarTransformStr[i]) {
            el.style.transform = pTransformStr;
            cache.pillarTransformStr[i] = pTransformStr;
          }
        }
        cache.lastPillarsActive = true;
      } else if (cache.lastPillarsActive !== false) {
        const resetTransformBase = reducedMotion ? 'translate3d(0.0px, 0.0px, 0)' : '';
        for (let i = 0; i < cache.pillars.length; i += 1) {
          const el = cache.pillars[i];
          const dirX = cache.pillarDirX[i];
          if (cache.pillarOpacityStr[i] !== '0') {
            el.style.opacity = '0';
            cache.pillarOpacityStr[i] = '0';
          }
          if (cache.pillarVisible[i] !== false) {
            el.style.visibility = 'hidden';
            cache.pillarVisible[i] = false;
          }
          const resetTransform = resetTransformBase || `translate3d(${dirX.toFixed(1)}px, 10.0px, 0)`;
          if (cache.pillarTransformStr[i] !== resetTransform) {
            el.style.transform = resetTransform;
            cache.pillarTransformStr[i] = resetTransform;
          }
        }
        cache.lastPillarsActive = false;
      }
    }

    const scene4Start = SCENES[3]?.start ?? 0.46;
    const scene4End = SCENES[3]?.end ?? 0.61;
    const inScene4 = p >= scene4Start && p <= scene4End;
    let activeMilestone = -1;

    if (inScene4 && cache.milestones.length > 0) {
      const milestoneFade = 0.012;
      for (let i = 0; i < cache.milestones.length; i += 1) {
        const center = cache.milestoneCenters[i];
        const prevCenter = i > 0 ? cache.milestoneCenters[i - 1] : scene4Start;
        const nextCenter =
          i < cache.milestoneCenters.length - 1
            ? cache.milestoneCenters[i + 1]
            : scene4End;
        const winStart =
          i === 0 ? scene4Start + 0.006 : (prevCenter + center) * 0.5;
        const winEnd =
          i === cache.milestoneCenters.length - 1
            ? scene4End - 0.006
            : (center + nextCenter) * 0.5;

        let mAlpha = 0;
        if (p >= winStart && p <= winEnd) {
          const inA = smoothstep01((p - winStart) / milestoneFade);
          const outA = smoothstep01((winEnd - p) / milestoneFade);
          mAlpha = Math.min(inA, outA);
        }

        const el = cache.milestones[i];
        const isMilestoneActive = mAlpha > 0.005;
        if (isMilestoneActive) {
          activeMilestone = i;
        }

        const mOpacityStr =
          mAlpha === 0 ? '0' : mAlpha === 1 ? '1' : mAlpha.toFixed(3);
        if (mOpacityStr !== cache.milestoneOpacityStr[i]) {
          el.style.opacity = mOpacityStr;
          cache.milestoneOpacityStr[i] = mOpacityStr;
        }

        if (isMilestoneActive !== cache.milestoneVisible[i]) {
          el.style.visibility = isMilestoneActive ? 'visible' : 'hidden';
          cache.milestoneVisible[i] = isMilestoneActive;
        }

        const mY = reducedMotion ? 0 : (1 - mAlpha) * 12;
        const mTransformStr = `translate3d(0, ${(Math.abs(mY) < 0.05 ? 0 : mY).toFixed(1)}px, 0)`;
        if (mTransformStr !== cache.milestoneTransformStr[i]) {
          el.style.transform = mTransformStr;
          cache.milestoneTransformStr[i] = mTransformStr;
        }

        if (isMilestoneActive !== cache.milestoneActive[i]) {
          el.classList.toggle('is-active', isMilestoneActive);
          cache.milestoneActive[i] = isMilestoneActive;
        }
      }
      cache.lastMilestoneIndex = activeMilestone;
    } else if (cache.lastMilestoneIndex !== -2) {
      const mResetTransform = reducedMotion ? 'translate3d(0, 0.0px, 0)' : 'translate3d(0, 12.0px, 0)';
      for (let i = 0; i < cache.milestones.length; i += 1) {
        const el = cache.milestones[i];
        if (cache.milestoneOpacityStr[i] !== '0') {
          el.style.opacity = '0';
          cache.milestoneOpacityStr[i] = '0';
        }
        if (cache.milestoneVisible[i] !== false) {
          el.style.visibility = 'hidden';
          cache.milestoneVisible[i] = false;
        }
        if (cache.milestoneTransformStr[i] !== mResetTransform) {
          el.style.transform = mResetTransform;
          cache.milestoneTransformStr[i] = mResetTransform;
        }
        if (cache.milestoneActive[i] !== false) {
          el.classList.remove('is-active');
          cache.milestoneActive[i] = false;
        }
      }
      cache.lastMilestoneIndex = -2;
    }

    const hudTailOpacity =
      p > HUD_TAIL_START
        ? (1 - smoothstep01((p - HUD_TAIL_START) / HUD_TAIL_DURATION)).toFixed(3)
        : '';
    if (hudTailOpacity !== cache.lastHudTailOpacity) {
      cache.hudRoot.style.opacity = hudTailOpacity;
      cache.lastHudTailOpacity = hudTailOpacity;
    }
  }

  if (hoverChanged) {
    for (let i = 0; i < cache.galleryBtns.length; i += 1) {
      cache.galleryBtns[i].classList.toggle('is-hovered', i === hoveredPanelIndex);
    }
    cache.lastHoveredIndex = hoveredPanelIndex;
  }
}
