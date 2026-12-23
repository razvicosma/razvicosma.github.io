import { getProjectById } from '../data/cv';
import { PROJECT_SLUGS } from '../data/slugs';
import type { ProjectEntry, SecondaryRepoLink } from '../data/types';

export interface ProjectModalController {
  open(projectId: string): void;
  close(): void;
  isOpen(): boolean;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

function renderSecondaryLinks(
  links: SecondaryRepoLink[] | undefined,
  label = 'Related Repositories',
): string {
  if (!links || links.length === 0) {
    return '';
  }

  const pills = links
    .map((link) => {
      const safeUrl = sanitizeUrl(link.url);
      if (!safeUrl) {
        return '';
      }
      return `<a class="project-modal-secondary-pill" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}<span class="sr-only"> (opens in new tab)</span></a>`;
    })
    .filter(Boolean)
    .join('');

  if (!pills) {
    return '';
  }

  return `
    <div class="project-modal-secondary">
      <span class="project-modal-secondary-label">${escapeHtml(label)}</span>
      <div class="project-modal-secondary-list">${pills}</div>
    </div>
  `;
}

function renderModalBadges(project: ProjectEntry): string {
  const badges: string[] = [];

  if (project.placement) {
    const rankAttr = project.placementRank ? ` data-rank="${project.placementRank}"` : '';
    badges.push(`<span class="org-project-badge"${rankAttr}>${escapeHtml(project.placement)}</span>`);
  }

  if (project.license) {
    badges.push(`<span class="org-project-badge is-license">${escapeHtml(project.license)}</span>`);
  }

  if (badges.length === 0) {
    return '';
  }

  return `<div class="project-modal-badges">${badges.join('')}</div>`;
}

function renderModalMetrics(project: ProjectEntry): string {
  if (!project.metrics || project.metrics.length === 0) {
    return '';
  }

  const metricsHtml = project.metrics
    .map(
      (metric) => `
        <div class="org-project-metric">
          <dt class="org-project-metric-label">${escapeHtml(metric.label)}</dt>
          <dd class="org-project-metric-value tabular-nums">${escapeHtml(metric.value)}</dd>
        </div>
      `,
    )
    .join('');

  return `<dl class="org-project-metrics project-modal-metrics">${metricsHtml}</dl>`;
}

function renderVerifiedLinks(project: ProjectEntry): string {
  const safeRepoUrl = project.repoUrl ? sanitizeUrl(project.repoUrl) : null;
  const safePaperUrl = project.paperUrl ? sanitizeUrl(project.paperUrl) : null;
  const safeDemoUrl = project.demoUrl ? sanitizeUrl(project.demoUrl) : null;
  const safeOrgUrl = project.organizationUrl ? sanitizeUrl(project.organizationUrl) : null;

  const rowLinks: string[] = [];

  const slug = PROJECT_SLUGS[project.id];
  if (slug) {
    rowLinks.push(`<a class="project-modal-demo-btn" href="/projects/${slug}/">Open project page</a>`);
  }

  if (safeRepoUrl) {
    rowLinks.push(
      `<a class="project-modal-repo-btn" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer"><span>View Repository on GitHub</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`,
    );
  }

  if (safePaperUrl) {
    const paperLabel = project.paperLabel ?? 'Read Published Paper (DOI)';
    rowLinks.push(
      `<a class="project-modal-demo-btn" href="${escapeHtml(safePaperUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(paperLabel)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10L10 4M5 4H10V9" /></svg><span class="sr-only"> (opens in new tab)</span></a>`,
    );
  }

  if (safeDemoUrl) {
    const demoLabel = project.demoLabel ?? 'Watch Demo Video';
    rowLinks.push(
      `<a class="project-modal-demo-btn" href="${escapeHtml(safeDemoUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(demoLabel)}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5L10.5 7L5 10.5V3.5Z" /></svg><span class="sr-only"> (opens in new tab)</span></a>`,
    );
  }

  if (safeOrgUrl) {
    const orgLabel = `${project.organization ?? 'OnlyChuds'} on GitHub`;
    rowLinks.push(
      `<a class="project-modal-org-btn" href="${escapeHtml(safeOrgUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(orgLabel)}</span><span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span></a>`,
    );
  }

  const primaryBlockHtml =
    rowLinks.length > 0
      ? `<div class="project-modal-links-row">${rowLinks.join('')}</div>`
      : '';

  const statusNoteHtml = !safeRepoUrl
    ? `<p class="project-modal-status-note">Private or academic repository — architectural details documented above.</p>`
    : '';

  const secondaryLinksHtml = renderSecondaryLinks(
    project.secondaryLinks,
    project.secondaryLinksLabel,
  );

  return `
    <section class="project-modal-section project-modal-links" aria-labelledby="modal-links-title">
      <h3 id="modal-links-title" class="project-modal-heading">Links</h3>
      <div class="project-modal-links-body">
        ${primaryBlockHtml}
        ${statusNoteHtml}
        ${secondaryLinksHtml}
      </div>
    </section>
  `;
}

function renderModalMarkup(project: ProjectEntry): string {
  const highlightsHtml = project.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const stackHtml = project.stack
    .map((tech) => `<li class="project-modal-tag">${escapeHtml(tech)}</li>`)
    .join('');

  const orgPrefixHtml = project.organization
    ? `<span class="project-modal-org">${escapeHtml(project.organization)}</span><span class="project-modal-meta-sep" aria-hidden="true">/</span>`
    : '';

  const badgesHtml = renderModalBadges(project);
  const metricsHtml = renderModalMetrics(project);

  return `
    <div class="project-modal-backdrop" data-close-modal="true" aria-hidden="true"></div>
    <div
      class="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      tabindex="-1"
    >
      <div class="project-modal-topbar">
        <div class="project-modal-meta">
          ${orgPrefixHtml}
          <span class="project-modal-category">${escapeHtml(project.category)}</span>
          <span class="project-modal-meta-sep" aria-hidden="true">/</span>
          <span class="project-modal-context">${escapeHtml(project.context)}</span>
        </div>
        <button
          type="button"
          class="modal-close-btn"
          data-close-modal="true"
          aria-label="Close project details"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" />
          </svg>
        </button>
      </div>

      ${badgesHtml}
      <h2 id="modal-project-title" class="project-modal-title">${escapeHtml(project.title)}</h2>
      <p class="project-modal-summary">${escapeHtml(project.summary)}</p>
      ${metricsHtml}

      <section class="project-modal-section" aria-labelledby="modal-arch-title">
        <h3 id="modal-arch-title" class="project-modal-heading">Architecture &amp; Implementation</h3>
        <p class="project-modal-architecture">${escapeHtml(project.architecture)}</p>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-highlights-title">
        <h3 id="modal-highlights-title" class="project-modal-heading">Key Highlights</h3>
        <ul class="project-modal-highlights">${highlightsHtml}</ul>
      </section>

      <section class="project-modal-section" aria-labelledby="modal-stack-title">
        <h3 id="modal-stack-title" class="project-modal-heading">Tech Stack</h3>
        <ul class="project-modal-stack">${stackHtml}</ul>
      </section>

      ${renderVerifiedLinks(project)}
    </div>
  `;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
  );
}

export function initProjectModal(root: HTMLElement): ProjectModalController {
  let modalOpen = false;
  let previouslyFocused: HTMLElement | null = null;

  const getDialogElement = (): HTMLElement | null =>
    root.querySelector<HTMLElement>('.project-modal');

  const close = (): void => {
    if (!modalOpen) {
      return;
    }

    modalOpen = false;
    document.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('focusin', handleFocusIn);
    root.removeAttribute('data-modal-open');
    root.innerHTML = '';
    if (!document.querySelector('[data-modal-open="true"]')) {
      document.body.classList.remove('modal-open');
    }

    const restoreTarget = previouslyFocused;
    previouslyFocused = null;
    if (restoreTarget && restoreTarget.isConnected) {
      restoreTarget.focus({ preventScroll: true });
    }
  };

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (!modalOpen) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialogEl = getDialogElement();
    if (!dialogEl) {
      return;
    }

    const focusables = getFocusableElements(dialogEl);
    if (focusables.length === 0) {
      event.preventDefault();
      dialogEl.focus({ preventScroll: true });
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || active === dialogEl || !dialogEl.contains(active)) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      }
      return;
    }

    if (active === last || !dialogEl.contains(active)) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  };

  const handleFocusIn = (event: FocusEvent): void => {
    if (!modalOpen) {
      return;
    }

    const dialogEl = getDialogElement();
    if (!dialogEl) {
      return;
    }

    if (event.target instanceof Node && !dialogEl.contains(event.target)) {
      const focusables = getFocusableElements(dialogEl);
      (focusables[0] ?? dialogEl).focus({ preventScroll: true });
    }
  };

  root.addEventListener('click', (event: MouseEvent) => {
    if (!modalOpen || !(event.target instanceof Element)) {
      return;
    }

    const closeTrigger = event.target.closest('[data-close-modal="true"]');
    if (closeTrigger && root.contains(closeTrigger)) {
      close();
    }
  });

  const open = (projectId: string): void => {
    const project = getProjectById(projectId);
    if (!project) {
      return;
    }

    if (!modalOpen) {
      previouslyFocused =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }

    modalOpen = true;
    root.innerHTML = renderModalMarkup(project);
    root.setAttribute('data-modal-open', 'true');
    document.body.classList.add('modal-open');

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);

    const closeBtn = root.querySelector<HTMLButtonElement>('.modal-close-btn');
    const dialogEl = getDialogElement();
    (closeBtn ?? dialogEl)?.focus({ preventScroll: true });
  };

  const isOpen = (): boolean => modalOpen;

  return {
    open,
    close,
    isOpen,
  };
}
