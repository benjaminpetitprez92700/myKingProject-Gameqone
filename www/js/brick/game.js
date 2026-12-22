// Bâtisseur de briques : scan des pièces en photo, inventaire, idées de constructions, rassemblement des pièces,
// puis livret de montage pas à pas en 3D.
import { TYPES, TYPE_IDS, COLORS, COLOR_IDS, CATS, key, unkey, pieceName } from './parts.js';
import { MODELS, cleanName } from './models.js';
import { plan, bestPlan, invTotal } from './plan.js';
import { Viewer, partIcon, planThumb } from './render.js';
import { prepare, analyze, hasKey, visionCost, VISION_MODELS } from './vision.js';
import { setKey, testKey } from '../english/ai.js';
import { loadCatalog, frName, catIcon, catName } from './catalog.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KIT_CATS = ['Scènes', 'Ville', 'Course', 'Chantier et ferme', 'Bâtiments', 'Espace', 'Mer et air', 'Trains', 'Animaux et créatures'];
const KIT_ICON = { Scènes: '🏖️', Ville: '🚓', Course: '🏎️', 'Chantier et ferme': '🚜', Bâtiments: '🏙️', Espace: '🚀', 'Mer et air': '⛵', Trains: '🚂', 'Animaux et créatures': '🐉', 'Sculptures 3D': '🗿', 'Petits modèles': '🧱' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const dot = (c) => `<i class="bk-dot" style="--c:${COLORS[c]?.hex || '#888'}"></i>`;

// une boîte « classique » pour essayer sans photo
const DEMO = (() => {
  const inv = {}, a = (t, c, n) => (inv[key(t, c)] = (inv[key(t, c)] || 0) + n);
  for (const c of ['red', 'blue', 'yellow', 'white', 'green']) { a('b2x4', c, 10); a('b2x2', c, 10); a('b1x2', c, 10); a('b1x4', c, 8); a('b1x1', c, 6); a('b2x3', c, 4); a('p2x4', c, 6); a('p2x2', c, 6); a('p1x2', c, 6); a('p1x4', c, 4); }
  for (const c of ['black', 'lgray', 'orange', 'brown', 'tan', 'azure', 'lime']) { a('b2x4', c, 4); a('b2x2', c, 6); a('b1x2', c, 6); a('b1x1', c, 4); a('p2x4', c, 3); a('p1x2', c, 4); }
  a('b1x6', 'red', 4); a('b1x6', 'white', 4); a('b2x6', 'blue', 4); a('b2x6', 'red', 2); a('b1x8', 'yellow', 2);
  for (const c of ['red', 'blue', 'dgray', 'black']) { a('s2', c, 6); a('s1', c, 6); a('s4', c, 2); }
  a('s2', 'trans', 4); a('s1', 'trans', 4); a('b1x2', 'trans', 6); a('b1x1', 'trans', 4); a('b1x1', 'transred', 4);
  a('p6x8', 'green', 2); a('p8x8', 'green', 1); a('p4x8', 'lgray', 2); a('p4x6', 'azure', 2); a('p6x6', 'blue', 1); a('p8x16', 'azure', 1); a('p6x8', 'white', 1); a('p6x8', 'tan', 1);
  a('p2x6', 'dgray', 4); a('p2x8', 'black', 2); a('p1x6', 'lgray', 4);
  for (const c of ['red', 'yellow', 'white', 'pink', 'black', 'green']) { a('rp1', c, 6); a('t1x2', c, 4); a('p1x1', c, 10); a('t1x1', c, 6); }
  a('t2x2', 'white', 4); a('t1x4', 'red', 4); a('r1', 'brown', 8); a('r1', 'white', 4); a('r2', 'red', 2); a('r2', 'white', 2); a('cone', 'red', 4); a('cone', 'orange', 2);
  a('wheel', 'black', 8); a('whp', 'lgray', 4); a('sc', 'red', 6); a('sc', 'yellow', 4);
  return inv;
})();

export function mountBrick({ root, fx, getData, saveData, name = '' }) {
  const d = Object.assign({ inv: {}, pn: {}, built: [], used: [], aside: {}, scans: 0, text: '' }, getData() || {});
  // pièces réservées : constructions montées / en cours + pièces mises de côté à la main
  const reservedBy = (withAside = true) => { const r = {}; for (const u of d.used) for (const [k, n] of Object.entries(u.parts)) r[k] = (r[k] || 0) + n; if (withAside) for (const [k, n] of Object.entries(d.aside)) r[k] = (r[k] || 0) + n; return r; };
  const avail = (extra) => { const r = reservedBy(), a = {}; for (const [k, n] of Object.entries(d.inv)) { const v = n - (r[k] || 0) + (extra?.[k] || 0); if (v > 0) a[k] = v; } return a; };
  const dismantle = (uid) => { d.used = d.used.filter((u) => u.uid !== uid); ideasCache = null; save(); };
  const partsOf = (p) => { const o = {}; for (const q of p.parts) if (q.st !== 'miss') { const k = key(q.t, q.c); o[k] = (o[k] || 0) + 1; } return o; };
  const save = () => saveData({ ...d });
  const title = root.closest('.screen')?.querySelector('.bar h2');
  const setTitle = (t) => { if (title) title.textContent = t; };
  let stack = [], viewer = null, buildUI = null;
  const scan = { photos: [], result: null, busy: false };
  let gather = {}, ideasCache = null;
  const go = (v, arg, push = true) => { if (push) stack.push([v, arg]); stopViewer(); V[v](arg); root.scrollTop = 0; };
  const stopViewer = () => { viewer?.dispose(); viewer = null; };
  const invChanged = () => { ideasCache = null; save(); };
  const V = {};

  // ---------- accueil ----------
  V.home = () => {
    setTitle('Bâtisseur de briques');
    const n = invTotal(d.inv);
    root.innerHTML = `<div class="bk-hero"><div class="bk-logo"><span></span><span></span><span></span></div><div><h3>Bâtisseur de briques</h3><p>Prends ton vrac de briques en photo : je reconnais les pièces, je te propose des constructions avec maquette 3D et livret pas à pas.</p>
      <div class="bk-stats"><span>🧩 ${n} pièce${n > 1 ? 's' : ''}</span><span>🏗️ ${d.built.length} construction${d.built.length > 1 ? 's' : ''}</span></div></div></div>
      <button class="bk-big" data-go="scan"><b>📸 Scanner mes pièces</b><small>Une ou plusieurs photos du tas, Claude compte les pièces</small></button>
      <button class="bk-big" data-go="inv"><b>🧰 Mon inventaire</b><small>${n ? `${n} pièces · corriger ou ajouter à la main` : 'Vide pour l\'instant'}</small></button>
      <button class="bk-big hot" data-go="ideas" ${n ? '' : 'disabled'}><b>💡 Idées de constructions</b><small>${MODELS.length} modèles adaptés à tes pièces</small></button>
      <button class="bk-big" data-go="catalog"><b>📚 Catalogue de kits</b><small>Sans tes pièces : choisis un modèle (jusqu'à plusieurs milliers de pièces), je te dis quelles pièces trouver</small></button>
      ${n ? '' : '<button class="btn ghost bk-demo" data-a="demo">🧪 Essayer avec une boîte exemple</button>'}
      <div class="bk-how"><b>Comment ça marche ?</b><p>1. 📸 Étale tes briques et prends-les en photo (plusieurs photos si le tas est gros).</p><p>2. 🧰 Vérifie la liste trouvée et corrige si besoin.</p><p>3. 💡 Choisis une construction : je t'indique les pièces à rassembler…</p><p>4. 🛠️ …puis le livret te guide étape par étape en 3D.</p></div>`;
    root.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { fx?.tap?.(); go(b.dataset.go); }));
    const demo = root.querySelector('[data-a="demo"]');
    if (demo) demo.onclick = () => { fx?.tap?.(); d.inv = { ...DEMO }; invChanged(); go('ideas'); };
  };

  // ---------- clé Claude ----------
  const keyCard = (onOk) => {
    const el = document.createElement('div'); el.className = 'bk-card';
    el.innerHTML = `<h4>🔑 Clé Claude nécessaire</h4><p class="muted small">La reconnaissance des pièces utilise Claude. Colle ta clé API Anthropic (elle reste sur ce téléphone, la même que pour le coach d'anglais).</p>
      <input class="bk-input" type="password" placeholder="sk-ant-…" autocomplete="off"><button class="btn primary">Enregistrer</button><div class="bk-msg"></div>`;
    const inp = el.querySelector('input'), msg = el.querySelector('.bk-msg');
    el.querySelector('button').onclick = async () => {
      const v = inp.value.trim(); if (!v) return;
      setKey(v); msg.innerHTML = '<p>Test de la clé…</p>';
      try { await testKey(); fx?.star?.(2); onOk(); } catch (e) { setKey(null); msg.innerHTML = `<p class="bk-err">⚠️ ${esc(e.message)}</p>`; }
    };
    return el;
  };

  // ---------- scan ----------
  V.scan = () => {
    setTitle('Scanner mes pièces');
    if (!hasKey()) { root.innerHTML = ''; root.appendChild(keyCard(() => go('scan', null, false))); return; }
    const S = scan;
    root.innerHTML = `<div class="bk-tips"><b>📸 Pour une bonne reconnaissance</b>
        <p>• Étale les pièces sur une table claire et unie, <b>sans empilement</b>.</p><p>• Photo bien éclairée, prise d'en haut, assez près.</p>
        <p>• Gros tas ? Prends <b>une photo par partie</b> : les résultats s'additionnent.</p></div>
      <div class="bk-row2"><label class="btn primary bk-file">📷 Prendre une photo<input type="file" accept="image/*" capture="environment" hidden></label>
      <label class="btn ghost bk-file">🖼️ Galerie<input type="file" accept="image/*" multiple hidden></label></div>
      <div class="bk-photos"></div>
      <button class="btn primary bk-analyze" style="display:none">🔍 Analyser les photos</button>
      <p class="muted small bk-cost">Mode ${VISION_MODELS[S.mode || 'eco'].label} : environ ${VISION_MODELS[S.mode || 'eco'].cost} par photo sur ton compte Anthropic${visionCost() ? ` · total déjà dépensé : ${visionCost().toFixed(2)} $` : ''}.</p>
      <div class="bk-result"></div>`;
    root.querySelectorAll('.bk-file input').forEach((inp) => (inp.onchange = async () => {
      for (const f of inp.files) { const ph = { id: Math.random(), st: 'prep' }; S.photos.push(ph); draw(); try { ph.img = await prepare(f); ph.st = 'wait'; } catch (e) { ph.st = 'err'; ph.err = 'Image illisible'; } draw(); }
      inp.value = '';
    }));
    const btn = root.querySelector('.bk-analyze');
    btn.onclick = () => run();
    const draw = () => {
      const box = root.querySelector('.bk-photos'); if (!box) return;
      box.innerHTML = S.photos.map((p, i) => `<div class="bk-ph ${p.st}">${p.img ? `<img src="${p.img.thumb}">` : '<div class="bk-ph-empty"></div>'}
        <span>${{ prep: '⏳ Préparation…', wait: '🕓 Prête', run: '🔍 Analyse…', ok: `✅ ${p.n} pièces${p.mode === 'pro' ? ' · précis' : ''}`, err: '⚠️ ' + esc(p.err || 'Erreur') }[p.st]}</span>
        ${S.busy ? '' : `<button data-rm="${i}">✕</button>`}${p.st === 'err' && p.img && !S.busy ? `<button class="bk-retry" data-re="${i}">↻</button>` : ''}</div>`).join('');
      box.querySelectorAll('[data-rm]').forEach((b) => (b.onclick = () => { S.photos.splice(+b.dataset.rm, 1); draw(); }));
      box.querySelectorAll('[data-re]').forEach((b) => (b.onclick = () => { S.photos[+b.dataset.re].st = 'wait'; run(); }));
      const todo = S.photos.some((p) => p.st === 'wait');
      btn.style.display = !todo || S.busy ? 'none' : ''; btn.textContent = `🔍 Analyser ${S.photos.filter((p) => p.st === 'wait').length > 1 ? 'les photos' : 'la photo'}`;
      drawResult();
    };
    const run = async () => {
      if (S.busy) return; S.busy = true; draw();
      const queue = S.photos.filter((p) => p.st === 'wait');
      const worker = async () => {
        while (queue.length) {
          const p = queue.shift(); p.st = 'run'; draw();
          try { p.mode = S.mode || 'eco'; p.res = await analyze(p.img, { mode: p.mode }); p.n = p.res.pieces.reduce((a, b) => a + b.count, 0); p.st = 'ok'; fx?.tick?.(); }
          catch (e) { p.st = 'err'; p.err = e.message; }
          draw();
        }
      };
      await Promise.all([worker(), worker()]);
      S.busy = false; merge(); draw();
      if (S.result) fx?.win?.();
    };
    const merge = () => {
      const ok = S.photos.filter((p) => p.st === 'ok');
      if (!ok.length) { S.result = null; return; }
      const inv = {}, names = {}, advice = new Set(); let hidden = 0;
      for (const p of ok) {
        for (const q of p.res.pieces) {
          const k = q.type ? key(q.type, q.color) : key('x:' + q.part, q.color);
          if (!q.type) names[q.part] = [q.name, q.cat];
          inv[k] = (inv[k] || 0) + q.count;
        }
        hidden += p.res.hidden_estimate || 0; if (p.res.advice_fr) advice.add(p.res.advice_fr);
      }
      S.result = { inv, names, hidden, advice: [...advice] };
    };
    const drawResult = () => {
      const el = root.querySelector('.bk-result'), R = S.result; if (!el) return;
      if (!R || S.busy) { el.innerHTML = ''; return; }
      const n = invTotal(R.inv);
      el.innerHTML = `<div class="bk-card"><h4>🎉 J'ai trouvé ${n} pièce${n > 1 ? 's' : ''} reconnue${n > 1 ? 's' : ''}</h4>
        ${R.hidden ? `<p class="muted small">Environ ${R.hidden} pièce(s) semblent cachées sous d'autres : refais une photo après les avoir étalées.</p>` : ''}
        ${R.advice.length ? `<p class="muted small">💡 ${R.advice.map(esc).join(' ')}</p>` : ''}
        <p class="muted small">Vérifie et corrige avant d'ajouter :</p>
        ${S.photos.some((p) => p.st === 'ok' && p.mode !== 'pro') ? `<div class="bk-note"><b>🔬 Pas assez de pièces trouvées ?</b> L'analyse a été faite en mode économique. Tu peux relancer les mêmes photos en <b>mode précis</b> (modèle plus puissant, environ ${VISION_MODELS.pro.cost} par photo).<button class="btn ghost bk-wide" data-a="pro">🔬 Réanalyser en mode précis</button></div>` : ''}
        <div class="bk-list">${listHtml(R.inv, true, R.names)}</div>
        <div class="bk-row2"><button class="btn primary" data-a="add">➕ Ajouter à mon inventaire</button>${invTotal(d.inv) ? '<button class="btn ghost" data-a="rep">♻️ Remplacer l\'inventaire</button>' : ''}</div></div>`;
      bindList(el, R.inv, () => drawResult());
      const fin = (replace) => {
        if (replace && !confirm('Remplacer tout ton inventaire actuel par ces pièces ?')) return;
        if (replace) d.inv = {};
        Object.assign(d.pn, R.names);
        for (const [k, v] of Object.entries(R.inv)) if (v > 0) d.inv[k] = (d.inv[k] || 0) + v;
        d.scans++; invChanged(); fx?.star?.(3);
        S.photos = []; S.result = null; S.mode = 'eco';
        go('ideas');
      };
      el.querySelector('[data-a="add"]').onclick = () => fin(false);
      const pro = el.querySelector('[data-a="pro"]');
      if (pro) pro.onclick = () => { S.mode = 'pro'; S.photos.forEach((p) => { if (p.st === 'ok' || p.st === 'err') p.st = 'wait'; }); fx?.tap?.(); const c = root.querySelector('.bk-cost'); if (c) c.textContent = `Mode précis : environ ${VISION_MODELS.pro.cost} par photo sur ton compte Anthropic.`; run(); };
      const rp = el.querySelector('[data-a="rep"]'); if (rp) rp.onclick = () => fin(true);
    };
    draw();
  };

  // ---------- listes de pièces ----------
  const cnt = (k, inv, edit) => edit ? `<div class="bk-cnt"><button data-k="${k}" data-d="-1">−</button><em>${inv[k]}</em><button data-k="${k}" data-d="1">+</button></div>` : `<em class="bk-x">×${inv[k]}</em>`;
  const specialHtml = (inv, edit, names = {}) => {
    const keys = Object.keys(inv).filter((k) => inv[k] > 0 && k.startsWith('x:'));
    if (!keys.length) return '';
    const info = (k) => { const part = unkey(k).t.slice(2), nm = names[part] || d.pn[part] || [part, 0]; return { part, name: nm[0], cat: nm[1] || 0 }; };
    const groups = {};
    for (const k of keys) { const I = info(k); (groups[I.cat] = groups[I.cat] || []).push([k, I]); }
    return `<h5 class="bk-sp">✨ Pièces spéciales <small>${keys.reduce((a, k) => a + inv[k], 0)}</small></h5><p class="muted small">Reconnues grâce au catalogue complet (${'≈'}5 600 pièces). Elles décorent tes constructions et seront de plus en plus utilisées.</p>` +
      Object.entries(groups).sort((a, b) => b[1].length - a[1].length).map(([cat, arr]) => `<h6>${catIcon(+cat)} ${esc(catName(+cat))}</h6>` + arr.map(([k, I]) => {
        const c = unkey(k).c;
        return `<div class="bk-it"><span class="bk-sico">${catIcon(+I.cat)}</span><div><b>${esc(frName(I.name))}</b><small>${dot(c)}${esc(COLORS[c]?.fr || c)}${/^n:/.test(I.part) ? '' : ` · n° ${esc(I.part)}`}</small></div>${cnt(k, inv, edit)}</div>`;
      }).join('')).join('');
  };
  const listHtml = (inv, edit, names) => {
    const keys = Object.keys(inv).filter((k) => inv[k] > 0 && TYPES[unkey(k).t]);
    const sp = specialHtml(inv, edit, names);
    if (!keys.length) return sp || '<p class="muted">Aucune pièce.</p>';
    return sp ? `<h5 class="bk-sp">🧱 Pièces pour construire <small>${keys.reduce((a, k) => a + inv[k], 0)}</small></h5>` + listInner(inv, edit, keys) + sp : listInner(inv, edit, keys);
  };
  let invMode = false;
  const resNote = (k) => { if (!invMode) return ''; const used = reservedBy(false)[k] || 0, as = d.aside[k] || 0; return used || as ? ` · <span class="bk-res">${used ? `🏗️ ${used} utilisée${used > 1 ? 's' : ''}` : ''}${used && as ? ', ' : ''}${as ? `📌 ${as} de côté` : ''}</span>` : ''; };
  const pinBtn = (k) => (invMode ? `<button class="bk-pin ${d.aside[k] ? 'on' : ''}" data-pin="${k}" title="Mettre de côté">📌</button>` : '');
  const listInner = (inv, edit, keys) => {
    return CATS.map(([cat, label]) => {
      const ks = keys.filter((k) => TYPES[unkey(k).t].cat === cat).sort((a, b) => TYPE_IDS.indexOf(unkey(a).t) - TYPE_IDS.indexOf(unkey(b).t) || COLOR_IDS.indexOf(unkey(a).c) - COLOR_IDS.indexOf(unkey(b).c));
      if (!ks.length) return '';
      return `<h5>${label} <small>${ks.reduce((a, k) => a + inv[k], 0)}</small></h5>` + ks.map((k) => {
        const { t, c } = unkey(k);
        return `<div class="bk-it"><img src="${partIcon(t, c)}" alt=""><div><b>${esc(TYPES[t].fr)}</b><small>${dot(c)}${esc(COLORS[c].fr)}${resNote(k)}</small></div>${pinBtn(k)}
          ${edit ? `<div class="bk-cnt"><button data-k="${k}" data-d="-1">−</button><em>${inv[k]}</em><button data-k="${k}" data-d="1">+</button></div>` : `<em class="bk-x">×${inv[k]}</em>`}</div>`;
      }).join('');
    }).join('');
  };
  const bindList = (el, inv, redraw) => el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.k; inv[k] = Math.max(0, (inv[k] || 0) + +b.dataset.d); if (!inv[k]) delete inv[k]; fx?.tick?.(); redraw();
  }));

  // ---------- inventaire ----------
  V.inv = () => {
    setTitle('Mon inventaire');
    const n = invTotal(d.inv), nUsed = invTotal(reservedBy(false)), nAside = invTotal(d.aside), nAv = invTotal(avail());
    invMode = true;
    root.innerHTML = `${n ? `<div class="bk-facts"><span>✅ <b>${nAv}</b> disponibles</span>${nUsed ? `<span>🏗️ <b>${nUsed}</b> dans tes constructions</span>` : ''}${nAside ? `<span>📌 <b>${nAside}</b> mises de côté</span>` : ''}</div>` : ''}
      ${d.used.length ? `<div class="bk-card"><h4>🏗️ Mes constructions montées</h4><p class="muted small">Leurs pièces ne sont pas proposées pour les autres idées. Démonte-les pour les récupérer.</p>${d.used.map((u) => `<div class="bk-it"><span class="bk-sico">${u.icon}</span><div><b>${esc(u.name)}</b><small>${esc(u.sizeName)} · ${invTotal(u.parts)} pièces · ${u.state === 'wip' ? '🔨 en cours' : '✅ terminée'}</small></div><button class="btn ghost bk-sm" data-book="${u.uid}">📖</button><button class="btn ghost bk-sm" data-undo="${u.uid}">🧹 Démonter</button></div>`).join('')}</div>` : ''}
      ${n ? '<p class="muted small">📌 Touche l\'épingle d\'une pièce pour la mettre de côté : elle ne sera pas utilisée dans les idées.</p>' : ''}
      <div class="bk-invhead"><b>🧩 ${n} pièce${n > 1 ? 's' : ''}</b><div><button class="btn ghost bk-sm" data-a="clear" ${n ? '' : 'disabled'}>🗑️ Vider</button><button class="btn primary bk-sm" data-a="add">➕ Ajouter</button></div></div>
      <div class="bk-picker" hidden></div>
      <div class="bk-list">${listHtml(d.inv, true)}</div>
      ${n ? '<button class="btn primary bk-wide" data-a="ideas">💡 Voir les idées de constructions</button>' : '<button class="btn primary bk-wide" data-a="scan">📸 Scanner mes pièces</button>'}`;
    invMode = false;
    const reInv = () => { invChanged(); const y = root.scrollTop; V.inv(); root.scrollTop = y; };
    bindList(root.querySelector('.bk-list'), d.inv, reInv);
    root.querySelectorAll('[data-pin]').forEach((b) => (b.onclick = () => { const k = b.dataset.pin; if (d.aside[k]) delete d.aside[k]; else { const v = (d.inv[k] || 0) - (reservedBy(false)[k] || 0); if (v > 0) d.aside[k] = v; } fx?.tick?.(); reInv(); }));
    root.querySelectorAll('[data-undo]').forEach((b) => (b.onclick = () => { if (confirm('Démonter cette construction et rendre ses pièces disponibles ?')) { dismantle(b.dataset.undo); fx?.tap?.(); reInv(); } }));
    root.querySelectorAll('[data-book]').forEach((b) => (b.onclick = () => { const u = d.used.find((x) => x.uid === b.dataset.book), m = MODELS.find((x) => x.id === u?.id); if (!m) return; openBuild(plan(m, u.size, avail(u.parts), opts())); }));
    root.querySelector('[data-a="clear"]').onclick = () => { if (confirm('Vider tout l\'inventaire ?')) { d.inv = {}; invChanged(); V.inv(); } };
    const ia = root.querySelector('[data-a="ideas"]'); if (ia) ia.onclick = () => go('ideas');
    const sc = root.querySelector('[data-a="scan"]'); if (sc) sc.onclick = () => go('scan');
    root.querySelector('[data-a="add"]').onclick = () => picker(root.querySelector('.bk-picker'));
  };
  const picker = (el) => {
    el.hidden = false; let cat = 'brick', type = null;
    const draw = () => {
      el.innerHTML = `<div class="bk-tabs">${CATS.map(([c, l]) => `<button data-c="${c}" class="${c === cat ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="bk-types">${TYPE_IDS.filter((t) => TYPES[t].cat === cat).map((t) => `<button data-t="${t}" class="${t === type ? 'on' : ''}"><img src="${partIcon(t, 'lgray')}"><small>${esc(TYPES[t].fr)}</small></button>`).join('')}</div>
        ${type ? `<p class="small"><b>${esc(TYPES[type].fr)}</b> : touche une couleur pour en ajouter une (plusieurs fois si besoin).</p><div class="bk-colors">${COLOR_IDS.map((c) => `<button data-col="${c}" title="${esc(COLORS[c].fr)}">${dot(c)}<small>${esc(COLORS[c].fr)}</small>${d.inv[key(type, c)] ? `<em>${d.inv[key(type, c)]}</em>` : ''}</button>`).join('')}</div>` : ''}
        <button class="btn ghost bk-wide" data-a="close">Terminé</button>`;
      el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { cat = b.dataset.c; type = null; draw(); }));
      el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { type = b.dataset.t; draw(); }));
      el.querySelectorAll('[data-col]').forEach((b) => (b.onclick = () => { const k = key(type, b.dataset.col); d.inv[k] = (d.inv[k] || 0) + 1; fx?.tick?.(); invChanged(); draw(); }));
      el.querySelector('[data-a="close"]').onclick = () => V.inv();
    };
    draw(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // ---------- idées ----------
  // briques hautes ou plaques fines (pièces City) : automatique selon l'inventaire, ou choisi à la main
  const platesHeavy = (inv) => { let pl = 0, br = 0; for (const [k, n] of Object.entries(inv)) { const T = TYPES[unkey(k).t]; if (!T) continue; if (T.h >= 3) br += n * T.w * T.d * 3; else pl += n * T.w * T.d; } return pl > br; };
  const usePlates = () => d.mode !== 'brick';
  const opts = () => ({ text: d.text || name, plates: usePlates() });
  const modeSeg = () => `<div class="bk-seg bk-mode"><button data-md="brick" class="${usePlates() ? '' : 'on'}">🧱 Briques classiques</button><button data-md="plate" class="${usePlates() ? 'on' : ''}">🏙️ Pièces City (sans briques)</button></div>`;
  const bindMode = (redo) => root.querySelectorAll('[data-md]').forEach((b) => (b.onclick = () => { d.mode = b.dataset.md; save(); ideasCache = null; fx?.tap?.(); redo(); }));
  const catSize = (m) => Math.min(2, m.sizes.length - 1);
  V.ideas = async () => {
    setTitle('Idées de constructions');
    if (!invTotal(d.inv)) { root.innerHTML = '<p class="muted">Ton inventaire est vide : scanne tes pièces d\'abord.</p><button class="btn primary bk-wide" data-a="scan">📸 Scanner mes pièces</button>'; root.querySelector('[data-a]').onclick = () => go('scan'); return; }
    root.innerHTML = '<div class="bk-wait"><div class="bk-spin"></div><p>Je cherche ce que tu peux construire…</p></div>';
    if (!ideasCache) {
      const out = [];
      const A = avail(), o = opts(), info = root.querySelector('.bk-wait p'); let i = 0; for (const m of MODELS) { out.push(bestPlan(m, A, o)); if (info) info.textContent = `Je cherche ce que tu peux construire… ${++i} / ${MODELS.length}`; await sleep(0); }
      ideasCache = out.sort((a, b) => b.score - a.score || b.total - a.total);
    }
    if (stack[stack.length - 1]?.[0] !== 'ideas') return;
    const kits = ideasCache.filter((p) => p.model.kit), big = ideasCache.filter((p) => p.model.sculpt && !p.model.kit), small = ideasCache.filter((p) => !p.model.sculpt);
    const nRes = invTotal(reservedBy());
    const can = small.filter((p) => p.stat.miss === 0), near = small.filter((p) => p.stat.miss > 0);
    const card = (p) => `<button class="bk-idea" data-m="${p.model.id}">
        <div class="bk-thumb" data-th="${p.model.id}"></div>
        <div class="bk-iinfo"><b>${p.model.icon} ${esc(p.model.name)}</b><small>${esc(p.model.sizes[p.size] || '')} · ${p.total} pièces · ${p.steps.length} étapes</small>
        ${p.stat.miss ? `<span class="bk-tag bk-miss">⚠️ ${p.stat.miss} pièce${p.stat.miss > 1 ? 's' : ''} manquante${p.stat.miss > 1 ? 's' : ''}</span>` : p.stat.color || p.stat.sub ? '<span class="bk-tag adapt">🎨 Adaptée à tes pièces</span>' : '<span class="bk-tag ok">✅ Tu as tout</span>'}
        ${d.built.includes(p.model.id) ? '<span class="bk-tag done">🏆 Déjà construite</span>' : ''}</div></button>`;
    root.innerHTML = `${nRes ? `<p class="bk-note">🔒 ${nRes} pièce${nRes > 1 ? 's sont réservées' : ' est réservée'} (constructions montées ou mises de côté) : les idées n'utilisent que tes pièces disponibles. <a href="#" data-a="inv">Gérer</a></p>` : ''}
      <p class="muted small">Construction en ${usePlates() ? '<b>plaques</b> (idéal pour les pièces City)' : '<b>briques classiques</b>'} — change-le ici :</p>${modeSeg()}
      ${KIT_CATS.map((c) => { const l = kits.filter((q) => q.model.cat === c); return l.length ? `<h4>${KIT_ICON[c] || '🧩'} ${c} <small>${l.length}</small></h4><div class="bk-ideas">${l.map(card).join('')}</div>` : ''; }).join('')}
      ${can.length ? `<h4>🛠️ Tu peux les construire <small>${can.length}</small></h4><div class="bk-ideas">${can.map(card).join('')}</div>` : ''}
      ${big.length ? `<h4>🗿 Grandes sculptures 3D <small>${big.length}</small></h4><p class="muted small">Des modèles en volume, de 30 à plus de 800 pièces : choisis la taille selon ta collection (plus il y a de pièces, plus c'est grand et détaillé).</p><div class="bk-ideas">${big.map(card).join('')}</div>` : ''}
      ${near.length ? `<h4>🧩 Il te manque quelques pièces <small>${near.length}</small></h4><p class="muted small">Tu peux les construire quand même en remplaçant les pièces manquantes par ce que tu as.</p><div class="bk-ideas">${near.map(card).join('')}</div>` : ''}`;
    root.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { fx?.tap?.(); go('model', b.dataset.m); }));
    bindMode(() => V.ideas());
    const gi = root.querySelector('[data-a="inv"]'); if (gi) gi.onclick = (e) => { e.preventDefault(); go('inv'); };
    // vignettes 3D, une à une pour ne pas bloquer l'écran
    for (const p of ideasCache) {
      await sleep(16);
      const el = root.querySelector(`[data-th="${p.model.id}"]`); if (!el) return;
      p.thumb = p.thumb || planThumb(p);
      el.style.backgroundImage = `url(${p.thumb})`;
    }
  };

  // ---------- catalogue de kits : sans tes pièces, on te dit quoi trouver ----------
  const thumbs = {};
  V.catalog = async () => {
    setTitle('Catalogue de kits');
    const groups = [...KIT_CATS.map((c) => [c, MODELS.filter((m) => m.kit && m.cat === c)]), ['Sculptures 3D', MODELS.filter((m) => m.sculpt && !m.kit)], ['Petits modèles', MODELS.filter((m) => !m.sculpt)]];
    root.innerHTML = `<p class="muted small">Choisis un modèle et une taille (jusqu'à « Expert », plusieurs milliers de pièces) : je te donne la liste exacte des pièces à trouver et le livret de montage, sans tenir compte de ton inventaire.</p>${modeSeg()}
      ${groups.map(([c, l]) => (l.length ? `<h4>${KIT_ICON[c] || '🧩'} ${c} <small>${l.length}</small></h4><div class="bk-ideas">${l.map((m) => `<button class="bk-idea" data-c="${m.id}"><div class="bk-thumb" data-th="${m.id}"></div><div class="bk-iinfo"><b>${m.icon} ${esc(m.name)}</b><small>${m.sizes.length} taille${m.sizes.length > 1 ? 's' : ''} : ${esc(m.sizes[0] || '')}${m.sizes.length > 1 ? ' → ' + esc(m.sizes[m.sizes.length - 1]) : ''}</small></div></button>`).join('')}</div>` : '')).join('')}`;
    bindMode(() => V.catalog());
    root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { fx?.tap?.(); go('model', { id: b.dataset.c, cat: true }); }));
    for (const [, l] of groups) for (const m of l) {
      await sleep(16);
      if (stack[stack.length - 1]?.[0] !== 'catalog') return;
      const el = root.querySelector(`[data-th="${m.id}"]`); if (!el) return;
      const tk = m.id + (usePlates() ? 'p' : 'b');
      thumbs[tk] = thumbs[tk] || planThumb(plan(m, catSize(m), FULL, opts()));
      el.style.backgroundImage = `url(${thumbs[tk]})`;
    }
  };

  // ---------- fiche d'un modèle ----------
  V.model = (arg) => {
    const id = arg?.id || arg, cm = !!arg?.cat; // cm : mode catalogue (sans tes pièces)
    const m = MODELS.find((x) => x.id === id);
    const src = () => (cm ? FULL : avail());
    let p = cm ? plan(m, catSize(m), FULL, opts()) : ideasCache?.find((q) => q.model.id === id) || bestPlan(m, avail(), opts());
    setTitle(`${m.icon} ${m.name}`);
    const draw = () => {
      stopViewer();
      const missN = p.stat.miss;
      const A = avail(), have = cm ? p.need.reduce((a, q) => a + Math.min(q.n, A[key(q.t, q.c)] || 0), 0) : 0;
      root.innerHTML = `<div class="bk-view"><canvas></canvas><span class="bk-hint">👆 Tourne la maquette avec le doigt</span></div>
        ${m.sculpt ? modeSeg() : ''}
        ${m.sizes.length > 1 ? `<div class="bk-seg">${m.sizes.map((s, i) => `<button data-s="${i}" class="${i === p.size ? 'on' : ''}">${esc(s)}</button>`).join('')}</div>` : ''}
        ${m.needsText ? `<div class="bk-row2"><input class="bk-input" maxlength="10" value="${esc(cleanName(d.text || name))}"><button class="btn ghost bk-sm" data-a="txt">OK</button></div>` : ''}
        <div class="bk-facts"><span>🧩 <b>${p.total}</b> pièces</span><span>📖 <b>${p.steps.length}</b> étapes</span><span>🎨 ${Object.values(p.colors).filter((c, i, a) => a.indexOf(c) === i).map(dot).join('')}</span></div>
        ${cm ? `<p class="bk-note">📚 <b>Mode catalogue</b> : version d'origine, sans tenir compte de tes pièces. Il faut <b>${p.total} pièces</b> (${p.need.length} sortes) ; tu en as déjà <b>${have}</b> (${Math.round((have / p.total) * 100)} %).</p>
        <button class="btn primary bk-wide" data-a="orig">📋 Liste des pièces à trouver</button>
        <button class="btn ghost bk-wide" data-a="build">📖 Voir le livret de montage</button>` : `
        ${p.stat.color ? `<p class="bk-note">🎨 ${p.stat.color} pièce${p.stat.color > 1 ? 's' : ''} d'une autre couleur que prévu (tu n'as pas la bonne couleur).</p>` : ''}
        ${p.stat.sub ? `<p class="bk-note">🔁 ${p.stat.sub} pièce${p.stat.sub > 1 ? 's' : ''} remplacée${p.stat.sub > 1 ? 's' : ''} par un équivalent que tu as (ex. 3 plaques à la place d'une brique).</p>` : ''}
        ${missN ? `<p class="bk-note bk-miss">⚠️ Il te manque ${missN} pièce${missN > 1 ? 's' : ''} (en rouge dans la liste). Remplace-les par ce que tu trouves, ou essaie une autre taille.</p>` : '<p class="bk-note ok">✅ Tu as toutes les pièces nécessaires !</p>'}
        <button class="btn primary bk-wide" data-a="gather">🧺 Rassembler les pièces</button>
        <button class="btn ghost bk-wide" data-a="build">📖 Ouvrir directement le livret</button>
        <button class="btn ghost bk-wide" data-a="orig">📋 Pièces de la version d'origine</button>`}`;
      viewer = new Viewer(root.querySelector('canvas')); viewer.setPlan(p); viewer.showAll();
      root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { p = plan(m, +b.dataset.s, src(), opts()); fx?.tap?.(); draw(); }));
      const tx = root.querySelector('[data-a="txt"]');
      if (tx) tx.onclick = () => { d.text = cleanName(root.querySelector('.bk-input').value); save(); ideasCache = null; p = bestPlan(m, avail(), opts()); draw(); };
      bindMode(() => { p = plan(m, p.size, src(), opts()); draw(); });
      const ga = root.querySelector('[data-a="gather"]'); if (ga) ga.onclick = () => { fx?.tap?.(); go('gather', p); };
      root.querySelector('[data-a="build"]').onclick = () => { fx?.tap?.(); openBuild(p); };
      root.querySelector('[data-a="orig"]').onclick = () => { fx?.tap?.(); go('orig', { m, size: p.size }); };
    };
    draw();
  };

  // ---------- liste des pièces de la version d'origine (couleurs prévues, sans adaptation) ----------
  const FULL = (() => { const o = {}; for (const t of TYPE_IDS) for (const c of COLOR_IDS) o[key(t, c)] = 1e6; return o; })();
  V.orig = ({ m, size }) => {
    setTitle(`📋 ${m.name}`);
    const p = plan(m, size, FULL, opts()), A = avail();
    const rows = p.need.map((q) => ({ ...q, have: Math.min(q.n, A[key(q.t, q.c)] || 0) }));
    const have = rows.reduce((a, q) => a + q.have, 0);
    root.innerHTML = `<div class="bk-ghead"><b>📋 ${esc(m.name)} · ${esc(m.sizes[size] || '')}</b><p class="muted small">Pour la construire comme prévu, il te faut ces ${p.total} pièces. Tu en as déjà ${have} (${Math.round((have / p.total) * 100)} %).</p>
      <div class="bk-bar"><i style="width:${(have / p.total) * 100}%"></i></div></div>
      ${m.sizes.length > 1 ? `<div class="bk-seg">${m.sizes.map((s, i) => `<button data-s="${i}" class="${i === size ? 'on' : ''}">${esc(s)}</button>`).join('')}</div>` : ''}
      <div class="bk-gather">${rows.map((q) => `<div class="bk-g ${q.have >= q.n ? 'on' : ''} ${q.have < q.n ? 'bk-miss' : ''}"><img src="${partIcon(q.t, q.c)}"><em>×${q.n}</em><small>${esc(TYPES[q.t].fr)}</small><small>${dot(q.c)}${esc(COLORS[q.c].fr)}</small>${q.have < q.n ? `<span>tu en as ${q.have}</span>` : ''}</div>`).join('')}</div>
      <p class="muted small">Il manque des pièces ? Pas grave : la version adaptée remplace par des pièces et couleurs proches de ce que tu as.</p>`;
    root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { fx?.tap?.(); V.orig({ m, size: +b.dataset.s }); }));
  };

  // ---------- rassembler les pièces ----------
  V.gather = (p) => {
    setTitle('Rassemble tes pièces');
    const id = p.model.id + p.size; gather[id] = gather[id] || {};
    const G = gather[id];
    const draw = () => {
      const done = p.need.filter((q) => G[key(q.t, q.c)]).length;
      root.innerHTML = `<div class="bk-ghead"><b>🧺 Avant de commencer, récupère toutes ces pièces</b><p class="muted small">Touche une pièce quand tu l'as mise de côté.</p>
        <div class="bk-bar"><i style="width:${(done / p.need.length) * 100}%"></i></div><small>${done} / ${p.need.length} sortes de pièces · ${p.total} pièces en tout</small></div>
        <div class="bk-gather">${p.need.map((q) => { const k = key(q.t, q.c); return `<button class="bk-g ${G[k] ? 'on' : ''} ${q.miss ? 'bk-miss' : ''}" data-g="${k}">
          <img src="${partIcon(q.t, q.c)}"><em>×${q.n}</em><small>${esc(TYPES[q.t].fr)}</small><small>${dot(q.c)}${esc(COLORS[q.c].fr)}</small>${q.miss ? `<span>il t'en manque ${q.miss}</span>` : ''}</button>`; }).join('')}</div>
        <button class="btn primary bk-wide" data-a="go">${done === p.need.length ? '🛠️ C\'est parti, on construit !' : '🛠️ Commencer la construction'}</button>`;
      root.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { G[b.dataset.g] = !G[b.dataset.g]; fx?.tick?.(); const y = root.scrollTop; draw(); root.scrollTop = y; if (p.need.every((q) => G[key(q.t, q.c)])) fx?.star?.(2); }));
      root.querySelector('[data-a="go"]').onclick = () => { fx?.tap?.(); openBuild(p); };
    };
    draw();
  };

  // ---------- livret de montage ----------
  const openBuild = (p) => {
    stopViewer();
    const el = document.createElement('div'); el.className = 'bk-build';
    el.innerHTML = `<canvas></canvas>
      <div class="bk-btop"><button class="bk-ic" data-a="close">✕</button><div class="bk-page"><b></b><div class="bk-bar"><i></i></div></div><button class="bk-ic" data-a="all" title="Voir le modèle fini">👁️</button></div>
      <div class="bk-bopts"><button data-a="ghost"></button><button data-a="follow"></button></div>
      <div class="bk-bbot"><div class="bk-need"></div><div class="bk-nav"><button class="bk-prev">◀</button><button class="bk-next">Suivant ▶</button></div></div>
      <div class="bk-done"><div class="bk-dcard"><div class="bk-trophy">🏆</div><h2>Bravo !</h2><p></p><button class="btn primary" data-a="spin">🔄 Admirer ma construction</button><p class="muted small">Ses pièces restent réservées tant qu'elle est montée.</p><button class="btn ghost" data-a="undo">🧹 Je la démonte (récupérer les pièces)</button><button class="btn ghost" data-a="ideas">💡 Autres idées</button></div></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    const v = new Viewer(el.querySelector('canvas'), { auto: false }); v.setPlan(p); v.az = 0.6; v.el = 0.62;
    const GH = { gray: '⬜ Anciennes grisées', clear: '👻 Anciennes transparentes', color: '🎨 Tout en couleur' };
    v.ghost = d.ghost || 'gray'; v.follow = d.follow !== false;
    const opt = () => { el.querySelector('[data-a="ghost"]').textContent = GH[v.ghost]; el.querySelector('[data-a="follow"]').textContent = v.follow ? '🎯 Zoom sur l\'étape' : '🔭 Vue entière'; };
    opt();
    el.querySelector('[data-a="ghost"]').onclick = () => { const o = Object.keys(GH); v.ghost = d.ghost = o[(o.indexOf(v.ghost) + 1) % o.length]; save(); fx?.tap?.(); opt(); if (!el.classList.contains('fin')) show(false); };
    el.querySelector('[data-a="follow"]').onclick = () => { v.follow = d.follow = !v.follow; save(); fx?.tap?.(); opt(); };
    let i = 0; const N = p.steps.length;
    const uid = `${p.model.id}:${p.size}`;
    let U = d.used.find((u) => u.uid === uid);
    const reserve = () => { if (U) return; U = { uid, id: p.model.id, size: p.size, name: p.model.name, icon: p.model.icon, sizeName: p.model.sizes[p.size] || '', parts: Object.fromEntries(Object.entries(partsOf(p)).map(([k, n]) => [k, Math.min(n, d.inv[k] || 0)]).filter(([, n]) => n > 0)), state: 'wip', t: Date.now() }; d.used.push(U); ideasCache = null; save(); };
    const show = (anim = true) => {
      v.showStep(i, anim);
      el.querySelector('.bk-page b').textContent = `Étape ${i + 1} / ${N}`;
      el.querySelector('.bk-page i').style.width = `${((i + 1) / N) * 100}%`;
      const g = {}; for (const q of p.steps[i].parts) { const k = key(q.t, q.c); (g[k] = g[k] || { ...q, n: 0 }).n++; }
      el.querySelector('.bk-need').innerHTML = Object.values(g).map((q) => `<div class="bk-nd ${q.st === 'miss' ? 'bk-miss' : ''}"><img src="${partIcon(q.t, q.c)}"><em>${q.n}×</em><small>${esc(pieceName(q.t, q.c))}</small></div>`).join('');
      el.querySelector('.bk-prev').disabled = i === 0;
      el.querySelector('.bk-next').textContent = i === N - 1 ? 'Terminer 🏁' : 'Suivant ▶';
    };
    const finish = () => {
      v.showAll(); v.auto = true;
      reserve(); U.state = 'built';
      if (!d.built.includes(p.model.id)) d.built.push(p.model.id);
      save(); ideasCache = null;
      el.querySelector(".bk-done p").textContent = `Ta construction « ${p.model.name} » est terminée : ${p.total} pièces, ${N} étapes !`;
      el.classList.add('fin'); fx?.win?.(); confetti(el);
    };
    el.querySelector('.bk-next').onclick = () => { fx?.tap?.(); reserve(); if (i < N - 1) { i++; show(); } else finish(); };
    el.querySelector('[data-a="undo"]').onclick = () => { fx?.tap?.(); dismantle(uid); close(true); stack = [['home']]; go('ideas'); };
    el.querySelector('.bk-prev').onclick = () => { if (i > 0) { fx?.tap?.(); i--; show(false); } };
    el.querySelector('[data-a="all"]').onmousedown = el.querySelector('[data-a="all"]').ontouchstart = () => { v.showAll(); };
    el.querySelector('[data-a="all"]').onmouseup = el.querySelector('[data-a="all"]').ontouchend = el.querySelector('[data-a="all"]').onmouseleave = () => { if (!el.classList.contains('fin')) show(false); };
    el.querySelector('[data-a="spin"]').onclick = () => { el.classList.remove('fin'); el.classList.add('admire'); };
    el.querySelector('[data-a="ideas"]').onclick = () => { close(); stack = [['home']]; go('ideas'); };
    const close = (silent) => { v.dispose(); el.remove(); buildUI = null; const cur = stack[stack.length - 1]; if (!silent && cur && (cur[0] === 'model' || cur[0] === 'gather')) go(cur[0], cur[1], false); };
    el.querySelector('[data-a="close"]').onclick = () => { fx?.tap?.(); close(); };
    // glisser horizontalement sur le bas pour changer d'étape
    let sx = null; const bot = el.querySelector('.bk-bbot');
    bot.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    bot.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 60) (dx < 0 ? el.querySelector('.bk-next') : el.querySelector('.bk-prev')).click(); });
    buildUI = { close };
    show();
  };
  const confetti = (host) => {
    const box = document.createElement('div'); box.className = 'bk-conf';
    const cols = ['#c8202b', '#f6c90e', '#1f5bc6', '#1f8a3c', '#f4f4f4', '#f07c1c'];
    box.innerHTML = Array.from({ length: 60 }, (_, k) => `<i style="left:${Math.random() * 100}%;background:${cols[k % cols.length]};animation-delay:${Math.random() * 0.8}s;animation-duration:${2 + Math.random() * 1.5}s"></i>`).join('');
    host.appendChild(box); setTimeout(() => box.remove(), 4500);
  };

  stack = [['home']]; V.home();
  root._bkTest = () => ({ d, plan: ideasCache, go, MODELS });
  return {
    back() {
      if (buildUI) { buildUI.close(); return true; }
      if (stack.length > 1) { stack.pop(); const [v, a] = stack[stack.length - 1]; go(v, a, false); return true; }
      return false;
    },
    stop() { buildUI?.close(true); stopViewer(); },
  };
}
