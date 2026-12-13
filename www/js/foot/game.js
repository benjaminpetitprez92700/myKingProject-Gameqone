// « Foot Royal » : foot de table au tour par tour. On choisit une figurine, on tire en arrière
// comme un lance-pierre et on lâche : elle fonce, pousse le ballon… et BUT ! Contre l'ordi
// (3 niveaux) ou à deux sur le même téléphone, de 3 à 11 joueurs par équipe, dans un stade en 3D.
import * as THREE from '../../vendor/three.module.js';
import { buildStadium, makeFigure, makeBall, TEAMS, PITCH, drawFlag, canvasTex } from './stadium.js';
import { makeBody, step, goalOf, moving, settle, aiShot, MAXV, PR, BR, clone } from './physics.js';
import * as SND from './sound.js';

const { W, L, GOAL } = PITCH;
const FORM = {
  // gardien + un mur de défenseurs devant le but, attaquants plus haut
  3: [[0.6, 9.2], [-0.6, 8.4], [1.6, 4.2]],
  5: [[0, 9.1], [-1.15, 7.9], [1.15, 7.9], [-2.4, 4.6], [2.4, 4.6]],
  7: [[0, 9.1], [-1.15, 7.9], [1.15, 7.9], [-3.6, 6.6], [3.6, 6.6], [0, 5.9], [0, 3.3]],
  11: [[0, 9.2], [-1.15, 8], [1.15, 8], [-3.4, 7.3], [3.4, 7.3], [-2.3, 5.6], [0, 6.3], [2.3, 5.6], [-4.6, 4.4], [4.6, 4.4], [0, 3.1]],
};
const NUMS = { 3: [1, 10, 9], 5: [1, 4, 5, 10, 9], 7: [1, 2, 4, 3, 8, 10, 9], 11: [1, 2, 4, 5, 3, 8, 6, 10, 7, 11, 9] };
const LEVELS = ['Facile', 'Moyen', 'Difficile'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const flagCache = new Map();
export function flagURL(T) {
  if (!flagCache.has(T.id)) { const c = document.createElement('canvas'); c.width = 60; c.height = 40; drawFlag(c.getContext('2d'), T, 0, 0, 60, 40); flagCache.set(T.id, c.toDataURL()); }
  return flagCache.get(T.id);
}
// deux maillots trop proches : l'équipe à l'extérieur met sa tenue de rechange
function kitClash(a, b) {
  const h = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const [x, y] = [h(a.c1), h(b.c1)];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 120;
}

export function mountFoot({ root, fx, getData, saveData, playIntro }) {
  let match = null;
  const data = () => ({ played: 0, won: 0, lost: 0, gf: 0, ga: 0, prefs: {}, ...(getData() || {}) });
  const prefs = { mode: 'ai', level: 1, home: 'fra', away: 'bra', n: 5, target: 3, ...(data().prefs || {}) };

  function renderMenu() {
    const d = data();
    const seg = (k, items) => `<div class="ft-seg" data-k="${k}">${items.map(([v, l]) => `<button data-v="${v}" class="${String(prefs[k]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const teams = (k) => `<div class="ft-teams" data-k="${k}">${TEAMS.map((T) => `<button data-v="${T.id}" class="${prefs[k] === T.id ? 'on' : ''}" ${k === 'away' && prefs.home === T.id ? 'disabled' : ''}><img src="${flagURL(T)}" alt=""><span>${esc(T.name)}</span></button>`).join('')}</div>`;
    root.innerHTML = `
      <div class="ft-hero">
        <div class="ft-ball">⚽</div>
        <div><h3>Foot Royal</h3><p>Tire tes figurines comme au baby-foot, pousse le ballon… et fais chanter le stade !</p>
        <div class="ft-stats"><span>🏟️ ${d.played} match${d.played > 1 ? 's' : ''}</span><span>🏆 ${d.won} victoire${d.won > 1 ? 's' : ''}</span><span>⚽ ${d.gf} but${d.gf > 1 ? 's' : ''}</span></div></div>
      </div>
      <h4>Mode</h4>${seg('mode', [['ai', '🤖 Contre l\'ordi'], ['duo', '👥 À deux']])}
      ${prefs.mode === 'ai' ? `<h4>Niveau de l'ordi</h4>${seg('level', LEVELS.map((l, i) => [i, l]))}` : ''}
      <h4>${prefs.mode === 'ai' ? 'Ton équipe' : 'Joueur 1'} <small>(en bas)</small></h4>${teams('home')}
      <h4>${prefs.mode === 'ai' ? 'L\'adversaire' : 'Joueur 2'} <small>(en haut)</small></h4>${teams('away')}
      <h4>Joueurs par équipe</h4>${seg('n', [[3, '3'], [5, '5'], [7, '7'], [11, '11']])}
      <h4>Buts pour gagner</h4>${seg('target', [[1, '1'], [3, '3'], [5, '5'], [7, '7']])}
      <button class="btn primary ft-go">⚽ Coup d'envoi !</button>
      <div class="ft-how"><b>Comment jouer</b>
        <p>👆 Touche une de tes figurines, <b>tire en arrière</b> comme un lance-pierre, puis lâche : plus tu tires loin, plus elle part fort. Elle pousse le ballon : envoie-le dans le but adverse !</p>
        <p>🔁 Chacun joue à son tour. Les planches renvoient le ballon comme au baby-foot.</p>
        <p>⚡ <b>Super tir</b> : 2 par match, une frappe surpuissante en feu.</p>
        <p>🎥 Change de caméra, et profite du ralenti après chaque but !</p></div>
      <button class="btn ghost ft-intro">🎬 Revoir l'intro</button>`;
    root.querySelectorAll('.ft-seg button, .ft-teams button').forEach((b) => (b.onclick = () => {
      const k = b.parentElement.dataset.k; let v = b.dataset.v; if (/^\d+$/.test(v)) v = +v;
      prefs[k] = v; if (k === 'home' && prefs.away === v) prefs.away = TEAMS.find((T) => T.id !== v).id;
      fx.tick?.(); savePrefs(); const y = root.scrollTop; renderMenu(); root.scrollTop = y;
    }));
    root.querySelector('.ft-go').onclick = () => { fx.tap(); startMatch(); };
    root.querySelector('.ft-intro').onclick = () => { fx.tap(); playIntro?.(); };
  }
  function savePrefs() { const d = data(); d.prefs = { ...prefs }; saveData(d); }

  function startMatch() {
    match?.stop();
    match = new Match({ ...prefs, fx, onExit: () => { match = null; renderMenu(); }, onResult: (r) => {
      const d = data(); d.played++; if (prefs.mode === 'ai') { if (r.win) d.won++; else d.lost++; } d.gf += r.gf; d.ga += r.ga; saveData(d);
    } });
  }

  renderMenu();
  root._ftTest = () => match;
  return {
    back() { if (match) { match.pause(); return true; } return false; },
    stop() { match?.stop(); match = null; },
    refresh: renderMenu,
  };
}

// ---------------------------------------------------------------------------
class Match {
  constructor(o) {
    this.o = o; this.fx = o.fx;
    const home = TEAMS.find((T) => T.id === o.home) || TEAMS[0];
    let away = TEAMS.find((T) => T.id === o.away) || TEAMS[1];
    if (kitClash(home, away)) away = { ...away, c1: away.c2, c2: away.c1, stripes: null, num: away.c1 === '#111111' ? '#fff' : away.num };
    this.teams = [home, away]; this.n = o.n; this.ai = o.mode === 'ai'; this.level = o.level;
    this.score = [0, 0]; this.turn = 0; this.supers = [2, 2]; this.superOn = false;
    this.state = 'intro'; this.t = 0; this.camMode = 0; this.paused = false;
    this._build();
    this._reset(0);
    this.state = 'kickoff'; this.stT = 0.2;
    SND.crowdStart();
    this.nextChant = 3; this.nextOla = 35 + Math.random() * 20;
  }

  // ---------- construction ----------
  _build() {
    const host = (this.host = document.createElement('div'));
    host.className = 'ft-match';
    const [A, B] = this.teams;
    host.innerHTML = `<canvas></canvas>
      <div class="ft-top"><button class="ft-ic" data-a="pause">⏸</button>
        <div class="ft-sb"><img src="${flagURL(A)}"><b>${A.short}</b><em class="s0">0</em><i>-</i><em class="s1">0</em><b>${B.short}</b><img src="${flagURL(B)}"></div>
        <button class="ft-ic" data-a="cam">🎥</button></div>
      <div class="ft-com"></div>
      <div class="ft-bottom"><div class="ft-turn"></div><button class="ft-super" data-a="super">⚡ Super tir <b>2</b></button></div>
      <div class="ft-goal"><h1>BUUUT !</h1><p></p></div>
      <div class="ft-replay"><span>● RALENTI</span><button data-a="skip">Passer ›</button></div>
      <div class="ft-modal ft-pausem"><div class="ft-card"><h2>⏸ Pause</h2><p class="ft-psc"></p>
        <button class="btn primary" data-a="resume">▶️ Reprendre</button><button class="btn" data-a="restart">🔁 Recommencer</button><button class="btn ghost" data-a="quit">🚪 Quitter le match</button></div></div>
      <div class="ft-modal ft-endm"><div class="ft-card"><div class="ft-endf"></div><h2></h2><p></p>
        <button class="btn primary" data-a="again">🔁 Revanche</button><button class="btn ghost" data-a="quit">⚙️ Changer d'équipes</button></div></div>`;
    document.body.appendChild(host);
    requestAnimationFrame(() => host.classList.add('show'));
    const $ = (s) => host.querySelector(s);
    this.$ = $;
    host.querySelectorAll('[data-a]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); this._btn(b.dataset.a); }));

    const cv = (this.cv = $('canvas'));
    this.mobile = matchMedia('(pointer: coarse)').matches;
    const R = (this.R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }));
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.mobile ? 1.7 : 2));
    R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
    const sc = (this.scene = new THREE.Scene());
    this.S = buildStadium(sc, { mobile: this.mobile, home: this.teams[0], away: this.teams[1], seed: 11 });
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.1, 300);
    // figurines et ballon
    this.bodies = []; this.figs = [];
    for (let t = 0; t < 2; t++) FORM[this.n].forEach((_, i) => {
      const f = makeFigure(this.teams[t], NUMS[this.n][i], t * 50 + i); sc.add(f);
      this.figs.push(f); this.bodies.push(makeBody(0, 0, t, i));
    });
    this.ball = makeBall(); sc.add(this.ball);
    this.bodies.push(makeBody(0, 0, -1, 0));
    // flèche de visée et pointillés de trajectoire
    const sh = new THREE.Shape(); sh.moveTo(-0.12, 0); sh.lineTo(0.12, 0); sh.lineTo(0.12, 0.75); sh.lineTo(0.32, 0.75); sh.lineTo(0, 1); sh.lineTo(-0.32, 0.75); sh.lineTo(-0.12, 0.75); sh.closePath();
    const ag = new THREE.ShapeGeometry(sh); ag.rotateX(Math.PI / 2);
    this.arrow = new THREE.Mesh(ag, new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
    this.arrow.position.y = 0.05; this.arrow.visible = false; sc.add(this.arrow);
    const dotT = canvasTex(32, 32, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 12, 0, 7); g.fill(); });
    this.dotPos = new Float32Array(80 * 3); this.dotCol = new Float32Array(80 * 3);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(this.dotPos, 3)); dg.setAttribute('color', new THREE.BufferAttribute(this.dotCol, 3));
    this.dots = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.16, map: dotT, transparent: true, vertexColors: true, depthWrite: false, alphaTest: 0.2 }));
    this.dots.frustumCulled = false; this.dots.visible = false; sc.add(this.dots);
    // traînée de feu du super tir
    this.fire = Array.from({ length: 160 }, () => ({ x: 0, y: -9, z: 0, l: 0 }));
    this.firePos = new Float32Array(160 * 3); this.fireCol = new Float32Array(160 * 3);
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(this.firePos, 3)); fg.setAttribute('color', new THREE.BufferAttribute(this.fireCol, 3));
    const sparkT = canvasTex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
    this.firePts = new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.6, map: sparkT, transparent: true, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    this.firePts.frustumCulled = false; sc.add(this.firePts); this.fireOn = 0; this.fireIdx = 0;

    this._resize = () => this.resize(); window.addEventListener('resize', this._resize);
    this.resize();
    cv.addEventListener('pointerdown', (e) => this._down(e));
    cv.addEventListener('pointermove', (e) => this._move(e));
    window.addEventListener('pointerup', (this._upH = (e) => this._up(e)));
    cv.addEventListener('pointercancel', () => this._cancelAim());
    host.querySelector('.ft-replay').addEventListener('pointerdown', () => this.state === 'replay' && this._endReplay());
    this.last = performance.now(); this.running = true;
    this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
    this._hud();
  }

  resize() {
    const w = this.host.clientWidth || innerWidth, h = this.host.clientHeight || innerHeight;
    this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this._fit();
  }
  // place la caméra pour voir tout le terrain (portrait : dans l'axe ; paysage : sur le côté)
  _fit() {
    const port = this.cam.aspect < 1.05, el = [1.02, 1.5][this.camMode];
    if (this.S.roofs) this.S.roofs[1].visible = port; // en paysage, le toit proche masquerait le terrain
    const tgt = new THREE.Vector3(0, 0, port ? 0.7 : 0);
    const dir = port ? new THREE.Vector3(0, Math.sin(el), Math.cos(el)) : new THREE.Vector3(Math.cos(el), Math.sin(el), 0);
    if (this.camMode === 1 && !port) dir.set(0.001, 1, 0).normalize();
    const pts = []; for (const x of [-W - 0.4, W + 0.4]) for (const z of [-L - 1.5, L + 1.5]) for (const y of [0, 1.3]) pts.push(new THREE.Vector3(x, y, z));
    let lo = 5, hi = 90;
    for (let k = 0; k < 30; k++) {
      const d = (lo + hi) / 2; this.cam.position.copy(tgt).addScaledVector(dir, d);
      if (this.camMode === 1 && !port) this.cam.up.set(-1, 0, 0); else if (this.camMode === 1) this.cam.up.set(0, 0, -1); else this.cam.up.set(0, 1, 0);
      this.cam.lookAt(tgt); this.cam.updateMatrixWorld(true);
      const ok = pts.every((p) => { const v = p.clone().project(this.cam); return Math.abs(v.x) < 0.97 && v.y < 0.8 && v.y > -0.78; });
      if (ok) hi = d; else lo = d;
    }
    this.cam.position.copy(tgt).addScaledVector(dir, hi);
    this.cam.lookAt(tgt);
    this.home = { pos: this.cam.position.clone(), tgt: tgt.clone(), up: this.cam.up.clone() };
    this.camT = { pos: this.home.pos.clone(), tgt: this.home.tgt.clone() };
    this.camLook = tgt.clone();
  }

  _reset(kick) {
    const F = FORM[this.n];
    for (const b of this.bodies) {
      b.vx = b.vz = 0;
      if (b.ball) { b.x = 0; b.z = 0; continue; }
      let [x, z] = F[b.idx];
      if (b.team === kick && b.idx === F.length - 1) { x = 0; z = 1.25; }
      b.x = b.team === 0 ? x : -x; b.z = b.team === 0 ? z : -z;
    }
    this.turn = kick; this.superOn = false;
    this.figs.forEach((f, i) => { f.userData.face = this.bodies[i].team === 0 ? Math.PI : 0; f.rotation.y = f.userData.face; });
  }

  // ---------- boutons ----------
  _btn(a) {
    this.fx.tap?.();
    if (a === 'pause') this.pause();
    else if (a === 'resume') { this.paused = false; this.$('.ft-pausem').classList.remove('show'); this.last = performance.now(); }
    else if (a === 'restart') { this.paused = false; this.$('.ft-pausem').classList.remove('show'); this._restart(); }
    else if (a === 'quit') { this.stop(); this.o.onExit?.(); }
    else if (a === 'again') { this.$('.ft-endm').classList.remove('show'); this._restart(); }
    else if (a === 'cam') { this.camMode = (this.camMode + 1) % 2; this._fit(); this._com(this.camMode ? '🎥 Vue du dessus' : '🎥 Vue tribune'); }
    else if (a === 'super') { if (this.state === 'aim' && this._human() && this.supers[this.turn] > 0) { this.superOn = !this.superOn; this._hud(); if (this.superOn) SND.swoosh(); } }
    else if (a === 'skip') this._endReplay();
  }
  pause() {
    if (this.state === 'over') { this.stop(); this.o.onExit?.(); return; }
    this.paused = true; this.$('.ft-psc').textContent = `${this.teams[0].name} ${this.score[0]} - ${this.score[1]} ${this.teams[1].name}`;
    this.$('.ft-pausem').classList.add('show');
  }
  _restart() {
    this.score = [0, 0]; this.supers = [2, 2]; this._reset(0); this.state = 'kickoff'; this.stT = this.t + 0.3;
    this.S.score(0, 0, 'COUP D\'ENVOI'); this.S.led(`♛ FOOT ROYAL   ${this.teams[0].name.toUpperCase()} - ${this.teams[1].name.toUpperCase()}`); this._hud();
  }
  stop() {
    if (!this.running) return; this.running = false;
    SND.crowdStop();
    window.removeEventListener('resize', this._resize); window.removeEventListener('pointerup', this._upH);
    this.host.classList.remove('show');
    setTimeout(() => { try { this.R.dispose(); this.R.forceContextLoss?.(); } catch (e) {} this.host.remove(); }, 300);
  }

  _human() { return !this.ai || this.turn === 0; }
  _hud() {
    const $ = this.$;
    $('.s0').textContent = this.score[0]; $('.s1').textContent = this.score[1];
    const T = this.teams[this.turn], tn = $('.ft-turn');
    let txt = '';
    if (this.state === 'aim') txt = this.ai ? (this.turn === 0 ? '👆 À toi ! Touche une figurine, tire en arrière… lâche !' : '') : `${this.turn === 0 ? 'Joueur 1' : 'Joueur 2'} · ${T.name} : à toi !`;
    else if (this.state === 'ai') txt = '🤖 L\'ordinateur réfléchit…';
    else if (this.state === 'moving') txt = '';
    tn.textContent = txt; tn.style.setProperty('--tc', T.c1 === '#ffffff' || T.c1 === '#f4f4f4' || T.c1 === '#f6f6f6' ? '#9aa4b8' : T.c1);
    tn.classList.toggle('show', !!txt);
    const sb = $('.ft-super'), can = this.state === 'aim' && this._human();
    sb.querySelector('b').textContent = this.supers[this.turn];
    sb.classList.toggle('show', can && this.supers[this.turn] > 0); sb.classList.toggle('on', this.superOn);
  }
  _com(txt, ms = 1800) {
    const c = this.$('.ft-com'); c.textContent = txt; c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
    clearTimeout(this._comT); this._comT = setTimeout(() => c.classList.remove('show'), ms);
  }

  // ---------- visée ----------
  _ground(e) {
    const r = this.cv.getBoundingClientRect(), v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const rc = new THREE.Raycaster(); rc.setFromCamera(v, this.cam);
    const p = new THREE.Vector3(); return rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3), p) ? p : null;
  }
  _down(e) {
    if (this.paused || this.state !== 'aim' || !this._human()) return;
    const p = this._ground(e); if (!p) return;
    let best = null, bd = 1.3;
    this.bodies.forEach((b, i) => { if (b.team !== this.turn) return; const d = Math.hypot(b.x - p.x, b.z - p.z); if (d < bd) { bd = d; best = i; } });
    if (best == null) return;
    this.sel = best; this.drag = { p0: p.clone() }; this.aimPw = 0; this.fx.tick?.();
    this.cv.setPointerCapture?.(e.pointerId);
  }
  _move(e) {
    if (!this.drag || this.sel == null) return;
    const p = this._ground(e); if (!p) return;
    const b = this.bodies[this.sel];
    let dx = b.x - p.x, dz = b.z - p.z; const len = Math.hypot(dx, dz);
    const pw = Math.min(1, Math.max(0, (len - 0.35) / 3.4));
    if (len > 1e-3) { dx /= len; dz /= len; }
    if (pw >= 1 && this.aimPw < 1) SND.bump(0.3);
    this.aimPw = pw; this.aimDir = [dx, dz];
    this._showAim();
  }
  _up() {
    if (!this.drag) return;
    this.drag = null;
    if (this.aimPw > 0.08 && this.sel != null) this._shoot(this.sel, this.aimDir[0], this.aimDir[1], this.aimPw);
    else this._cancelAim();
  }
  _cancelAim() { this.drag = null; this.arrow.visible = false; this.dots.visible = false; }
  _showAim() {
    const b = this.bodies[this.sel], pw = this.aimPw, [dx, dz] = this.aimDir, k = this.superOn ? 1.45 : 1;
    this.arrow.visible = pw > 0.02;
    this.arrow.position.set(b.x + dx * 0.55, 0.06, b.z + dz * 0.55);
    this.arrow.rotation.y = Math.atan2(dx, dz);
    this.arrow.scale.set(1 + pw * 0.4, 1, 0.6 + pw * 3.2);
    this.arrow.material.color.setHSL(this.superOn ? 0.04 : 0.33 - pw * 0.33, 1, 0.55);
    // trajectoire prévue (le joueur en blanc, le ballon en jaune)
    const w = clone(this.bodies), s = w[this.sel]; s.vx = dx * pw * MAXV * k; s.vz = dz * pw * MAXV * k;
    const bi = w.findIndex((q) => q.ball), b0 = { x: w[bi].x, z: w[bi].z };
    let n = 0, hit = false;
    const lvl = this.ai ? this.level : 1, horizon = [1.6, 1.0, 0.6][lvl];
    for (let st = 0; st < horizon * 120 && n < 78; st++) {
      step(w, 1 / 120);
      if (st % 5 === 4) {
        this.dotPos.set([w[this.sel].x, 0.08, w[this.sel].z], n * 3); this.dotCol.set([1, 1, 1], n * 3); n++;
        if (Math.hypot(w[bi].x - b0.x, w[bi].z - b0.z) > 0.05) { hit = true; this.dotPos.set([w[bi].x, 0.08, w[bi].z], n * 3); this.dotCol.set([1, 0.85, 0.2], n * 3); n++; }
      }
    }
    for (let i = n; i < 80; i++) this.dotPos[i * 3 + 1] = -50;
    this.dots.geometry.attributes.position.needsUpdate = this.dots.geometry.attributes.color.needsUpdate = true;
    this.dots.visible = true;
  }

  _shoot(i, dx, dz, pw) {
    const b = this.bodies[i], k = this.superOn ? 1.45 : 1;
    b.vx = dx * pw * MAXV * k; b.vz = dz * pw * MAXV * k;
    if (this.superOn) { this.supers[this.turn]--; this.fireOn = 1.6; this.fireBody = i; this._com(pick(['⚡ SUPER TIR !!', '🔥 Frappe de feu !', '⚡ Boulet de canon !'])); SND.roar(0.35); }
    else if (pw > 0.92) this._com(pick(['Quelle frappe !', 'Il arme sa frappe !', 'Plein pot !', 'Ça part fort !']), 1300);
    this.superOn = false; this.sel = null; this._cancelAim();
    SND.kick(0.4 + pw * 0.6); this.fx.tick?.();
    const f = this.figs[i]; f.userData.kick = 1;
    this.state = 'moving'; this.moveT = 0; this.rec = []; this.shotFrom = this.turn; this.nearMiss = false; this.saved = false;
    this._hud();
  }

  // ---------- boucle ----------
  _loop(now) {
    if (!this.running) return;
    requestAnimationFrame(this._loop);
    let dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    if (this.paused) { this.R.render(this.scene, this.cam); return; }
    this.t += dt;
    const t = this.t;
    const slow = this.state === 'goal' && t - this.goalT < 1.4 ? 0.3 : 1;
    if (this.state === 'moving' || (this.state === 'goal' && t - this.goalT < 1.4)) this._physics(dt * slow);
    if (this.state === 'kickoff' && t > this.stT) { SND.whistle(1); this._turnStart(); }
    if (this.state === 'ai' && t > this.aiT) this._aiPlay();
    if (this.state === 'goal' && t - this.goalT > 3.8) this._startReplay();
    if (this.state === 'replay') this._replayStep(dt);
    if (this.state === 'over' && t > this.fwT) { this.fwT = t + 0.6; this._fireworks(this.winner, 1); }
    // chants et ola
    if (t > this.nextChant && this.state !== 'goal') {
      const team = Math.random() < 0.5 ? 0 : 1, dur = SND.chant(Math.floor(Math.random() * 3)) || 8;
      this.S.chant(team, t, dur); this.nextChant = t + dur + 6 + Math.random() * 8;
    }
    if (t > this.nextOla && this.state !== 'goal') { this.S.ola(t); this.nextOla = t + 50 + Math.random() * 30; this._com('🌊 La ola fait le tour du stade !', 2200); }
    this._visuals(dt);
    this.S.update(t, dt);
    this._camera(dt);
    this.R.render(this.scene, this.cam);
  }

  _physics(dt) {
    const H = 1 / 240; this.acc = (this.acc || 0) + dt;
    const ev = [];
    while (this.acc >= H) {
      this.acc -= H; step(this.bodies, H, ev);
      const ball = this.bodies[this.bodies.length - 1];
      if (this.state === 'moving') {
        const g = goalOf(ball);
        if (g >= 0) { this._goal(g); break; }
        if (!this.nearMiss && Math.abs(ball.z) > L - 0.4 && Math.abs(ball.x) < GOAL + 1.3 && Math.abs(ball.x) > GOAL && Math.hypot(ball.vx, ball.vz) > 3) { this.nearMiss = true; this._com(pick(['Juste à côté !', 'Ohhh, ça frôle le poteau !', 'Pas loin !'])); SND.ooh(); }
      }
    }
    for (const e of ev.slice(0, 4)) {
      if (e.k === 'post') { SND.post(); if (this.state === 'moving') { this._com(pick(['SUR LE POTEAU !!', 'Le poteau a tremblé !', 'Poteau rentrant… non !'])); SND.ooh(); } }
      else if (e.k === 'board') SND.board(Math.min(1, e.v / 8));
      else if (e.k === 'ball') {
        SND.kick(Math.min(1, e.v / 10));
        const p = e.a.ball ? e.b : e.a, ball = e.a.ball ? e.a : e.b;
        // arrêt du gardien
        const gz = p.team === 0 ? L : -L;
        if (this.state === 'moving' && p.idx === 0 && !this.saved && Math.abs(ball.z - gz) < 3.5 && p.team !== this.shotFrom && e.v > 4) { this.saved = true; this._com(pick(['Quel arrêt du gardien !', 'Parade magnifique !', 'Le gardien s\'interpose !'])); SND.ooh(); }
      } else SND.bump(Math.min(1, e.v / 8));
    }
    if (this.state === 'moving') {
      this.moveT += dt;
      this.rec.push(this.bodies.map((b) => [b.x, b.z]));
      if (this.rec.length > 400) this.rec.shift();
      // excitation de la foule quand le ballon approche d'un but
      const ball = this.bodies[this.bodies.length - 1];
      SND.crowdLevel(Math.max(0, (Math.abs(ball.z) - 5) / 5) * Math.min(1, Math.hypot(ball.vx, ball.vz) / 5));
      if (!moving(this.bodies) || this.moveT > 9) {
        settle(this.bodies); if (this.moveT > 9) for (const b of this.bodies) b.vx = b.vz = 0;
        SND.crowdLevel(0, 1);
        this.turn = 1 - this.turn; this._turnStart();
      }
    }
  }

  _turnStart() {
    if (this.ai && this.turn === 1) { this.state = 'ai'; this.aiT = this.t + 0.7 + Math.random() * 0.5; }
    else this.state = 'aim';
    this._hud();
  }
  _aiPlay() {
    const ball = this.bodies[this.bodies.length - 1];
    const useSuper = this.supers[1] > 0 && this.level > 0 && Math.abs(ball.z - (-L)) < 7 && Math.random() < (this.level === 2 ? 0.5 : 0.25);
    const s = aiShot(this.bodies, 1, this.level, useSuper ? 1.45 : 1);
    this.superOn = useSuper;
    // petite animation de visée avant le tir
    this.sel = s.i; this.aimDir = [s.dx, s.dz]; this.aimPw = s.pw; this._showAim(); this.dots.visible = false;
    this.state = 'aiAim'; setTimeout(() => { if (this.running && this.state === 'aiAim') this._shoot(s.i, s.dx, s.dz, s.pw); }, 650);
  }

  // ---------- but ! ----------
  _goal(team) {
    this.state = 'goal'; this.goalT = this.t; this.score[team]++;
    const ball = this.bodies[this.bodies.length - 1], T = this.teams[team];
    const last = ball.last, own = last >= 0 && Math.floor(last / 100) !== team;
    const scorer = last >= 0 ? NUMS[this.n][last % 100] : null;
    this.lastGoal = { team, own, scorer };
    const side = team === 0 ? -1 : 1;
    this.S.bulge(side, ball.x, 0.35); this.S.cheer(team, this.t, 6.5); this.S.confetti(team);
    this.S.led(`BUT ! BUT ! BUT !   ${T.name.toUpperCase()}   `, T.c1 === '#f4f4f4' ? '#ffffff' : T.c1, '#ffd36b');
    this.S.score(this.score[0], this.score[1], own ? 'CONTRE SON CAMP !' : `BUT ! N°${scorer ?? ''}`, team);
    SND.whistle(1); SND.roar(1); setTimeout(() => this.running && SND.horn(), 500);
    this.fx.win?.();
    this._fireworks(team, 6);
    const g = this.$('.ft-goal');
    g.querySelector('h1').textContent = pick(['BUUUT !', 'GOOOAL !', 'BUT !!!']);
    g.querySelector('p').textContent = own ? `Contre son camp ! Point pour ${T.name}` : `${T.name} · N°${scorer}`;
    g.style.setProperty('--gc', T.c1); g.style.setProperty('--gc2', T.c2);
    g.classList.remove('show'); void g.offsetWidth; g.classList.add('show');
    this.shake = 0.6;
    // caméra derrière le but
    const zg = side * L;
    this.camT = { pos: new THREE.Vector3(ball.x * 0.5 + 3.5, 3.2, zg - side * 6), tgt: new THREE.Vector3(ball.x * 0.4, 0.5, zg) };
    this._hud(); this.$('.ft-turn').classList.remove('show'); this.$('.ft-super').classList.remove('show');
  }
  _fireworks(team, n) {
    const T = this.teams[team], cols = [T.c1, T.c2, '#ffd36b', '#ffffff'];
    for (let k = 0; k < n; k++) setTimeout(() => {
      if (!this.running) return;
      const a = Math.random() * 6.28; this.S.firework(Math.cos(a) * 14, 9 + Math.random() * 6, Math.sin(a) * 17, cols); SND.firework();
    }, k * 380 + Math.random() * 200);
  }
  _startReplay() {
    this.$('.ft-goal').classList.remove('show');
    const n = Math.min(this.rec.length, 150);
    if (n < 25) return this._afterGoal();
    this.state = 'replay'; this.rp = { frames: this.rec.slice(-n), i: 0 };
    this.$('.ft-replay').classList.add('show');
    this.S.led('RALENTI   ♛   RALENTI   ♛   ');
  }
  _replayStep(dt) {
    const R = this.rp; R.i += dt * 60 * 0.42;
    const k = Math.floor(R.i);
    if (k >= R.frames.length - 1) { if (!R.hold) R.hold = this.t; if (this.t - R.hold > 1.2) this._endReplay(); return; }
    const a = R.frames[k], b = R.frames[k + 1], f = R.i - k;
    this.bodies.forEach((q, i) => { const nx = a[i][0] + (b[i][0] - a[i][0]) * f, nz = a[i][1] + (b[i][1] - a[i][1]) * f; q.vx = (nx - q.x) / Math.max(1e-3, dt); q.vz = (nz - q.z) / Math.max(1e-3, dt); q.x = nx; q.z = nz; });
    const ball = this.bodies[this.bodies.length - 1], side = this.lastGoal.team === 0 ? -1 : 1;
    this.camT = { pos: new THREE.Vector3(ball.x + 4.2, 2.4, ball.z - side * 4.2), tgt: new THREE.Vector3(ball.x, 0.4, ball.z) };
  }
  _endReplay() {
    if (this.state !== 'replay' && this.state !== 'goal') return;
    this.$('.ft-replay').classList.remove('show'); this._afterGoal();
  }
  _afterGoal() {
    for (const b of this.bodies) b.vx = b.vz = 0;
    const team = this.lastGoal.team;
    this.camT = { pos: this.home.pos.clone(), tgt: this.home.tgt.clone() };
    if (this.score[team] >= this.o.target) return this._end(team);
    this._reset(1 - team);
    this.S.led(`♛ FOOT ROYAL   ${this.teams[0].name.toUpperCase()} ${this.score[0]} - ${this.score[1]} ${this.teams[1].name.toUpperCase()}`);
    this.S.score(this.score[0], this.score[1], 'COUP D\'ENVOI');
    this.state = 'kickoff'; this.stT = this.t + 0.8; this._hud();
  }
  _end(winner) {
    this.state = 'over'; this.winner = winner; this.fwT = this.t + 0.5;
    SND.whistle(3, true); setTimeout(() => this.running && SND.roar(1.3), 1800);
    this.S.cheer(winner, this.t, 30); this.S.confetti(winner);
    const T = this.teams[winner], meWin = winner === 0;
    this.S.score(this.score[0], this.score[1], `VICTOIRE ${T.short} !`, winner);
    this.S.led(`🏆 ${T.name.toUpperCase()} GAGNE !   🏆   `, '#ffd36b', '#ffffff');
    const m = this.$('.ft-endm');
    m.querySelector('.ft-endf').innerHTML = `<img src="${flagURL(T)}">`;
    m.querySelector('h2').textContent = this.ai ? (meWin ? '🏆 VICTOIRE !' : '😢 Défaite…') : `🏆 ${T.name} gagne !`;
    m.querySelector('p').textContent = `${this.teams[0].name} ${this.score[0]} - ${this.score[1]} ${this.teams[1].name}`;
    setTimeout(() => this.running && m.classList.add('show'), 2200);
    if (this.ai && meWin) this.fx.win?.(); else if (this.ai) this.fx.lose?.();
    this.o.onResult?.({ win: meWin, gf: this.score[0], ga: this.score[1] });
    this.camT = { pos: this.home.pos.clone(), tgt: this.home.tgt.clone() };
    this._hud(); this.$('.ft-turn').classList.remove('show');
  }

  // ---------- rendu des figurines, du ballon, de la caméra ----------
  _visuals(dt) {
    const t = this.t, cel = (this.state === 'goal' || this.state === 'replay' || this.state === 'over') ? (this.state === 'over' ? this.winner : this.lastGoal?.team) : null;
    this.bodies.forEach((b, i) => {
      if (b.ball) {
        const sp = Math.hypot(b.vx, b.vz);
        this.ball.position.set(b.x, BR, b.z);
        if (sp > 0.01) { const ax = new THREE.Vector3(b.vz, 0, -b.vx).normalize(); this.ball.rotateOnWorldAxis(ax, (sp * dt) / BR); }
        return;
      }
      const f = this.figs[i], U = f.userData, sp = Math.hypot(b.vx, b.vz);
      f.position.set(b.x, 0, b.z);
      const face = sp > 0.6 ? Math.atan2(b.vx, b.vz) : (b.team === 0 ? Math.PI : 0);
      let d = face - f.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); f.rotation.y += d * Math.min(1, dt * (sp > 0.6 ? 10 : 3));
      // frappe : le buste plonge, les bras balancent
      U.kick = Math.max(0, (U.kick || 0) - dt * 2.2);
      let jump = 0, arm = 0.12, lean = -U.kick * 0.55 + Math.min(0.25, sp * 0.03);
      if (cel != null) {
        if (b.team === cel) { jump = Math.abs(Math.sin(t * 7 + i)) * 0.35; arm = 2.6 + Math.sin(t * 9 + i) * 0.3; lean = 0; }
        else { lean = 0.3; arm = 0.05; }
      }
      U.body.position.y = 0.14 + jump; U.body.rotation.x = lean;
      U.arms[0].rotation.z = -arm - U.kick * 0.6; U.arms[1].rotation.z = arm + U.kick * 0.6;
      // anneaux : joueurs jouables / joueur choisi
      const mine = (this.state === 'aim' && this._human() && b.team === this.turn) || ((this.state === 'aim' || this.state === 'aiAim') && this.sel === i);
      U.ring.visible = mine;
      if (mine) { const s = this.sel === i ? 1.15 : 1 + Math.sin(t * 5) * 0.06; U.ring.scale.setScalar(s); U.ring.material.opacity = this.sel === i ? 1 : 0.55; U.ring.material.color.set(this.sel === i ? (this.superOn ? '#ff6a1a' : '#ffe066') : '#ffffff'); }
    });
    // traînée de feu
    if (this.fireOn > 0) {
      this.fireOn -= dt;
      for (const q of [this.bodies[this.fireBody], this.bodies[this.bodies.length - 1]]) {
        if (Math.hypot(q.vx, q.vz) < 1.5) continue;
        for (let k = 0; k < 3; k++) { const p = this.fire[this.fireIdx]; this.fireIdx = (this.fireIdx + 1) % this.fire.length; p.x = q.x + (Math.random() - 0.5) * 0.4; p.z = q.z + (Math.random() - 0.5) * 0.4; p.y = 0.2 + Math.random() * 0.4; p.l = 0.5; }
      }
    }
    let anyF = false;
    this.fire.forEach((p, i) => {
      if (p.l <= 0) { this.firePos[i * 3 + 1] = -9; return; }
      anyF = true; p.l -= dt; p.y += dt * 1.2;
      this.firePos.set([p.x, p.y, p.z], i * 3); const k = p.l / 0.5; this.fireCol.set([1, 0.35 + k * 0.5, 0.05 * k], i * 3);
    });
    if (anyF || this.fireWas) { this.firePts.geometry.attributes.position.needsUpdate = this.firePts.geometry.attributes.color.needsUpdate = true; }
    this.fireWas = anyF;
  }
  _camera(dt) {
    const c = this.camT; if (!c) return;
    const k = Math.min(1, dt * (this.state === 'replay' ? 3 : 2));
    this.cam.position.lerp(c.pos, k);
    this.camLook.lerp(c.tgt, k);
    const atHome = this.cam.position.distanceTo(this.home.pos) < 0.05;
    this.cam.up.copy(atHome || this.state === 'aim' || this.state === 'ai' || this.state === 'moving' || this.state === 'kickoff' ? this.home.up : new THREE.Vector3(0, 1, 0));
    this.cam.lookAt(this.camLook);
    if (this.shake > 0) { this.shake -= dt; this.cam.position.x += (Math.random() - 0.5) * this.shake * 0.4; this.cam.position.y += (Math.random() - 0.5) * this.shake * 0.4; }
  }
}
