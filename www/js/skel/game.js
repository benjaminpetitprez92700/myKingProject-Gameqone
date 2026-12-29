// Os & Flèches — menu, boutique de skins, partie et résultats.
import { SKINS, THEMES, W, drawSkeleton, drawZombie, drawBoard, setH } from './art.js';
import { Match } from './engine.js';
import { sfx, startMusic, stopMusicLoop } from './sound.js';

const MODES = [
  { id: 'bot', name: '1 contre Bot', icon: '🧟', desc: "Le zombie bouge sur sa ligne et te lance des épées. Chaque flèche qui le touche : +1 point. Chaque flèche qui frappe le mur derrière lui : −1. Tu as 5 vies : fais le plus gros score !" },
  { id: 'waves', name: 'Vagues de zombies', icon: '🌊', desc: 'Des vagues de zombies de plus en plus forts : casqués, sprinteurs, brutes… et un Nécromancien toutes les 5 vagues. Le plateau change tous les 5 niveaux. 5 vies, +1 vie après chaque boss.' },
  { id: 'duel', name: 'Duel à 2 joueurs', icon: '⚔️', desc: "Deux squelettes face à face sur le même téléphone : chacun glisse le doigt sur sa moitié d'écran et tire avec son bouton. 5 vies chacun : le dernier debout gagne !" },
];

export function mountSkel({ root, fx, getData, saveData, replayIntro }) {
  const d = Object.assign({ bones: 0, owned: ['skel'], skin: 'skel', skin2: 'skel', best: { bot: 0, waves: 0, wave: 0, duel: [0, 0] }, mode: 'bot', theme: 0 }, getData() || {});
  d.best = Object.assign({ bot: 0, waves: 0, wave: 0, duel: [0, 0] }, d.best);
  const save = () => saveData({ ...d });
  let view = 'menu', match = null, play = null, raf = 0;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tap = () => { fx?.tap?.(); };

  const preview = (cv, draw) => { const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr); draw(c, cv.clientWidth, cv.clientHeight); };

  // ---------- menu ----------
  function menu() {
    view = 'menu'; startMusic('menu');
    const M = MODES.find((m) => m.id === d.mode) || MODES[0];
    root.innerHTML = `
      <div class="sk-hero"><canvas class="sk-herocv"></canvas><div class="sk-logo"><b>OS</b><i>&amp;</i><b>FLÈCHES</b></div></div>
      <div class="sk-bones">🦴 <b>${d.bones}</b> os · <span>record 1 contre Bot : <b>${d.best.bot}</b> · vagues : <b>${d.best.wave}</b></span></div>
      <label class="sk-lab">Mode de jeu</label>
      <select class="sk-sel" data-k="mode">${MODES.map((m) => `<option value="${m.id}" ${m.id === d.mode ? 'selected' : ''}>${m.icon} ${m.name}</option>`).join('')}</select>
      <p class="sk-desc">${esc(M.desc)}</p>
      ${d.mode !== 'waves' ? `<label class="sk-lab">Plateau</label><select class="sk-sel" data-k="theme">${THEMES.map((t, i) => `<option value="${i}" ${i === d.theme ? 'selected' : ''}>${t.icon} ${t.name}</option>`).join('')}</select>` : '<p class="sk-desc small">🗺️ Les plateaux défilent : cimetière, crypte, forêt hantée, volcan, château de glace…</p>'}
      ${d.mode === 'duel' ? `<label class="sk-lab">Skin du joueur 2</label><select class="sk-sel" data-k="skin2">${SKINS.filter((s) => d.owned.includes(s.id)).map((s) => `<option value="${s.id}" ${s.id === d.skin2 ? 'selected' : ''}>${s.name}</option>`).join('')}</select>` : ''}
      <button class="btn primary sk-big" data-a="play">▶ Jouer</button>
      <div class="sk-row"><button class="btn sk-shopbtn" data-a="shop">🛒 Shop<small>${SKINS.length - 1} skins</small></button><button class="btn ghost" data-a="intro">🎬 Revoir l'intro</button></div>
      <div class="sk-help"><b>Comment jouer</b> : glisse le doigt pour bouger ton squelette sur sa ligne, maintiens le bouton 🏹 pour tirer. Attrape les bulles bonus : 🔱 triple tir, 🎯 arbalète, 🗡️ épées lancées, 🔥 flèches de feu, 🛡️ bouclier, ❤️ vie. Au clavier : ← → et espace.</div>`;
    root.querySelectorAll('.sk-sel').forEach((s) => (s.onchange = () => { const k = s.dataset.k; d[k] = k === 'theme' ? +s.value : s.value; save(); tap(); menu(); }));
    root.querySelector('[data-a="play"]').onclick = () => { tap(); start(); };
    root.querySelector('[data-a="shop"]').onclick = () => { tap(); shop(); };
    root.querySelector('[data-a="intro"]').onclick = () => { tap(); replayIntro?.(); };
    const cv = root.querySelector('.sk-herocv');
    cancelAnimationFrame(raf);
    const t0 = performance.now();
    const anim = () => {
      if (view !== 'menu' || !cv.isConnected) return;
      raf = requestAnimationFrame(anim);
      preview(cv, (c, w, h) => {
        const t = (performance.now() - t0) / 1000, s = h / 230;
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#1f3a2a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.save(); c.shadowColor = '#fff6d0'; c.shadowBlur = 30; c.fillStyle = '#f8f1d2'; c.beginPath(); c.arc(w * 0.82, h * 0.25, 22 * s, 0, 7); c.fill(); c.restore();
        c.save(); c.translate(w * 0.3, h * 0.92); c.scale(s * 1.25, s * 1.25); drawSkeleton(c, { skin: d.skin, t, walk: Math.sin(t * 0.8) * 0.6, draw: (t % 1.4) < 0.3 ? 1 : 0 }); c.restore();
        c.save(); c.translate(w * 0.72, h * 0.62); c.scale(s * 0.9, s * 0.9); drawZombie(c, { t, walk: Math.sin(t * 0.6), throw: (t % 2) > 1.6 ? 1 : 0 }); c.restore();
        const ax = w * 0.3 + ((t % 1.4) / 1.4) * w * 0.42, ay = h * 0.55 - ((t % 1.4) / 1.4) * h * 0.25;
        c.save(); c.translate(ax, ay); c.rotate(-0.95); c.fillStyle = '#c9ced6'; c.fillRect(-1, -12, 2, 24); c.restore();
      });
    };
    anim();
  }

  // ---------- boutique ----------
  function shop() {
    view = 'shop';
    root.innerHTML = `<div class="sk-bones">🦴 <b>${d.bones}</b> os <span>· gagne des os en touchant des zombies</span></div>
      <h3 class="sk-h3">🛒 Shop des skins</h3>
      <div class="sk-shop">${SKINS.map((s) => { const own = d.owned.includes(s.id), on = d.skin === s.id;
        return `<div class="sk-card ${on ? 'on' : ''}"><canvas data-sk="${s.id}"></canvas><b>${s.name}</b><small>${esc(s.desc)}</small>
        ${on ? '<span class="sk-tag">✔ Équipé</span>' : own ? `<button class="btn primary" data-eq="${s.id}">Équiper</button>` : `<button class="btn primary" data-buy="${s.id}" ${d.bones < s.price ? 'disabled' : ''}>🦴 ${s.price}</button>`}</div>`; }).join('')}</div>
      <button class="btn ghost sk-big" data-a="back">‹ Retour au menu</button>`;
    root.querySelectorAll('[data-sk]').forEach((cv) => preview(cv, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2550'); g.addColorStop(1, '#10241a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.translate(w / 2, h - 8); const k = h / 130; c.scale(k, k); drawSkeleton(c, { skin: cv.dataset.sk, t: 1.2 }); }));
    root.querySelectorAll('[data-buy]').forEach((b) => (b.onclick = () => { const s = SKINS.find((x) => x.id === b.dataset.buy); if (d.bones < s.price) return; d.bones -= s.price; d.owned.push(s.id); d.skin = s.id; save(); sfx.win(); fx?.star?.(2); shop(); }));
    root.querySelectorAll('[data-eq]').forEach((b) => (b.onclick = () => { d.skin = b.dataset.eq; save(); tap(); shop(); }));
    root.querySelector('[data-a="back"]').onclick = () => { tap(); menu(); };
  }

  // ---------- partie ----------
  function start() {
    view = 'play'; cancelAnimationFrame(raf);
    play?.remove();
    play = document.createElement('div'); play.className = 'sk-play' + (d.mode === 'duel' ? ' duel' : '');
    play.innerHTML = `<canvas></canvas><button class="sk-pause" aria-label="Pause">⏸</button>
      <button class="sk-fire p1" aria-label="Tirer">🏹</button>${d.mode === 'duel' ? '<button class="sk-fire p2" aria-label="Tirer joueur 2">🏹</button>' : ''}
      <div class="sk-over"></div>`;
    document.body.appendChild(play);
    requestAnimationFrame(() => play.classList.add('show'));
    const cv = play.querySelector('canvas');
    match = new Match({ canvas: cv, mode: d.mode, theme: d.theme, skins: [d.skin, d.skin2], onEnd: result });
    const hold = (btn, i) => {
      const on = (e) => { e.preventDefault(); match?.setFiring(i, true); btn.classList.add('on'); };
      const off = () => { match?.setFiring(i, false); btn.classList.remove('on'); };
      btn.addEventListener('pointerdown', on); btn.addEventListener('pointerup', off); btn.addEventListener('pointercancel', off); btn.addEventListener('pointerleave', off);
    };
    hold(play.querySelector('.sk-fire.p1'), 0); if (d.mode === 'duel') hold(play.querySelector('.sk-fire.p2'), 1);
    play.querySelector('.sk-pause').onclick = () => { tap(); pause(); };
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
    if (r.mode === 'bot') { earned = r.hits; const rec = r.score > d.best.bot; if (rec) d.best.bot = r.score; title = rec ? '🏆 Nouveau record !' : '💀 Plus de vies !'; lines = `<p class="sk-score">${r.score} <small>points</small></p><p>${r.hits} zombies touchés · record : ${d.best.bot}</p>`; }
    if (r.mode === 'waves') { earned = Math.round(r.score / 2) + r.kills; const rec = r.wave > d.best.wave || (r.wave === d.best.wave && r.score > d.best.waves); if (rec) { d.best.wave = r.wave; d.best.waves = r.score; } title = rec ? '🏆 Nouveau record !' : '💀 La horde a gagné…'; lines = `<p class="sk-score">Vague ${r.wave}</p><p>${r.score} points · ${r.kills} zombies éliminés</p><p class="muted small">Record : vague ${d.best.wave} (${d.best.waves} points)</p>`; }
    if (r.mode === 'duel') { earned = 5; d.best.duel[r.winner]++; title = `🏆 Joueur ${r.winner + 1} gagne !`; lines = `<p class="sk-score">${d.best.duel[0]} – ${d.best.duel[1]}</p><p>victoires joueur 1 – joueur 2</p>`; }
    d.bones += earned; save();
    if (r.mode === 'duel' || title.includes('record')) fx?.win?.();
    const o = overlay(`<h2>${title}</h2>${lines}<p class="sk-earn">+${earned} 🦴 os (total ${d.bones})</p><button class="btn primary" data-a="again">↻ Rejouer</button><button class="btn" data-a="shop">🛒 Shop</button><button class="btn ghost" data-a="menu">🏠 Menu du jeu</button>`);
    o.querySelector('[data-a="again"]').onclick = () => { tap(); closePlay(); start(); };
    o.querySelector('[data-a="shop"]').onclick = () => { tap(); closePlay(); shop(); };
    o.querySelector('[data-a="menu"]').onclick = () => { tap(); closePlay(); menu(); };
  }
  function closePlay() { match?.stop(); match = null; play?.remove(); play = null; }

  menu();
  return {
    back() {
      if (view === 'play') { pause(); return true; }
      if (view === 'pause') { resume(); return true; }
      if (view === 'result') { closePlay(); menu(); return true; }
      if (view === 'shop') { menu(); return true; }
      return false;
    },
    stop() { closePlay(); cancelAnimationFrame(raf); view = 'off'; stopMusicLoop(0.4); },
    resumeMusic() { if (view === 'menu' || view === 'shop') startMusic('menu'); },
  };
}
// (utilisé par l'intro)
export { W, drawBoard, setH };
