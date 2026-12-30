// Os & Flèches — moteur d'une partie (canvas 2D), plateau HORIZONTAL : zombie à gauche, squelette à droite.
// Modes : 'bot' (1 v Bot : +1 touché, −1 si la flèche frappe le mur derrière le zombie), 'waves' (vagues de zombies
// de plus en plus forts), 'duel' (2 v 2 : deux squelettes face à face sur le même téléphone, 5 vies chacun).
// Compétences : dès 10 points, les compétences équipées apparaissent avec un compte à rebours de 15 s ;
// à 0 on touche le bouton, elle s'active, et le compte à rebours repart.
import { SKINS, THEMES, ZTYPES, PICKUPS, drawSkeleton, drawZombie, drawProjectile, drawPickup, drawBoardH, makeAmbientH } from './art.js';
import { sfx, startMusic } from './sound.js';

export const BH = 360;
export const SK_UNLOCK = 10, SK_CD = 15;
export const SKILLS = [
  { id: 'rafale', name: 'Rafale', icon: '⚡', price: 0, desc: 'Tir 3 fois plus rapide pendant 6 secondes.' },
  { id: 'pluie', name: 'Pluie de flèches', icon: '🌧️', price: 40, desc: 'Une volée de 9 flèches part sur toute la hauteur du plateau.' },
  { id: 'bouclier', name: "Bouclier d'os", icon: '🛡️', price: 50, desc: 'Invincible pendant 5 secondes.' },
  { id: 'gel', name: 'Gel', icon: '❄️', price: 60, desc: "Gèle l'adversaire 4 secondes : il ne bouge plus et ne tire plus." },
  { id: 'ralenti', name: 'Ralenti', icon: '⏳', price: 70, desc: 'Les tirs adverses vont 2 fois moins vite pendant 6 secondes.' },
  { id: 'soin', name: 'Soin', icon: '💚', price: 80, desc: 'Rend 1 vie.' },
  { id: 'geante', name: 'Flèche géante', icon: '🏹', price: 100, desc: 'Une énorme flèche qui traverse tout et frappe 3 fois plus fort.' },
  { id: 'clone', name: 'Double fantôme', icon: '👻', price: 150, desc: 'Un squelette fantôme tire avec toi pendant 8 secondes.' },
];
const LIVES = 5, WALL = 44, ZX = 80, YMIN = 112, YMAX = BH - 10, EDGE = 110;
const WEAPONS = {
  arc: { cd: 0.42, speed: 560, n: 1 },
  triple: { cd: 0.5, speed: 540, n: 3 },
  bolt: { cd: 0.26, speed: 920, n: 1 },
  sword: { cd: 0.55, speed: 450, n: 1, dmg: 2 },
  fire: { cd: 0.45, speed: 580, n: 1, boom: 46 },
};
const ZSPEC = { basic: { sp: 60, cd: 2.2 }, helmet: { sp: 52, cd: 2.2 }, fast: { sp: 135, cd: 1.7 }, brute: { sp: 42, cd: 2.6, n: 2 }, necro: { sp: 55, cd: 1.9, n: 3 } };
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Match {
  constructor({ canvas, mode = 'bot', theme = 0, skins = ['skel', 'skel'], skills = ['rafale'], mapPoint, onEnd }) {
    this.cv = canvas; this.c = canvas.getContext('2d'); this.mode = mode; this.onEnd = onEnd; this.mapPoint = mapPoint;
    this.theme = theme; this.skins = skins; this.skillIds = skills.slice(0, 3);
    this.t = 0; this.score = 0; this.hits = 0; this.kills = 0; this.wave = 0; this.over = false; this.paused = false;
    this.proj = []; this.zombies = []; this.pickups = []; this.parts = []; this.texts = []; this.wallFlash = 0; this.shake = 0; this.banner = null;
    this.BW = 760;
    this.players = [this.mkPlayer(0)];
    if (mode === 'duel') this.players.push(this.mkPlayer(1));
    this.resize();
    if (mode === 'bot') this.zombies.push(this.mkZombie('basic', BH / 2 + 60, 1e9));
    if (mode === 'waves') this.nextWave(); else this.setTheme(theme);
    this.pickT = rnd(6, 9);
    this.keys = {}; this._bind();
    startMusic('game');
    this.last = performance.now(); this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  mkPlayer(i) {
    return { i, x: 0, y: BH / 2 + 60, ty: BH / 2 + 60, vy: 0, side: i === 0 ? -1 : 1, lives: LIVES, cd: 0, firing: false, weapon: null, wUntil: 0, shield: 0, hurt: 0, draw: 0,
      skin: this.skins[i] || 'skel', pts: 0, unlocked: false, skills: this.skillIds.map((id) => ({ id, cd: SK_CD })), fx: { rapid: 0, inv: 0, slow: 0, clone: 0, frozen: 0 } };
  }
  px(p) { return p.side < 0 ? this.BW - EDGE : EDGE; }
  mkZombie(type, y, hp) { const T = ZTYPES[type]; return { type, y, ty: y, hp: hp ?? T.hp, max: hp ?? T.hp, cd: rnd(1.2, 2), throw: 0, hurt: 0, walk: 0, wait: 0, frozen: 0 }; }
  setTheme(k) { this.theme = ((k % THEMES.length) + THEMES.length) % THEMES.length; this.bg = null; this.ambient = null; }
  get diff() { return this.mode === 'bot' ? Math.min(2.4, 1 + this.score * 0.035) : Math.min(2.6, 1 + (this.wave - 1) * 0.07); }
  pts(p) { return this.mode === 'duel' ? Math.floor(p.pts) : this.score; }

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
    const bonus = Math.floor((w - 1) / 5);
    this.zombies = list.map((ty, k) => this.mkZombie(ty, YMIN + ((YMAX - YMIN) / (list.length + 1)) * (k + 1), ZTYPES[ty].hp + bonus * (ty === 'necro' ? 4 : 1)));
    this.banner = { title: w % 5 === 0 ? `Vague ${w} · BOSS` : `Vague ${w}`, sub: w % 5 === 0 ? 'Le Nécromancien arrive !' : list.map((x) => ZTYPES[x].name).join(' · '), t: 2.2 };
    sfx.wave();
    if (w % 5 === 0) startMusic('boss'); else if (w % 5 === 1 && w > 1) startMusic('game');
  }

  // ---------- commandes ----------
  _bind() {
    const pt = (e) => { const [lx, ly] = this.mapPoint ? this.mapPoint(e) : [e.offsetX, e.offsetY]; return [(lx * this.dpr - this.ox) / this.s, (ly * this.dpr - this.oy) / this.s]; };
    const who = (x) => (this.mode === 'duel' && x < this.BW / 2 ? this.players[1] : this.players[0]);
    const aimY = (y) => clamp(y + 48, YMIN, YMAX); // le doigt tient le squelette par le milieu du corps
    this.ptr = new Map();
    this.on = [
      ['pointerdown', (e) => { const [x, y] = pt(e); const p = who(x); this.ptr.set(e.pointerId, p); p.ty = aimY(y); this.cv.setPointerCapture?.(e.pointerId); }],
      ['pointermove', (e) => { const p = this.ptr.get(e.pointerId); if (!p) return; const [, y] = pt(e); p.ty = aimY(y); }],
      ['pointerup', (e) => this.ptr.delete(e.pointerId)], ['pointercancel', (e) => this.ptr.delete(e.pointerId)],
    ];
    for (const [ev, f] of this.on) this.cv.addEventListener(ev, f);
    this.cv.style.touchAction = 'none';
    this.kd = (e) => {
      const k = e.key.toLowerCase(); this.keys[k] = true;
      if ([' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) e.preventDefault();
      const n = '123'.indexOf(k); if (n >= 0) this.useSkill(0, n);
      const m = '789'.indexOf(k); if (m >= 0 && this.mode === 'duel') this.useSkill(1, m);
    };
    this.ku = (e) => { this.keys[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', this.kd); window.addEventListener('keyup', this.ku);
  }
  setFiring(i, on) { const p = this.players[i]; if (p) p.firing = on; }
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.max(1, this.cv.clientWidth * dpr), ch = Math.max(1, this.cv.clientHeight * dpr);
    this.cv.width = cw; this.cv.height = ch; this.dpr = dpr;
    // la hauteur du plateau est fixe (360) ; sa largeur s'adapte à l'écran (entre 560 et 1000 unités)
    let s = ch / BH, bw = cw / s;
    if (bw < 560) { bw = 560; s = cw / bw; } if (bw > 1000) bw = 1000;
    this.BW = Math.round(bw); this.s = s; this.ox = (cw - this.BW * s) / 2; this.oy = (ch - BH * s) / 2;
    this.bg = null; this.ambient = null;
    for (const p of this.players) p.x = this.px(p);
  }

  // ---------- compétences ----------
  skillView(i) {
    const p = this.players[i]; if (!p) return null;
    return { unlocked: p.unlocked, pts: this.pts(p), list: p.skills.map((s) => ({ id: s.id, cd: s.cd, ready: p.unlocked && s.cd <= 0 })),
      active: { rafale: p.fx.rapid - this.t, bouclier: p.fx.inv - this.t, ralenti: p.fx.slow - this.t, clone: p.fx.clone - this.t } };
  }
  useSkill(i, k) {
    const p = this.players[i], s = p?.skills[k];
    if (!s || !p.unlocked || s.cd > 0 || this.over || this.paused || p.lives <= 0) return false;
    s.cd = SK_CD;
    const foe = this.mode === 'duel' ? this.players[1 - i] : null, t = this.t, by = p.y - 64;
    const S = SKILLS.find((x) => x.id === s.id);
    this.float(p.x - p.side * -10, p.y - 125, `${S.icon} ${S.name}`, '#ffe27a'); sfx.magic(); navigator.vibrate?.(30);
    if (s.id === 'rafale') p.fx.rapid = t + 6;
    if (s.id === 'bouclier') p.fx.inv = t + 5;
    if (s.id === 'ralenti') p.fx.slow = t + 6;
    if (s.id === 'clone') p.fx.clone = t + 8;
    if (s.id === 'soin') { p.lives = Math.min(LIVES, p.lives + 1); this.burst(p.x, p.y - 50, '#5dff8a', 20, 140); }
    if (s.id === 'gel') { if (foe) foe.fx.frozen = t + 4; else for (const z of this.zombies) z.frozen = 4; this.burst(foe ? foe.x : ZX, foe ? foe.y - 50 : BH / 2, '#bfe9ff', 30, 220); }
    if (s.id === 'pluie') for (let k2 = 0; k2 < 9; k2++) {
      const y = 20 + (k2 * (BH - 30)) / 8;
      this.proj.push({ owner: p.i, x: p.x + p.side * 30 - p.side * k2 * 6, y, vx: p.side * 640, vy: 0, kind: SKINS.find((x) => x.id === p.skin)?.proj || 'arrow', t: 0, dmg: 1, skill: true });
    }
    if (s.id === 'geante') this.proj.push({ owner: p.i, x: p.x + p.side * 42, y: by, vx: p.side * 480, vy: 0, kind: SKINS.find((x) => x.id === p.skin)?.proj || 'arrow', t: 0, dmg: 3, giant: true, pierce: true, hit: new Set(), skill: true });
    return true;
  }

  // ---------- tirs ----------
  shoot(p) {
    const wk = p.weapon && this.t < p.wUntil ? p.weapon : 'arc', Wp = WEAPONS[wk];
    p.cd = Wp.cd * (this.t < p.fx.rapid ? 0.33 : 1); p.draw = 1;
    const sk = SKINS.find((s) => s.id === p.skin) || SKINS[0];
    const kind = wk === 'arc' || wk === 'triple' ? sk.proj : wk;
    const origins = [[p.x + p.side * 42, p.y - 64]];
    if (this.t < p.fx.clone) origins.push([p.x + p.side * 30, this.cloneY(p) - 64]);
    for (const [x, y] of origins) for (const a of Wp.n === 3 ? [-0.2, 0, 0.2] : [0]) {
      const ang = (p.side < 0 ? Math.PI : 0) + a * -p.side;
      this.proj.push({ owner: p.i, x, y, vx: Math.cos(ang) * Wp.speed, vy: Math.sin(ang) * Wp.speed, kind, t: 0, dmg: Wp.dmg || 1, boom: Wp.boom || 0, spin: wk === 'sword', blue: p.skin === 'knight' });
    }
    if (kind === 'magic') sfx.magic(); else sfx.shoot();
  }
  cloneY(p) { return p.y > (YMIN + YMAX) / 2 ? p.y - 95 : p.y + 95; }
  zThrow(z) {
    const T = ZTYPES[z.type], spec = ZSPEC[z.type], d = this.diff;
    const tgt = this.players[0], sc = T.scale;
    const x0 = ZX + 16 * sc, y0 = z.y - 82 * sc, n = spec.n || 1;
    const base = Math.atan2(tgt.y - 50 - y0, tgt.x - x0);
    for (let k = 0; k < n; k++) {
      const a = base + (n > 1 ? (k - (n - 1) / 2) * 0.28 : 0) + rnd(-0.18, 0.18), sp = (175 + d * 34) * (z.type === 'fast' ? 1.15 : 1);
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
    this.players.forEach((p, i) => {
      const frozen = this.t < p.fx.frozen;
      if (i === 0) { if (K.arrowup || (this.mode !== 'duel' && (K.z || K.w))) p.ty = p.y - 40; if (K.arrowdown || (this.mode !== 'duel' && K.s)) p.ty = p.y + 40; }
      if (i === 1) { if (K.z || K.w) p.ty = p.y - 40; if (K.s) p.ty = p.y + 40; }
      p.ty = clamp(p.ty, YMIN, YMAX);
      const dy = p.ty - p.y, sp = 300;
      p.vy = frozen ? 0 : clamp(dy * 9, -sp, sp); p.y += p.vy * dt;
      p.cd -= dt; p.draw = Math.max(0, p.draw - dt * 5); p.hurt = Math.max(0, p.hurt - dt);
      const fire = p.firing || (i === 0 && (K[' '] || K.arrowleft || (this.mode !== 'duel' && K.q))) || (i === 1 && (K.d || K.f));
      if (fire && p.cd <= 0 && !frozen) this.shoot(p);
      if (p.weapon && this.t >= p.wUntil) p.weapon = null;
      if (this.mode === 'duel') p.pts += dt; // en 2 v 2 : 1 point par seconde, +3 par touche
      if (!p.unlocked && this.pts(p) >= SK_UNLOCK && p.skills.length) { p.unlocked = true; sfx.pickup(); this.float(p.x, p.y - 140, '✨ Compétences débloquées !', '#ffe27a'); }
      if (p.unlocked) for (const s of p.skills) s.cd = Math.max(0, s.cd - dt);
    });
    if (this.banner) { this.banner.t -= dt; if (this.banner.t <= 0) this.banner = null; }
    // zombies : ils montent et descendent sur leur ligne, à gauche
    const d = this.diff;
    for (const z of this.zombies) {
      const spec = ZSPEC[z.type];
      z.hurt = Math.max(0, z.hurt - dt * 3);
      if (z.frozen > 0) { z.frozen -= dt; z.walk = 0; z.throw = 0; continue; }
      if (z.wait > 0) z.wait -= dt;
      else if (Math.abs(z.ty - z.y) < 4) { z.ty = rnd(YMIN, YMAX); z.wait = Math.random() < 0.3 ? rnd(0.2, 0.8) : 0; }
      const sp = spec.sp * (0.8 + d * 0.3) * 0.8, dy = z.ty - z.y;
      const mv = z.wait > 0 ? 0 : clamp(dy, -sp * dt, sp * dt); z.y += mv; z.walk = mv / (sp * dt || 1);
      if (this.banner) continue;
      z.cd -= dt;
      z.throw = z.cd < 0.4 ? 1 - Math.max(0, z.cd) / 0.4 : Math.max(0, z.throw - dt * 4);
      if (z.cd <= 0) { this.zThrow(z); z.cd = spec.cd / Math.sqrt(d) * rnd(0.8, 1.25); }
    }
    // projectiles
    for (const q of this.proj) {
      q.t += dt;
      const tp = q.owner === 'z' ? this.players[0] : this.mode === 'duel' ? this.players[1 - q.owner] : null;
      const k = tp && this.t < tp.fx.slow ? 0.45 : 1;
      if (q.homing && q.target && Math.abs(q.target.x - q.x) > 130) {
        const cur = Math.atan2(q.vy, q.vx), want = Math.atan2(q.target.y - 50 - q.y, q.target.x - q.x);
        let df = want - cur; while (df > Math.PI) df -= 2 * Math.PI; while (df < -Math.PI) df += 2 * Math.PI;
        const a = cur + clamp(df, -q.homing * dt, q.homing * dt), sp = Math.hypot(q.vx, q.vy);
        q.vx = Math.cos(a) * sp; q.vy = Math.sin(a) * sp;
      }
      q.x += q.vx * dt * k; q.y += q.vy * dt * k;
      if (q.kind === 'fire' && Math.random() < 0.6) this.parts.push({ x: q.x, y: q.y, vx: -q.vx * 0.05 + rnd(-20, 20), vy: rnd(-20, 20), life: 0.35, max: 0.35, col: '#ffa23a', r: 2.2 });
      if (q.giant && Math.random() < 0.7) this.parts.push({ x: q.x - Math.sign(q.vx) * 30, y: q.y + rnd(-6, 6), vx: 0, vy: 0, life: 0.3, max: 0.3, col: '#ffe27a', r: 3 });
    }
    this.collide();
    this.proj = this.proj.filter((q) => !q.gone && q.x > -60 && q.x < this.BW + 60 && q.y > -60 && q.y < BH + 60);
    // bonus : des bulles qui glissent vers le joueur
    this.pickT -= dt;
    if (this.pickT <= 0) {
      this.pickT = rnd(8, 13);
      const ks = Object.keys(PICKUPS).filter((k) => k !== 'heart' || this.players.some((p) => p.lives < LIVES));
      const dir = this.mode === 'duel' ? (Math.random() < 0.5 ? 1 : -1) : 1;
      this.pickups.push({ kind: ks[Math.floor(Math.random() * ks.length)], x: this.BW / 2, y: rnd(60, BH - 40), vx: 52 * dir });
    }
    for (const k of this.pickups) {
      k.x += k.vx * dt;
      for (const p of this.players) if (Math.abs(k.x - p.x) < 30 && Math.abs(k.y - (p.y - 50)) < 52) { this.collect(p, k); k.gone = true; }
      if (k.x > this.BW + 30 || k.x < -30) k.gone = true;
    }
    this.pickups = this.pickups.filter((k) => !k.gone);
    for (const q of this.parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.g || 0) * dt; q.life -= dt; }
    this.parts = this.parts.filter((q) => q.life > 0);
    for (const q of this.texts) { q.y += q.vy * dt; q.life -= dt; }
    this.texts = this.texts.filter((q) => q.life > 0);
    this.wallFlash = Math.max(0, this.wallFlash - dt * 3); this.shake = Math.max(0, this.shake - dt * 30);
    if (this.mode === 'waves' && !this.zombies.length && !this.banner && !this.over) {
      if (this.wave % 5 === 0) { for (const p of this.players) p.lives = Math.min(LIVES, p.lives + 1); this.float(this.BW / 2, BH / 2, '+1 ❤️', '#ff6b8a'); }
      this.nextWave();
    }
  }
  collect(p, k) {
    sfx.pickup();
    if (k.kind === 'heart') p.lives = Math.min(LIVES, p.lives + 1);
    else if (k.kind === 'shield') p.shield = 1;
    else { p.weapon = k.kind; p.wUntil = this.t + 12; }
    this.float(p.x, p.y - 125, PICKUPS[k.kind].name, PICKUPS[k.kind].color);
  }
  burst(x, y, col, n = 12, sp = 120) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(sp * 0.3, sp); this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, life: rnd(0.4, 0.8), max: 0.8, col, r: rnd(1.5, 3.2) }); } }
  float(x, y, text, color) { this.texts.push({ x: clamp(x, 90, this.BW - 90), y: Math.max(24, y), text, color, life: 1.3, vy: -30 }); }
  zBox(z) { const s = ZTYPES[z.type].scale; return { x0: ZX - 20 * s, x1: ZX + 20 * s, y0: z.y - 94 * s, y1: z.y }; }
  pBox(p) { return { x0: p.x - 17, x1: p.x + 17, y0: p.y - 100, y1: p.y }; }
  collide() {
    const inside = (q, b, m = 0) => q.x > b.x0 - m && q.x < b.x1 + m && q.y > b.y0 - m && q.y < b.y1 + m;
    for (const q of this.proj) {
      if (q.gone) continue;
      if (q.owner === 'z') {
        for (const r of this.proj) if (!r.gone && r.owner !== 'z' && Math.hypot(r.x - q.x, r.y - q.y) < (r.giant ? 30 : 13)) { q.gone = true; if (!r.pierce) r.gone = true; this.burst(q.x, q.y, '#d9dee6', 8, 90); sfx.wall(); break; }
        if (q.gone) continue;
        const p = this.players[0];
        if (p.hurt <= 0 && inside(q, this.pBox(p), -2)) { q.gone = true; this.damage(p); }
        continue;
      }
      const m = q.giant ? 16 : q.spin ? 6 : 0;
      if (this.mode === 'duel') {
        const foe = this.players[1 - q.owner];
        if (foe.hurt <= 0 && inside(q, this.pBox(foe), m)) { if (!q.pierce) q.gone = true; this.damage(foe, this.players[q.owner]); }
        continue;
      }
      for (const z of this.zombies) {
        if (z.hp <= 0 || !inside(q, this.zBox(z), m)) continue;
        if (q.pierce) { if (q.hit.has(z)) continue; q.hit.add(z); } else q.gone = true;
        this.hitZombie(z, q.dmg, q);
        if (q.boom) { this.burst(q.x, q.y, '#ff8a2a', 22, 180); for (const o of this.zombies) if (o !== z && o.hp > 0 && Math.abs(o.y - q.y) < q.boom + 40) this.hitZombie(o, 1, q); }
        if (!q.pierce) break;
      }
      if (!q.gone && q.x < WALL) { // la flèche frappe le mur derrière le zombie : −1 (pas pour les compétences)
        q.gone = true; this.wallFlash = 1; this.burst(WALL + 2, q.y, '#bbb', 8, 80); sfx.wall();
        if (q.boom) this.burst(WALL + 2, q.y, '#ff8a2a', 16, 140);
        if (!q.skill) { this.score = Math.max(0, this.score - 1); this.float(WALL + 60, q.y, '−1', '#ff5a5a'); }
      }
    }
    this.zombies = this.zombies.filter((z) => z.hp > 0);
  }
  hitZombie(z, dmg, q) {
    const gain = q.giant ? 3 : 1;
    z.hurt = 1; this.hits++; this.score += gain; this.float(ZX + 30, z.y - 110, `+${gain}`, '#7dff8a'); this.burst(q.x, q.y, '#6fbf4a', 10, 120);
    if (this.mode === 'waves') {
      z.hp -= dmg;
      if (z.hp <= 0) {
        this.kills++; this.score += z.type === 'necro' ? 10 : 3; this.float(ZX + 40, z.y - 135, z.type === 'necro' ? '+10 BOSS !' : '+3', '#ffd34a');
        this.burst(ZX, z.y - 40, '#6fbf4a', 30, 200); this.burst(ZX, z.y - 40, '#e9e2c6', 12, 160); sfx.kill(); this.shake = 6;
        if (Math.random() < 0.35 || z.type === 'necro') { const ks = Object.keys(PICKUPS); this.pickups.push({ kind: ks[Math.floor(Math.random() * ks.length)], x: ZX + 30, y: z.y - 40, vx: 70 }); }
      } else sfx.hit();
    } else sfx.hit();
  }
  damage(p, by) {
    if (this.t < p.fx.inv) { this.burst(p.x, p.y - 50, '#ffe27a', 10, 120); sfx.wall(); return; }
    if (p.shield) { p.shield = 0; this.burst(p.x, p.y - 50, '#7fd6ff', 16, 140); sfx.pickup(); return; }
    p.lives--; p.hurt = 1.3; this.shake = 8; sfx.hurt();
    this.burst(p.x, p.y - 50, '#ece6d2', 16, 160);
    if (by) { by.pts += 3; this.float(p.x, p.y - 120, '−1 ❤️', '#ff5a5a'); }
    navigator.vibrate?.(60);
    if (p.lives <= 0) this.end(p);
  }
  end(loser) {
    if (this.over) return; this.over = true;
    this.burst(loser.x, loser.y - 50, '#ece6d2', 40, 220);
    setTimeout(() => { if (this.mode === 'duel') sfx.win(); else sfx.over(); this.onEnd?.({ mode: this.mode, score: this.score, hits: this.hits, kills: this.kills, wave: this.wave, winner: this.mode === 'duel' ? 1 - loser.i : null }); }, 900);
  }

  // ---------- dessin ----------
  render() {
    const c = this.c, cv = this.cv, T = THEMES[this.theme].id, BW = this.BW;
    if (!this.bg || this.bgTheme !== T) {
      const off = document.createElement('canvas'); off.width = Math.ceil(BW * this.s); off.height = Math.ceil(BH * this.s);
      const o = off.getContext('2d'); o.scale(this.s, this.s); drawBoardH(o, T, this.mode === 'duel', BW, BH); this.bg = off; this.bgTheme = T;
      this.ambient = makeAmbientH(T, BW, BH);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = '#05050a'; c.fillRect(0, 0, cv.width, cv.height);
    const sh = this.shake ? [rnd(-1, 1) * this.shake, rnd(-1, 1) * this.shake] : [0, 0];
    c.drawImage(this.bg, this.ox + sh[0], this.oy + sh[1]);
    c.setTransform(this.s, 0, 0, this.s, this.ox + sh[0], this.oy + sh[1]);
    c.save(); c.beginPath(); c.rect(0, 0, BW, BH); c.clip();
    this.ambient?.(c, this.t);
    if (this.wallFlash > 0) { c.fillStyle = `rgba(255,40,40,${this.wallFlash * 0.45})`; c.fillRect(0, 0, WALL + 6, BH); }
    for (const k of this.pickups) drawPickup(c, k, this.t);
    // personnages triés par profondeur (y) pour qu'ils se chevauchent proprement
    const actors = [];
    for (const z of this.zombies) actors.push({ y: z.y, f: () => this.drawZ(c, z) });
    for (const p of this.players) {
      if (this.t < p.fx.clone) actors.push({ y: this.cloneY(p), f: () => this.drawP(c, p, true) });
      actors.push({ y: p.y, f: () => this.drawP(c, p) });
    }
    actors.sort((a, b) => a.y - b.y).forEach((a) => a.f());
    for (const q of this.proj) {
      if (q.kind === 'zorb') { c.save(); c.shadowColor = '#c78bff'; c.shadowBlur = 14; c.fillStyle = '#b45cff'; c.beginPath(); c.arc(q.x, q.y, 6 + Math.sin(q.t * 20), 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(q.x, q.y, 2.4, 0, 7); c.fill(); c.restore(); continue; }
      drawProjectile(c, { ...q, ang: Math.atan2(q.vy, q.vx), t: q.t, scale: q.giant ? 2.4 : undefined });
    }
    for (const q of this.parts) { c.globalAlpha = Math.max(0, q.life / q.max); c.fillStyle = q.col; c.fillRect(q.x - q.r / 2, q.y - q.r / 2, q.r, q.r); }
    c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const q of this.texts) { c.globalAlpha = Math.min(1, q.life * 2); c.font = '900 17px system-ui, sans-serif'; c.lineWidth = 4; c.strokeStyle = 'rgba(0,0,0,0.7)'; c.strokeText(q.text, q.x, q.y); c.fillStyle = q.color; c.fillText(q.text, q.x, q.y); }
    c.globalAlpha = 1;
    // score en haut au centre (modes contre zombies)
    if (this.mode !== 'duel') {
      c.font = '900 30px system-ui, sans-serif'; c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,0.75)'; c.strokeText(String(this.score), BW / 2, 24); c.fillStyle = '#ffe27a'; c.fillText(String(this.score), BW / 2, 24);
      if (this.mode === 'waves') { c.font = '800 11px system-ui, sans-serif'; c.strokeText(`VAGUE ${this.wave}`, BW / 2, 46); c.fillStyle = '#fff'; c.fillText(`VAGUE ${this.wave}`, BW / 2, 46); }
    }
    // vies, arme et points de chaque joueur, de son côté
    for (const p of this.players) {
      const right = p.side < 0, x0 = right ? BW - 12 : 12;
      c.textAlign = right ? 'right' : 'left';
      c.font = '15px system-ui, "Apple Color Emoji", "Segoe UI Emoji"';
      for (let k = 0; k < LIVES; k++) { c.globalAlpha = k < p.lives ? 1 : 0.22; c.fillText('❤️', right ? x0 - k * 19 : x0 + k * 19, 16); }
      c.globalAlpha = 1;
      c.font = '800 11px system-ui, sans-serif'; c.fillStyle = '#fff'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,0.6)';
      let line = this.mode === 'duel' ? `Joueur ${p.i + 1} · ⭐ ${this.pts(p)}` : '';
      if (p.weapon) line += `${line ? ' · ' : ''}${PICKUPS[p.weapon].icon} ${PICKUPS[p.weapon].name} ${Math.ceil(Math.max(0, p.wUntil - this.t))} s`;
      if (line) { c.strokeText(line, x0, 36); c.fillStyle = this.mode === 'duel' ? (p.i === 0 ? '#7fd6ff' : '#ffb04a') : '#fff'; c.fillText(line, x0, 36); }
    }
    c.textAlign = 'center';
    if (this.banner) {
      const a = Math.min(1, this.banner.t * 2, (2.2 - this.banner.t) * 4);
      c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(0, BH / 2 - 46, BW, 92);
      c.font = '900 34px system-ui, sans-serif'; c.lineWidth = 6; c.strokeStyle = '#000'; c.strokeText(this.banner.title, BW / 2, BH / 2 - 12); c.fillStyle = '#ffe27a'; c.fillText(this.banner.title, BW / 2, BH / 2 - 12);
      c.font = '700 13px system-ui, sans-serif'; c.fillStyle = '#fff'; c.fillText(this.banner.sub, BW / 2, BH / 2 + 22); c.globalAlpha = 1;
    }
    c.restore();
  }
  drawZ(c, z) {
    c.save(); c.translate(ZX, z.y);
    drawZombie(c, { type: z.type, t: this.t + z.y * 0.01, walk: z.walk, throw: z.throw, hurt: z.hurt });
    c.restore();
    const s = ZTYPES[z.type].scale;
    if (z.frozen > 0) { c.save(); c.globalAlpha = 0.45; c.fillStyle = '#bfe9ff'; c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.roundRect(ZX - 26 * s, z.y - 112 * s, 52 * s, 114 * s, 6); c.fill(); c.stroke(); c.restore(); }
    if (this.mode === 'waves' && z.max > 1) { const y = z.y - 104 * s - 14, w = 34; c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(ZX - w / 2 - 1, y - 1, w + 2, 6); c.fillStyle = z.type === 'necro' ? '#c78bff' : '#7dff8a'; c.fillRect(ZX - w / 2, y, (w * Math.max(0, z.hp)) / z.max, 4); }
  }
  drawP(c, p, ghost = false) {
    const y = ghost ? this.cloneY(p) : p.y;
    c.save(); c.translate(p.x + (ghost ? p.side * -12 : 0), y); if (p.side > 0) c.scale(-1, 1);
    if (ghost) c.globalAlpha = 0.45;
    drawSkeleton(c, { skin: ghost ? 'spectre' : p.skin, t: this.t + p.i * 0.7, walk: p.vy / 300, draw: p.draw, hurt: ghost ? 0 : p.hurt, shield: p.shield || this.t < p.fx.inv, arrow: p.cd < 0.15, aim: 'side' });
    c.restore();
    if (!ghost && this.t < p.fx.frozen) { c.save(); c.globalAlpha = 0.45; c.fillStyle = '#bfe9ff'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.roundRect(p.x - 30, p.y - 120, 60, 122, 6); c.fill(); c.stroke(); c.restore(); }
    if (!ghost && this.t < p.fx.rapid) { c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(this.t * 20); c.strokeStyle = '#ffe27a'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(p.x - p.side * (24 + k * 6), p.y - 90 + k * 22); c.lineTo(p.x - p.side * (38 + k * 6), p.y - 90 + k * 22); c.stroke(); } c.restore(); }
  }
  stop() {
    this.dead = true; cancelAnimationFrame(this.raf);
    for (const [ev, f] of this.on || []) this.cv.removeEventListener(ev, f);
    window.removeEventListener('keydown', this.kd); window.removeEventListener('keyup', this.ku);
  }
}
