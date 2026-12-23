import './styles/tokens.css';
import './styles/film.css';
import './styles/cv.css';
import './styles/print.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SCENES } from './data/scenes';
import { initCvModal } from './ui/cvModal';
import { initInteractions } from './ui/interactions';
import { initProjectModal } from './ui/projectModal';
import { renderFilmOverlays, updateFilmHUD } from './ui/renderFilmOverlays';
import { renderRecruiterCV } from './ui/renderRecruiterCV';
import type { FilmEngine } from './webgl/FilmEngine';
import { isWebGLAvailable } from './webgl/support';
import type { PortfolioDebugState } from './webgl/types';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __PORTFOLIO_STATE__?: () => PortfolioDebugState;
  }
}

const ARC_CIRCUMFERENCE = 2 * Math.PI * 52; // ~326.73

interface LoaderElements {
  loader: HTMLElement | null;
  percent: HTMLElement | null;
  label: HTMLElement | null;
  arc: HTMLElement | null;
}

let cachedLoaderEls: LoaderElements | null = null;
let lastLoaderPercent = -1;
let lastLoaderLabel = '';

function getLoaderElements(): LoaderElements {
  if (!cachedLoaderEls) {
    cachedLoaderEls = {
      loader: document.getElementById('loader'),
      percent: document.getElementById('loader-percent'),
      label: document.getElementById('loader-label'),
      arc: document.getElementById('loader-arc'),
    };
  }
  return cachedLoaderEls;
}

function setLoaderProgress(percent: number, label: string): void {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const els = getLoaderElements();

  if (clamped !== lastLoaderPercent) {
    lastLoaderPercent = clamped;
    if (els.percent) {
      els.percent.textContent = String(clamped).padStart(3, '0');
    }
    if (els.arc) {
      const offset = ARC_CIRCUMFERENCE * (1 - clamped / 100);
      els.arc.setAttribute('stroke-dashoffset', offset.toFixed(2));
    }
  }

  if (label !== lastLoaderLabel) {
    lastLoaderLabel = label;
    if (els.label) {
      els.label.textContent = label;
    }
  }
}

function dismissLoader(): void {
  const { loader } = getLoaderElements();
  if (loader) {
    loader.classList.add('is-loaded');
  }
}

function resolveSceneIndex(progress: number): number {
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    if (progress >= s.start && (progress < s.end || i === SCENES.length - 1)) {
      return i;
    }
  }
  return 0;
}

async function bootstrap(): Promise<void> {
  const rootEl = document.documentElement;
  const filmStage = document.getElementById('film-stage');
  const hudRoot = document.getElementById('film-hud');
  const fallbackRoot = document.getElementById('film-fallback');
  const canvas = document.getElementById('webgl-canvas') as HTMLCanvasElement | null;
  const cvRoot = document.getElementById('cv');
  const modalRoot = document.getElementById('project-modal-root');
  const cvModalRoot = document.getElementById('cv-modal-root');
  const siteChrome = document.getElementById('site-chrome');

  if (!filmStage || !hudRoot || !fallbackRoot || !cvRoot || !modalRoot) {
    dismissLoader();
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = reducedMotionQuery.matches;
  const webglSupported = isWebGLAvailable();
  // At 400% zoom the pinned film cannot fit its text, so show the scrollable static version.
  const tooSmallForFilm = window.matchMedia('(max-width: 479px) and (max-height: 320px)').matches;
  const useInteractiveFilm =
    !reducedMotion && webglSupported && !tooSmallForFilm && canvas !== null;
  // three.js loads on demand: the CV renders first and static visitors never download it.
  const engineModule = useInteractiveFilm ? import('./webgl/FilmEngine') : null;
  engineModule?.catch(() => {}); // handled where it is awaited

  if (reducedMotion) {
    rootEl.classList.add('reduced-motion');
  }
  if (!webglSupported || tooSmallForFilm) {
    rootEl.classList.add('no-webgl');
  }

  let currentProgress = 0;
  let currentHoveredPanel = -1;
  let currentHoveredProjectId: string | null = null;
  let isPaused = false;
  let engine: FilmEngine | null = null;
  let filmScrollTrigger: ScrollTrigger | null = null;

  const modal = initProjectModal(modalRoot);
  const cvModal = cvModalRoot ? initCvModal(cvModalRoot) : null;

  const jumpToChapter = (progress: number): void => {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
    const behavior: ScrollBehavior = reducedMotionQuery.matches ? 'auto' : 'smooth';
    if (filmScrollTrigger) {
      const targetY =
        filmScrollTrigger.start +
        clamped * (filmScrollTrigger.end - filmScrollTrigger.start);
      window.scrollTo({ top: Math.max(0, targetY), behavior });
      return;
    }
    const maxScroll = Math.max(0, filmStage.offsetHeight - window.innerHeight);
    const stageTop = filmStage.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, stageTop + clamped * maxScroll), behavior });
  };

  renderFilmOverlays(hudRoot, fallbackRoot, {
    onSelectWork: (projectId) => modal.open(projectId),
    onHoverWork: (panelIndex) => {
      currentHoveredPanel = panelIndex;
      engine?.setHoveredPanelFromUI(panelIndex);
      updateFilmHUD(currentProgress, currentHoveredPanel);
    },
    onOnlyChudsSelect: (projectId) => modal.open(projectId),
    onOnlyChudsHover: (index) => {
      engine?.setHoveredOnlyChudsNode(index);
    },
    onChapterJump: jumpToChapter,
  });

  renderRecruiterCV(cvRoot);
  initInteractions(
    cvRoot,
    (projectId) => modal.open(projectId),
    () => cvModal?.open()
  );

  // Chrome and quick navigation
  const skipToCvBtn = document.getElementById('skip-to-cv');
  const backToFilmBtn = document.getElementById('back-to-film');
  const printTopBtn = document.getElementById('print-cv-top');
  const replayBtn = document.getElementById('replay-film-btn');

  const scrollToCV = (): void => {
    const behavior: ScrollBehavior = reducedMotionQuery.matches ? 'auto' : 'smooth';
    const top = Math.max(0, cvRoot.getBoundingClientRect().top + window.scrollY);
    window.scrollTo({ top, behavior });
    cvRoot.focus({ preventScroll: true });
  };

  const scrollToTop = (): void => {
    const behavior: ScrollBehavior = reducedMotionQuery.matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  const eagerDecodeImages = async (): Promise<void> => {
    await Promise.all(
      Array.from(document.images).map((img) => {
        img.loading = 'eager';
        if (img.complete) {
          return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
        }
        return new Promise<void>((resolve) => {
          img.addEventListener(
            'load',
            () => {
              if (typeof img.decode === 'function') {
                img.decode().catch(() => {}).finally(resolve);
              } else {
                resolve();
              }
            },
            { once: true }
          );
          img.addEventListener('error', () => resolve(), { once: true });
        });
      })
    );
  };

  skipToCvBtn?.addEventListener('click', scrollToCV);
  backToFilmBtn?.addEventListener('click', scrollToTop);
  replayBtn?.addEventListener('click', scrollToTop);
  printTopBtn?.addEventListener('click', () => {
    cvModal?.open();
  });
  window.addEventListener('beforeprint', () => {
    void eagerDecodeImages();
  });

  let printRefreshPending = false;
  let lastPrintRefreshAt = -Infinity;
  const schedulePrintExitRefresh = (): void => {
    const now = performance.now();
    if (printRefreshPending || now - lastPrintRefreshAt < 250) return;
    printRefreshPending = true;
    requestAnimationFrame(() => {
      printRefreshPending = false;
      lastPrintRefreshAt = performance.now();
      ScrollTrigger.refresh();
    });
  };
  window.addEventListener('afterprint', schedulePrintExitRefresh);
  window.matchMedia('print').addEventListener('change', (e) => {
    if (!e.matches) schedulePrintExitRefresh();
  });

  // Initialize WebGL Film Engine if enabled
  setLoaderProgress(12, 'Loading typography…');
  const fontsPromise = document.fonts?.ready ?? Promise.resolve();

  const loadEngine = async (
    module: NonNullable<typeof engineModule>,
    stage: HTMLCanvasElement,
  ): Promise<FilmEngine> => {
    const { FilmEngine: Engine } = await module;
    const created = new Engine(stage, {
      onLoadProgress: (pct, label) => {
        setLoaderProgress(Math.max(15, pct), label);
      },
      onPanelSelect: (projectId) => {
        modal.open(projectId);
      },
      onPanelHover: (projectId, panelIndex) => {
        currentHoveredProjectId = projectId;
        currentHoveredPanel = panelIndex;
        updateFilmHUD(currentProgress, currentHoveredPanel);
      },
      onProgressUpdate: (p) => {
        currentProgress = p;
        updateFilmHUD(p, currentHoveredPanel);
      },
    });

    try {
      await created.init();
    } catch (error) {
      created.dispose();
      throw error;
    }
    return created;
  };

  if (engineModule && canvas) {
    try {
      [engine] = await Promise.all([loadEngine(engineModule, canvas), fontsPromise]);
    } catch {
      // Graceful fallback if the engine fails to download or initialize
      rootEl.classList.add('no-webgl');
    }
  } else {
    await fontsPromise;
    setLoaderProgress(100, 'Ready');
  }

  // Expose debug state hook for automated QA verification
  window.__PORTFOLIO_STATE__ = (): PortfolioDebugState => ({
    progress: currentProgress,
    activeScene: resolveSceneIndex(currentProgress),
    fps: engine ? engine.getFPS() : 60,
    webglActive: engine !== null,
    reducedMotion,
    paused: isPaused,
    hoveredPanel: currentHoveredProjectId,
  });

  // Initial HUD state (avoid duplicate call when engine.setProgress(0) emits onProgressUpdate)
  if (engine) {
    engine.setProgress(0);

    // Smooth pointer tracking for subtle rim light & parallax (coalesced to rAF)
    let pointerRaf = 0;
    let pendingPointerX = 0;
    let pendingPointerY = 0;

    const flushPointerMove = (): void => {
      pointerRaf = 0;
      if (!engine || isPaused) return;
      const nx = (pendingPointerX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((pendingPointerY / Math.max(1, window.innerHeight)) * 2 - 1);
      engine.setPointer(nx, ny, true);
    };

    const handlePointerMove = (e: PointerEvent): void => {
      if (e.pointerType === 'touch' || !engine || isPaused) return;
      pendingPointerX = e.clientX;
      pendingPointerY = e.clientY;
      if (pointerRaf === 0) {
        pointerRaf = requestAnimationFrame(flushPointerMove);
      }
    };

    const handlePointerLeave = (): void => {
      if (pointerRaf !== 0) {
        cancelAnimationFrame(pointerRaf);
        pointerRaf = 0;
      }
      engine?.setPointer(0, 0, false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rootEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
  } else {
    updateFilmHUD(0, -1);
  }

  // Scrubbed GSAP ScrollTrigger — native scroll never hijacked; single-rAF spring lives inside FilmEngine
  filmScrollTrigger = ScrollTrigger.create({
    trigger: filmStage,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      if (engine) {
        engine.setTargetProgress(self.progress);
      } else {
        currentProgress = self.progress;
        updateFilmHUD(currentProgress, currentHoveredPanel);
      }
    },
    onRefresh: (self) => {
      currentProgress = self.progress;
      if (engine) {
        engine.setTargetProgress(self.progress, true);
      } else {
        updateFilmHUD(currentProgress, currentHoveredPanel);
      }
    },
  });

  if (engine) {
    // Pause WebGL RAF when #film-stage is offscreen, tab is hidden, or modal is open
    let stageOffscreen = false;
    const syncEnginePause = (): void => {
      const shouldPause =
        stageOffscreen || document.hidden || modal.isOpen() || Boolean(cvModal?.isOpen());
      if (shouldPause === isPaused) return;
      isPaused = shouldPause;
      engine?.setPaused(shouldPause);
    };

    const stageObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          stageOffscreen = !entry.isIntersecting;
        }
        syncEnginePause();
      },
      { threshold: 0 }
    );
    stageObserver.observe(filmStage);

    document.addEventListener('visibilitychange', syncEnginePause);

    const modalObserver = new MutationObserver(syncEnginePause);
    modalObserver.observe(modalRoot, {
      attributes: true,
      attributeFilter: ['data-modal-open'],
    });
    if (cvModalRoot) {
      modalObserver.observe(cvModalRoot, {
        attributes: true,
        attributeFilter: ['data-modal-open'],
      });
    }

    syncEnginePause();
  }

  // Debounced resize sync (ignores minor coarse-pointer URL-bar height wiggles)
  const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
  let lastViewportW = window.innerWidth;
  let lastViewportH = window.innerHeight;
  let resizeTimer: number | undefined;

  window.addEventListener('resize', () => {
    if (resizeTimer !== undefined) {
      window.clearTimeout(resizeTimer);
    }
    resizeTimer = window.setTimeout(() => {
      resizeTimer = undefined;
      const newW = window.innerWidth;
      const newH = window.innerHeight;
      const isCoarse = coarsePointerQuery.matches;
      if (
        Math.abs(newW - lastViewportW) < 2 &&
        Math.abs(newH - lastViewportH) < 110 &&
        isCoarse
      ) {
        return;
      }
      lastViewportW = newW;
      lastViewportH = newH;
      engine?.resize();
      ScrollTrigger.refresh();
    }, 150);
  });

  // Toggle chrome CV mode when #cv enters viewport (dirty-checked on #site-chrome only)
  let lastIsCvMode: boolean | null = null;
  const cvObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const isCvMode = entry.isIntersecting;
        if (isCvMode !== lastIsCvMode) {
          lastIsCvMode = isCvMode;
          siteChrome?.classList.toggle('is-cv-mode', isCvMode);
        }
      }
    },
    { rootMargin: '-8% 0px -82% 0px', threshold: 0 }
  );
  cvObserver.observe(cvRoot);

  // Dismiss Scene 0 loader immediately once real assets are ready
  requestAnimationFrame(() => {
    setLoaderProgress(100, 'Ready');
    dismissLoader();
    ScrollTrigger.refresh();
  });
}

void bootstrap();
