// Écrans du compteur de tarot : saisie des joueurs, feuille de marque, saisie d'une manche, podium.
import { CONTRACTS, HOUSE, HOUSE_POIGNEES, PETIT_AU_BOUT, MISERE, scoreRound, totals } from './tarot.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => (n > 0 ? '+' : '') + n;
const CONTRACT_ICON = { petite: 'P', pousse: 'Po', garde: 'G', sans: 'GS', contre: 'GC' };

export function mountTarot({ root, modal, getGame, saveGame, defaultNames, fx, confetti }) {
  let view = getGame() ? (getGame().finished ? 'podium' : 'sheet') : 'setup';

  function render() {
    const game = getGame();
    if (view === 'setup' || !game) return renderSetup();
    if (view === 'podium') return renderPodium(game);
    renderSheet(game);
  }

  // ---------- Saisie des noms ----------
  function renderSetup() {
    const names = defaultNames();
    root.innerHTML = `
      <div class="tarot-card">
        <h3>Les 5 joueurs</h3>
        <p class="muted small">Saisis les prénoms dans l'ordre autour de la table.</p>
        ${[0, 1, 2, 3, 4].map((i) => `<label class="field tarot-name"><span>${i + 1}</span><input maxlength="14" data-i="${i}" value="${esc(names[i] || '')}" placeholder="Joueur ${i + 1}"></label>`).join('')}
        <button class="btn primary" data-a="start">Commencer la partie</button>
      </div>`;
    root.querySelector('[data-a="start"]').onclick = () => {
      const players = [...root.querySelectorAll('input[data-i]')].map((el, i) => el.value.trim() || `Joueur ${i + 1}`);
      fx.tap();
      saveGame({ players, rounds: [], finished: false, created: Date.now() });
      view = 'sheet'; render();
    };
  }

  // ---------- Feuille de marque ----------
  function renderSheet(game) {
    const t = totals(game);
    const order = t.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v);
    const rank = new Array(5); order.forEach((o, k) => (rank[o.i] = k));
    root.innerHTML = `
      <div class="tarot-totals">${game.players.map((p, i) => `<div class="tt ${rank[i] === 0 && game.rounds.length ? 'lead' : ''}"><span class="nm">${esc(p)}</span><b class="${t[i] < 0 ? 'neg' : ''}">${fmt(t[i])}</b></div>`).join('')}</div>
      <div class="tarot-table-wrap">
        <table class="tarot-table">
          <thead><tr><th>#</th><th>Contrat</th>${game.players.map((p) => `<th>${esc(p.slice(0, 6))}</th>`).join('')}</tr></thead>
          <tbody>${game.rounds.map((r, k) => {
            const s = scoreRound(r);
            return `<tr data-k="${k}"><td>${k + 1}</td><td><span class="ct ${s.made ? 'ok' : 'ko'}">${CONTRACT_ICON[r.contract]}</span> ${esc(game.players[r.taker].slice(0, 6))}</td>${s.scores.map((v, i) => `<td class="${v < 0 ? 'neg' : 'pos'} ${i === r.taker ? 'tk' : i === r.partner ? 'pt' : ''}">${fmt(v)}</td>`).join('')}</tr>`;
          }).join('') || `<tr><td colspan="7" class="muted empty">Aucune manche pour l'instant. Appuie sur « Nouvelle manche ».</td></tr>`}</tbody>
        </table>
      </div>
      <p class="muted small center">Touche une manche pour la modifier ou la supprimer.</p>
      <div class="tarot-actions">
        <button class="btn primary tarot-quick" data-a="new">+ Nouvelle manche</button>
        <button class="btn gold" data-a="end" ${game.rounds.length ? '' : 'disabled'}>🏆 Terminé</button>
        <button class="btn ghost" data-a="reset">Nouvelle partie</button>
      </div>`;
    root.querySelector('[data-a="new"]').onclick = () => { fx.tap(); openRound(game); };
    root.querySelector('[data-a="end"]').onclick = () => { if (!game.rounds.length) return; fx.tap(); game.finished = true; saveGame(game); view = 'podium'; render(); };
    root.querySelector('[data-a="reset"]').onclick = () => { fx.tap(); if (confirm('Effacer la partie en cours et recommencer ?')) { saveGame(null); view = 'setup'; render(); } };
    root.querySelectorAll('tr[data-k]').forEach((tr) => (tr.onclick = () => { fx.tap(); openRound(game, +tr.dataset.k); }));
  }

  // ---------- Saisie d'une manche ----------
  function openRound(game, editIdx = null) {
    const P = game.players;
    const r = editIdx != null ? { ...game.rounds[editIdx] } : { v: 2, taker: null, partner: undefined, contract: 'garde', won: 1, gap: 0, petit: 'none', poignees: {}, miseres: {}, chelem: 'none' };
    // anciennes saisies (une seule poignée) → nouveau format, même total
    if (r.v === 2 && !r.poignees) {
      r.poignees = r.poignee && r.poignee !== 'none' ? { [r.poigneeBy ?? r.taker ?? 0]: r.poignee } : {};
      delete r.poignee; delete r.poigneeBy;
    }
    r.poignees = { ...(r.poignees || {}) }; r.miseres = { ...(r.miseres || {}) };
    const nAnn = () => (r.petit != null && r.petit !== 'none') + Object.keys(r.poignees).length + Object.values(r.miseres).reduce((a, c) => a + c, 0) + (r.chelem && r.chelem !== 'none');
    const PK = ['simple', 'double', 'triple'];
    const annGrid = () => `<div class="tr-ann-grid">${P.map((p, i) => `<div class="tr-ann-row"><span class="nm">${esc(p)}</span>
        <button class="tr-chip ${r.poignees[i] ? 'on' : ''}" data-pg="${i}">✋ ${r.poignees[i] ? r.poignees[i][0].toUpperCase() + r.poignees[i].slice(1) + ` +${HOUSE_POIGNEES[r.poignees[i]] * (P.length - 1)}` : 'Poignée'}</button>
        <button class="tr-chip ${r.miseres[i] ? 'on' : ''}" data-ms="${i}">😶 ${r.miseres[i] ? `Misère${r.miseres[i] > 1 ? ' ×2' : ''} +${MISERE * (P.length - 1) * r.miseres[i]}` : 'Misère'}</button></div>`).join('')}</div>`;
    const card = modal.querySelector('.card');
    const seg = (key, items, cls = '') => `<div class="seg wrap ${cls}" data-k="${key}">${items.map(([v, l]) => `<button data-v="${v}" class="${String(r[key]) === String(v) ? 'sel' : ''}">${l}</button>`).join('')}</div>`;
    let annOpen = false;
    const preview = (res) => `<div class="tr-preview ${res ? (res.made ? 'ok' : 'ko') : ''}">
          ${res ? `<b>${res.made ? `Contrat gagné de ${Math.abs(res.diff)}` : `Contrat perdu de ${Math.abs(res.diff)}`}</b> <span class="muted">(${CONTRACTS.find((c) => c.id === r.contract).name} ${res.value} + écart arrondi ${res.ecart} = ${res.value + res.ecart} ${res.made ? 'gagnés' : 'perdus'})</span>
            <div class="pv">${P.map((p, i) => `<span><i>${esc(p)}</i><b class="${res.scores[i] < 0 ? 'neg' : 'pos'}">${fmt(res.scores[i])}</b></span>`).join('')}</div>` : `<span class="muted">Choisis le preneur et son partenaire.</span>`}
        </div>`;
    const draw = () => {
      const ready = r.taker != null && r.partner !== undefined;
      const res = ready ? scoreRound(r) : null;
      card.innerHTML = `
        <h2>${editIdx != null ? `Manche ${editIdx + 1}` : 'Nouvelle manche'}</h2>
        <div class="tr-form">
          <h4>Qui a pris ?</h4>${seg('taker', P.map((p, i) => [i, esc(p)]), 'players')}
          <h4>Avec qui ? <small>(roi appelé)</small></h4>${seg('partner', [...P.map((p, i) => [i, esc(p)]).filter(([i]) => i !== r.taker), ['null', 'Seul']], 'players')}
          <h4>Contrat</h4>${seg('contract', CONTRACTS.map((c) => [c.id, `${c.name} <small>${HOUSE[c.id]}</small>`]))}
          <h4>Résultat</h4><div class="tr-big tr-won">${seg('won', [[1, '✅ Gagné'], [0, '❌ Perdu']])}</div>
          <h4>Points ${r.won ? 'gagnés' : 'perdus'} <small>(touche un nombre ou tape l'écart exact, arrondi à la dizaine : 4,5 → 0 ; 5 → 10)</small></h4>
          <div class="pts-row"><input type="text" inputmode="decimal" autocomplete="off" placeholder="ex : 12" value="${r.gap ? String(r.gap).replace('.', ',') : ''}" id="trPts"><span>points</span></div>
          <div class="pts-chips">${[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => `<button data-gap="${v}" class="${r.gap === v ? 'sel' : ''}">${v}</button>`).join('')}</div>
          <details class="tr-annonces" ${annOpen || nAnn() ? 'open' : ''}><summary>➕ Annonces <small>(petit au bout, poignées, misères, chelem${nAnn() ? ` · ${nAnn()} choisie(s)` : ''} — tout se cumule)</small></summary>
          <h4>Petit au bout <small>(qui l'a mené au bout ? +${PETIT_AU_BOUT * (P.length - 1)} / −${PETIT_AU_BOUT} les autres)</small></h4>${seg('petit', [['none', 'Personne'], ...P.map((p, i) => [i, esc(p)])], 'players')}
          <h4>Poignées et misères <small>(touche pour changer · poignée : simple +${HOUSE_POIGNEES.simple * (P.length - 1)}, double +${HOUSE_POIGNEES.double * (P.length - 1)}, triple +${HOUSE_POIGNEES.triple * (P.length - 1)} · misère +${MISERE * (P.length - 1)} / −${MISERE} les autres, deux misères possibles)</small></h4>
          ${annGrid()}
          <h4>Chelem</h4>${seg('chelem', [['none', 'Non'], ['annonceReussi', 'Annoncé réussi'], ['nonAnnonceReussi', 'Non annoncé réussi'], ['annonceChute', 'Annoncé chuté']])}
          </details>
        </div>
        <div class="tr-sticky">${preview(res)}
        <div class="tr-actions">
          ${editIdx != null ? '<button class="btn danger" data-a="del">Supprimer</button>' : ''}
          <button class="btn ghost" data-a="cancel">Annuler</button>
          <button class="btn primary" data-a="ok" ${res ? '' : 'disabled'}>${editIdx != null ? 'Enregistrer' : 'Valider la manche'}</button>
        </div></div>`;
      card.querySelector('.tr-annonces').ontoggle = (e) => { annOpen = e.target.open; };
      card.querySelectorAll('.seg[data-k] button').forEach((b) => (b.onclick = () => {
        const k = b.parentElement.dataset.k; let v = b.dataset.v;
        v = v === 'null' ? null : /^\d+$/.test(v) ? +v : v;
        r[k] = v;
        if (k === 'taker' && r.partner === v) r.partner = undefined;
        fx.tick(); keepScroll(draw);
      }));
      card.querySelectorAll('[data-pg]').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.pg; const k = PK[PK.indexOf(r.poignees[i]) + 1];
        if (k) r.poignees[i] = k; else delete r.poignees[i];
        fx.tick(); keepScroll(draw);
      }));
      card.querySelectorAll('[data-ms]').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.ms; const c = ((r.miseres[i] || 0) + 1) % 3;
        if (c) r.miseres[i] = c; else delete r.miseres[i];
        fx.tick(); keepScroll(draw);
      }));
      const ptsIn = card.querySelector('#trPts');
      const num = (v) => +String(v).replace(',', '.').replace(/[^0-9.]/g, '');
      // pendant la saisie : on ne met à jour que le résumé du bas (pas de redessin, le clavier reste ouvert et « Valider » reste cliquable)
      ptsIn.oninput = () => {
        r.gap = Math.max(0, Math.min(91, Math.round((num(ptsIn.value) || 0) * 2) / 2));
        const ok = r.taker != null && r.partner !== undefined;
        card.querySelector('.tr-preview').outerHTML = preview(ok ? scoreRound(r) : null);
      };
      card.querySelectorAll('[data-gap]').forEach((b) => (b.onclick = () => {
        r.gap = +b.dataset.gap; ptsIn.value = r.gap ? String(r.gap) : '';
        card.querySelectorAll('[data-gap]').forEach((x) => x.classList.toggle('sel', x === b));
        fx.tick();
        const ok = r.taker != null && r.partner !== undefined;
        card.querySelector('.tr-preview').outerHTML = preview(ok ? scoreRound(r) : null);
      }));
      ptsIn.addEventListener('input', () => card.querySelectorAll('[data-gap]').forEach((x) => x.classList.toggle('sel', +x.dataset.gap === r.gap)));
      ptsIn.onkeydown = (e) => { if (e.key === 'Enter') ptsIn.blur(); };
      card.querySelector('[data-a="cancel"]').onclick = () => { fx.tap(); modal.classList.remove('show'); };
      const del = card.querySelector('[data-a="del"]');
      if (del) del.onclick = () => { fx.tap(); game.rounds.splice(editIdx, 1); saveGame(game); modal.classList.remove('show'); render(); };
      card.querySelector('[data-a="ok"]').onclick = () => {
        if (!res) return;
        const fin = scoreRound(r);
        fx.tap();
        if (editIdx != null) game.rounds[editIdx] = r; else game.rounds.push(r);
        saveGame(game); modal.classList.remove('show'); render();
        if (fin.made) fx.star(2); else fx.lose();
      };
    };
    const keepScroll = (fn) => { const y = card.scrollTop; fn(); card.scrollTop = y; };
    draw();
    modal.classList.add('show');
    card.scrollTop = 0;
  }

  // ---------- Podium ----------
  function renderPodium(game) {
    const t = totals(game);
    const ranked = t.map((v, i) => ({ v, name: game.players[i] })).sort((a, b) => b.v - a.v);
    const step = (k, cls) => ranked[k] ? `<div class="pd ${cls}" style="animation-delay:${[0.9, 0.5, 0.1][k] ?? 0}s">
        <div class="pd-name">${['🥇', '🥈', '🥉'][k]} ${esc(ranked[k].name)}</div><div class="pd-score">${fmt(ranked[k].v)}</div>
        <div class="pd-block"><span>${k + 1}</span></div></div>` : '';
    root.innerHTML = `
      <div class="podium-wrap">
        <h2 class="pd-title">🏆 Podium</h2>
        <p class="muted center">${game.rounds.length} manche${game.rounds.length > 1 ? 's' : ''} jouée${game.rounds.length > 1 ? 's' : ''}</p>
        <div class="podium">${step(1, 'second')}${step(0, 'first')}${step(2, 'third')}</div>
        <div class="pd-rest">${ranked.slice(3).map((r, k) => `<div><span>${k + 4}e</span><b>${esc(r.name)}</b><i class="${r.v < 0 ? 'neg' : ''}">${fmt(r.v)}</i></div>`).join('')}</div>
        <div class="tarot-actions">
          <button class="btn ghost" data-a="back">Revoir la feuille de marque</button>
          <button class="btn primary" data-a="new">Nouvelle partie</button>
        </div>
      </div>`;
    root.querySelector('[data-a="back"]').onclick = () => { fx.tap(); game.finished = false; saveGame(game); view = 'sheet'; render(); };
    root.querySelector('[data-a="new"]').onclick = () => { fx.tap(); saveGame(null); view = 'setup'; render(); };
    setTimeout(() => { fx.win(); confetti?.(); }, 1100);
  }

  render();
  return { render, setView: (v) => { view = v; render(); } };
}
