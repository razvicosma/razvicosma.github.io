// Closes the phone menu after a link, on Escape and on a click elsewhere.
(() => {
  const menu = document.querySelector('details.nav-menu');
  if (!menu) return;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
})();
