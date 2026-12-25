// Small arcade games on the 404 page. To add or drop one, change GAMES below.
// Every game runs in fixed 1/120 s steps in a world at least 560 units high and 760 wide.
(() => {
  const art = document.querySelector('.lost .hero-art');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!art || !ctx) return;

  const STEP = 1 / 120;
  const GOLD = '#ffd9a0', TEXT = '#eceaf4', LINE = '#c4b5fd', RED = '#ff9d9d', GLOW = 'rgba(139, 92, 246, 0.75)';
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

  // ---- Shared drawing
  function glow(at, up, radius, colour) {
    const g = ctx.createRadialGradient(at, up, 0, at, up, radius);
    g.addColorStop(0, colour);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(at - radius, up - radius, radius * 2, radius * 2);
  }
  function disc(at, up, radius, colour) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(at, up, radius, 0, 7);
    ctx.fill();
  }
  function light(at, up) {
    glow(at, up, 26, 'rgba(255, 217, 160, 0.5)');
    disc(at, up, 6, GOLD);
  }
  function path(from, to, by, point) {
    ctx.beginPath();
    for (let i = from; i <= to + by; i += by) ctx.lineTo(...point(i));
  }

  /** Newcomers get a calm first moment: forces grow from nothing to full strength. */
  const easeIn = (time) => clamp((time - 0.4) / 1.6, 0, 1);

  class Game {
    bonus = 0; time = 0; say = ''; sayLeft = 0; lights = []; sparks = [];
    tell(text) { this.say = text; this.sayLeft = 1; }
    press() {}
    /** Collects lights within reach and forgets the ones left behind. */
    collect(points, reach, distance, gone) {
      this.lights = this.lights.filter((q) => {
        if (distance(q) < reach) { this.bonus += points; this.tell(`+${points}`); return false; }
        return !gone(q);
      });
    }
    burst(x, y, vx, vy, count) {
      for (let i = 0; i < count; i++) this.sparks.push({ x, y, vx: vx + (Math.random() - 0.5) * 220, vy: vy + (Math.random() - 0.5) * 220, life: 1 });
    }
    tick() {
      this.time += STEP;
      this.sayLeft -= STEP;
      for (const p of this.sparks) { p.x += p.vx * STEP; p.y += p.vy * STEP; p.life -= 2.5 * STEP; }
      this.sparks = this.sparks.filter((p) => p.life > 0);
    }
    drawSparks() {
      for (const p of this.sparks) { ctx.fillStyle = `rgba(255, 217, 160, ${p.life})`; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); }
    }
  }

  function hills(from, to, height, bottom) {
    ctx.beginPath();
    ctx.moveTo(from, bottom);
    for (let at = from; at <= to + 10; at += 10) ctx.lineTo(at, height(at));
    ctx.lineTo(to + 10, bottom);
  }

  // ---- Comet: ride the hills. Hold = heavy, let go = light.
  const R = 11; // ball radius
  const PULL = 70; // steady forward pull, like a world that runs slightly downhill
  const DRAG = 0.00035; // grows with speed squared, so there is no fixed top speed
  class Comet extends Game {
    static title = 'Comet';
    static help = 'Hold on the way down, let go on the way up. Stay ahead of the dark.';
    seed = Math.random() * 99; x = 230; y = 0; vx = 0; vy = 0; grounded = true;
    air = 0; boost = 0; combo = 0; dark = -500; next = 900; trail = []; zoom = 1; seen = 0; passed = false;

    constructor() {
      super();
      this.y = this.track(this.x);
      this.aim(330);
    }

    get metres() { return Math.max(0, Math.round((this.x - 230) / 20)); }
    get score() { return this.metres + this.bonus; }
    get note() { return this.x - this.dark < 420 ? 'The dark is close' : ''; }
    get noteColour() { return RED; }
    /** The first hills teach the rule. */
    get hint() { return this.x > 1500 ? '' : this.slope(this.x + this.vx * 0.1) > 0.08 ? 'Hold' : 'Let go'; }

    /** Height of the ground (down is positive). Hills grow over the first ones. */
    ground(x) {
      const size = 22 + clamp((x - 200) / 1600, 0, 1) * 63, s = this.seed;
      return 390 - size * Math.cos((x - 200 + 60 * Math.sin(x / 900 + s)) / 102) * (0.85 + 0.15 * Math.sin(x / 700 + s)) - 20 * Math.sin(x / 1400 + s);
    }
    /** Track of the ball's centre: one radius above the ground, measured across the slope. */
    track(x) { const m = (this.ground(x + 1) - this.ground(x - 1)) / 2; return this.ground(x) - R * Math.hypot(1, m); }
    slope(x) { return (this.track(x + 2) - this.track(x - 2)) / 4; }
    bend(x) { return (this.track(x + 4) - 2 * this.track(x) + this.track(x - 4)) / 16; }
    aim(speed) { const m = this.slope(this.x), l = Math.hypot(1, m); this.vx = speed / l; this.vy = (speed * m) / l; }

    step(held) {
      this.tick();
      const g = held ? 2300 : 900, pull = PULL + (this.boost > 0 ? 170 : 0);
      this.boost -= STEP;
      if (this.grounded) this.slide(g, pull); else this.fly(g, pull);
      this.trail.push([this.x, this.y]);
      if (this.trail.length > 70) this.trail.shift();

      const pace = Math.min(620, 330 + this.time * 6) + Math.max(0, this.time - 48.3) * 0.6;
      this.dark = Math.max(this.dark + pace * STEP, this.x - 1100);
      if (this.dark > this.x) this.over = 'The dark caught you.';
      if (!this.passed && this.metres >= 404) { this.passed = true; this.bonus += 50; this.tell('404 m  +50'); }
      while (this.next < this.x + 2600) {
        this.lights.push({ x: this.next, y: this.ground(this.next) - 130 - Math.random() * 150 });
        this.next += 260 + Math.random() * 300;
      }
      this.collect(10, 40, (q) => Math.hypot(q.x - this.x, q.y - this.y), (q) => q.x < this.x - 700);
    }

    slide(g, pull) {
      const m = this.slope(this.x), l = Math.hypot(1, m), v = Math.hypot(this.vx, this.vy);
      // When the ground bends away faster than gravity can follow, the ball leaves it.
      if (this.bend(this.x) * this.vx * this.vx > g - pull * m) { this.grounded = false; this.air = 0; this.fly(g, pull); return; }
      const push = 0.8 * g * clamp(1 - v / 230, 0, 1); // help at low speed, so nobody gets stuck in a valley
      const gain = (slope, speed) => (g * slope + pull) / Math.hypot(1, slope) + push - DRAG * speed * speed;
      const half = Math.max(0, v + (gain(m, v) * STEP) / 2);
      const ahead = this.slope(this.x + ((half / l) * STEP) / 2);
      const speed = Math.max(0, v + gain(ahead, half) * STEP);
      this.x += (half / Math.hypot(1, ahead)) * STEP;
      this.y = this.track(this.x);
      this.aim(speed);
    }

    fly(g, pull) {
      const v = Math.hypot(this.vx, this.vy);
      const ax = pull - DRAG * v * this.vx, ay = g - DRAG * v * this.vy;
      this.x += this.vx * STEP + (ax * STEP * STEP) / 2;
      this.y += this.vy * STEP + (ay * STEP * STEP) / 2;
      this.vx += ax * STEP;
      this.vy += ay * STEP;
      this.air += STEP;
      if (this.y >= this.track(this.x)) this.land();
    }

    land() {
      const m = this.slope(this.x), l = Math.hypot(1, m);
      const along = Math.max(0, (this.vx + this.vy * m) / l), into = (this.vy - this.vx * m) / l;
      this.y = this.track(this.x);
      this.grounded = true;
      if (this.air > 0.25) {
        if (m > 0.15 && Math.atan2(into, along) < 0.24) { // came down along the slope
          this.combo++;
          this.bonus += 5 * this.combo;
          this.boost = 0.45;
          this.tell(this.combo > 1 ? `Perfect x${this.combo}` : 'Perfect');
          this.burst(this.x, this.y, this.vx * 0.5, -130, 14);
        } else this.combo = 0;
      }
      this.aim(Math.sqrt(along * along + 0.25 * into * into)); // a landing never adds speed
    }

    draw(W, H) {
      const { x, y, dark, trail } = this, ground = (at) => this.ground(at);
      const clock = performance.now(), passed = clamp((clock - (this.seen || clock)) / 1000, 0, 0.05);
      this.seen = clock;
      // High flights zoom out so the ground stays in view.
      const wanted = clamp((H * 0.95) / (560 - y + 130), 0.45, 1);
      this.zoom += (wanted - this.zoom) * (1 - Math.exp(-4 * passed));
      const zoom = this.zoom;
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

      for (const q of this.lights) light(q.x, q.y);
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
      this.drawSparks();
      glow(x, y, 64, 'rgba(139, 92, 246, 0.75)');
      disc(x, y, R, '#fff');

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
  }

  // ---- 404 ball: jump over the digits
  class Ball extends Game {
    static title = '404 ball';
    static help = 'Press to jump, hold to jump higher. Press again in the air for a second jump.';
    x = 0; y = 0; v = 0; jumps = 0; blocks = []; next = 900;

    get score() { return Math.round(this.x / 40) + this.bonus; }

    press() {
      if (this.jumps > 1) return;
      this.v = this.jumps ? -690 : -800;
      this.jumps++;
      this.burst(this.x, this.y, -60, 0, 8);
    }

    step(held) {
      this.tick();
      const speed = Math.min(820, 400 + this.time * 8.5);
      this.x += speed * STEP;
      this.v += (held && this.v < 0 ? 1900 : 3900) * STEP;
      this.y += this.v * STEP;
      if (this.y >= 0) { this.y = 0; this.v = 0; this.jumps = 0; }
      while (this.next < this.x + 1600) this.addBlock(speed);
      for (const b of this.blocks) {
        const across = Math.abs(this.x - b.x - b.w / 2), up = Math.abs(this.y - 16 - b.y + b.h / 2);
        if (across < b.w / 2 + 9 && up < b.h / 2 + 11) this.over = 'You tripped over a 404.';
      }
      this.blocks = this.blocks.filter((b) => b.x > this.x - 500);
      this.collect(10, 36, (q) => Math.hypot(q.x - this.x, q.y - this.y + 16), (q) => q.x < this.x - 400);
    }

    addBlock(speed) {
      const r = Math.random(), late = this.time > 9;
      const kind = late && r < 0.25 ? '404' : late && r < 0.45 ? 'fly' : r < 0.72 ? '4' : '0';
      const [w, h, y] = { 404: [118, 54, 0], fly: [52, 24, -118] }[kind] || [36, 58, 0];
      this.blocks.push({ x: this.next, kind, w, h, y });
      if (Math.random() < 0.5) this.lights.push({ x: this.next + w / 2, y: kind === 'fly' ? -26 : -150 });
      this.next += speed * (0.78 + Math.random() * 0.75) + (kind === '404' ? 120 : 60);
    }

    draw(W, H) {
      const floor = H - 130, span = 1530;
      ctx.strokeStyle = '#2a2358';
      ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        const tall = 90 + ((i * 67) % 130);
        ctx.strokeRect(((((i * 170 - this.x * 0.25) % span) + span) % span) - 60, floor - tall, 70, tall);
      }
      ctx.fillStyle = '#1c1640';
      ctx.fillRect(0, floor, W, H - floor);
      ctx.fillStyle = LINE;
      ctx.fillRect(0, floor - 1, W, 3);
      ctx.save();
      ctx.translate(W * 0.24 - this.x, floor);
      ctx.font = "700 80px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = 'center';
      for (const b of this.blocks) {
        const mid = b.x + b.w / 2;
        if (b.kind === 'fly') {
          ctx.fillStyle = 'rgba(139, 92, 246, 0.5)';
          ctx.strokeStyle = '#d9d0ff';
          ctx.lineWidth = 3;
          for (const up of [4, 12, 20]) { ctx.beginPath(); ctx.ellipse(mid, b.y - up, 26, 6, 0, 0, 7); ctx.fill(); ctx.stroke(); }
        } else {
          glow(mid, -28, b.w * 0.9, 'rgba(139, 92, 246, 0.35)');
          ctx.fillStyle = '#d9d0ff';
          ctx.fillText(b.kind, mid, 0, b.w + 6);
        }
      }
      for (const q of this.lights) light(q.x, q.y);
      this.drawSparks();
      const stretch = this.y === 0 ? 1 : 1 + Math.min(0.25, Math.abs(this.v) / 4000);
      ctx.translate(this.x, this.y - 16);
      glow(0, 0, 56, GLOW);
      ctx.scale(1 / stretch, stretch);
      ctx.rotate(this.x / 16);
      disc(0, 0, 15, '#8b5cf6');
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.lineTo(9, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---- Little swimmer: stay inside a band that narrows
  class Swimmer extends Game {
    static title = 'Little swimmer';
    static help = 'Hold to rise, let go to fall. Stay inside the band and catch the lights.';
    seed = Math.random() * 6.28; v = 0; trail = []; next = 2.4; y = 0.5;

    get at() { return this.time * 0.34; }
    get score() { return Math.floor(this.time * 2) + this.bonus; }

    mid(d) {
      const grow = clamp((d - 0.5) / 5, 0, 1), s = this.seed;
      return 0.5 + grow * (0.15 * Math.sin(d * 1.9 + s) + 0.09 * Math.sin(d * 3.7 + s * 2.3) + 0.03 * Math.sin(d * 7.1 + s * 5));
    }
    half(d) { return 0.085 + 0.13 * Math.exp(-Math.max(0, d) / 9); }

    step(held) {
      this.tick();
      this.v = clamp(this.v + (held ? -1.5 : 1.5) * easeIn(this.time) * STEP, -0.55, 0.55);
      this.y += this.v * STEP;
      const d = this.at;
      this.trail.push([d, this.y]);
      if (this.trail.length > 400) this.trail.shift();
      while (this.next < d + 4) {
        this.lights.push({ x: this.next, y: this.mid(this.next) + (Math.random() - 0.5) * 1.1 * this.half(this.next) });
        this.next += 1.15 * (0.7 + Math.random() * 0.6);
      }
      this.collect(5, 0.04, (q) => Math.hypot(q.x - d, q.y - this.y), (q) => q.x < d - 1);
      if (Math.abs(this.y - this.mid(d)) > this.half(d)) this.over = 'You left the band.';
    }

    draw(W, H) {
      const left = W * 0.3, d = this.at, top = (H - 560) / 2;
      const X = (at) => left + (at - d) * 560, Y = (up) => top + up * 560;
      const edge = (side) => (px) => { const at = d + (px - left) / 560; return [px, Y(this.mid(at) + side * this.half(at))]; };
      const upper = edge(-1), lower = edge(1);
      path(0, W, 6, upper);
      for (let px = W + 6; px >= 0; px -= 6) ctx.lineTo(...lower(px));
      ctx.fillStyle = 'rgba(91, 67, 214, 0.34)';
      ctx.fill();
      ctx.strokeStyle = LINE;
      ctx.lineWidth = 2.5;
      for (const side of [upper, lower]) { path(0, W, 6, side); ctx.stroke(); }
      for (const q of this.lights) light(X(q.x), Y(q.y));
      ctx.strokeStyle = TEXT;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (const [at, up] of this.trail) ctx.lineTo(X(at), Y(up));
      ctx.stroke();
      glow(left, Y(this.y), 44, GLOW);
      disc(left, Y(this.y), 8, this.over ? RED : '#fff');
    }
  }

  // ---- Gradient descent: every press flips the sideways direction
  class Descent extends Game {
    static title = 'Gradient descent';
    static help = 'Press to change direction. Zigzag down the valley and do not touch the walls.';
    seed = Math.random() * 99; d = 0; x = 0; way = Math.random() < 0.5 ? -1 : 1; trail = []; next = 700;

    get score() { return Math.floor(this.d / 25) + this.bonus; }
    get note() { return `Loss ${(2.3 * Math.exp(-this.d / 9000)).toFixed(3)}`; }

    mid(d) { return clamp((d - 300) / 2500, 0, 1) * (95 * Math.sin(d / 330 + this.seed) + 55 * Math.sin(d / 171 + this.seed * 2)); }
    half(d) { return 60 + 125 * Math.exp(-Math.max(0, d - 300) / 5200); }

    press() {
      if (this.time < 0.05) return;
      this.way *= -1;
      this.burst(this.x, this.d, -this.way * 90, 0, 6);
    }

    step() {
      this.tick();
      this.d += Math.min(480, 215 + this.time * 5) * STEP;
      this.x += this.way * Math.min(430, 190 + this.time * 5) * easeIn(this.time) * STEP;
      this.trail.push([this.x, this.d]);
      if (this.trail.length > 150) this.trail.shift();
      while (this.next < this.d + 1100) {
        const side = Math.random() < 0.5 ? -1 : 1;
        this.lights.push({ x: this.mid(this.next) + side * this.half(this.next) * (0.35 + Math.random() * 0.3), y: this.next });
        this.next += 170 + Math.random() * 230;
      }
      this.collect(10, 26, (q) => Math.hypot(q.x - this.x, q.y - this.d), (q) => q.y < this.d - 400);
      if (Math.abs(this.x - this.mid(this.d)) > this.half(this.d) - 8) this.over = 'You diverged.';
    }

    draw(W, H) {
      const top = this.d - H * 0.33, end = top + H;
      const wall = (side, share, out) => (d) => [this.mid(d) + side * (this.half(d) * share + out), d];
      const walls = (share, out, width, colour) => {
        ctx.lineWidth = width;
        ctx.strokeStyle = colour;
        for (const side of [-1, 1]) { path(top - 10, end, 10, wall(side, share, out)); ctx.stroke(); }
      };
      ctx.save();
      ctx.translate(W * 0.54, -top);
      path(top - 10, end, 10, wall(-1, 1, 0));
      for (let d = end + 10; d >= top - 10; d -= 10) ctx.lineTo(...wall(1, 1, 0)(d));
      ctx.fillStyle = 'rgba(91, 67, 214, 0.3)';
      ctx.fill();
      for (const share of [0.3, 0.62]) walls(share, 0, 1.5, 'rgba(167, 139, 250, 0.22)');
      for (const out of [26, 58, 98, 146]) walls(1, out, 1.5, `rgba(167, 139, 250, ${0.3 - out / 600})`);
      walls(1, 0, 3, LINE);
      for (const q of this.lights) light(q.x, q.y);
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(236, 234, 244, 0.75)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (const p of this.trail) ctx.lineTo(...p);
      ctx.stroke();
      this.drawSparks();
      glow(this.x, this.d, 46, GLOW);
      disc(this.x, this.d, 9, this.over ? RED : '#fff');
      ctx.restore();
    }
  }

  // ---- Dropout: jump across the layers of a network while neurons switch off
  class Dropout extends Game {
    static title = 'Dropout';
    static help = 'Press to jump, hold to jump higher. Red neurons are about to switch off.';
    x = 0; y = 0; v = 0; end = 420; layer = 0; done = 0; wanted = 0; grace = 0;
    nodes = [{ x: -400, w: 820, y: 0, layer: 0 }]; on = this.nodes[0];

    get score() { return this.done + this.bonus; }
    pace(time) { return Math.min(600, 300 + time * 6); }
    press() { this.wanted = 0.1; }

    addLayer(speed) {
      const layer = ++this.layer;
      const there = this.pace(this.time + (this.end - this.x) / speed);
      const w = Math.max(105, there * 0.34 + 20 * Math.random());
      const gap = clamp(there * (0.17 + Math.min(0.12, layer * 0.003) + Math.random() * 0.05), 55, 200);
      const node = { x: this.end + gap, w, y: Math.random() < 0.5 ? -85 : 0, layer };
      this.nodes.push(node);
      if (layer > 3 && Math.random() < 0.65) {
        const twin = { ...node, y: -85 - node.y };
        this.nodes.push(twin);
        if (Math.random() < Math.min(0.85, 0.35 + layer * 0.012)) (Math.random() < 0.5 ? node : twin).drop = true;
      }
      if (Math.random() < 0.3) this.lights.push({ x: node.x + w / 2, y: node.y - 115 });
      this.end += gap + w;
    }

    step(held) {
      this.tick();
      const speed = this.pace(this.time);
      this.x += speed * STEP;
      this.wanted -= STEP;
      this.grace -= STEP;
      while (this.end < this.x + 1700) this.addLayer(speed);
      if (this.on && this.x > this.on.x + this.on.w) { this.on = null; this.grace = 0.08; }
      if (this.wanted > 0 && (this.on || this.grace > 0)) { this.v = -800; this.on = null; this.grace = this.wanted = 0; }
      if (!this.on) {
        if (this.v < -320 && !held) this.v = -320;
        this.v += 2400 * STEP;
        const before = this.y;
        this.y += this.v * STEP;
        const under = this.v > 0 && this.nodes.find((n) => !n.off && this.x >= n.x - 6 && this.x <= n.x + n.w + 6 && before <= n.y + 1 && this.y >= n.y);
        if (under) { this.y = under.y; this.v = 0; this.on = under; this.done = Math.max(this.done, under.layer); }
      }
      // A full jump lasts 0.67 s, so a neuron is always gone before the jump towards it starts.
      for (const n of this.nodes) {
        const eta = (n.x - this.x) / speed;
        if (n.drop && eta < 1.9) n.warn = true;
        if (n.drop && eta < 0.95) n.off = true;
      }
      this.nodes = this.nodes.filter((n) => n.x + n.w > this.x - 700);
      this.collect(5, 34, (q) => Math.hypot(q.x - this.x, q.y - this.y + 14), (q) => q.x < this.x - 400);
      if (this.y > 330) this.over = 'You dropped out.';
    }

    draw(W, H) {
      ctx.save();
      ctx.translate(W * 0.24 - this.x, H * 0.64);
      ctx.lineWidth = 1.5;
      for (const n of this.nodes) for (const m of this.nodes) {
        if (m.layer !== n.layer + 1) continue;
        ctx.strokeStyle = `rgba(167, 139, 250, ${n.off || m.off ? 0.06 : 0.32})`;
        ctx.beginPath();
        ctx.moveTo(n.x + n.w, n.y + 10);
        ctx.lineTo(m.x, m.y + 10);
        ctx.stroke();
      }
      for (const n of this.nodes) {
        ctx.beginPath();
        ctx.roundRect(n.x, n.y, n.w, 20, 10);
        if (n.off) {
          ctx.strokeStyle = 'rgba(255, 157, 157, 0.25)';
          ctx.setLineDash([5, 6]);
          ctx.stroke();
          ctx.setLineDash([]);
          continue;
        }
        ctx.shadowColor = n.warn ? '#ff6e82' : '#8b5cf6';
        ctx.shadowBlur = 16;
        ctx.fillStyle = n.warn ? RED : n === this.on ? '#d9d0ff' : '#7c5ce6';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (const q of this.lights) light(q.x, q.y);
      ctx.translate(this.x, this.y - 14);
      glow(0, 0, 50, GLOW);
      ctx.rotate(this.x / 14);
      disc(0, 0, 14, '#fff');
      disc(5, 0, 4, '#5b43d6');
      ctx.restore();
    }
  }

  // ---- Perceptron: turn the boundary so every dot lands on its own colour
  class Perceptron extends Game {
    static title = 'Perceptron';
    static help = 'Use the left and right arrows, or press either side, to turn. Catch each dot on its own colour.';
    angle = -Math.PI / 2; goal = this.angle; spin = 0; dots = []; wait = 0.6; score = 0; rings = [];

    step(held, turn) {
      this.tick();
      this.spin += clamp(turn * 5.6 - this.spin, -60 * STEP, 60 * STEP);
      this.angle += this.spin * STEP;
      this.wait -= STEP;
      if (this.wait <= 0) this.addDots();
      const speed = Math.min(430, 150 + this.time * 5);
      this.dots = this.dots.filter((p) => {
        p.r -= speed * STEP;
        if (p.r > 50) return true;
        if (Math.cos(p.a - this.angle) > 0 !== p.gold) { this.over = 'Misclassified.'; return true; }
        this.score++;
        this.rings.push({ ...p, life: 1 });
        return false;
      });
      this.rings = this.rings.filter((ring) => (ring.life -= 3 * STEP) > 0);
    }

    addDots() {
      const t = this.time, gap = Math.max(0.4, 1.25 - t * 0.017);
      this.goal += (Math.random() * 2 - 1) * Math.min(Math.PI, gap * 3.2); // never farther than the disc can turn in time
      const count = 1 + (Math.random() < clamp(t / 45, 0, 0.8)) + (Math.random() < clamp((t - 20) / 60, 0, 0.6));
      for (let i = 0; i < count; i++) {
        const gold = Math.random() < 0.5;
        this.dots.push({ gold, a: this.goal + (gold ? 0 : Math.PI) + (Math.random() - 0.5) * 1.7, r: 330 });
      }
      this.wait = gap;
    }

    draw(W, H) {
      const violet = '#8f63ff';
      ctx.save();
      ctx.translate(W * 0.54, H * 0.52);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.13)';
      for (const r of [120, 200, 280]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); }
      glow(0, 0, 95, 'rgba(139, 92, 246, 0.35)');
      ctx.save();
      ctx.rotate(this.angle + Math.PI / 2);
      ctx.strokeStyle = 'rgba(236, 234, 244, 0.35)';
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(-900, 0);
      ctx.lineTo(900, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      disc(0, 0, 42, violet);
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(0, 0, 42, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(-50, -1.5, 100, 3);
      ctx.restore();
      ctx.lineWidth = 4;
      for (const q of this.rings) {
        ctx.strokeStyle = `rgba(${q.gold ? '255, 217, 160' : '167, 139, 250'}, ${q.life})`;
        ctx.beginPath();
        ctx.arc(Math.cos(q.a) * 46, Math.sin(q.a) * 46, (1 - q.life) * 34, 0, 7);
        ctx.stroke();
      }
      for (const p of this.dots) {
        const x = Math.cos(p.a) * p.r, y = Math.sin(p.a) * p.r;
        glow(x, y, 26, p.gold ? 'rgba(255, 217, 160, 0.5)' : GLOW);
        if (p.gold) { disc(x, y, 9, GOLD); continue; }
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = violet;
        ctx.fillRect(-8, -8, 16, 16);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  const GAMES = [Comet, Ball, Swimmer, Descent, Dropout, Perceptron];

  // ---- Page
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const button = (className, textContent) => el('button', { type: 'button', className, textContent });
  const core = button('core', '');
  core.setAttribute('aria-label', 'Play the game');
  const play = button('play', 'Play');
  const game = el('div', { className: 'game', hidden: true });
  const bar = el('div', { className: 'game-bar' });
  const another = button('', 'Try another');
  const close = button('', 'Close');
  close.setAttribute('aria-label', 'Close game');
  const status = el('p', { className: 'game-status' });
  status.setAttribute('role', 'status');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  bar.append(another, close);
  game.append(canvas, status, bar);
  art.append(core, game);
  document.querySelector('.lost .actions').append(' ', play);

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const best = {};
  const keyOf = (G) => `404-best-${G.title}`;
  try { for (const G of GAMES) best[G.title] = Number(localStorage.getItem(keyOf(G))) || 0; } catch { /* storage blocked: no record kept */ }

  let state = 'ready', held = false, turn = 0, frame = 0, last = 0, spare = 0, endedAt = 0, shake = 0, opener = play, pick = 0, now = new GAMES[0]();

  function release() { held = false; turn = 0; }

  function choose(index) {
    cancelAnimationFrame(frame);
    pick = index % GAMES.length;
    const G = GAMES[pick];
    now = new G();
    state = 'ready';
    release();
    shake = 0;
    canvas.setAttribute('aria-label', `${G.title}. ${G.help}`);
    status.textContent = `${G.help} Press to start.`;
    resize();
    canvas.focus({ preventScroll: true });
  }

  function finish() {
    const G = GAMES[pick], points = now.score, record = points > (best[G.title] || 0);
    state = 'over';
    release();
    endedAt = performance.now();
    shake = calm.matches ? 0 : 1;
    if (record) {
      best[G.title] = points;
      try { localStorage.setItem(keyOf(G), String(points)); } catch { /* storage blocked */ }
    }
    status.textContent = `${now.over} ${points} ${points === 1 ? 'point' : 'points'}. ${record ? 'New best.' : `Best ${best[G.title] || 0}.`} Press to try again.`;
  }

  function draw() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    const s = Math.min(h / 560, w / 760);
    const W = w / s, H = h / s;
    ctx.setTransform(s, 0, 0, s, (Math.random() - 0.5) * shake * 16 * s, (Math.random() - 0.5) * shake * 16 * s);
    ctx.clearRect(-20, -20, W + 40, H + 40);
    now.draw(W, H);
    if (state !== 'playing') {
      ctx.fillStyle = 'rgba(7, 7, 13, 0.76)';
      ctx.fillRect(-20, -20, W + 40, H + 40);
    }
    const size = (px) => `600 ${Math.max(px, (px * 0.62 * devicePixelRatio) / s)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    ctx.font = size(38);
    if (state !== 'ready') ctx.fillText(String(now.score), W * 0.17, 60);
    if (state === 'playing' && now.note) {
      ctx.fillStyle = now.noteColour || '#b3afc9';
      ctx.font = size(21);
      // On narrow screens the buttons are beside the score, so the note goes below them.
      ctx.fillText(now.note, W * 0.17, canvas.clientWidth < 600 ? (w / canvas.clientWidth / s) * 82 : 96);
    }
    ctx.textAlign = 'center';
    ctx.font = size(32);
    if (state === 'ready') ctx.fillText(GAMES[pick].title, W / 2, H * 0.43);
    else if (state === 'playing' && now.hint) {
      ctx.fillStyle = GOLD;
      ctx.fillText(now.hint, W / 2, H * 0.27);
    } else if (now.sayLeft > 0) {
      ctx.globalAlpha = Math.min(1, now.sayLeft * 3);
      ctx.fillStyle = GOLD;
      ctx.fillText(now.say, W / 2, H * 0.27);
      ctx.globalAlpha = 1;
    }
  }

  // ---- Running
  function loop(clock) {
    const passed = clamp((clock - last) / 1000, 0, 0.05);
    last = clock;
    if (state === 'playing') {
      // Fixed small steps keep the game the same on every refresh rate.
      for (spare += passed; spare >= STEP && !now.over; spare -= STEP) now.step(held, turn);
      if (now.over) finish();
    } else shake = shake < 0.02 ? 0 : shake * 0.9;
    draw();
    if (state === 'playing' || shake) frame = requestAnimationFrame(loop);
  }

  function resume() {
    state = 'playing';
    status.textContent = '';
    last = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(loop);
  }

  /** Leaving the game or the tab must not cost a life. */
  function pause() {
    release();
    if (state !== 'playing') return;
    cancelAnimationFrame(frame);
    state = 'paused';
    status.textContent = 'Paused. Press to continue.';
    draw();
  }

  function press() {
    if (state === 'over' && performance.now() - endedAt < 450) return;
    held = true;
    if (state === 'paused') return resume();
    if (state !== 'playing') {
      now = new GAMES[pick]();
      spare = shake = 0;
      resume();
    }
    now.press();
  }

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
    choose(pick);
    art.scrollIntoView({ block: 'start' });
  }
  function shut() {
    cancelAnimationFrame(frame);
    state = 'ready';
    release();
    game.hidden = true;
    core.hidden = false;
    art.classList.remove('playing');
    status.textContent = '';
    opener.focus({ preventScroll: true });
  }

  const isKey = (e) => e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'ArrowUp' || e.code === 'Enter' || side(e);
  const side = (e) => ({ ArrowLeft: -1, ArrowRight: 1 })[e.code] || 0;
  const sideOf = (e) => (e.offsetX < canvas.clientWidth * 0.54 ? -1 : 1);
  core.addEventListener('click', open);
  play.addEventListener('click', open);
  close.addEventListener('click', shut);
  another.addEventListener('click', () => choose(pick + 1));
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId);
    press();
    turn = sideOf(e);
  });
  canvas.addEventListener('pointermove', (e) => { if (held && turn && e.buttons) turn = sideOf(e); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, release);
  canvas.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('keydown', (e) => {
    if (!isKey(e)) return;
    e.preventDefault();
    if (e.repeat) return;
    press();
    turn = side(e);
  });
  canvas.addEventListener('keyup', (e) => { if (isKey(e) && (!side(e) || side(e) === turn)) release(); });
  game.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  new ResizeObserver(() => { if (!game.hidden) resize(); }).observe(canvas);
})();
