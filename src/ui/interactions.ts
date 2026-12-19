function copyViaTextarea(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

function setToggleLabel(button: HTMLElement, label: string): void {
  const labelEl = button.querySelector<HTMLElement>(
    '.timeline-toggle-label, .toggle-label, [data-toggle-label], span'
  );
  if (labelEl) {
    labelEl.textContent = label;
    return;
  }

  const textNode = Array.from(button.childNodes).find(
    (node): node is Text => node.nodeType === Node.TEXT_NODE && (node.nodeValue ?? '').trim().length > 0
  );
  if (textNode && button.children.length > 0) {
    textNode.nodeValue = `${label} `;
    return;
  }

  button.textContent = label;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function wireMagneticHover(cvRoot: HTMLElement): void {
  const finePointerMq = window.matchMedia('(pointer: fine)');
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!finePointerMq.matches || reducedMotionMq.matches) {
    return;
  }

  const targets = new Set<HTMLElement>([
    ...Array.from(cvRoot.querySelectorAll<HTMLElement>('.cv-action-btn, .chrome-btn')),
    ...Array.from(document.querySelectorAll<HTMLElement>('.cv-action-btn, .chrome-btn')),
  ]);

  const maxOffset = 4.5;

  targets.forEach((el) => {
    let cachedRect: DOMRect | null = null;
    let rafId = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const applyTransform = (): void => {
      rafId = 0;
      if (!cachedRect || cachedRect.width === 0 || cachedRect.height === 0) return;

      const nx = clamp((lastClientX - (cachedRect.left + cachedRect.width / 2)) / (cachedRect.width / 2), -1, 1);
      const ny = clamp((lastClientY - (cachedRect.top + cachedRect.height / 2)) / (cachedRect.height / 2), -1, 1);
      const dx = clamp(nx * maxOffset, -5, 5);
      const dy = clamp(ny * maxOffset, -5, 5);

      el.style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0)`;
    };

    const resetTransform = (): void => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      cachedRect = null;
      el.classList.remove('is-magnetic-tracking');
      el.style.transitionProperty = '';
      el.style.transform = '';
    };

    el.addEventListener('mouseenter', () => {
      if (!finePointerMq.matches || reducedMotionMq.matches) return;
      cachedRect = el.getBoundingClientRect();
      el.classList.add('is-magnetic-tracking');
      el.style.transitionProperty = 'background-color, border-color, color';
    });

    el.addEventListener(
      'mousemove',
      (event: MouseEvent) => {
        if (!finePointerMq.matches || reducedMotionMq.matches) {
          resetTransform();
          return;
        }
        if (!cachedRect) {
          cachedRect = el.getBoundingClientRect();
          el.classList.add('is-magnetic-tracking');
          el.style.transitionProperty = 'background-color, border-color, color';
        }
        lastClientX = event.clientX;
        lastClientY = event.clientY;
        if (rafId === 0) {
          rafId = window.requestAnimationFrame(applyTransform);
        }
      },
      { passive: true }
    );

    el.addEventListener('mouseleave', resetTransform);
    el.addEventListener('blur', resetTransform);
  });
}

export function initInteractions(
  cvRoot: HTMLElement,
  onOpenProject: (projectId: string) => void,
  onOpenCvPreview?: () => void
): void {
  // 1. Copy Email
  const copyButtons = Array.from(cvRoot.querySelectorAll<HTMLElement>('.copy-email-btn'));
  const copyFeedback = cvRoot.querySelector<HTMLElement>('.copy-feedback');
  let feedbackTimer: number | undefined;

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email ?? btn.getAttribute('data-email') ?? '';
      if (!email) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          copyViaTextarea(email);
        }
      } else {
        copyViaTextarea(email);
      }

      if (copyFeedback) {
        if (!copyFeedback.hasAttribute('aria-live')) {
          copyFeedback.setAttribute('aria-live', 'polite');
        }
        copyFeedback.textContent = 'Email copied to clipboard';
        if (feedbackTimer !== undefined) {
          window.clearTimeout(feedbackTimer);
        }
        feedbackTimer = window.setTimeout(() => {
          copyFeedback.textContent = '';
          feedbackTimer = undefined;
        }, 2400);
      }
    });
  });

  // 2. Preview / Download PDF CV
  const printButtons = Array.from(cvRoot.querySelectorAll<HTMLElement>('.print-cv-btn'));
  printButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (onOpenCvPreview) {
        onOpenCvPreview();
      } else {
        window.print();
      }
    });
  });

  // 3. Timeline Filter
  const timelineScope = cvRoot.querySelector<HTMLElement>('#cv-timeline') ?? cvRoot;
  const timelineFilters = Array.from(
    timelineScope.querySelectorAll<HTMLElement>('[data-timeline-filter]')
  );
  const timelineEntries = Array.from(
    timelineScope.querySelectorAll<HTMLElement>('.timeline-entry')
  );
  const timelineGroups = Array.from(
    timelineScope.querySelectorAll<HTMLElement>('.timeline-group')
  );
  const standaloneTimelineHeadings = Array.from(
    timelineScope.querySelectorAll<HTMLElement>('.timeline-group-heading')
  ).filter((heading) => !heading.closest('.timeline-group'));

  timelineFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = (btn.dataset.timelineFilter ?? 'all').trim().toLowerCase();

      timelineFilters.forEach((filterBtn) => {
        const isSelected = filterBtn === btn;
        filterBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        filterBtn.classList.toggle('is-active', isSelected);
      });

      timelineEntries.forEach((entry) => {
        const kind = (entry.dataset.timelineKind ?? entry.dataset.kind ?? '').trim().toLowerCase();
        const visible = filterValue === 'all' || kind === filterValue;
        const shouldHide = !visible;
        if (entry.hidden !== shouldHide) {
          entry.hidden = shouldHide;
        }
      });

      timelineGroups.forEach((group) => {
        const groupEntries = Array.from(group.querySelectorAll<HTMLElement>('.timeline-entry'));
        const hasVisibleEntry = groupEntries.some((entry) => !entry.hidden);
        const shouldHideGroup = !hasVisibleEntry;
        if (group.hidden !== shouldHideGroup) {
          group.hidden = shouldHideGroup;
        }
      });

      standaloneTimelineHeadings.forEach((heading) => {
        const headingKind = (heading.dataset.timelineKind ?? heading.dataset.kind ?? '')
          .trim()
          .toLowerCase();
        const shouldHide =
          filterValue !== 'all' && headingKind.length > 0 && headingKind !== filterValue;
        if (heading.hidden !== shouldHide) {
          heading.hidden = shouldHide;
        }
      });
    });
  });

  // 4. Timeline Expand Toggle
  const timelineToggles = Array.from(cvRoot.querySelectorAll<HTMLElement>('.timeline-toggle'));
  timelineToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !isExpanded;
      btn.setAttribute('aria-expanded', String(nextExpanded));

      const controlsId = btn.getAttribute('aria-controls');
      if (controlsId) {
        const panel =
          cvRoot.querySelector<HTMLElement>(`#${CSS.escape(controlsId)}`) ??
          document.getElementById(controlsId);
        if (panel) {
          panel.hidden = !nextExpanded;
        }
      }

      setToggleLabel(btn, nextExpanded ? 'Hide details' : 'Show details');
    });
  });

  // 5. Project Domain Filter
  const projectsSection = cvRoot.querySelector<HTMLElement>('#cv-projects');
  const projectFilters = projectsSection
    ? Array.from(projectsSection.querySelectorAll<HTMLElement>('[data-project-filter]'))
    : [];
  const projectEntries = projectsSection
    ? Array.from(projectsSection.querySelectorAll<HTMLElement>('.project-entry'))
    : [];
  const projectCountEl = projectsSection
    ? projectsSection.querySelector<HTMLElement>(
        '[data-project-count], [data-projects-count], #project-count, .project-count, .projects-count'
      )
    : null;
  const initialCountText = projectCountEl?.textContent?.trim() ?? '';

  projectFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rawFilter = (btn.dataset.projectFilter ?? 'all').trim();
      const normalizedFilter = rawFilter.toLowerCase();

      projectFilters.forEach((filterBtn) => {
        const isSelected = filterBtn === btn;
        filterBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        filterBtn.classList.toggle('is-active', isSelected);
      });

      let visibleCount = 0;
      projectEntries.forEach((entry) => {
        const category = (entry.dataset.category ?? '').trim();
        const visible =
          normalizedFilter === 'all' ||
          category === rawFilter ||
          category.toLowerCase() === normalizedFilter;
        const shouldHide = !visible;
        if (entry.hidden !== shouldHide) {
          entry.hidden = shouldHide;
        }
        if (visible) {
          visibleCount += 1;
        }
      });

      if (projectCountEl) {
        const total = projectEntries.length;
        const noun = visibleCount === 1 ? 'project' : 'projects';
        const totalNoun = total === 1 ? 'project' : 'projects';
        projectCountEl.dataset.count = String(visibleCount);

        if (/^\d+$/.test(initialCountText)) {
          projectCountEl.textContent = String(visibleCount);
        } else if (/\bof\b/i.test(initialCountText)) {
          projectCountEl.textContent = `Showing ${visibleCount} of ${total} ${totalNoun}`;
        } else if (/^showing\b/i.test(initialCountText)) {
          projectCountEl.textContent =
            visibleCount === total
              ? `Showing ${visibleCount} ${noun}`
              : `Showing ${visibleCount} of ${total} ${noun}`;
        } else {
          projectCountEl.textContent =
            visibleCount === total ? `${visibleCount} ${noun}` : `${visibleCount} of ${total} ${noun}`;
        }
      }
    });
  });

  // 6. Inspect Architecture
  cvRoot.addEventListener('click', (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest<HTMLElement>('[data-open-project]');
    if (!trigger || !cvRoot.contains(trigger)) return;

    const projectId = trigger.dataset.openProject ?? trigger.getAttribute('data-open-project');
    if (projectId) {
      onOpenProject(projectId);
    }
  });

  // 7. Subtle Magnetic Hover
  wireMagneticHover(cvRoot);
}
