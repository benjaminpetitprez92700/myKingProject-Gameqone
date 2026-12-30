// Os & Flèches — menu (PLAY / SHOP), choix du mode, boutique (skins + compétences), partie et résultats.
// La partie se joue à l'horizontale : si le téléphone est tenu droit, l'écran de jeu est tourné d'un quart de tour.
import { SKINS, THEMES, W, drawSkeleton, drawZombie, drawBoard, setH } from './art.js';
import { Match, SKILLS, LEVELS, SK_UNLOCK, SK_CD } from './engine.js';
import { sfx, startMusic, stopMusicLoop } from './sound.js';

const MODES = [
  { id: 'bot', name: '1 v Bot', icon: '🧟', desc: "Toi, le squelette à gauche, contre le monstre à droite. Flèche sur le monstre : +1 point. Flèche dans le mur derrière lui : −1. Tous les 10 points, le décor change et un nouveau monstre arrive avec sa capacité : " + LEVELS.map((L) => `${L.name} (${L.ability})`).join(', ') + '. 5 vies : va le plus loin possible !' },
  { id: 'duel', name: '2 v 2', icon: '⚔️', desc: "Deux squelettes face à face sur le même téléphone, tenu à l'horizontale : joueur 1 à gauche, joueur 2 à droite. 5 vies chacun, le dernier debout gagne ! Points : 1 par seconde, +3 par touche ; le décor change tous les 10 points." },
  { id: 'waves', name: 'Vagues de zombies', icon: '🌊', desc: 'Des vagues de zombies de plus en plus forts : casqués, sprinteurs, brutes… et un Nécromancien toutes les 5 vagues. Le décor change tous les 5 vagues.' },
];
const MAX_EQ = 3;
const CTRLS = [
  { id: 'drag', icon: '👆', name: 'Glisser le doigt', desc: 'Pose le doigt sur l’écran et glisse vers le haut ou le bas : le squelette suit ton doigt.' },
  { id: 'arrows', icon: '⬆️', name: 'Flèches', desc: 'Deux boutons ▲ ▼ en bas à gauche : maintiens pour monter ou descendre.' },
  { id: 'joy', icon: '🕹️', name: 'Joystick', desc: 'Un joystick en bas à gauche : pousse-le vers le haut ou le bas, plus tu pousses plus tu vas vite.' },
];

export function mountSkel({ root, fx, getData, saveData, replayIntro }) {
  const d = Object.assign({ bones: 0, owned: ['skel'], skin: 'skel', skin2: 'skel', best: { bot: 0, waves: 0, wave: 0, duel: [0, 0] }, mode: 'bot', theme: 0, skOwned: ['rafale', 'pluie'], skEq: ['rafale', 'pluie'], shopTab: 'skins', ctrl: 'drag' }, getData() || {});
  d.best = Object.assign({ bot: 0, waves: 0, wave: 0, duel: [0, 0] }, d.best);
  for (const id of ['pluie', 'rafale']) if (!d.skOwned.includes(id)) { d.skOwned.unshift(id); if (d.skEq.length < MAX_EQ) d.skEq.unshift(id); }
  d.skEq = d.skEq.filter((id) => d.skOwned.includes(id)).slice(0, MAX_EQ);
  const save = () => saveData({ ...d });
  let view = 'menu', match = null, play = null, raf = 0, poll = 0;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tap = () => { fx?.tap?.(); };
  const SK = (id) => SKILLS.find((s) => s.id === id);

  const preview = (cv, draw) => { const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr); draw(c, cv.clientWidth, cv.clientHeight); };

  // ---------- menu principal : PLAY / SHOP ----------
  function menu() {
    view = 'menu'; startMusic('menu');
    root.innerHTML = `
      <div class="sk-hero"><canvas class="sk-herocv"></canvas><div class="sk-logo"><b>OS</b><i>&amp;</i><b>FLÈCHES</b></div></div>
      <div class="sk-bones">🦴 <b>${d.bones}</b> os · <span>record 1 v Bot : <b>${d.best.bot}</b> · vagues : <b>${d.best.wave}</b></span></div>
      <button class="btn primary sk-mainbtn sk-playbtn" data-a="play">▶ PLAY</button>
      <button class="btn sk-mainbtn sk-shopbtn" data-a="shop">🛒 SHOP<small>skins · compétences</small></button>
      <div class="sk-eqline">Compétences équipées : ${d.skEq.map((id) => `<span>${SK(id).icon} ${esc(SK(id).name)}</span>`).join('') || '<i>aucune</i>'}</div>
      <div class="sk-row"><button class="btn ghost" data-a="settings">⚙️ Paramètres</button><button class="btn ghost" data-a="intro">🎬 Revoir l'intro</button></div>
      <div class="sk-help"><b>Comment jouer</b> : tiens le téléphone à l'horizontale, ton squelette est à gauche. Déplace-le (${CTRLS.find((x) => x.id === d.ctrl)?.name.toLowerCase()}, à changer dans ⚙️ Paramètres), maintiens 🏹 pour tirer. Tous les 10 points : nouveau décor, nouveau monstre. À <b>${SK_UNLOCK} points</b>, tes compétences apparaissent avec un compte à rebours de ${SK_CD} s : à 0, touche-les pour les lancer. Bulles bonus : 🔱 triple tir, 🎯 arbalète, 🗡️ épées, 🔥 feu, 🛡️ bouclier, ❤️ vie. Au clavier : ↑ ↓, espace, et 1 2 3 pour les compétences.</div>`;
    root.querySelector('[data-a="play"]').onclick = () => { tap(); modes(); };
    root.querySelector('[data-a="shop"]').onclick = () => { tap(); shop(); };
    root.querySelector('[data-a="intro"]').onclick = () => { tap(); replayIntro?.(); };
    root.querySelector('[data-a="settings"]').onclick = () => { tap(); settings(); };
    hero(root.querySelector('.sk-herocv'));
  }
  function hero(cv) {
    cancelAnimationFrame(raf);
    const t0 = performance.now(), v0 = view;
    const anim = () => {
      if (view !== v0 || !cv.isConnected) return;
      raf = requestAnimationFrame(anim);
      preview(cv, (c, w, h) => {
        const t = (performance.now() - t0) / 1000, s = h / 230;
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#1f3a2a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.save(); c.shadowColor = '#fff6d0'; c.shadowBlur = 30; c.fillStyle = '#f8f1d2'; c.beginPath(); c.arc(w * 0.5, h * 0.3, 20 * s, 0, 7); c.fill(); c.restore();
        // zombie à gauche, squelette à droite, comme en jeu
        c.save(); c.translate(w * 0.8, h * 0.92 + Math.sin(t * 0.9) * 4); c.scale(-s, s); drawZombie(c, { t, walk: Math.sin(t * 0.6), throw: (t % 2) > 1.6 ? 1 : 0 }); c.restore();
        c.save(); c.translate(w * 0.2, h * 0.95 + Math.sin(t * 1.1 + 1) * 4); c.scale(-s * 1.1, s * 1.1); drawSkeleton(c, { skin: d.skin, t, walk: Math.sin(t * 0.8) * 0.6, draw: (t % 1.4) < 0.3 ? 1 : 0, aim: 'side' }); c.restore();
        const k = (t % 1.4) / 1.4, ax = w * 0.2 + 40 * s + k * w * 0.52, ay = h * 0.6;
        c.save(); c.translate(ax, ay); c.scale(-1, 1); c.fillStyle = '#c9ced6'; c.fillRect(-12, -1, 24, 2); c.beginPath(); c.moveTo(-18, 0); c.lineTo(-11, -3.5); c.lineTo(-11, 3.5); c.fill(); c.restore();
      });
    };
    anim();
  }

  // ---------- paramètres : choix des contrôles ----------
  function settings() {
    view = 'settings';
    root.innerHTML = `<h3 class="sk-h3">⚙️ Paramètres</h3><label class="sk-lab">Contrôles pour déplacer le squelette</label>
      <div class="sk-skills-shop">${CTRLS.map((x) => `<button class="sk-skcard sk-ctrl ${d.ctrl === x.id ? 'on' : ''}" data-c="${x.id}"><span class="sk-skic">${x.icon}</span><div><b>${x.name}</b><small>${x.desc}</small></div><span class="sk-tag">${d.ctrl === x.id ? '✔' : ''}</span></button>`).join('')}</div>
      <p class="sk-desc small">Tir : maintiens le bouton 🏹. Au clavier : ↑ ↓ pour bouger, espace pour tirer, 1 2 3 pour les compétences.</p>
      <button class="btn ghost sk-big" data-a="back">‹ Menu</button>`;
    root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { d.ctrl = b.dataset.c; save(); tap(); settings(); }));
    root.querySelector('[data-a="back"]').onclick = () => { tap(); menu(); };
  }

  // ---------- PLAY : choix du mode ----------
  function modes() {
    view = 'modes';
    const M = MODES.find((m) => m.id === d.mode) || MODES[0];
    root.innerHTML = `
      <h3 class="sk-h3">▶ Choisis ton mode</h3>
      <div class="sk-modes">${MODES.map((m) => `<button class="sk-mode ${m.id === d.mode ? 'on' : ''}" data-m="${m.id}"><span>${m.icon}</span><b>${m.name}</b></button>`).join('')}</div>
      <p class="sk-desc">${esc(M.desc)}</p>
      <p class="sk-desc small">🗺️ Le décor change au fil de la partie : ${THEMES.map((t) => `${t.icon} ${t.name}`).join(' → ')}</p>
      ${d.mode === 'duel' ? `<label class="sk-lab">Skin du joueur 2 (à droite)</label><select class="sk-sel" data-k="skin2">${SKINS.filter((s) => d.owned.includes(s.id)).map((s) => `<option value="${s.id}" ${s.id === d.skin2 ? 'selected' : ''}>${s.name}</option>`).join('')}</select>` : ''}
      <div class="sk-eqline">Compétences : ${d.skEq.map((id) => `<span>${SK(id).icon} ${esc(SK(id).name)}</span>`).join('') || '<i>aucune</i>'} <button class="sk-link" data-a="skills">changer</button></div>
      <button class="btn primary sk-big" data-a="go">▶ Lancer la partie</button>
      <button class="btn ghost sk-big" data-a="back">‹ Menu</button>`;
    root.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { d.mode = b.dataset.m; save(); tap(); modes(); }));
    root.querySelectorAll('.sk-sel').forEach((s) => (s.onchange = () => { const k = s.dataset.k; d[k] = s.value; save(); tap(); }));
    root.querySelector('[data-a="go"]').onclick = () => { tap(); start(); };
    root.querySelector('[data-a="back"]').onclick = () => { tap(); menu(); };
    root.querySelector('[data-a="skills"]').onclick = () => { tap(); d.shopTab = 'skills'; shop('modes'); };
  }

  // ---------- SHOP : skins et compétences ----------
  function shop(from = 'menu') {
    view = 'shop'; shop.from = from;
    const tab = d.shopTab === 'skills' ? 'skills' : 'skins';
    root.innerHTML = `<div class="sk-bones">🦴 <b>${d.bones}</b> os <span>· gagne des os en touchant des zombies</span></div>
      <div class="sk-tabs"><button class="${tab === 'skins' ? 'on' : ''}" data-t="skins">🎨 Skins</button><button class="${tab === 'skills' ? 'on' : ''}" data-t="skills">✨ Compétences</button></div>
      ${tab === 'skins' ? `<div class="sk-shop">${SKINS.map((s) => { const own = d.owned.includes(s.id), on = d.skin === s.id;
        return `<div class="sk-card ${on ? 'on' : ''}"><canvas data-sk="${s.id}"></canvas><b>${s.name}</b><small>${esc(s.desc)}</small>
        ${on ? '<span class="sk-tag">✔ Équipé</span>' : own ? `<button class="btn primary" data-eq="${s.id}">Équiper</button>` : `<button class="btn primary" data-buy="${s.id}" ${d.bones < s.price ? 'disabled' : ''}>🦴 ${s.price}</button>`}</div>`; }).join('')}</div>`
      : `<p class="sk-desc">Achète des compétences avec tes os et équipes-en jusqu'à ${MAX_EQ}. En partie, elles apparaissent dès <b>${SK_UNLOCK} points</b> avec un compte à rebours de <b>${SK_CD} s</b> : à 0, touche-les pour les activer, puis le compte à rebours repart.</p>
      <div class="sk-skills-shop">${SKILLS.map((s) => { const own = d.skOwned.includes(s.id), eq = d.skEq.includes(s.id);
        return `<div class="sk-skcard ${eq ? 'on' : ''}"><span class="sk-skic">${s.icon}</span><div><b>${esc(s.name)}</b><small>${esc(s.desc)}</small></div>
        ${!own ? `<button class="btn primary" data-sbuy="${s.id}" ${d.bones < s.price ? 'disabled' : ''}>🦴 ${s.price}</button>` : `<button class="btn ${eq ? 'primary' : ''}" data-seq="${s.id}">${eq ? '✔ Équipée' : 'Équiper'}</button>`}</div>`; }).join('')}</div>`}
      <button class="btn ghost sk-big" data-a="back">‹ Retour</button>`;
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { d.shopTab = b.dataset.t; save(); tap(); shop(from); }));
    root.querySelectorAll('[data-sk]').forEach((cv) => preview(cv, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2550'); g.addColorStop(1, '#10241a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.translate(w / 2 + 14, h - 8); const k = h / 130; c.scale(k, k); drawSkeleton(c, { skin: cv.dataset.sk, t: 1.2, aim: 'side' }); }));
    root.querySelectorAll('[data-buy]').forEach((b) => (b.onclick = () => { const s = SKINS.find((x) => x.id === b.dataset.buy); if (d.bones < s.price) return; d.bones -= s.price; d.owned.push(s.id); d.skin = s.id; save(); sfx.win(); fx?.star?.(2); shop(from); }));
    root.querySelectorAll('[data-eq]').forEach((b) => (b.onclick = () => { d.skin = b.dataset.eq; save(); tap(); shop(from); }));
    root.querySelectorAll('[data-sbuy]').forEach((b) => (b.onclick = () => {
      const s = SK(b.dataset.sbuy); if (d.bones < s.price) return;
      d.bones -= s.price; d.skOwned.push(s.id); if (d.skEq.length < MAX_EQ) d.skEq.push(s.id);
      save(); sfx.win(); fx?.star?.(2); shop(from);
    }));
    root.querySelectorAll('[data-seq]').forEach((b) => (b.onclick = () => {
      const id = b.dataset.seq;
      if (d.skEq.includes(id)) d.skEq = d.skEq.filter((x) => x !== id);
      else { if (d.skEq.length >= MAX_EQ) d.skEq.shift(); d.skEq.push(id); }
      save(); tap(); shop(from);
    }));
    root.querySelector('[data-a="back"]').onclick = () => { tap(); from === 'modes' ? modes() : menu(); };
  }

  // ---------- partie (à l'horizontale) ----------
  const isRot = () => window.innerHeight > window.innerWidth;
  function layout() {
    if (!play) return;
    const rot = isRot(), w = window.innerWidth, h = window.innerHeight;
    play.classList.toggle('rot', rot);
    play.style.width = (rot ? h : w) + 'px'; play.style.height = (rot ? w : h) + 'px';
    match?.resize();
  }
  function start() {
    view = 'play'; cancelAnimationFrame(raf);
    play?.remove();
    try { screen.orientation?.lock?.('landscape')?.catch?.(() => {}); } catch (e) {}
    const duel = d.mode === 'duel';
    play = document.createElement('div'); play.className = 'sk-play' + (duel ? ' duel' : '') + ` ctrl-${d.ctrl}`;
    const mover = (i) => d.ctrl === 'arrows' ? `<div class="sk-move arrows p${i + 1}" data-p="${i}"><button data-dir="-1" aria-label="Monter">▲</button><button data-dir="1" aria-label="Descendre">▼</button></div>`
      : d.ctrl === 'joy' ? `<div class="sk-move joy p${i + 1}" data-p="${i}"><div class="sk-knob"></div></div>` : '';
    const bar = (i) => `<div class="sk-skillbar p${i + 1}">${d.skEq.length ? `<div class="sk-sklock">🔒 Compétences à ${SK_UNLOCK} points</div>` : ''}${d.skEq.map((id, k) => `<button class="sk-skill" data-p="${i}" data-k="${k}" aria-label="${esc(SK(id).name)}"><span>${SK(id).icon}</span><b></b></button>`).join('')}</div>`;
    play.innerHTML = `<canvas></canvas><button class="sk-pause" aria-label="Pause">⏸</button>
      <button class="sk-fire p1" aria-label="Tirer">🏹</button>${duel ? '<button class="sk-fire p2" aria-label="Tirer joueur 2">🏹</button>' : ''}
      ${bar(0)}${duel ? bar(1) : ''}${mover(0)}${duel ? mover(1) : ''}
      <div class="sk-over"></div>`;
    document.body.appendChild(play);
    layout();
    window.addEventListener('resize', layout);
    requestAnimationFrame(() => play?.classList.add('show'));
    const cv = play.querySelector('canvas');
    // coordonnées du doigt dans le repère (éventuellement tourné) de l'écran de jeu
    const mapPoint = (e) => { if (play.classList.contains('rot')) return [e.clientY, window.innerWidth - e.clientX]; const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    match = new Match({ canvas: cv, mode: d.mode, skins: [d.skin, d.skin2], skills: d.skEq, mapPoint, drag: d.ctrl === 'drag', onEnd: result });
    if (window.__kgaTest) window.__kgaTest.match = match;
    const hold = (btn, i) => {
      const on = (e) => { e.preventDefault(); match?.setFiring(i, true); btn.classList.add('on'); };
      const off = () => { match?.setFiring(i, false); btn.classList.remove('on'); };
      btn.addEventListener('pointerdown', on); btn.addEventListener('pointerup', off); btn.addEventListener('pointercancel', off); btn.addEventListener('pointerleave', off);
    };
    hold(play.querySelector('.sk-fire.p1'), 0); if (duel) hold(play.querySelector('.sk-fire.p2'), 1);
    // flèches ▲ ▼ : maintenir pour bouger
    play.querySelectorAll('.sk-move.arrows').forEach((m) => m.querySelectorAll('button').forEach((b) => {
      const i = +m.dataset.p, on = (e) => { e.preventDefault(); match?.setMove(i, +b.dataset.dir); b.classList.add('on'); }, off = () => { match?.setMove(i, 0); b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
    }));
    // joystick : on ne garde que la composante haut / bas, dans le repère (peut-être tourné) de l'écran de jeu
    play.querySelectorAll('.sk-move.joy').forEach((j) => {
      const i = +j.dataset.p, knob = j.querySelector('.sk-knob'), R = 42; let id = null, c0 = null;
      const xy = (cx, cy) => (play.classList.contains('rot') ? [cy, window.innerWidth - cx] : [cx, cy]);
      const upd = (e) => { const [, y] = xy(e.clientX, e.clientY), dy = Math.max(-R, Math.min(R, y - c0[1])); knob.style.transform = `translate(-50%, calc(-50% + ${dy}px))`; match?.setMove(i, Math.abs(dy) < 6 ? 0 : dy / R); };
      j.addEventListener('pointerdown', (e) => { e.preventDefault(); const r = j.getBoundingClientRect(); c0 = xy(r.left + r.width / 2, r.top + r.height / 2); id = e.pointerId; j.setPointerCapture?.(id); j.classList.add('on'); upd(e); });
      j.addEventListener('pointermove', (e) => { if (e.pointerId === id) upd(e); });
      const end = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = 'translate(-50%, -50%)'; match?.setMove(i, 0); j.classList.remove('on'); };
      j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
    });
    play.querySelectorAll('.sk-skill').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (match?.useSkill(+b.dataset.p, +b.dataset.k)) { b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 300); } }));
    play.querySelector('.sk-pause').onclick = () => { tap(); pause(); };
    clearInterval(poll); poll = setInterval(skillHud, 100); skillHud();
  }
  // met à jour les boutons de compétences : cachés avant 10 points, puis compte à rebours, puis « prêt »
  function skillHud() {
    if (!play || !match) return;
    for (const bar of play.querySelectorAll('.sk-skillbar')) {
      const i = bar.classList.contains('p2') ? 1 : 0, v = match.skillView(i); if (!v) continue;
      bar.classList.toggle('unlocked', v.unlocked);
      const lock = bar.querySelector('.sk-sklock'); if (lock) lock.textContent = `🔒 Compétences : ${Math.min(v.pts, SK_UNLOCK)} / ${SK_UNLOCK} points`;
      bar.querySelectorAll('.sk-skill').forEach((b, k) => {
        const s = v.list[k]; if (!s) return;
        const act = v.active[s.id] > 0 ? Math.ceil(v.active[s.id]) : 0;
        const txt = s.ready ? 'PRÊT' : `${Math.ceil(s.cd)}`;
        const lab = b.querySelector('b'); if (lab.textContent !== txt) lab.textContent = txt;
        b.classList.toggle('ready', s.ready); b.classList.toggle('active', act > 0);
        b.style.setProperty('--p', s.ready ? 1 : 1 - s.cd / SK_CD);
      });
    }
  }
  function overlay(html) { const o = play.querySelector('.sk-over'); o.innerHTML = `<div class="sk-ocard">${html}</div>`; o.classList.add('show'); return o; }
  function pause() {
    if (!match || match.over) return;
    match.paused = true; view = 'pause';
    const o = overlay(`<h2>⏸ Pause</h2><button class="btn primary" data-a="resume">▶ Reprendre</button><button class="btn" data-a="restart">↻ Recommencer</button><button class="btn ghost" data-a="quit">🏠 Menu du jeu</button>`);
    o.querySelector('[data-a="resume"]').onclick = () => { tap(); resume(); };
    o.querySelector('[data-a="restart"]').onclick = () => { tap(); closePlay(); start(); };
    o.querySelector('[data-a="quit"]').onclick = () => { tap(); closePlay(); menu(); };
  }
  function resume() { if (!match) return; match.paused = false; match.last = performance.now(); view = 'play'; play.querySelector('.sk-over').classList.remove('show'); }
  function result(r) {
    view = 'result';
    let earned = 0, title = '', lines = '';
    if (r.mode === 'bot') { earned = r.hits + (r.level - 1) * 5; const rec = r.score > d.best.bot; if (rec) d.best.bot = r.score; title = rec ? '🏆 Nouveau record !' : '💀 Plus de vies !'; lines = `<p class="sk-score">${r.score} <small>points</small></p><p>Niveau ${r.level} atteint · ${r.hits} touches · record : ${d.best.bot}</p>`; }
    if (r.mode === 'waves') { earned = Math.round(r.score / 2) + r.kills; const rec = r.wave > d.best.wave || (r.wave === d.best.wave && r.score > d.best.waves); if (rec) { d.best.wave = r.wave; d.best.waves = r.score; } title = rec ? '🏆 Nouveau record !' : '💀 La horde a gagné…'; lines = `<p class="sk-score">Vague ${r.wave}</p><p>${r.score} points · ${r.kills} zombies éliminés</p><p class="muted small">Record : vague ${d.best.wave} (${d.best.waves} points)</p>`; }
    if (r.mode === 'duel') { earned = 5; d.best.duel[r.winner]++; title = `🏆 Joueur ${r.winner + 1} gagne !`; lines = `<p class="sk-score">${d.best.duel[0]} – ${d.best.duel[1]}</p><p>victoires joueur 1 – joueur 2</p>`; }
    d.bones += earned; save();
    if (r.mode === 'duel' || title.includes('record')) fx?.win?.();
    const o = overlay(`<h2>${title}</h2>${lines}<p class="sk-earn">+${earned} 🦴 os (total ${d.bones})</p><button class="btn primary" data-a="again">↻ Rejouer</button><button class="btn" data-a="shop">🛒 Shop</button><button class="btn ghost" data-a="menu">🏠 Menu du jeu</button>`);
    o.querySelector('[data-a="again"]').onclick = () => { tap(); closePlay(); start(); };
    o.querySelector('[data-a="shop"]').onclick = () => { tap(); closePlay(); shop(); };
    o.querySelector('[data-a="menu"]').onclick = () => { tap(); closePlay(); menu(); };
  }
  function closePlay() {
    clearInterval(poll); window.removeEventListener('resize', layout);
    try { screen.orientation?.unlock?.(); } catch (e) {}
    match?.stop(); match = null; play?.remove(); play = null;
  }

  menu();
  return {
    back() {
      if (view === 'play') { pause(); return true; }
      if (view === 'pause') { resume(); return true; }
      if (view === 'result') { closePlay(); menu(); return true; }
      if (view === 'shop') { shop.from === 'modes' ? modes() : menu(); return true; }
      if (view === 'modes' || view === 'settings') { menu(); return true; }
      return false;
    },
    stop() { closePlay(); cancelAnimationFrame(raf); view = 'off'; stopMusicLoop(0.4); },
    resumeMusic() { if (['menu', 'shop', 'modes', 'settings'].includes(view)) startMusic('menu'); },
  };
}
// (utilisé par l'intro)
export { W, drawBoard, setH };
