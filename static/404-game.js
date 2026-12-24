// The game hidden in the picture of the 404 page: keep the line inside the price band.
(() => {
  const art = document.querySelector('.lost .hero-art');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!art || !ctx) return;

  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const core = el('button', { type: 'button', className: 'core' });
  core.setAttribute('aria-label', 'Start the core');
  const game = el('div', { className: 'game', hidden: true });
  const close = el('button', { type: 'button', className: 'game-close', textContent: 'Close game' });
  const status = el('p', { className: 'game-status' });
  status.setAttribute('role', 'status');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', 'Price band game. Hold Space to rise, release to fall.');
  game.append(canvas, status, close);
  art.append(core, game);

  const KEY = 'price-band-best';
  let best = 0;
  try { best = Number(localStorage.getItem(KEY)) || 0; } catch { /* storage blocked: no record kept */ }

  const AHEAD = 0.26; // the line sits this far from the left edge
  const SPEED = 0.34; // screen heights per second
  const SPARK_GAP = 1.15;
  let state = 'ready', held = false, frame = 0, last = 0;
  let time, y, v, bonus, seed, trail, sparks, nextSpark, endedAt = 0;

  // Heights run from 0 (top) to 1; the band is a function of the distance travelled.
  const centre = (d) => {
    const grow = Math.min(1, Math.max(0, (d - 0.5) / 5));
    return 0.5 + grow * (0.15 * Math.sin(d * 1.9 + seed) + 0.09 * Math.sin(d * 3.7 + seed * 2.3) + 0.03 * Math.sin(d * 7.1 + seed * 5));
  };
  const half = (d) => 0.085 + 0.13 * Math.exp(-Math.max(0, d) / 9);
  const score = () => Math.floor(time * 2) + bonus;

  function reset() {
    time = 0; v = 0; bonus = 0; seed = Math.random() * 6.28;
    trail = []; sparks = []; nextSpark = 2.4;
    y = centre(0);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw();
  }

  function step(dt) {
    time += dt;
    v += (held ? -1.5 : 1.5) * dt;
    v = Math.max(-0.55, Math.min(0.55, v));
    y += v * dt;
    const d = time * SPEED;
    trail.push([d, y]);
    if (trail.length > 400) trail.shift();
    while (nextSpark < d + 4) {
      sparks.push([nextSpark, centre(nextSpark) + (Math.random() - 0.5) * 1.1 * half(nextSpark)]);
      nextSpark += SPARK_GAP * (0.7 + Math.random() * 0.6);
    }
    sparks = sparks.filter(([sx, sy]) => {
      if (Math.hypot(sx - d, sy - y) < 0.04) { bonus += 5; return false; }
      return sx > d - 1;
    });
    if (Math.abs(y - centre(d)) > half(d)) finish();
  }

  function finish() {
    state = 'over';
    held = false;
    endedAt = performance.now();
    const points = score();
    const record = points > best;
    if (record) {
      best = points;
      try { localStorage.setItem(KEY, String(best)); } catch { /* storage blocked */ }
    }
    status.textContent = `Out of the band at ${points} ${points === 1 ? 'point' : 'points'}. ${record ? 'New best.' : `Best ${best}.`} Press to try again.`;
  }

  function draw() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    const d = time * SPEED;
    const px = (dist) => w * AHEAD + (dist - d) * h;
    const edge = h / 90;
    ctx.clearRect(0, 0, w, h);

    ctx.beginPath();
    const cols = Math.ceil(w / 6);
    const at = (i) => d + ((i / cols) * w - w * AHEAD) / h;
    for (let i = 0; i <= cols; i++) ctx.lineTo((i / cols) * w, (centre(at(i)) - half(at(i))) * h);
    for (let i = cols; i >= 0; i--) ctx.lineTo((i / cols) * w, (centre(at(i)) + half(at(i))) * h);
    ctx.closePath();
    ctx.fillStyle = 'rgba(91, 67, 214, 0.34)';
    ctx.fill();
    for (const side of [-1, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= cols; i++) ctx.lineTo((i / cols) * w, (centre(at(i)) + side * half(at(i))) * h);
      ctx.strokeStyle = '#8f7bf0';
      ctx.lineWidth = Math.max(1.5, edge * 0.3);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffd9a0';
    for (const [sx, sy] of sparks) {
      ctx.beginPath();
      ctx.arc(px(sx), sy * h, edge * 1.1, 0, 7);
      ctx.fill();
    }

    ctx.beginPath();
    for (const [tx, ty] of trail) ctx.lineTo(px(tx), ty * h);
    ctx.strokeStyle = '#eceaf4';
    ctx.lineWidth = Math.max(2, edge * 0.5);
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px(d), y * h, edge * 1.3, 0, 7);
    ctx.fillStyle = state === 'over' ? '#ff9d9d' : '#fff';
    ctx.fill();

    if (state === 'playing') {
      ctx.font = `600 ${Math.round(h / 14)}px 'Plus Jakarta Sans', sans-serif`;
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#eceaf4';
      ctx.fillText(String(score()), w * AHEAD - h / 40, h / 24);
    }
  }

  function loop(now) {
    if (state !== 'playing') return;
    // Fixed small steps keep the game the same on every refresh rate.
    let left = Math.min(0.05, (now - last) / 1000);
    last = now;
    while (left > 0 && state === 'playing') {
      step(Math.min(left, 1 / 120));
      left -= 1 / 120;
    }
    draw();
    frame = requestAnimationFrame(loop);
  }

  function press() {
    if (state === 'over' && performance.now() - endedAt < 450) return;
    if (state !== 'playing') {
      reset();
      state = 'playing';
      status.textContent = '';
      last = performance.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    }
    held = true;
  }
  const release = () => { held = false; };

  function open() {
    game.hidden = false;
    core.hidden = true;
    art.classList.add('playing');
    state = 'ready';
    reset();
    status.textContent = 'Hold to rise, release to fall. Stay inside the band and catch the lights.';
    resize();
    canvas.focus({ preventScroll: true });
  }
  function shut() {
    cancelAnimationFrame(frame);
    state = 'ready';
    held = false;
    game.hidden = true;
    core.hidden = false;
    art.classList.remove('playing');
    core.focus({ preventScroll: true });
  }

  const isKey = (e) => e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter';
  core.addEventListener('click', open);
  close.addEventListener('click', shut);
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId);
    press();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) canvas.addEventListener(type, release);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('keydown', (e) => {
    if (!isKey(e)) return;
    e.preventDefault();
    if (!e.repeat) press();
  });
  canvas.addEventListener('keyup', (e) => { if (isKey(e)) release(); });
  game.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  new ResizeObserver(() => { if (!game.hidden) resize(); }).observe(canvas);
})();
