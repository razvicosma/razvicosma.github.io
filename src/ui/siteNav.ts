/** True for an ordinary left click, false for "open in new tab" style clicks. */
export function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

/** Closes the Menu disclosure when expected and opens the CV link in the preview dialog. */
export function initSiteNav(header: HTMLElement | null, openCv: () => void): void {
  const menu = header?.querySelector<HTMLDetailsElement>('details.nav-menu') ?? null;
  const summary = menu?.querySelector('summary') ?? null;

  const closeMenu = (returnFocus: boolean): void => {
    if (!menu?.open) return;
    menu.open = false;
    if (returnFocus) summary?.focus({ preventScroll: true });
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu(true);
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    if (!menu?.contains(event.target)) {
      closeMenu(menu?.contains(document.activeElement) ?? false);
    } else if (event.target.closest('a')) {
      closeMenu(true);
    }

    const cvLink = event.target.closest('a[data-cv]');
    if (cvLink && isPlainClick(event)) {
      event.preventDefault();
      openCv();
    }
  });

  menu?.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) {
      closeMenu(false);
    }
  });
}
