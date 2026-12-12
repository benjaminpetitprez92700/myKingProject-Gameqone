// Piano Royal : jeu libre, morceaux à apprendre (mode attente ou en rythme, une main ou deux), score.
import { INSTRUMENTS, noteOn, playNote, noteName, isBlack } from './sound.js';
import { SONGS } from './songs.js';

const HANDS = { R: 'Main droite', L: 'Main gauche', B: 'Les deux mains' };
const MODES = { wait: { name: 'Attente', icon: '⏸️', desc: 'La musique attend que tu joues la bonne touche' }, tempo: { name: 'En rythme', icon: '🎵', desc: 'Joue en mesure : le score compte la justesse et le tempo' } };
const COL = { R: '#3ad1ff', L: '#ff9f43' };
// touches de l'ordinateur (position physique) → demi-tons à partir d'un Do
const KEYMAP = { KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11, KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16, Quote: 17 };

export function mountPiano({ root, title, fx, getData, saveData, playIntro }) {
  const data = { settings: { inst: 'piano', mode: 'wait', hand: 'R', speed: 1, names: true, rows: 1 }, best: {}, ...(getData() || {}) };
  data.settings = { inst: 'piano', mode: 'wait', hand: 'R', speed: 1, names: true, rows: 1, ...(data.settings || {}) };
  const S = data.settings;
  const save = () => saveData(JSON.parse(JSON.stringify(data)));
  let view = null; // instance active (jeu ou libre)

  const stars = (n) => '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i>';
  const bestOf = (id) => Object.entries(data.best).filter(([k]) => k.startsWith(id + ':')).reduce((a, [, v]) => (v.stars > a.stars || (v.stars === a.stars && v.score > a.score) ? v : a), { stars: 0, score: 0 });

  function menu() {
    stopView();
    title.textContent = 'Piano Royal';
    const seg = (key, opts) => `<div class="pn-seg" data-k="${key}">${(Array.isArray(opts) ? opts : Object.entries(opts)).map(([k, v]) => `<button data-v="${k}" class="${String(S[key]) === k ? 'sel' : ''}">${v}</button>`).join('')}</div>`;
    root.innerHTML = `<div class="pn-menu">
      <div class="pn-hero"><div class="pn-hero-keys">${Array.from({ length: 14 }, (_, i) => `<i style="animation-delay:${(i * 0.13).toFixed(2)}s"></i>`).join('')}</div>
        <div class="pn-hero-txt"><b>Piano Royal</b><span>Joue, apprends et vise les 3 étoiles</span></div></div>
      <button class="pn-free" data-a="free"><span>🎹</span><div><b>Jouer librement</b><small>6 sons, 1 ou 2 claviers, enregistre-toi</small></div><em>›</em></button>
      <h3>Son</h3>
      <div class="pn-insts">${Object.entries(INSTRUMENTS).map(([k, I]) => `<button data-inst="${k}" class="${S.inst === k ? 'sel' : ''}"><span>${I.icon}</span>${I.name}</button>`).join('')}</div>
      <h3>Apprendre un morceau</h3>
      <div class="pn-opts">
        <label>Mode</label>${seg('mode', { wait: '⏸️ Attente', tempo: '🎵 En rythme' })}
        <small class="pn-hint">${MODES[S.mode].desc}</small>
        <label>Mains</label>${seg('hand', { R: '✋ Droite', L: '🤚 Gauche', B: '🙌 Les deux' })}
        <small class="pn-hint">${S.hand === 'B' ? 'Tu joues tout le morceau' : `L'appli joue la ${S.hand === 'R' ? 'main gauche' : 'main droite'} pour toi`}</small>
        <label>Vitesse</label>${seg('speed', [['0.5', '🐢 50 %'], ['0.75', '🚶 75 %'], ['1', '🏃 100 %']])}
        <label>Noms des notes</label>${seg('names', { true: 'Do Ré Mi', false: 'Masqués' })}
      </div>
      ${[1, 2, 3].map((lv) => { const list = SONGS.filter((s) => s.level === lv); return `<h4 class="pn-lvlhead l${lv}">${'♪'.repeat(lv)} ${['', 'Facile', 'Moyen', 'Difficile'][lv]} <small>${list.length} morceaux</small></h4>
      <div class="pn-songs">${list.map((s) => { const b = bestOf(s.id); return `<div class="pn-song">
        <div class="pn-lvl l${s.level}">${'♪'.repeat(s.level)}</div>
        <div class="pn-info"><b>${s.title}</b><small>${s.by}</small><span class="pn-stars">${stars(b.stars)}${b.score ? ` <em>${b.score} pts</em>` : ''}</span></div>
        <button class="pn-listen" data-listen="${s.id}" aria-label="Écouter">🔊</button>
        <button class="pn-play" data-song="${s.id}">Jouer</button></div>`; }).join('')}</div>`; }).join('')}
      <button class="btn ghost pn-intro" data-a="intro">🎬 Revoir l'intro</button>
    </div>`;
    root.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      fx.tap();
      if (b.dataset.inst) { S.inst = b.dataset.inst; save(); playNote(S.inst, 60, 0.4); playNote(S.inst, 64, 0.4); playNote(S.inst, 67, 0.6); return menu(); }
      const sg = b.closest('.pn-seg'); if (sg) { const k = sg.dataset.k, v = b.dataset.v; S[k] = k === 'speed' ? +v : k === 'names' ? v === 'true' : v; save(); return menu(); }
      if (b.dataset.song) return play(SONGS.find((s) => s.id === b.dataset.song));
      if (b.dataset.listen) return play(SONGS.find((s) => s.id === b.dataset.listen), true);
      if (b.dataset.a === 'free') return free();
      if (b.dataset.a === 'intro') playIntro?.();
    };
  }

  function stopView() { view?.destroy(); view = null; root.onclick = null; }

  // ---------- clavier : géométrie, dessin, toucher ----------
  function layoutKeys(lo, hi, x, y, w, h) {
    const whites = []; for (let m = lo; m <= hi; m++) if (!isBlack(m)) whites.push(m);
    const ww = w / whites.length, keys = new Map();
    whites.forEach((m, i) => keys.set(m, { m, x: x + i * ww, y, w: ww, h, black: false }));
    for (let m = lo; m <= hi; m++) if (isBlack(m) && keys.has(m - 1)) { const L = keys.get(m - 1), bw = ww * 0.62; keys.set(m, { m, x: L.x + ww - bw / 2, y, w: bw, h: h * 0.62, black: true }); }
    return { lo, hi, x, y, w, h, ww, keys };
  }
  const keyAt = (K, px, py) => {
    if (py < K.y || py > K.y + K.h || px < K.x || px > K.x + K.w) return null;
    for (const k of K.keys.values()) if (k.black && px >= k.x && px <= k.x + k.w && py <= k.y + k.h) return k.m;
    for (const k of K.keys.values()) if (!k.black && px >= k.x && px < k.x + k.w) return k.m;
    return null;
  };
  function drawKeys(g, K, lit, opts = {}) {
    const r = Math.min(6, K.ww * 0.18);
    // fond du clavier (feutre rouge)
    g.fillStyle = '#5a0c14'; g.fillRect(K.x, K.y - 4, K.w, 4);
    for (const k of K.keys.values()) {
      if (k.black) continue;
      const L = lit.get(k.m);
      const gr = g.createLinearGradient(0, k.y, 0, k.y + k.h);
      if (L) { gr.addColorStop(0, L.color); gr.addColorStop(1, shade(L.color, -0.25)); } else { gr.addColorStop(0, '#f4f1ea'); gr.addColorStop(0.85, '#ffffff'); gr.addColorStop(1, '#d8d3c8'); }
      g.fillStyle = gr; g.beginPath(); g.roundRect(k.x + 0.5, k.y + (L ? 2 : 0), k.w - 1, k.h - (L ? 2 : 0), [0, 0, r, r]); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.stroke();
      if (opts.hint?.has(k.m)) { g.save(); g.strokeStyle = opts.hint.get(k.m); g.lineWidth = 3; g.globalAlpha = 0.55 + 0.45 * Math.sin(performance.now() / 160); g.beginPath(); g.roundRect(k.x + 2, k.y + k.h * 0.55, k.w - 4, k.h * 0.43, r); g.stroke(); g.restore(); }
      if (opts.names && K.ww > 15) {
        g.fillStyle = L ? '#fff' : k.m % 12 === 0 ? '#c0392b' : '#8a8478'; g.font = `800 ${Math.min(13, K.ww * 0.34)}px system-ui`; g.textAlign = 'center';
        g.fillText(noteName(k.m), k.x + k.w / 2, k.y + k.h - 8);
        if (k.m % 12 === 0) { g.font = `700 ${Math.min(10, K.ww * 0.26)}px system-ui`; g.fillText(Math.floor(k.m / 12) - 1, k.x + k.w / 2, k.y + k.h - 8 - Math.min(13, K.ww * 0.34)); }
      }
    }
    for (const k of K.keys.values()) {
      if (!k.black) continue;
      const L = lit.get(k.m);
      const gr = g.createLinearGradient(0, k.y, 0, k.y + k.h);
      if (L) { gr.addColorStop(0, shade(L.color, -0.3)); gr.addColorStop(1, L.color); } else { gr.addColorStop(0, '#111'); gr.addColorStop(0.8, '#2b2b2b'); gr.addColorStop(1, '#3d3d3d'); }
      g.fillStyle = gr; g.beginPath(); g.roundRect(k.x, k.y, k.w, k.h, [0, 0, r * 0.6, r * 0.6]); g.fill();
      if (!L) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(k.x + k.w * 0.18, k.y + 2, k.w * 0.16, k.h - 8); }
      if (opts.hint?.has(k.m)) { g.save(); g.strokeStyle = opts.hint.get(k.m); g.lineWidth = 3; g.globalAlpha = 0.55 + 0.45 * Math.sin(performance.now() / 160); g.strokeRect(k.x + 1.5, k.y + 1.5, k.w - 3, k.h - 3); g.restore(); }
    }
    // ombre sous le rebord
    const sh = g.createLinearGradient(0, K.y, 0, K.y + 10); sh.addColorStop(0, 'rgba(0,0,0,.45)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(K.x, K.y, K.w, 10);
  }

  // canevas plein écran + gestion multi-doigts
  function stage(extraTop) {
    root.innerHTML = `<div class="pn-stage">${extraTop}<div class="pn-canvas"><canvas></canvas><div class="pn-over"></div></div></div>`;
    const cv = root.querySelector('canvas'), g = cv.getContext('2d');
    const st = { cv, g, W: 0, H: 0, dpr: 1, over: root.querySelector('.pn-over') };
    const fit = () => { const r = cv.parentElement.getBoundingClientRect(); st.dpr = Math.min(window.devicePixelRatio || 1, 2.5); st.W = r.width; st.H = r.height; cv.width = Math.round(r.width * st.dpr); cv.height = Math.round(r.height * st.dpr); st.onResize?.(); };
    st.ro = new ResizeObserver(fit); st.ro.observe(cv.parentElement); fit();
    return st;
  }
  function touchInput(st, hit, down, up) {
    const ptrs = new Map();
    const pos = (e) => { const r = st.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    st.cv.addEventListener('pointerdown', (e) => { e.preventDefault(); st.cv.setPointerCapture(e.pointerId); const m = hit(...pos(e)); ptrs.set(e.pointerId, m); if (m != null) down(m, e); });
    st.cv.addEventListener('pointermove', (e) => { if (!ptrs.has(e.pointerId)) return; const m = hit(...pos(e)), o = ptrs.get(e.pointerId); if (m !== o) { if (o != null) up(o); if (m != null) down(m, e); ptrs.set(e.pointerId, m); } });
    const end = (e) => { if (!ptrs.has(e.pointerId)) return; const o = ptrs.get(e.pointerId); ptrs.delete(e.pointerId); if (o != null) up(o); };
    st.cv.addEventListener('pointerup', end); st.cv.addEventListener('pointercancel', end);
    st.cv.addEventListener('contextmenu', (e) => e.preventDefault());
    const held = new Set();
    const kd = (e) => { if (e.repeat || !(e.code in KEYMAP) || e.ctrlKey || e.metaKey) return; const m = (st.kbBase || 60) + KEYMAP[e.code]; held.add(e.code); down(m, e); };
    const ku = (e) => { if (!held.has(e.code)) return; held.delete(e.code); up((st.kbBase || 60) + KEYMAP[e.code]); };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    return () => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }

  // ---------- Jeu libre ----------
  function free() {
    stopView();
    title.textContent = 'Jeu libre';
    let oct = 4, rec = null, recording = false, replay = null;
    const st = stage(`<div class="pn-bar">
      <select class="pn-sel">${Object.entries(INSTRUMENTS).map(([k, I]) => `<option value="${k}" ${S.inst === k ? 'selected' : ''}>${I.icon} ${I.name}</option>`).join('')}</select>
      <button data-a="down">◀</button><span class="pn-oct"></span><button data-a="up">▶</button>
      <button data-a="rows" class="pn-rows"></button>
      <button data-a="rec" class="pn-rec">⏺</button><button data-a="replay" class="pn-rep" disabled>▶️</button></div>`);
    const bar = root.querySelector('.pn-bar');
    const sync = () => {
      bar.querySelector('.pn-oct').textContent = S.rows === 2 ? `Do${oct}–Si${oct + 3}` : `Do${oct}–Do${oct + 2}`;
      bar.querySelector('.pn-rows').textContent = S.rows === 2 ? '1 clavier' : '2 claviers';
      bar.querySelector('.pn-rec').classList.toggle('on', recording); bar.querySelector('.pn-rep').disabled = !rec?.length || recording;
      st.kbBase = 12 * (oct + 1);
    };
    const voices = new Map(), lit = new Map(), trails = [], sparks = [];
    let boards = [];
    st.onResize = () => {
      const W = st.W, H = st.H, n = S.rows === 2 ? 2 : 1;
      const kh = Math.min(H * (n === 2 ? 0.34 : 0.42), 240);
      boards = [];
      if (n === 1) boards.push(layoutKeys(12 * (oct + 1), 12 * (oct + 3), 6, H - kh - 6, W - 12, kh));
      else { boards.push(layoutKeys(12 * (oct + 3), 12 * (oct + 5) - 1, 6, H - kh * 2 - 16, W - 12, kh)); boards.push(layoutKeys(12 * (oct + 1), 12 * (oct + 3) - 1, 6, H - kh - 6, W - 12, kh)); }
    };
    st.onResize(); sync();
    const hitTest = (x, y) => { for (const K of boards) { const m = keyAt(K, x, y); if (m != null) return m; } return null; };
    const press = (m, fromRec) => {
      if (voices.has(m)) voices.get(m).stop();
      voices.set(m, noteOn(S.inst, m, 0.85));
      lit.set(m, { color: COL[m < 60 ? 'L' : 'R'] });
      const K = boards.find((b) => b.keys.has(m));
      if (K) { const k = K.keys.get(m); trails.push({ m, x: k.x + (k.black ? 0 : k.w * 0.15), w: k.black ? k.w : k.w * 0.7, y0: K.y, top: K.y, held: true, color: m < 60 ? COL.L : COL.R, black: k.black }); for (let i = 0; i < 8; i++) sparks.push({ x: k.x + k.w / 2, y: K.y, vx: (Math.random() - 0.5) * 160, vy: -80 - Math.random() * 160, t: 0, c: m < 60 ? COL.L : COL.R }); }
      if (recording && !fromRec) rec.push({ t: performance.now() - rec.t0, m, on: true });
    };
    const release = (m, fromRec) => {
      voices.get(m)?.stop(); voices.delete(m); lit.delete(m);
      trails.forEach((tr) => { if (tr.m === m && tr.held) tr.held = false; });
      if (recording && !fromRec) rec.push({ t: performance.now() - rec.t0, m, on: false });
    };
    const offKb = touchInput(st, hitTest, (m) => press(m), (m) => release(m));
    bar.onchange = (e) => { S.inst = e.target.value; save(); };
    bar.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return; fx.tap();
      const a = b.dataset.a;
      if (a === 'down' && oct > 1) oct--;
      if (a === 'up' && oct < (S.rows === 2 ? 4 : 6)) oct++;
      if (a === 'rows') { S.rows = S.rows === 2 ? 1 : 2; if (S.rows === 2 && oct > 4) oct = 4; if (S.rows === 2 && oct > 3) oct = 3; save(); }
      if (a === 'rec') { if (recording) { recording = false; rec.dur = performance.now() - rec.t0; } else { rec = []; rec.t0 = performance.now(); recording = true; } }
      if (a === 'replay' && rec?.length) {
        replay?.forEach(clearTimeout);
        replay = rec.map((ev) => setTimeout(() => (ev.on ? press(ev.m, true) : release(ev.m, true)), ev.t));
      }
      st.onResize(); sync();
    };
    let raf = 0, last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const { g, W, H, dpr } = st; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0b0820'); bg.addColorStop(1, '#1d1240'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      // traînées lumineuses qui montent depuis les touches
      const topY = boards[0].y;
      g.save(); g.beginPath(); g.rect(0, 0, W, topY - 4); g.clip();
      for (let i = trails.length - 1; i >= 0; i--) {
        const tr = trails[i]; const v = 150 * dt;
        tr.top -= v; if (!tr.held) tr.y0 -= v;
        const bottom = Math.min(tr.y0, topY - 4);
        if (bottom < -20) { trails.splice(i, 1); continue; }
        if (tr.y0 > topY && !tr.held) tr.y0 = topY;
        const y1 = Math.max(tr.top, -20);
        if (bottom > y1) { g.shadowColor = tr.color; g.shadowBlur = 14; g.fillStyle = tr.color; g.globalAlpha = 0.85; g.beginPath(); g.roundRect(tr.x, y1, tr.w, bottom - y1, 5); g.fill(); }
      }
      g.restore(); g.globalAlpha = 1; g.shadowBlur = 0;
      for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; s.vy += 300 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.t > 0.6) { sparks.splice(i, 1); continue; } g.globalAlpha = 1 - s.t / 0.6; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.2, 0, Math.PI * 2); g.fill(); }
      g.globalAlpha = 1;
      if (recording) { g.fillStyle = '#ff4757'; g.globalAlpha = 0.6 + 0.4 * Math.sin(now / 200); g.beginPath(); g.arc(18, 18, 7, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; g.fillStyle = '#fff'; g.font = '700 13px system-ui'; g.textAlign = 'left'; g.fillText('Enregistrement…', 32, 23); }
      for (const K of boards) drawKeys(g, K, lit, { names: S.names });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    view = { destroy() { cancelAnimationFrame(raf); offKb(); st.ro.disconnect(); replay?.forEach(clearTimeout); voices.forEach((v) => v.stop()); } };
  }

  // ---------- Morceau : apprendre et marquer des points ----------
  function play(song, listen = false) {
    stopView();
    title.textContent = song.title;
    const speed = listen ? 1 : S.speed, mode = S.mode, hand = S.hand;
    const mine = (n) => !listen && (hand === 'B' || n.hand === hand);
    const st = stage(`<div class="pn-hud">
      <div class="pn-score"><b>0</b><small>points</small></div>
      <div class="pn-combo"><b>×0</b><small>combo</small></div>
      <div class="pn-mode">${listen ? '🔊 Écoute' : `${MODES[mode].icon} ${MODES[mode].name} · ${HANDS[hand]}${speed < 1 ? ` · ${speed * 100} %` : ''}`}</div>
      <button data-a="pause" class="pn-pz">⏸</button></div><div class="pn-prog"><i></i></div>`);
    const hud = root.querySelector('.pn-hud'), progEl = root.querySelector('.pn-prog i');
    const notes = song.notes.map((n) => ({ ...n, mine: mine(n), hit: false, miss: false, played: false }));
    const minesArr = notes.filter((n) => n.mine);
    // clavier réduit aux notes que je dois jouer (les touches plus larges sur téléphone)
    const shown = minesArr.length ? minesArr : notes;
    let lo = Math.min(...shown.map((n) => n.m)) - 1, hi = Math.max(...shown.map((n) => n.m)) + 1;
    while (isBlack(lo)) lo--; while (isBlack(hi)) hi++;
    // au moins 2 octaves visibles
    while (hi - lo < 16) { if (lo > 36) lo--; if (hi - lo < 16) hi++; while (isBlack(lo)) lo--; while (isBlack(hi)) hi++; }
    let K = null, hitY = 0, pps = 0;
    st.onResize = () => {
      const W = st.W, H = st.H, kh = Math.min(H * 0.26, 170);
      K = layoutKeys(lo, hi, 4, H - kh - 4, W - 8, kh); hitY = K.y - 4;
      pps = hitY / 2.6; // 2,6 s de morceau visibles au-dessus du clavier
    };
    st.onResize();
    st.kbBase = 12 * (Math.floor((minesArr.length ? Math.min(...minesArr.map((n) => n.m)) : 60) / 12));
    const lead = Math.min(3, song.spb * song.beats * 2);
    let t = -lead, paused = false, over = false, lastBeat = -99;
    const voices = new Map(), lit = new Map(), sparks = [], pops = [];
    const stat = { score: 0, combo: 0, maxCombo: 0, perfect: 0, good: 0, ok: 0, miss: 0, wrong: 0, correct: 0 };
    const hudUpd = () => { hud.querySelector('.pn-score b').textContent = stat.score; hud.querySelector('.pn-combo b').textContent = `×${stat.combo}`; };
    const pop = (txt, color, m) => { const k = K.keys.get(m); pops.push({ txt, color, x: k ? k.x + k.w / 2 : st.W / 2, y: hitY - 20, t: 0 }); };
    const sparkle = (m, color) => { const k = K.keys.get(m); if (!k) return; for (let i = 0; i < 14; i++) sparks.push({ x: k.x + k.w / 2, y: hitY, vx: (Math.random() - 0.5) * 220, vy: -60 - Math.random() * 220, t: 0, c: color }); };
    const good = (n, label, pts, color) => {
      n.hit = true; stat.combo++; stat.maxCombo = Math.max(stat.maxCombo, stat.combo); stat.correct++;
      stat.score += Math.round(pts * (1 + Math.min(stat.combo, 50) / 50) * (0.5 + speed / 2));
      n.pts = pts; pop(label, color, n.m); sparkle(n.m, COL[n.hand]); hudUpd();
    };
    const bad = (m, label) => { stat.combo = 0; pop(label, '#ff4757', m); hudUpd(); };
    // prochain groupe de notes à jouer (mode attente)
    const nextGroup = () => { let tt = null; for (const n of minesArr) if (!n.hit) { tt = n.time; break; } return tt == null ? null : minesArr.filter((n) => !n.hit && Math.abs(n.time - tt) < 0.02); };

    const press = (m) => {
      if (paused || over) return;
      if (voices.has(m)) voices.get(m).stop();
      voices.set(m, noteOn(S.inst, m, 0.85));
      if (listen) { lit.set(m, { color: '#ffd34d' }); return; }
      if (mode === 'wait') {
        const grp = nextGroup(), n = grp?.find((q) => q.m === m && q.time - t < 0.6);
        if (n) { good(n, 'Juste !', 100, '#2ecc71'); lit.set(m, { color: '#2ecc71' }); }
        else { stat.wrong++; bad(m, '✗'); lit.set(m, { color: '#ff4757' }); }
      } else {
        let best = null;
        for (const n of minesArr) if (!n.hit && !n.miss && n.m === m) { const d = Math.abs(n.time - t) / speed; if (d < 0.3 && (!best || d < best.d)) best = { n, d }; }
        if (best) {
          const d = best.d;
          if (d <= 0.07) { stat.perfect++; good(best.n, 'Parfait !', 100, '#ffd34d'); }
          else if (d <= 0.15) { stat.good++; good(best.n, 'Bien', 70, '#2ecc71'); }
          else { stat.ok++; good(best.n, best.n.time > t ? 'Trop tôt' : 'Trop tard', 40, '#3ad1ff'); }
          lit.set(m, { color: '#2ecc71' });
        } else { stat.wrong++; bad(m, 'Fausse note'); lit.set(m, { color: '#ff4757' }); }
      }
    };
    const release = (m) => { voices.get(m)?.stop(); voices.delete(m); lit.delete(m); };
    const offKb = touchInput(st, (x, y) => keyAt(K, x, y), press, release);
    const autoLit = new Map();

    const finish = () => {
      over = true;
      let acc, stars;
      if (listen) return menu();
      if (mode === 'wait') acc = stat.correct / Math.max(1, stat.correct + stat.wrong);
      else acc = minesArr.reduce((a, n) => a + (n.pts || 0), 0) / Math.max(1, minesArr.length * 100) - stat.wrong * 0.01;
      acc = Math.max(0, Math.min(1, acc));
      stars = acc >= 0.9 ? 3 : acc >= 0.75 ? 2 : acc >= 0.5 ? 1 : 0;
      const key = `${song.id}:${mode}:${hand}`, prev = data.best[key];
      const record = !prev || stat.score > prev.score;
      if (record) data.best[key] = { score: stat.score, stars: Math.max(stars, prev?.stars || 0), acc: Math.round(acc * 100) };
      else if (stars > prev.stars) prev.stars = stars;
      save();
      stars ? fx.win?.() : fx.lose?.();
      st.over.innerHTML = `<div class="pn-result">
        <div class="pn-rstars">${'★'.repeat(stars)}<i>${'★'.repeat(3 - stars)}</i></div>
        <h2>${stars === 3 ? 'Magnifique !' : stars === 2 ? 'Très bien !' : stars === 1 ? 'Pas mal !' : 'Continue à t\'entraîner'}</h2>
        <div class="pn-big">${stat.score} <small>points${record ? ' · 🏆 record' : ''}</small></div>
        <div class="pn-rgrid">
          <span><b>${Math.round(acc * 100)} %</b>précision</span>
          ${mode === 'tempo' ? `<span><b>${stat.perfect}</b>parfaits</span><span><b>${stat.good + stat.ok}</b>bien</span><span><b>${stat.miss}</b>ratées</span>` : `<span><b>${stat.correct}</b>justes</span>`}
          <span><b>${stat.wrong}</b>fausses notes</span><span><b>×${stat.maxCombo}</b>meilleur combo</span>
        </div>
        <div class="pn-rbtns"><button data-a="again" class="btn primary">🔁 Rejouer</button><button data-a="menu" class="btn ghost">🎼 Morceaux</button></div></div>`;
      st.over.classList.add('show');
    };
    st.over.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; fx.tap(); if (b.dataset.a === 'again') play(song, listen); if (b.dataset.a === 'menu') menu(); if (b.dataset.a === 'resume') { paused = false; st.over.classList.remove('show'); } if (b.dataset.a === 'restart') play(song, listen); };
    hud.onclick = (e) => {
      if (!e.target.closest('[data-a="pause"]') || over) return; fx.tap(); paused = true;
      st.over.innerHTML = `<div class="pn-result"><h2>Pause</h2><div class="pn-rbtns"><button data-a="resume" class="btn primary">▶️ Reprendre</button><button data-a="restart" class="btn ghost">🔁 Recommencer</button><button data-a="menu" class="btn ghost">🎼 Morceaux</button></div></div>`;
      st.over.classList.add('show');
    };

    let raf = 0, last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!paused && !over) {
        let nt = t + dt * speed;
        // mode attente : la musique s'arrête sur la prochaine note à jouer
        if (mode === 'wait' && !listen) { const grp = nextGroup(); if (grp && nt >= grp[0].time) nt = Math.max(t, grp[0].time); }
        t = nt;
        // décompte : un clic par temps
        if (t < 0) { const b = Math.floor(t / song.spb); if (b !== lastBeat) { lastBeat = b; fx.tick?.(); } }
        for (const n of notes) {
          if (!n.mine && !n.played && n.time <= t) { n.played = true; playNote(S.inst, n.m, n.dur / speed, n.hand === 'L' ? 0.55 : 0.7); autoLit.set(n, true); }
          if (n.mine && mode === 'tempo' && !n.hit && !n.miss && (t - n.time) / speed > 0.3) { n.miss = true; stat.miss++; bad(n.m, 'Raté'); }
        }
        if (t > song.length + 0.8) finish();
      }
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    function draw(now, dt) {
      const { g, W, H, dpr } = st; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#07061a'); bg.addColorStop(1, '#1a1038'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      // couloirs des touches noires
      g.fillStyle = 'rgba(255,255,255,.025)'; for (const k of K.keys.values()) if (k.black) g.fillRect(k.x, 0, k.w, hitY);
      g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1; for (const k of K.keys.values()) if (!k.black && k.m % 12 === 0) { g.beginPath(); g.moveTo(k.x, 0); g.lineTo(k.x, hitY); g.stroke(); }
      // barres de mesure
      const bar = song.spb * song.beats;
      g.font = '700 11px system-ui'; g.textAlign = 'left';
      for (let b = Math.max(0, Math.floor(t / bar)); b * bar < t + 2.8; b++) {
        const y = hitY - (b * bar - t) * pps; if (y < 0 || y > hitY) continue;
        g.strokeStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.35)'; g.fillText(b + 1, 4, y - 3);
      }
      // notes qui descendent
      g.save(); g.beginPath(); g.rect(0, 0, W, hitY); g.clip();
      const grp = mode === 'wait' && !listen ? nextGroup() : null;
      for (const n of notes) {
        const yb = hitY - (n.time - t) * pps, yt = yb - n.dur * pps;
        if (yt > hitY || yb < -10) continue;
        const k = K.keys.get(n.m); if (!k) continue;
        const c = COL[n.hand], x = k.x + (k.black ? 1 : 2), w = k.w - (k.black ? 2 : 4), h = Math.max(6, yb - yt - 2);
        g.globalAlpha = n.mine ? (n.miss ? 0.3 : 1) : 0.33;
        const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, n.hit ? '#9ff7c0' : shade(c, 0.12)); gr.addColorStop(1, n.hit ? '#2ecc71' : shade(c, -0.22));
        if (n.mine && !n.hit && !n.miss) { g.shadowColor = c; g.shadowBlur = 10; }
        g.fillStyle = n.miss ? '#666' : gr; g.beginPath(); g.roundRect(x, yb - h, w, h, Math.min(6, w / 3)); g.fill();
        g.shadowBlur = 0;
        if (grp?.includes(n)) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.globalAlpha = 0.6 + 0.4 * Math.sin(now / 150); g.stroke(); }
        if (S.names && n.mine && w > 13 && h > 16) { g.globalAlpha = 0.95; g.fillStyle = '#06101e'; g.font = `800 ${Math.min(12, w * 0.42)}px system-ui`; g.textAlign = 'center'; g.fillText(noteName(n.m).replace('♯', '#'), x + w / 2, yb - 5); }
      }
      g.restore(); g.globalAlpha = 1;
      // ligne de frappe
      const hl = g.createLinearGradient(0, hitY - 6, 0, hitY + 2); hl.addColorStop(0, 'rgba(255,211,77,0)'); hl.addColorStop(1, 'rgba(255,211,77,.8)'); g.fillStyle = hl; g.fillRect(0, hitY - 6, W, 8);
      // touches allumées : les miennes + celles jouées par l'appli
      const L = new Map(lit);
      for (const [n] of autoLit) { if (t > n.time + n.dur || t < n.time) { autoLit.delete(n); continue; } if (!L.has(n.m)) L.set(n.m, { color: shade(COL[n.hand], -0.05) }); }
      const hint = new Map(); if (grp) for (const n of grp) hint.set(n.m, COL[n.hand]);
      drawKeys(g, K, L, { names: S.names, hint });
      // étincelles et appréciations
      for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.t += dt; s.vy += 420 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.t > 0.55) { sparks.splice(i, 1); continue; } g.globalAlpha = 1 - s.t / 0.55; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.4, 0, Math.PI * 2); g.fill(); }
      for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += dt; if (p.t > 0.8) { pops.splice(i, 1); continue; } g.globalAlpha = 1 - p.t / 0.8; g.fillStyle = p.color; g.font = `900 ${16 + (1 - p.t) * 4}px system-ui`; g.textAlign = 'center'; g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 3; g.strokeText(p.txt, p.x, p.y - p.t * 40); g.fillText(p.txt, p.x, p.y - p.t * 40); }
      g.globalAlpha = 1;
      // décompte
      if (t < 0 && !over) { const n = Math.ceil(-t / song.spb); g.fillStyle = 'rgba(255,255,255,.9)'; g.font = '900 64px system-ui'; g.textAlign = 'center'; g.fillText(n, W / 2, hitY * 0.45); g.font = '700 15px system-ui'; g.fillText(listen ? 'Écoute le morceau' : mode === 'wait' ? 'Joue les notes quand elles touchent la ligne' : 'Joue en rythme !', W / 2, hitY * 0.45 + 34); }
      if (mode === 'wait' && grp && Math.abs(grp[0].time - t) < 0.001 && !over && !paused) { g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '700 13px system-ui'; g.textAlign = 'center'; g.fillText(`À toi : ${grp.map((n) => noteName(n.m)).join(' + ')}`, W / 2, hitY - 30); }
      if (K.ww < 19 && H > W) { g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(W / 2 - 150, 8, 300, 26, 13); g.fill(); g.fillStyle = '#ffd34d'; g.font = '700 12px system-ui'; g.textAlign = 'center'; g.fillText('📱 Tourne le téléphone pour un plus grand clavier', W / 2, 25); }
      progEl.style.width = `${Math.max(0, Math.min(100, (t / song.length) * 100))}%`;
    }
    root._pnTest = { press, release, mine: () => minesArr, t: () => t, stat };
    raf = requestAnimationFrame(loop);
    view = { destroy() { cancelAnimationFrame(raf); offKb(); st.ro.disconnect(); voices.forEach((v) => v.stop()); } };
  }

  menu();
  return {
    back() { if (view) { menu(); return true; } return false; },
    refresh() { if (!view) menu(); },
    stop() { stopView(); },
  };
}

function shade(hex, a) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v + a * 255)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
