import './styles/tokens.css';
import './styles/film.css';
import './styles/cv.css';
import './styles/print.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SCENES } from './data/scenes';
import { initInteractions } from './ui/interactions';
import { initProjectModal } from './ui/projectModal';
import { renderFilmOverlays, updateFilmHUD } from './ui/renderFilmOverlays';
import { renderRecruiterCV } from './ui/renderRecruiterCV';
import { FilmEngine } from './webgl/FilmEngine';
import type { PortfolioDebugState } from './webgl/types';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __PORTFOLIO_STATE__?: () => PortfolioDebugState;
  }
}

const ARC_CIRCUMFERENCE = 2 * Math.PI * 52; // ~326.73

function setLoaderProgress(percent: number, label: string): void {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const percentEl = document.getElementById('loader-percent');
  const labelEl = document.getElementById('loader-label');
  const arcEl = document.getElementById('loader-arc');

  if (percentEl) {
    percentEl.textContent = String(clamped).padStart(3, '0');
  }
  if (labelEl) {
    labelEl.textContent = label;
  }
  if (arcEl) {
    const offset = ARC_CIRCUMFERENCE * (1 - clamped / 100);
    arcEl.setAttribute('stroke-dashoffset', offset.toFixed(2));
  }
}

function dismissLoader(): void {
  const loader = document.getElementById('loader');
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
  const siteChrome = document.getElementById('site-chrome');

  if (!filmStage || !hudRoot || !fallbackRoot || !cvRoot || !modalRoot) {
    dismissLoader();
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = reducedMotionQuery.matches;
  const webglSupported = FilmEngine.isWebGLAvailable();
  const useInteractiveFilm = !reducedMotion && webglSupported && canvas !== null;

  if (reducedMotion) {
    rootEl.classList.add('reduced-motion');
  }
  if (!webglSupported) {
    rootEl.classList.add('no-webgl');
  }

  let currentProgress = 0;
  let currentHoveredPanel = -1;
  let currentHoveredProjectId: string | null = null;
  let isPaused = false;
  let engine: FilmEngine | null = null;

  const modal = initProjectModal(modalRoot);

  renderFilmOverlays(
    hudRoot,
    fallbackRoot,
    (projectId) => modal.open(projectId),
    (panelIndex) => {
      currentHoveredPanel = panelIndex;
      engine?.setHoveredPanelFromUI(panelIndex);
      updateFilmHUD(currentProgress, currentHoveredPanel);
    }
  );

  renderRecruiterCV(cvRoot);
  initInteractions(cvRoot, (projectId) => modal.open(projectId));

  // Chrome and quick navigation
  const skipToCvBtn = document.getElementById('skip-to-cv');
  const backToFilmBtn = document.getElementById('back-to-film');
  const printTopBtn = document.getElementById('print-cv-top');
  const replayBtn = document.getElementById('replay-film-btn');

  const scrollToCV = (): void => {
    cvRoot.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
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
  printTopBtn?.addEventListener('click', async () => {
    await eagerDecodeImages();
    window.print();
  });
  cvRoot.addEventListener(
    'click',
    (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.print-cv-btn')) {
        void eagerDecodeImages();
      }
    },
    { capture: true }
  );
  window.addEventListener('beforeprint', () => {
    void eagerDecodeImages();
  });
  window.addEventListener('afterprint', () => ScrollTrigger.refresh());
  window.matchMedia('print').addEventListener('change', (e) => {
    if (!e.matches) ScrollTrigger.refresh();
  });

  // Initialize WebGL Film Engine if enabled
  setLoaderProgress(12, 'Loading typography…');
  const fontsPromise = document.fonts?.ready ?? Promise.resolve();

  if (useInteractiveFilm && canvas) {
    engine = new FilmEngine(canvas, {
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
    });

    try {
      await Promise.all([engine.init(), fontsPromise]);
    } catch {
      // Graceful WebGL fallback if runtime initialization fails
      engine.dispose();
      engine = null;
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

  // Initial HUD state
  updateFilmHUD(0, -1);

  if (engine) {
    engine.setProgress(0);

    // Smooth pointer tracking for subtle rim light & parallax
    const handlePointerMove = (e: PointerEvent): void => {
      if (!engine || isPaused) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      engine.setPointer(nx, ny, true);
    };
    const handlePointerLeave = (): void => {
      engine?.setPointer(0, 0, false);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Scrubbed GSAP ScrollTrigger timeline — native scroll never hijacked
    ScrollTrigger.create({
      trigger: filmStage,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.75,
      onUpdate: (self) => {
        currentProgress = self.progress;
        engine?.setProgress(currentProgress);
        updateFilmHUD(currentProgress, currentHoveredPanel);
      },
    });

    // Pause WebGL RAF when #film-stage is scrolled offscreen (inside #cv)
    const stageObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const offscreen = !entry.isIntersecting;
          isPaused = offscreen;
          engine?.setPaused(offscreen);
        }
      },
      { threshold: 0.01 }
    );
    stageObserver.observe(filmStage);

    // Resize sync
    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        engine?.resize();
        ScrollTrigger.refresh();
      });
    });
  }

  // Toggle chrome CV mode when #cv enters viewport
  const cvObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        rootEl.classList.toggle('cv-active', entry.isIntersecting);
        siteChrome?.classList.toggle('is-cv-mode', entry.isIntersecting);
      }
    },
    { rootMargin: '-2% 0px -75% 0px', threshold: 0 }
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
