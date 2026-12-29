// Os & Flèches — moteur d'une partie (canvas 2D).
// Modes : 'bot' (1 contre le zombie : +1 touché, −1 si la flèche frappe le mur), 'waves' (vagues de zombies de plus
// en plus forts, comme la défense du royaume), 'duel' (2 squelettes sur le même téléphone, 5 vies chacun).
import { W, H, setH, SKINS, THEMES, ZTYPES, PICKUPS, drawSkeleton, drawZombie, drawProjectile, drawPickup, drawBoard, makeAmbient } from './art.js';
import { sfx, startMusic } from './sound.js';

const Z_FEET = 160, LIVES = 5;
const WEAPONS = {
  arc: { cd: 0.42, speed: 540, n: 1 },
  triple: { cd: 0.5, speed: 520, n: 3 },
  bolt: { cd: 0.26, speed: 900, n: 1 },
  sword: { cd: 0.55, speed: 430, n: 1, dmg: 2 },
  fire: { cd: 0.45, speed: 560, n: 1, boom: 46 },
};
const ZSPEC = { basic: { sp: 60, cd: 2.2 }, helmet: { sp: 52, cd: 2.2 }, fast: { sp: 135, cd: 1.7 }, brute: { sp: 42, cd: 2.6, n: 2 }, necro: { sp: 55, cd: 1.9, n: 3 } };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Match {
  constructor({ canvas, mode = 'bot', theme = 0, skins = ['skel', 'skel'], onEnd, onHud }) {
    this.cv = canvas; this.c = canvas.getContext('2d'); this.mode = mode; this.onEnd = onEnd; this.onHud = onHud;
    this.theme = theme; this.skins = skins;
    this.t = 0; this.score = 0; this.hits = 0; this.kills = 0; this.wave = 0; this.over = false; this.paused = false;
    this.proj = []; this.zombies = []; this.pickups = []; this.parts = []; this.texts = []; this.wallFlash = 0; this.shake = 0; this.banner = null;
    this.resize();
    this.players = [this.mkPlayer(0)];
    if (mode === 'duel') this.players.push(this.mkPlayer(1));
    if (mode === 'bot') this.zombies.push(this.mkZombie('basic', W / 2, 1e9));
    if (mode === 'waves') this.nextWave(); else this.setTheme(theme);
    this.pickT = rnd(6, 9);
    this.keys = {}; this._bind();
    startMusic(mode === 'waves' ? 'game' : mode === 'duel' ? 'game' : 'game');
    this.last = performance.now(); this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  mkPlayer(i) { return { i, x: W / 2, tx: W / 2, vx: 0, side: i === 0 ? 1 : -1, lives: LIVES, cd: 0, firing: false, weapon: null, wUntil: 0, shield: 0, hurt: 0, draw: 0, skin: this.skins[i] || 'skel', score: 0 }; }
  feet(p) { return p.side > 0 ? H - 60 : 60; }
  mkZombie(type, x, hp) { const T = ZTYPES[type]; return { type, x, tx: x, hp: hp ?? T.hp, max: hp ?? T.hp, cd: rnd(1.2, 2), throw: 0, hurt: 0, walk: 0, wait: 0 }; }
  setTheme(k) {
    this.theme = ((k % THEMES.length) + THEMES.length) % THEMES.length;
    this.bg = null; this.ambient = makeAmbient(THEMES[this.theme].id);
  }
  get diff() { return this.mode === 'bot' ? Math.min(2.4, 1 + this.score * 0.035) : Math.min(2.6, 1 + (this.wave - 1) * 0.07); }

  // ---------- vagues ----------
  nextWave() {
    this.wave++;
    const w = this.wave;
    if (w > 1 && (w - 1) % 5 === 0) this.setTheme(Math.floor((w - 1) / 5)); else if (w === 1) this.setTheme(0);
    const list = [];
    if (w % 5 === 0) { list.push('necro'); if (w >= 10) list.push('fast'); }
    else {
      const n = Math.min(3, 1 + Math.floor((w - 1) / 3));
      const pool = w < 2 ? ['basic'] : w < 4 ? ['basic', 'helmet'] : w < 7 ? ['basic', 'helmet', 'fast'] : ['helmet', 'fast', 'brute', 'basic'];
      for (let k = 0; k < n; k++) list.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    const bonus = Math.floor((w - 1) / 5); // les zombies encaissent plus au fil des mondes
    this.zombies = list.map((ty, k) => this.mkZombie(ty, (W / (list.length + 1)) * (k + 1), ZTYPES[ty].hp + bonus * (ty === 'necro' ? 4 : 1)));
    this.banner = { title: w % 5 === 0 ? `Vague ${w} · BOSS` : `Vague ${w}`, sub: w % 5 === 0 ? 'Le Nécromancien arrive !' : list.map((x) => ZTYPES[x].name).join(' · '), t: 2.2 };
    sfx.wave();
    if (w % 5 === 0) startMusic('boss'); else if (w % 5 === 1 && w > 1) startMusic('game');
    this.hud();
  }

  // ---------- commandes ----------
  _bind() {
    const pt = (e) => { const r = this.cv.getBoundingClientRect(); return [((e.clientX - r.left) * this.dpr - this.ox) / this.s, ((e.clientY - r.top) * this.dpr - this.oy) / this.s]; };
    const who = (y) => (this.mode === 'duel' && y < H / 2 ? this.players[1] : this.players[0]);
    this.ptr = new Map();
    this.on = [
      ['pointerdown', (e) => { const [x, y] = pt(e); const p = who(y); this.ptr.set(e.pointerId, p); p.tx = clamp(x, 18, W - 18); this.cv.setPointerCapture?.(e.pointerId); }],
      ['pointermove', (e) => { const p = this.ptr.get(e.pointerId); if (!p) return; const [x] = pt(e); p.tx = clamp(x, 18, W - 18); }],
      ['pointerup', (e) => this.ptr.delete(e.pointerId)], ['pointercancel', (e) => this.ptr.delete(e.pointerId)],
    ];
    for (const [ev, f] of this.on) this.cv.addEventListener(ev, f);
    this.cv.style.touchAction = 'none';
    this.kd = (e) => { this.keys[e.key.toLowerCase()] = true; if ([' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(e.key.toLowerCase())) e.preventDefault(); };
    this.ku = (e) => { this.keys[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', this.kd); window.addEventListener('keyup', this.ku);
    this.rs = () => this.resize(); window.addEventListener('resize', this.rs);
  }
  setFiring(i, on) { const p = this.players[i]; if (p) p.firing = on; }
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.max(1, this.cv.clientWidth * dpr), ch = Math.max(1, this.cv.clientHeight * dpr);
    this.cv.width = cw; this.cv.height = ch; this.dpr = dpr;
    // le plateau prend toute la largeur ; sa hauteur s'adapte à l'écran (entre 560 et 760 unités)
    let s = cw / W, h = ch / s;
    if (h < 560) { h = 560; s = ch / h; } if (h > 760) h = 760;
    setH(h); this.s = s; this.ox = (cw - W * s) / 2; this.oy = (ch - H * s) / 2;
    this.bg = null;
    if (this.players) for (const p of this.players) p.x = clamp(p.x, 18, W - 18);
  }

  // ---------- tirs ----------
  shoot(p) {
    const wk = p.weapon && this.t < p.wUntil ? p.weapon : 'arc', Wp = WEAPONS[wk];
    p.cd = Wp.cd; p.draw = 1;
    const sk = SKINS.find((s) => s.id === p.skin) || SKINS[0];
    const kind = wk === 'arc' || wk === 'triple' ? sk.proj : wk;
    const y = this.feet(p) - 100 * p.side, angs = Wp.n === 3 ? [-0.2, 0, 0.2] : [0];
    for (const a of angs) {
      const ang = -Math.PI / 2 * p.side + a;
      this.proj.push({ owner: p.i, x: p.x, y, vx: Math.cos(ang) * Wp.speed, vy: Math.sin(ang) * Wp.speed, kind, t: 0, dmg: Wp.dmg || 1, boom: Wp.boom || 0, spin: wk === 'sword', blue: p.skin === 'knight' });
    }
    if (kind === 'magic') sfx.magic(); else sfx.shoot();
  }
  zThrow(z) {
    const T = ZTYPES[z.type], spec = ZSPEC[z.type], d = this.diff;
    const tgt = this.players[0], sc = T.scale;
    const x0 = z.x + 14 * sc, y0 = Z_FEET - 80 * sc, n = spec.n || 1;
    const base = Math.atan2(this.feet(tgt) - 40 - y0, tgt.x - x0);
    for (let k = 0; k < n; k++) {
      const a = base + (n > 1 ? (k - (n - 1) / 2) * 0.28 : 0) + rnd(-0.18, 0.18), sp = (165 + d * 32) * (z.type === 'fast' ? 1.15 : 1);
      this.proj.push({ owner: 'z', x: x0, y: y0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, kind: z.type === 'necro' ? 'zorb' : 'zsword', t: 0, homing: 0.35 + (d - 1) * 0.3, target: tgt });
    }
    sfx.throw();
  }

  // ---------- boucle ----------
  loop(now) {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.033, (now - this.last) / 1000); this.last = now;
    if (!this.paused && !this.over) this.update(dt);
    this.render();
  }
  update(dt) {
    this.t += dt;
    const K = this.keys;
    // déplacements
    this.players.forEach((p, i) => {
      if (i === 0) { if (K.arrowleft || (this.mode !== 'duel' && K.q) || (this.mode !== 'duel' && K.a)) p.tx = p.x - 40; if (K.arrowright || (this.mode !== 'duel' && K.d)) p.tx = p.x + 40; }
      if (i === 1) { if (K.a || K.q) p.tx = p.x + 40; if (K.d) p.tx = p.x - 40; }
      p.tx = clamp(p.tx, 18, W - 18);
      const dx = p.tx - p.x, sp = 300;
      p.vx = clamp(dx * 9, -sp, sp); p.x += p.vx * dt;
      p.cd -= dt; p.draw = Math.max(0, p.draw - dt * 5); p.hurt = Math.max(0, p.hurt - dt);
      const fire = p.firing || (i === 0 && (K[' '] || K.arrowup || (this.mode !== 'duel' && K.z) || (this.mode !== 'duel' && K.w))) || (i === 1 && (K.s || K.w || K.z));
      if (fire && p.cd <= 0) this.shoot(p);
      if (p.weapon && this.t >= p.wUntil) { p.weapon = null; this.hud(); }
    });
    // bannière de vague : les zombies attendent
    if (this.banner) { this.banner.t -= dt; if (this.banner.t <= 0) this.banner = null; }
    // zombies
    const d = this.diff;
    for (const z of this.zombies) {
      const spec = ZSPEC[z.type];
      z.hurt = Math.max(0, z.hurt - dt * 3);
      if (z.wait > 0) z.wait -= dt;
      else if (Math.abs(z.tx - z.x) < 4) { z.tx = rnd(30, W - 30); z.wait = Math.random() < 0.3 ? rnd(0.2, 0.8) : 0; }
      const sp = spec.sp * (0.8 + d * 0.3), dx = z.tx - z.x;
      const mv = z.wait > 0 ? 0 : clamp(dx, -sp * dt, sp * dt); z.x += mv; z.walk = mv / (sp * dt || 1);
      if (this.banner) continue;
      z.cd -= dt;
      z.throw = z.cd < 0.4 ? 1 - Math.max(0, z.cd) / 0.4 : Math.max(0, z.throw - dt * 4);
      if (z.cd <= 0) { this.zThrow(z); z.cd = spec.cd / Math.sqrt(d) * rnd(0.8, 1.25); }
    }
    // projectiles
    for (const q of this.proj) {
      q.t += dt;
      if (q.homing && q.target && q.y < this.feet(q.target) - 120) { // l'épée s'oriente un peu vers toi, sans trop
        const cur = Math.atan2(q.vy, q.vx), want = Math.atan2(this.feet(q.target) - 40 - q.y, q.target.x - q.x);
        let df = want - cur; while (df > Math.PI) df -= 2 * Math.PI; while (df < -Math.PI) df += 2 * Math.PI;
        const a = cur + clamp(df, -q.homing * dt, q.homing * dt), sp = Math.hypot(q.vx, q.vy);
        q.vx = Math.cos(a) * sp; q.vy = Math.sin(a) * sp;
      }
      q.x += q.vx * dt; q.y += q.vy * dt;
      if (q.kind === 'fire' && Math.random() < 0.6) this.parts.push({ x: q.x, y: q.y + 8, vx: rnd(-20, 20), vy: rnd(10, 40), life: 0.35, max: 0.35, col: '#ffa23a', r: 2.2 });
    }
    this.collide();
    this.proj = this.proj.filter((q) => !q.gone && q.x > -40 && q.x < W + 40 && q.y > -40 && q.y < H + 40);
    // bonus
    this.pickT -= dt;
    if (this.pickT <= 0) {
      this.pickT = rnd(8, 13);
      const ks = Object.keys(PICKUPS).filter((k) => k !== 'heart' || this.players.some((p) => p.lives < LIVES));
      const dir = this.mode === 'duel' ? (Math.random() < 0.5 ? 1 : -1) : 1;
      this.pickups.push({ kind: ks[Math.floor(Math.random() * ks.length)], x: rnd(40, W - 40), y: H / 2, vy: 48 * dir });
    }
    for (const k of this.pickups) {
      k.y += k.vy * dt;
      for (const p of this.players) { const fy = this.feet(p) - 40 * p.side; if (Math.abs(k.x - p.x) < 28 && Math.abs(k.y - fy) < 42) { this.collect(p, k); k.gone = true; } }
      if (k.y > H + 30 || k.y < -30) k.gone = true;
    }
    this.pickups = this.pickups.filter((k) => !k.gone);
    // effets
    for (const q of this.parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.g || 0) * dt; q.life -= dt; }
    this.parts = this.parts.filter((q) => q.life > 0);
    for (const q of this.texts) { q.y += q.vy * dt; q.life -= dt; }
    this.texts = this.texts.filter((q) => q.life > 0);
    this.wallFlash = Math.max(0, this.wallFlash - dt * 3); this.shake = Math.max(0, this.shake - dt * 30);
    // fin de vague
    if (this.mode === 'waves' && !this.zombies.length && !this.banner && !this.over) {
      if (this.wave % 5 === 0) { for (const p of this.players) p.lives = Math.min(LIVES, p.lives + 1); this.float(W / 2, H / 2, '+1 ❤️', '#ff6b8a'); }
      this.nextWave();
    }
  }
  collect(p, k) {
    sfx.pickup();
    if (k.kind === 'heart') p.lives = Math.min(LIVES, p.lives + 1);
    else if (k.kind === 'shield') p.shield = 1;
    else { p.weapon = k.kind; p.wUntil = this.t + 12; }
    this.float(p.x, this.feet(p) - 120 * p.side, PICKUPS[k.kind].name, PICKUPS[k.kind].color);
    this.hud();
  }
  burst(x, y, col, n = 12, sp = 120) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(sp * 0.3, sp); this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, life: rnd(0.4, 0.8), max: 0.8, col, r: rnd(1.5, 3.2) }); } }
  float(x, y, text, color) { this.texts.push({ x, y, text, color, life: 1.1, vy: -40 }); }
  zBox(z) { const s = ZTYPES[z.type].scale; return { x0: z.x - 19 * s, x1: z.x + 19 * s, y0: Z_FEET - 92 * s, y1: Z_FEET }; }
  pBox(p) { const f = this.feet(p); return p.side > 0 ? { x0: p.x - 14, x1: p.x + 14, y0: f - 88, y1: f } : { x0: p.x - 14, x1: p.x + 14, y0: f, y1: f + 88 }; }
  collide() {
    const inside = (q, b, m = 0) => q.x > b.x0 - m && q.x < b.x1 + m && q.y > b.y0 - m && q.y < b.y1 + m;
    for (const q of this.proj) {
      if (q.gone) continue;
      if (q.owner === 'z') {
        // flèche du joueur contre épée : les deux tombent
        for (const r of this.proj) if (!r.gone && r.owner !== 'z' && Math.hypot(r.x - q.x, r.y - q.y) < 13) { r.gone = q.gone = true; this.burst(q.x, q.y, '#d9dee6', 8, 90); sfx.wall(); break; }
        if (q.gone) continue;
        const p = this.players[0];
        if (p.hurt <= 0 && inside(q, this.pBox(p), -2)) { q.gone = true; this.damage(p); }
        continue;
      }
      // projectile d'un joueur
      if (this.mode === 'duel') {
        const foe = this.players[1 - q.owner];
        if (foe.hurt <= 0 && inside(q, this.pBox(foe), q.spin ? 6 : 0)) { q.gone = true; this.damage(foe, this.players[q.owner]); }
        continue;
      }
      for (const z of this.zombies) {
        if (z.hp <= 0 || !inside(q, this.zBox(z), q.spin ? 6 : 0)) continue;
        q.gone = true; this.hitZombie(z, q.dmg, q);
        if (q.boom) { this.burst(q.x, q.y, '#ff8a2a', 22, 180); for (const o of this.zombies) if (o !== z && o.hp > 0 && Math.abs(o.x - q.x) < q.boom + 20) this.hitZombie(o, 1, q); }
        break;
      }
      if (!q.gone && q.y < 64) { // la flèche frappe le mur derrière le zombie : −1
        q.gone = true; this.wallFlash = 1; this.burst(q.x, 66, '#bbb', 8, 80); sfx.wall();
        if (q.boom) this.burst(q.x, 66, '#ff8a2a', 16, 140);
        this.score = Math.max(0, this.score - 1); this.float(q.x, 90, '−1', '#ff5a5a'); this.hud();
      }
    }
    this.zombies = this.zombies.filter((z) => z.hp > 0);
  }
  hitZombie(z, dmg, q) {
    z.hurt = 1; this.hits++; this.score += 1; this.float(z.x, Z_FEET - 110, '+1', '#7dff8a'); this.burst(q.x, q.y, '#6fbf4a', 10, 120);
    if (this.mode === 'waves') {
      z.hp -= dmg;
      if (z.hp <= 0) {
        this.kills++; this.score += z.type === 'necro' ? 10 : 3; this.float(z.x, Z_FEET - 135, z.type === 'necro' ? '+10 BOSS !' : '+3', '#ffd34a');
        this.burst(z.x, Z_FEET - 40, '#6fbf4a', 30, 200); this.burst(z.x, Z_FEET - 40, '#e9e2c6', 12, 160); sfx.kill(); this.shake = 6;
        if (Math.random() < 0.35 || z.type === 'necro') { const ks = Object.keys(PICKUPS); this.pickups.push({ kind: ks[Math.floor(Math.random() * ks.length)], x: z.x, y: Z_FEET + 20, vy: 70 }); }
      } else sfx.hit();
    } else sfx.hit();
    this.hud();
  }
  damage(p, by) {
    if (p.shield) { p.shield = 0; this.burst(p.x, this.feet(p) - 50 * p.side, '#7fd6ff', 16, 140); sfx.pickup(); this.hud(); return; }
    p.lives--; p.hurt = 1.3; this.shake = 8; sfx.hurt();
    this.burst(p.x, this.feet(p) - 50 * p.side, '#ece6d2', 16, 160);
    if (by) { by.score++; this.float(p.x, this.feet(p) - 120 * p.side, '−1 ❤️', '#ff5a5a'); }
    navigator.vibrate?.(60);
    this.hud();
    if (p.lives <= 0) this.end(p);
  }
  end(loser) {
    if (this.over) return; this.over = true;
    this.burst(loser.x, this.feet(loser) - 50 * loser.side, '#ece6d2', 40, 220);
    setTimeout(() => { if (this.mode === 'duel') sfx.win(); else sfx.over(); this.onEnd?.({ mode: this.mode, score: this.score, hits: this.hits, kills: this.kills, wave: this.wave, winner: this.mode === 'duel' ? 1 - loser.i : null }); }, 900);
  }
  hud() { this.onHud?.(this.players.map((p) => ({ lives: p.lives, weapon: p.weapon, left: p.weapon ? Math.max(0, p.wUntil - this.t) : 0, shield: p.shield })), { score: this.score, wave: this.wave, theme: THEMES[this.theme] }); }

  // ---------- dessin ----------
  render() {
    const c = this.c, cv = this.cv, T = THEMES[this.theme].id;
    if (!this.bg || this.bgTheme !== T) {
      const off = document.createElement('canvas'); off.width = Math.ceil(W * this.s); off.height = Math.ceil(H * this.s);
      const o = off.getContext('2d'); o.scale(this.s, this.s); drawBoard(o, T, this.mode === 'duel'); this.bg = off; this.bgTheme = T;
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = '#05050a'; c.fillRect(0, 0, cv.width, cv.height);
    const sh = this.shake ? [rnd(-1, 1) * this.shake, rnd(-1, 1) * this.shake] : [0, 0];
    c.drawImage(this.bg, this.ox + sh[0], this.oy + sh[1]);
    c.setTransform(this.s, 0, 0, this.s, this.ox + sh[0], this.oy + sh[1]);
    c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
    this.ambient?.(c, this.t);
    if (this.wallFlash > 0) { c.fillStyle = `rgba(255,40,40,${this.wallFlash * 0.45})`; c.fillRect(0, 0, W, 70); }
    // zone de tir du joueur (repère discret)
    for (const k of this.pickups) drawPickup(c, k, this.t);
    for (const z of this.zombies) {
      c.save(); c.translate(z.x, Z_FEET); drawZombie(c, { type: z.type, t: this.t + z.x * 0.01, walk: z.walk, throw: z.throw, hurt: z.hurt }); c.restore();
      if (this.mode === 'waves' && z.max > 1) { const s = ZTYPES[z.type].scale, y = Z_FEET - 104 * s - 14, w = 34; c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(z.x - w / 2 - 1, y - 1, w + 2, 6); c.fillStyle = z.type === 'necro' ? '#c78bff' : '#7dff8a'; c.fillRect(z.x - w / 2, y, (w * Math.max(0, z.hp)) / z.max, 4); }
    }
    for (const p of this.players) {
      c.save(); c.translate(p.x, this.feet(p)); if (p.side < 0) c.rotate(Math.PI);
      drawSkeleton(c, { skin: p.skin, t: this.t + p.i * 0.7, walk: p.vx / 300, draw: p.draw, hurt: p.hurt, shield: p.shield, arrow: p.cd < 0.15 });
      c.restore();
    }
    for (const q of this.proj) {
      if (q.kind === 'zorb') { c.save(); c.shadowColor = '#c78bff'; c.shadowBlur = 14; c.fillStyle = '#b45cff'; c.beginPath(); c.arc(q.x, q.y, 6 + Math.sin(q.t * 20), 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(q.x, q.y, 2.4, 0, 7); c.fill(); c.restore(); continue; }
      drawProjectile(c, { ...q, ang: Math.atan2(q.vy, q.vx), t: q.t });
    }
    for (const q of this.parts) { c.globalAlpha = Math.max(0, q.life / q.max); c.fillStyle = q.col; c.fillRect(q.x - q.r / 2, q.y - q.r / 2, q.r, q.r); }
    c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const q of this.texts) { c.globalAlpha = Math.min(1, q.life * 2); c.font = '900 18px system-ui, sans-serif'; c.lineWidth = 4; c.strokeStyle = 'rgba(0,0,0,0.7)'; c.strokeText(q.text, q.x, q.y); c.fillStyle = q.color; c.fillText(q.text, q.x, q.y); }
    c.globalAlpha = 1;
    // score dans le mur (modes contre zombies)
    if (this.mode !== 'duel') {
      c.font = '900 30px system-ui, sans-serif'; c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,0.75)'; c.strokeText(String(this.score), W / 2, 34); c.fillStyle = '#ffe27a'; c.fillText(String(this.score), W / 2, 34);
      if (this.mode === 'waves') { c.font = '800 11px system-ui, sans-serif'; c.strokeText(`VAGUE ${this.wave}`, W / 2, 56); c.fillStyle = '#fff'; c.fillText(`VAGUE ${this.wave}`, W / 2, 56); }
    }
    // vies
    for (const p of this.players) {
      c.save(); if (p.side < 0) { c.translate(W, H); c.rotate(Math.PI); }
      c.font = '15px system-ui, "Apple Color Emoji", "Segoe UI Emoji"'; c.textAlign = 'left';
      for (let k = 0; k < LIVES; k++) { c.globalAlpha = k < p.lives ? 1 : 0.22; c.fillText('❤️', 10 + k * 19, H - 22); }
      c.globalAlpha = 1;
      if (p.weapon) { c.font = '800 11px system-ui, sans-serif'; c.fillStyle = '#fff'; c.fillText(`${PICKUPS[p.weapon].icon} ${PICKUPS[p.weapon].name} ${Math.ceil(Math.max(0, p.wUntil - this.t))} s`, 10, H - 44); }
      if (this.mode === 'duel') { c.font = '900 13px system-ui, sans-serif'; c.fillStyle = p.i === 0 ? '#7fd6ff' : '#ffb04a'; c.textAlign = 'right'; c.fillText(`Joueur ${p.i + 1}`, W - 84, H - 22); }
      c.restore();
    }
    if (this.banner) {
      const a = Math.min(1, this.banner.t * 2, (2.2 - this.banner.t) * 4);
      c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, H / 2 - 46, W, 92);
      c.font = '900 34px system-ui, sans-serif'; c.lineWidth = 6; c.strokeStyle = '#000'; c.strokeText(this.banner.title, W / 2, H / 2 - 12); c.fillStyle = '#ffe27a'; c.fillText(this.banner.title, W / 2, H / 2 - 12);
      c.font = '700 13px system-ui, sans-serif'; c.fillStyle = '#fff'; c.fillText(this.banner.sub, W / 2, H / 2 + 22); c.globalAlpha = 1;
    }
    c.restore();
  }
  stop() {
    this.dead = true; cancelAnimationFrame(this.raf);
    for (const [ev, f] of this.on || []) this.cv.removeEventListener(ev, f);
    window.removeEventListener('keydown', this.kd); window.removeEventListener('keyup', this.ku); window.removeEventListener('resize', this.rs);
  }
}
