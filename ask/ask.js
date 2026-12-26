// "Ask" dialog: one question, one answer. Nothing is kept.
(() => {
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const touch = matchMedia('(pointer: coarse)').matches; // there, only a tap on the field opens the keyboard
  const input = el('input', { type: 'text', maxLength: 200, autocomplete: 'off', placeholder: 'Studies, jobs, projects…', enterKeyHint: 'send' });
  input.setAttribute('aria-label', 'Your question');
  const close = el('button', { type: 'button', className: 'x', textContent: '×' });
  close.setAttribute('aria-label', 'Close');
  const form = el('form', {}, input, el('button', { className: 'go', textContent: 'Ask' }));
  const out = el('div'); out.setAttribute('role', 'status');
  let typing = false;
  const examples = el('div', { className: 'ex' });
  for (const text of ['What does he study?', 'Has he worked on anything medical?', 'Is he looking for a job?'])
    examples.append(el('button', { type: 'button', textContent: text, onclick: () => { ask(text); if (!touch || typing) input.focus({ preventScroll: true }); } }));
  const title = el('h2', { id: 'ask-title', tabIndex: -1, textContent: 'Ask about Răzvan' });
  const box = el('dialog', { className: 'ask' }, el('header', {}, title, close), form, examples, out,
    el('p', { className: 'note', textContent: 'Runs entirely in your browser, so your questions never leave your device. Answers can be wrong.' }),
    el('p', { className: 'note built', textContent: 'Built on LEAF and T5 Efficient Tiny, fine-tuned on this site.' }));
  box.setAttribute('aria-labelledby', 'ask-title');
  document.body.append(box);

  let worker, count = 0; const waiting = new Map();
  function wake() {
    if (!worker) {
      const failed = { answer: 'The download did not work. Try again, or read the About page.', url: '/about/', title: 'About' };
      worker = new Worker('/ask/worker.js?v=4', { type: 'module' });
      worker.onmessage = ({ data }) => {
        // Start the models ahead of time on computers; phones start them when the menu opens.
        if (data.fetched) { if (matchMedia('(hover: hover)').matches) idle(() => worker?.postMessage({ start: true })); return; }
        if (data.total) {
          const mb = (n) => Math.round(n / 1e6);
          if (waiting.size) out.replaceChildren(el('p', { className: 'a', textContent: data.got < data.total ? `Downloading, ${mb(data.got)} of ${mb(data.total)} MB` : 'Starting…' }));
          return;
        }
        waiting.get(data.id)?.(data.error ? failed : data.r); waiting.delete(data.id);
      };
      worker.onerror = () => { for (const f of waiting.values()) f(failed); waiting.clear(); worker.terminate(); worker = null; };
    }
    return worker;
  }
  function answer(q) {
    wake();
    return new Promise((done) => { waiting.set(++count, done); worker.postMessage({ id: count, q }); });
  }

  let turn = 0;
  async function ask(text) {
    if (!text.trim()) return;
    const mine = ++turn; input.value = '';
    examples.hidden = true; examples.style.display = 'none';
    // The old answer stays until the new one is ready, so the dialog does not jump.
    const r = await answer(text);
    if (mine !== turn) return;
    out.replaceChildren(el('p', { className: 'a', textContent: r.answer }));
    if (r.url) out.append(el('a', { className: 'more', href: r.url.replace('https://razvicosma.github.io', ''), textContent: r.title }));
  }

  // Fetch the files as soon as the 3D is on screen, or after 5 seconds if it never shows. Not with data saver on.
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 5000 }) : (f) => setTimeout(f, 1000);
  const root = document.documentElement, since = performance.now();
  const drawn = () => !document.getElementById('film-stage') || root.dataset.film || root.classList.contains('no-webgl') || root.classList.contains('reduced-motion') || performance.now() - since > 5000;
  const early = () => (drawn() ? wake().postMessage({ fetch: true }) : setTimeout(early, 100));
  if (!navigator.connection?.saveData) document.readyState === 'complete' ? early() : addEventListener('load', early);

  document.querySelector('details.nav-menu')?.addEventListener('toggle', (e) => { if (e.target.open && !navigator.connection?.saveData) wake().postMessage({ start: true }); });

  let opener = null;
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('[data-ask]');
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const menu = link.closest('details');
    opener = menu ? menu.querySelector('summary') : link;
    document.documentElement.classList.add('ask-open');
    box.showModal(); touch ? title.focus() : input.focus(); fit();
    if (!navigator.connection?.saveData) wake().postMessage({ start: true });
  });
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  // iPhones hide the keyboard when a form is sent. Sending without the form keeps it up for the next question.
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ask(input.value); } });
  // Pressing a button leaves the keyboard as it was: open stays open, closed stays closed.
  for (const area of [form.lastChild, examples]) {
    area.addEventListener('pointerdown', () => { typing = document.activeElement === input; });
    area.addEventListener('mousedown', (e) => { if (typing) e.preventDefault(); });
  }
  // Keeps the box in the part of the screen the keyboard leaves free.
  const view = window.visualViewport;
  function fit() {
    if (!view || !box.open || view.scale > 1.01) return;
    box.style.setProperty('--ask-low', `${Math.max(0, Math.round(innerHeight - view.height - view.offsetTop))}px`);
    box.style.setProperty('--ask-room', `${Math.round(view.height)}px`);
  }
  view?.addEventListener('resize', fit); view?.addEventListener('scroll', fit);
  close.addEventListener('click', () => box.close());
  // A section of this same page: close, let the keyboard slide away and scrolling unlock, then jump.
  // iPhones move the page back when the keyboard closes, which would undo a jump made earlier.
  let jumping = false;
  out.addEventListener('click', (e) => {
    const link = e.target.closest('a'); if (!link) return;
    const same = link.hash && link.pathname === location.pathname && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
    const spot = same && document.getElementById(decodeURIComponent(link.hash.slice(1)));
    const { hash } = link; input.blur();
    if (!spot) return box.close();
    e.preventDefault(); jumping = true; box.close();
    const go = () => { if (location.hash !== hash) history.pushState(null, '', hash); spot.scrollIntoView(); };
    const keyboard = window.visualViewport && innerHeight - visualViewport.height > 100;
    setTimeout(go, keyboard ? 450 : 50);
  });
  // Arriving from another page: if something moved the page off its section while it loaded, go there again.
  const target = location.hash.length > 1 && location.pathname !== '/' && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    let moved = false; for (const t of ['touchstart', 'wheel', 'keydown', 'pointerdown']) addEventListener(t, () => { moved = true; }, { once: true, passive: true });
    const settle = () => { const top = target.getBoundingClientRect().top; if (!moved && (top < 0 || top > 200) && scrollY + innerHeight < document.documentElement.scrollHeight - 2) target.scrollIntoView({ behavior: 'instant' }); };
    const later = () => { for (const t of [100, 700]) setTimeout(settle, t); };
    document.readyState === 'complete' ? later() : addEventListener('load', later);
  }
  let downOutside = false;
  const outside = (e) => { const r = box.getBoundingClientRect(); return e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
  box.addEventListener('pointerdown', (e) => { downOutside = outside(e); });
  box.addEventListener('click', (e) => { if (downOutside && outside(e)) box.close(); });
  // Keys typed here must not drive the film behind.
  box.addEventListener('keydown', (e) => e.stopPropagation());
  box.addEventListener('close', () => {
    turn++; document.documentElement.classList.remove('ask-open');
    out.replaceChildren(); input.value = ''; examples.hidden = false; examples.style.display = '';
    if (jumping) { const m = opener?.closest('details'); if (m) m.open = false; jumping = false; return; }
    opener?.focus({ preventScroll: true });
  });
})();
