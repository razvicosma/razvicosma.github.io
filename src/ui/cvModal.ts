export interface CvModalController {
  open(): void;
  close(): void;
  isOpen(): boolean;
}

const CV_PDF_URL = './cv/Razvan-Claudiu-Cosma-CV.pdf';
const CV_PDF_EMBED_URL =
  './cv/Razvan-Claudiu-Cosma-CV.pdf#view=FitH&toolbar=0&navpanes=0';
const CV_PREVIEW_IMG_URL = './cv/Razvan-Claudiu-Cosma-CV-preview.png';
const CV_DOWNLOAD_NAME = 'Razvan-Claudiu-Cosma-CV.pdf';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function renderCvModalMarkup(): string {
  return `
    <div class="cv-modal-backdrop" data-close-cv-modal="true" aria-hidden="true"></div>
    <div
      class="cv-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      tabindex="-1"
    >
      <div class="cv-modal-topbar">
        <div class="cv-modal-title-group">
          <h2 id="cv-modal-title" class="cv-modal-title">Curriculum Vitae</h2>
          <span class="cv-modal-subtitle">Răzvan-Claudiu Cosma · 1 Page · PDF</span>
        </div>

        <div class="cv-modal-actions">
          <a
            class="cv-modal-btn cv-modal-btn-primary"
            href="${CV_PDF_URL}"
            download="${CV_DOWNLOAD_NAME}"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8 2.5v8.25" />
              <path d="M4.5 7.5L8 11l3.5-3.5" />
              <path d="M2.5 13.5h11" />
            </svg>
            <span>Download PDF</span>
          </a>
          <a
            class="cv-modal-btn"
            href="${CV_PDF_URL}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Open in New Tab</span>
            <span class="sr-only"> (opens in new tab)</span>
          </a>
          <button
            type="button"
            class="cv-modal-close"
            data-close-cv-modal="true"
            aria-label="Close CV preview"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <div class="cv-modal-stage">
        <object
          class="cv-preview-object"
          data="${CV_PDF_EMBED_URL}"
          type="application/pdf"
          aria-label="Răzvan-Claudiu Cosma Curriculum Vitae PDF preview"
        >
          <img
            class="cv-preview-image"
            src="${CV_PREVIEW_IMG_URL}"
            alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
          />
        </object>
        <img
          class="cv-preview-image cv-preview-image--mobile"
          src="${CV_PREVIEW_IMG_URL}"
          alt="Răzvan-Claudiu Cosma Curriculum Vitae (1 page)"
        />
      </div>
    </div>
  `;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
  );
}

export function initCvModal(root: HTMLElement): CvModalController {
  let modalOpen = false;
  let previouslyFocused: HTMLElement | null = null;

  const getDialogElement = (): HTMLElement | null =>
    root.querySelector<HTMLElement>('.cv-modal');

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

    const closeTrigger = event.target.closest('[data-close-cv-modal="true"]');
    if (closeTrigger && root.contains(closeTrigger)) {
      close();
    }
  });

  const open = (): void => {
    if (!modalOpen) {
      previouslyFocused =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }

    modalOpen = true;
    root.innerHTML = renderCvModalMarkup();
    root.setAttribute('data-modal-open', 'true');
    document.body.classList.add('modal-open');

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);

    const downloadBtn = root.querySelector<HTMLAnchorElement>('.cv-modal-btn-primary');
    const dialogEl = getDialogElement();
    (downloadBtn ?? dialogEl)?.focus({ preventScroll: true });
  };

  const isOpen = (): boolean => modalOpen;

  return {
    open,
    close,
    isOpen,
  };
}
