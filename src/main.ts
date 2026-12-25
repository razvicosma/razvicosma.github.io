import './styles/tokens.css';
import './styles/film.css';
import './styles/cv.css';
import './styles/print.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { filmToScroll, scrollToFilm } from './ui/filmPace';

import { SCENES } from './data/scenes';
import { initCvModal } from './ui/cvModal';
import { initProjectModal } from './ui/projectModal';
import { renderFilmOverlays, updateFilmHUD } from './ui/renderFilmOverlays';
import { initSiteNav, isPlainClick } from './ui/siteNav';
import type { FilmEngine } from './webgl/FilmEngine';
import { isWebGLAvailable } from './webgl/support';
import type { PortfolioDebugState } from './webgl/types';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __PORTFOLIO_STATE__?: () => PortfolioDebugState;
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
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = reducedMotionQuery.matches;
  const webglSupported = isWebGLAvailable();
  // On very short screens (e.g. 400% zoom) the pinned film cannot fit its text, so show the scrollable static version.
  const tooSmallForFilm = window.matchMedia(
    '(max-height: 300px), (max-width: 479px) and (max-height: 540px)',
  ).matches;
  const useInteractiveFilm =
    !reducedMotion && webglSupported && !tooSmallForFilm && canvas !== null;
  // three.js loads on demand: the summary is in the HTML and static visitors never download it.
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
    const clamped = filmToScroll(Number.isFinite(progress) ? progress : 0);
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

  initSiteNav(siteChrome, () => cvModal?.open());

  document.getElementById('chrome-brand')?.addEventListener('click', (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
  });

  // The header turns solid once the summary comes into view, also while the film is still loading.
  new IntersectionObserver(
    (entries) => {
      siteChrome?.classList.toggle('is-cv-mode', entries[entries.length - 1].isIntersecting);
    },
    { rootMargin: '0px 0px -1px 0px' },
  ).observe(cvRoot);

  // The static film changes the page height, which would move a deep link off its target.
  if (window.location.hash === '#cv') {
    if (!useInteractiveFilm) {
      cvRoot.scrollIntoView();
      // Late web fonts shift the static film; settle again unless the visitor has moved on.
      document.fonts?.addEventListener('loadingdone', () => {
        if (Math.abs(cvRoot.getBoundingClientRect().top) < 200) cvRoot.scrollIntoView();
      }, { once: true });
    }
  }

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
  const loadEngine = async (
    module: NonNullable<typeof engineModule>,
    stage: HTMLCanvasElement,
  ): Promise<FilmEngine> => {
    const { FilmEngine: Engine } = await module;
    const created = new Engine(stage, {
      onPanelSelect: (projectId) => {
        modal.open(projectId);
      },
      onPanelHover: (projectId, panelIndex) => {
        currentHoveredProjectId = projectId;
        currentHoveredPanel = panelIndex;
        updateFilmHUD(currentProgress, currentHoveredPanel);
      },
      onAllScenesReady: () => {
        rootEl.dataset.film = 'ready';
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

  // The text works from the first moment; the picture joins it when the engine is ready.
  updateFilmHUD(0, -1);

  // Scrubbed GSAP ScrollTrigger — native scroll never hijacked; single-rAF spring lives inside FilmEngine
  filmScrollTrigger = ScrollTrigger.create({
    trigger: filmStage,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      if (engine) {
        engine.setTargetProgress(scrollToFilm(self.progress));
      } else {
        currentProgress = scrollToFilm(self.progress);
        updateFilmHUD(currentProgress, currentHoveredPanel);
      }
    },
    onRefresh: (self) => {
      currentProgress = scrollToFilm(self.progress);
      if (engine) {
        engine.setTargetProgress(scrollToFilm(self.progress), true);
      } else {
        updateFilmHUD(currentProgress, currentHoveredPanel);
      }
    },
  });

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

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  if (!engineModule || !canvas) return;
  try {
    engine = await loadEngine(engineModule, canvas);
  } catch {
    // Graceful fallback if the engine fails to download or initialize
    rootEl.classList.add('no-webgl');
    ScrollTrigger.refresh();
    return;
  }
  // The visitor may have scrolled, resized or rotated while the film was loading.
  engine.resize();
  engine.setProgress(scrollToFilm(filmScrollTrigger.progress));
  rootEl.dataset.film ??= 'shown';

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

void bootstrap();
