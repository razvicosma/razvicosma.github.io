// The game on the 404 page: a comet rides endless hills. Hold to fall faster, let go to fly.
(() => {
  const art = document.querySelector('.lost .hero-art');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!art || !ctx) return;

  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const core = el('button', { type: 'button', className: 'core' });
  core.setAttribute('aria-label', 'Play the game');
  const play = el('button', { type: 'button', className: 'play', textContent: 'Play' });
  const game = el('div', { className: 'game', hidden: true });
  const close = el('button', { type: 'button', className: 'game-close', textContent: 'Close game' });
  const status = el('p', { className: 'game-status' });
  status.setAttribute('role', 'status');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-label', 'Comet game. Hold Space on the way down a hill and let go on the way up.');
  game.append(canvas, status, close);
  art.append(core, game);
  document.querySelector('.lost .actions').append(' ', play);

  const KEY = 'comet-best';
  let best = 0;
  try { best = Number(localStorage.getItem(KEY)) || 0; } catch { /* storage blocked: no record kept */ }

  const STEP = 1 / 120;
  const R = 11; // comet radius; the world is at least 560 units high
  const GOLD = '#ffd9a0';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

  let state = 'ready', held = false, frame = 0, last = 0, spare = 0, endedAt = 0, opener = play;
  let seed, x, y, vx, vy, time, air, combo, bonus, dark, trail, sparks, lights, nextLight, zoom, shake, say, sayLeft, passed;

  /** Height of the ground (down is positive). Hills grow over the first ones. */
  const ground = (at) => {
    const size = at < 200 ? 20 : 20 + clamp((at - 200) / 1500, 0, 1) * 85;
    return 390 - size * Math.cos((at - 200 + 60 * Math.sin(at / 900 + seed)) / 92) * (0.8 + 0.2 * Math.sin(at / 700 + seed))
      - 20 * Math.sin(at / 1400 + seed);
  };
  const slope = (at) => (ground(at + 2) - ground(at - 2)) / 4;
  const metres = (at) => Math.max(0, Math.round((at - 230) / 20));
  const score = () => metres(x) + bonus;
  const tell = (text) => { say = text; sayLeft = 1; };

  function reset() {
    seed = Math.random() * 99;
    x = 230; y = ground(x) - R; vx = 300; vy = 0;
    time = air = combo = bonus = shake = spare = sayLeft = 0;
    dark = -500; zoom = 1; nextLight = 900; passed = false;
    trail = []; sparks = []; lights = [];
  }

  function land(steep) {
    const length = Math.hypot(1, steep);
    const before = Math.hypot(vx, vy);
    let v = (vx + vy * steep) / length;
    if (air > 0.25) {
      if (steep > 0.35 && v > before * 0.94) { // came down along the slope
        combo++;
        bonus += 5 * combo;
        v += 45;
        tell(combo > 1 ? `Perfect x${combo}` : 'Perfect');
        for (let i = 0; i < 14; i++) sparks.push({ x, y, vx: vx * 0.5 + (Math.random() - 0.5) * 260, vy: -Math.random() * 260, life: 1 });
      } else combo = 0;
    }
    air = 0;
    v = clamp(v * (1 - 0.05 * STEP), 150, 1250);
    vx = v / length;
    vy = (v * steep) / length;
  }

  function step() {
    time += STEP;
    vy += (held ? 2700 : 760) * STEP;
    x += vx * STEP;
    y += vy * STEP;
    const floor = ground(x) - R;
    if (y >= floor) { y = floor; land(slope(x)); } else air += STEP;
    vx = Math.max(110, vx);

    dark = Math.max(dark + Math.min(560, 250 + time * 5.5) * STEP, x - 1100);
    if (!passed && metres(x) >= 404) { passed = true; bonus += 50; tell('404 m  +50'); }
    while (nextLight < x + 2600) {
      lights.push({ x: nextLight, y: ground(nextLight) - 130 - Math.random() * 150 });
      nextLight += 260 + Math.random() * 300;
    }
    lights = lights.filter((light) => {
      if (Math.hypot(light.x - x, light.y - y) < 40) { bonus += 10; tell('+10'); return false; }
      return light.x > x - 700;
    });
    for (const spark of sparks) { spark.x += spark.vx * STEP; spark.y += spark.vy * STEP; spark.vy += 700 * STEP; spark.life -= 2 * STEP; }
    sparks = sparks.filter((spark) => spark.life > 0);
    trail.push([x, y]);
    if (trail.length > 70) trail.shift();
    sayLeft -= STEP;
    if (dark > x) finish();
  }

  function finish() {
    state = 'over';
    held = false;
    endedAt = performance.now();
    shake = calm.matches ? 0 : 1;
    const points = score();
    const record = points > best;
    if (record) {
      best = points;
      try { localStorage.setItem(KEY, String(best)); } catch { /* storage blocked */ }
    }
    status.textContent = `The dark caught you. ${points} points. ${record ? 'New best.' : `Best ${best}.`} Press to try again.`;
  }

  // ---- Drawing
  function glow(at, up, radius, colour) {
    const g = ctx.createRadialGradient(at, up, 0, at, up, radius);
    g.addColorStop(0, colour);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(at - radius, up - radius, radius * 2, radius * 2);
  }

  function hills(from, to, height, bottom) {
    ctx.beginPath();
    ctx.moveTo(from, bottom);
    for (let at = from; at <= to + 10; at += 10) ctx.lineTo(at, height(at));
    ctx.lineTo(to + 10, bottom);
  }

  function dot(light) {
    glow(light.x, light.y, 26, 'rgba(255, 217, 160, 0.5)');
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(light.x, light.y, 6, 0, 7);
    ctx.fill();
  }

  function world(W, H) {
    // High flights zoom out so the ground stays in view.
    const wanted = clamp((H * 0.95) / (560 - y + 130), 0.45, 1);
    zoom += (wanted - zoom) * 0.07;
    const left = x - (W * 0.28) / zoom, right = left + W / zoom, top = 560 - H / zoom;

    // Far hills move slowly behind.
    const far = left * 0.75;
    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(-left, H / zoom - 560);
    hills(left, right, (at) => 330 - 46 * Math.sin((at - far) / 210) - 24 * Math.sin((at - far) / 97 + 2), 700);
    ctx.fillStyle = '#100d24';
    ctx.fill();

    const sign = 230 + 404 * 20;
    if (sign > left - 300 && sign < right + 300) {
      ctx.font = "500 190px 'Cormorant Garamond', Georgia, serif";
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(196, 181, 253, 0.35)';
      ctx.fillText('404', sign, ground(sign) - 40);
    }

    hills(left, right, ground, 700);
    const soil = ctx.createLinearGradient(0, 280, 0, 600);
    soil.addColorStop(0, '#33277a');
    soil.addColorStop(1, '#0d0b1c');
    ctx.fillStyle = soil;
    ctx.fill();
    for (const [depth, width, colour] of [[0, 3, '#c4b5fd'], [16, 1.5, 'rgba(167, 139, 250, 0.45)'], [38, 1.5, 'rgba(167, 139, 250, 0.25)']]) {
      ctx.beginPath();
      for (let at = left; at <= right + 10; at += 10) ctx.lineTo(at, ground(at) + depth);
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.stroke();
    }

    lights.forEach(dot);
    ctx.lineCap = 'round';
    for (let i = 1; i < trail.length; i++) {
      const age = i / trail.length;
      ctx.strokeStyle = `rgba(217, 208, 255, ${age * 0.8})`;
      ctx.lineWidth = age * 14;
      ctx.beginPath();
      ctx.moveTo(...trail[i - 1]);
      ctx.lineTo(...trail[i]);
      ctx.stroke();
    }
    for (const spark of sparks) {
      ctx.fillStyle = `rgba(255, 217, 160, ${spark.life})`;
      ctx.fillRect(spark.x - 2, spark.y - 2, 4, 4);
    }
    glow(x, y, 64, 'rgba(139, 92, 246, 0.75)');
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, R, 0, 7);
    ctx.fill();

    const edge = ctx.createLinearGradient(dark - 160, 0, dark + 60, 0);
    edge.addColorStop(0, '#07070d');
    edge.addColorStop(1, 'rgba(7, 7, 13, 0)');
    ctx.fillStyle = edge;
    if (dark + 60 > left) {
      ctx.fillRect(left, top - 50, dark + 60 - left, H / zoom + 200);
      glow(dark, y, 170, 'rgba(255, 110, 130, 0.45)');
      ctx.fillStyle = 'rgba(255, 157, 157, 0.7)';
      ctx.fillRect(dark - 1, top - 50, 2, H / zoom + 200);
    }
    ctx.restore();
  }

  function draw() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    const s = Math.min(h / 560, w / 760);
    const W = w / s, H = h / s;
    ctx.setTransform(s, 0, 0, s, (Math.random() - 0.5) * shake * 16 * s, (Math.random() - 0.5) * shake * 16 * s);
    ctx.clearRect(-20, -20, W + 40, H + 40);
    world(W, H);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#eceaf4';
    const size = (px) => `600 ${Math.max(px, (px * 0.62 * devicePixelRatio) / s)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.font = size(38);
    ctx.fillText(String(score()), W * 0.17, 60);
    const gap = x - dark;
    if (state === 'playing' && gap < 420) {
      ctx.fillStyle = `rgba(255, 157, 157, ${1 - gap / 420})`;
      ctx.font = size(21);
      ctx.fillText('The dark is close', W * 0.17, 90);
    }
    ctx.textAlign = 'center';
    ctx.font = size(32);
    if (state === 'playing' && x < 1500) { // the first hills teach the rule
      const down = slope(x + vx * 0.1) > 0.08;
      ctx.fillStyle = down ? GOLD : '#eceaf4';
      ctx.fillText(down ? 'Hold' : 'Let go', W / 2, H * 0.27);
    } else if (sayLeft > 0) {
      ctx.globalAlpha = Math.min(1, sayLeft * 3);
      ctx.fillStyle = GOLD;
      ctx.fillText(say, W / 2, H * 0.27);
      ctx.globalAlpha = 1;
    }
  }

  // ---- Running
  function loop(now) {
    const passedTime = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state === 'playing') {
      // Fixed small steps keep the game the same on every refresh rate.
      for (spare += passedTime; spare >= STEP && state === 'playing'; spare -= STEP) step();
    } else shake = shake < 0.02 ? 0 : shake * 0.9;
    draw();
    if (state === 'playing' || shake) frame = requestAnimationFrame(loop);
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

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw();
  }

  function open(e) {
    opener = e.currentTarget;
    game.hidden = false;
    core.hidden = true;
    art.classList.add('playing');
    state = 'ready';
    reset();
    status.textContent = 'Hold on the way down, let go on the way up. Stay ahead of the dark. Press to start.';
    resize();
    canvas.focus({ preventScroll: true });
    art.scrollIntoView({ block: 'nearest' });
  }
  function shut() {
    cancelAnimationFrame(frame);
    state = 'ready';
    held = false;
    game.hidden = true;
    core.hidden = false;
    art.classList.remove('playing');
    status.textContent = '';
    opener.focus({ preventScroll: true });
  }

  const isKey = (e) => e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'Enter';
  core.addEventListener('click', open);
  play.addEventListener('click', open);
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
