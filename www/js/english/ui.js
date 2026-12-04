// The King's English : écrans du module (accueil, mission du jour, test de niveau, leçons, thèmes,
// tests TOEIC, entraînement libre, carnet de révision, progrès et réglages).
import { runSession, esc, md, expand, skillOf } from './engine.js';
import { setVoice, ACCENTS, sayOne, stopSpeech } from './speech.js';
import { enableTranslate, toggleBlockTr, loadTr } from './translate.js';
import * as P from './progress.js';
import { LESSONS, LESSON_CATS } from './data/lessons.js';
import { THEMES } from './data/themes.js';
import { TOEIC } from './data/toeic.js';
import { PLACEMENT, DRILLS, DRILL_DESC } from './data/bank.js';
import { hasKey } from './ai.js';
import { coachViews } from './coach.js';

const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const stars = (n) => '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i>';
const LVL = ['B1', 'B2', 'C1', 'C2'];

// ---------- réservoir d'exercices (pour la mission du jour et l'entraînement) ----------
let POOL = null;
function pool() {
  if (POOL) return POOL;
  POOL = [];
  const push = (ex, src) => { if (ex && ex.t) POOL.push({ ...ex, src }); };
  for (const L of LESSONS) for (const ex of L.ex) push({ ...ex, lvl: ex.lvl || L.lvl, sk: ex.sk || L.sk }, `Leçon · ${L.title}`);
  for (const T of THEMES) for (const U of T.units) {
    for (const ex of U.ex || []) push({ ...ex, lvl: ex.lvl || U.lvl }, `${T.name} · ${U.title}`);
    if (U.write) push({ t: 'write', sk: 'W', lvl: U.lvl, ...U.write }, `${T.name} · ${U.title}`);
    if (U.read) push({ t: 'read', ...U.read, lvl: U.lvl, sk: 'R', qs: U.read.qs.slice(0, 3) }, `${T.name} · ${U.title}`);
    if (U.listen) push({ t: 'listenset', ...U.listen, lvl: U.lvl, sk: 'L', qs: U.listen.qs.slice(0, 2) }, `${T.name} · ${U.title}`);
  }
  for (const [cat, list] of Object.entries(DRILLS)) for (const ex of list) push(ex, cat);
  return POOL;
}
const skillOfItem = (ex) => (ex.t === 'read' || ex.t === 'speed' ? 'R' : ex.t === 'listenset' ? 'L' : skillOf(ex));
// exercices proches du niveau d'une compétence (avec un peu au-dessus pour progresser)
function pick(d, sk, n, stretch = 0) {
  const target = P.LV[P.cefr(d.skills[sk])] + stretch;
  const cands = pool().filter((e) => skillOfItem(e) === sk && e.t !== 'write');
  const scored = shuffle(cands).map((e) => ({ e, s: Math.abs((P.LV[e.lvl] || 50) - target) + Math.random() * 14 }));
  return scored.sort((a, b) => a.s - b.s).slice(0, n).map((x) => x.e);
}

export function mountEnglish({ root, title, getData, saveData, fx, name, onExit, openSettings }) {
  let d = P.migrate(getData());
  enableTranslate(root);
  root.addEventListener('click', (e) => { const b = e.target.closest('.en-trb'); if (!b) return; e.preventDefault(); e.stopPropagation(); toggleBlockTr(b.closest('.en-ctx, .en-trans, .en-lesson, .en-page') || root, b); });
  setTimeout(loadTr, 1500); // prépare les traductions en arrière-plan
  setVoice(d.settings);
  const save = () => { P.snapshot(d); saveData(d); };
  const views = []; let session = null;

  const go = (v, ...args) => { views.push([v, args]); draw(); };
  const draw = () => { stopSpeech(); session?.stop(); session = null; const [v, args] = views[views.length - 1]; root.scrollTop = 0; root.closest('.screen')?.scrollTo?.(0, 0); V[v](...args); };
  function back() {
    if (views.length <= 1) { stopSpeech(); session?.stop(); return false; }
    views.pop(); draw(); return true;
  }
  const setTitle = (t) => { if (title) title.textContent = t; };

  // fin d'une série : niveau, fiches du carnet, XP, badges
  function finish(results, label, { key, onAgain, extra = '', after } = {}) {
    let added = 0;
    const before = { ...d.skills };
    const scored = results.filter((r) => !r.silent || r.ex?.t === 'card');
    const pct = scored.length ? scored.reduce((a, r) => a + r.part, 0) / scored.length : 1;
    const st = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
    if (key && st > (d.done[key] || 0)) d.done[key] = st;
    if (scored.length >= 5 && scored.every((r) => r.part >= 1)) d.perfect++;
    after?.(pct, st);
    for (const r of results) if (!r.ok && !r.silent) { if (P.addCard(d, P.cardFrom(r.ex, r), label)) added++; }
    const nb = P.newBadges(d); save();
    const deltas = Object.keys(P.SKILLS).map((k) => [k, d.skills[k] - before[k]]).filter(([, v]) => Math.abs(v) >= 0.3);
    setTitle('Bilan');
    root.innerHTML = `<div class="en-page"><div class="en-result">
      <div class="en-big">${Math.round(pct * 100)}%</div><div class="en-stars">${stars(st)}</div>
      <h2>${esc(label)}</h2>
      ${extra}
      ${deltas.length ? `<div class="en-deltas">${deltas.map(([k, v]) => `<span>${P.SKILLS[k].icon} ${v > 0 ? '+' : ''}${v.toFixed(1)}</span>`).join('')}</div>` : ''}
      ${added ? `<p>📒 ${added} point${added > 1 ? 's' : ''} à retravailler ajouté${added > 1 ? 's' : ''} à ton carnet.</p>` : ''}
      ${nb.map((b) => `<div class="en-badge-new">${b.icon} Nouveau badge : <b>${esc(b.name)}</b> — ${esc(b.desc)}</div>`).join('')}
      ${onAgain ? '<button class="btn ghost" data-a="again">Recommencer</button>' : ''}
      <button class="btn primary" data-a="home">Retour</button></div></div>`;
    if (st === 3) fx?.win?.();
    root.querySelector('[data-a="home"]').onclick = () => { fx?.tap(); views.pop(); draw(); };
    const ag = root.querySelector('[data-a="again"]'); if (ag) ag.onclick = () => { fx?.tap(); onAgain(); };
  }
  // lance une série d'exercices dans la page courante
  function play(items, label, opts = {}) {
    setTitle(label);
    session = runSession(root, items, {
      title: label, fx, counter: opts.counter,
      onResult: (ex, res) => {
        if (res.wpm >= 60 && res.wpm <= 1000) d.wpm.push(res.wpm);
        if (ex.t === 'card') { P.gradeCard(d, ex.key, res.grade); if (res.grade) P.rate(d, { ...res, sk: 'V', lvl: 'B2' }); }
        else P.rate(d, res);
        for (const c of res.aiCards || []) P.addCard(d, c, `Coach IA · ${label}`);
        save();
      },
      onEnd: (results, secs) => (opts.onEnd ? opts.onEnd(results, secs) : finish(results, label, { ...opts, onAgain: opts.again })),
    });
  }

  const V = {};
  // ---------- Coach IA (correction + conversation) ----------
  const writePrompts = () => {
    const out = [];
    for (const T of THEMES) for (const U of T.units) if (U.write) out.push({ ...U.write, src: `${T.name} · ${U.title}` });
    for (const L of LESSONS) for (const ex of L.ex) if (ex.t === 'write') out.push({ ...ex, src: `Leçon · ${L.title}` });
    return out;
  };
  Object.assign(V, coachViews({ root, fx, setTitle, go, P, name, d: () => d, save: () => save(), writePrompts, openSettings, replace: (v, ...a) => { views[views.length - 1] = [v, a]; draw(); } }));
  // ---------- Accueil ----------
  V.home = () => {
    setTitle("The King's English");
    const g = P.globalRating(d), due = P.dueCards(d).length, t = P.today();
    const missionDone = d.days[t] && d.doneMission === t;
    root.innerHTML = `<div class="en-page">
      <div class="en-hero">
        <div class="en-lvl"><b>${P.cefr(g)}</b><small>${P.rankOf(g)}</small></div>
        <div class="en-hero-txt"><h2>Hello ${esc(name)} 👋</h2>
          <p>${d.placed ? `Niveau global <b>${P.cefr(g)}</b> · ${d.xp} XP · 🔥 ${d.streak} jour${d.streak > 1 ? 's' : ''}` : 'Commence par le test de niveau pour un parcours sur mesure.'}</p></div>
      </div>
      ${!d.placed ? `<button class="en-cta place" data-go="placement"><span>🎯</span><b>Test de niveau</b><small>15 min · adaptatif · évalue tes 5 compétences</small></button>` : ''}
      <button class="en-cta mission" data-go="mission"><span>${missionDone ? '✅' : '🚀'}</span><b>Mission du jour</b><small>${missionDone ? 'Faite ! Tu peux en refaire une.' : `≈ 12 min · révisions${due ? ` (${due})` : ''} + tes points faibles + un défi`}</small></button>
      <div class="en-gauges">${Object.entries(P.SKILLS).map(([k, s]) => `<div class="en-g" data-go="train" data-sk="${k}"><span>${s.icon}</span><div><b>${s.name}</b><div class="en-gbar"><i style="width:${d.skills[k]}%;background:${s.color}"></i></div></div><em>${P.cefr(d.skills[k])}</em></div>`).join('')}</div>
      <div class="en-tiles">
        <button data-go="coach" class="ai-tile${hasKey() ? '' : ' off'}"><span>🤖</span><b>Coach IA</b><small>${hasKey() ? 'Corrige tes textes et discute avec toi (Claude)' : '🔒 Non activé : clé à saisir dans les Réglages'}</small></button>
        <button data-go="lessons"><span>🎓</span><b>Leçons</b><small>Grammaire, vocabulaire, prononciation, anglais pro, conversation</small></button>
        <button data-go="themes"><span>🌍</span><b>Thèmes</b><small>Textes, audios, vocabulaire et rédaction</small></button>
        <button data-go="toeic"><span>📜</span><b>Tests TOEIC</b><small>Écoute + lecture, score sur 990</small></button>
        <button data-go="train"><span>🏋️</span><b>Entraînement</b><small>Choisis une compétence</small></button>
        <button data-go="notebook"><span>📒</span><b>Carnet</b><small>${due ? `<b class="en-due">${due} à revoir</b>` : `${Object.keys(d.srs).length} fiches`}</small></button>
        <button data-go="stats"><span>📈</span><b>Progrès</b><small>Courbes, badges, statistiques</small></button>
      </div>
      <p class="en-tiphint">💡 <b>Appui long</b> sur un mot anglais (clic droit sur ordinateur) pour voir sa traduction et celle de la phrase.</p>
      <button class="btn ghost en-set" data-go="settings">⚙️ Voix et réglages</button>
      ${d.placed ? '<button class="btn ghost en-set" data-go="placement">🎯 Refaire le test de niveau</button>' : ''}
    </div>`;
    root.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { fx?.tap(); go(b.dataset.go, b.dataset.sk); }));
  };

  // ---------- Test de niveau adaptatif ----------
  V.placement = () => {
    setTitle('Test de niveau');
    root.innerHTML = `<div class="en-page"><div class="en-intro"><h2>🎯 Test de niveau</h2>
      <p>30 questions sur les 5 compétences : compréhension orale, lecture, vocabulaire, grammaire et écriture. Les questions deviennent plus difficiles quand tu réussis, plus faciles quand tu te trompes.</p>
      <p>🔊 Monte le son pour les questions d'écoute. Réponds sans dictionnaire : c'est ton vrai niveau qui compte.</p>
      <button class="btn primary" data-a="start">Commencer</button></div></div>`;
    root.querySelector('[data-a="start"]').onclick = () => {
      fx?.tap();
      const order = ['L', 'R', 'V', 'G', 'W'], per = 6, est = { L: 50, R: 50, V: 50, G: 50, W: 50 }, used = new Set(), all = [];
      let i = 0;
      const next = () => {
        if (i >= order.length * per) {
          for (const k of order) d.skills[k] = Math.round(est[k] * 10) / 10;
          d.placed = true; save();
          return finish(all, 'Test de niveau', { extra: `<div class="en-place-res">${order.map((k) => `<div>${P.SKILLS[k].icon} ${P.SKILLS[k].name} <b>${P.cefr(est[k])}</b></div>`).join('')}</div><p>Ton parcours est maintenant adapté à ces niveaux.</p>` });
        }
        const sk = order[Math.floor(i / per)];
        const cands = PLACEMENT.filter((q, k) => q.sk === sk && !used.has(q));
        const target = est[sk];
        const q = cands.sort((a, b) => Math.abs(P.LV[a.lvl] - target) - Math.abs(P.LV[b.lvl] - target) + (Math.random() - 0.5) * 6)[0];
        if (!q) { i = (Math.floor(i / per) + 1) * per; return next(); }
        used.add(q);
        session = runSession(root, [q], {
          title: `Test de niveau · ${P.SKILLS[sk].name}`, fx, counter: { i, n: order.length * per },
          onResult: (ex, res) => {
            const diff = P.LV[q.lvl], e = 1 / (1 + 10 ** ((diff - est[sk]) / 18));
            est[sk] = Math.max(15, Math.min(97, est[sk] + 16 * (res.part - e)));
            all.push({ ...res, sk, lvl: q.lvl, ex: q });
          },
          onEnd: () => { i++; next(); },
        });
      };
      next();
    };
  };

  // ---------- Mission du jour ----------
  V.mission = () => {
    const due = shuffle(P.dueCards(d)).slice(0, 6).map((c) => ({ t: 'card', key: c.key, front: c.front, back: c.back, ex: c.ex, lvl: 'B2', sk: 'V' }));
    const order = Object.keys(P.SKILLS).sort((a, b) => d.skills[a] - d.skills[b]);
    const items = [...due, ...pick(d, order[0], 3), ...pick(d, order[1], 2), ...pick(d, order[2], 1), ...pick(d, order[3], 1), ...pick(d, order[4], 1)];
    const challenge = pick(d, order[Math.floor(Math.random() * 5)], 1, 20);
    const write = pool().filter((e) => e.t === 'write' && Math.abs((P.LV[e.lvl] || 50) - P.LV[P.cefr(d.skills.W)]) <= 20);
    play([...items, ...challenge, ...(Math.random() < 0.35 && write.length ? [shuffle(write)[0]] : [])], 'Mission du jour', {
      after: () => { d.doneMission = P.today(); d.missions++; P.gainXp(d, 20); },
      again: () => draw(),
    });
  };

  // ---------- Leçons ----------
  let lessonCat = 'gram', lessonLvl = 'all';
  V.lessons = () => {
    setTitle('Leçons');
    const doneIn = (list) => list.filter((l) => d.done['l:' + l.id]).length;
    const inCat = LESSONS.filter((l) => l.cat === lessonCat), shown = inCat.filter((l) => lessonLvl === 'all' || l.lvl === lessonLvl);
    root.innerHTML = `<div class="en-page">
      <div class="en-chips">${Object.entries(LESSON_CATS).map(([c, info]) => { const l = LESSONS.filter((x) => x.cat === c); return `<button data-cat="${c}" class="${c === lessonCat ? 'sel' : ''}">${info.icon} ${info.name} <small>${doneIn(l)}/${l.length}</small></button>`; }).join('')}</div>
      <div class="en-chips lv">${['all', 'B1', 'B2', 'C1', 'C2'].map((v) => `<button data-lv="${v}" class="${v === lessonLvl ? 'sel' : ''}">${v === 'all' ? 'Tous niveaux' : v}</button>`).join('')}</div>
      <h3 class="en-h">${LESSON_CATS[lessonCat].icon} ${LESSON_CATS[lessonCat].name}</h3>
      <div class="en-list">${shown.map((l) => `<button data-l="${l.id}"><span class="en-tag ${l.lvl}">${l.lvl}</span><div><b>${esc(l.title)}</b><small>${esc(l.sub || '')}</small></div><em class="en-st">${stars(d.done['l:' + l.id] || 0)}</em></button>`).join('') || '<p class="en-hint">Aucune leçon à ce niveau dans cette catégorie.</p>'}</div></div>`;
    root.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { fx?.tap(); go('lesson', b.dataset.l); }));
    root.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => { fx?.tap(); lessonCat = b.dataset.cat; V.lessons(); }));
    root.querySelectorAll('[data-lv]').forEach((b) => (b.onclick = () => { fx?.tap(); lessonLvl = b.dataset.lv; V.lessons(); }));
  };
  const lessonBody = (txt) => txt.trim().split('\n').map((l) => {
    if (l.startsWith('## ')) return `<h3>${md(l.slice(3))}</h3>`;
    if (l.startsWith('- ')) return `<li>${md(l.slice(2))}</li>`;
    if (l.startsWith('> ')) { const s = l.slice(2), en = s.replace(/\s*\(.*\)$/, '').replace(/\*\*|_/g, ''); return `<div class="en-exl"><button class="en-say" data-say="${esc(en)}">🔊</button>${md(s)}</div>`; }
    if (l.startsWith('! ')) return `<div class="en-warn">⚠️ ${md(l.slice(2))}</div>`;
    if (l.startsWith('|')) { const c = l.split('|').slice(1, -1); return `<div class="en-row">${c.map((x) => `<span>${md(x.trim())}</span>`).join('')}</div>`; }
    return l.trim() ? `<p>${md(l)}</p>` : '';
  }).join('').replace(/(<li>.*?<\/li>)+/g, (m) => `<ul>${m}</ul>`);
  V.lesson = (id) => {
    const L = LESSONS.find((l) => l.id === id);
    setTitle(L.title);
    root.innerHTML = `<div class="en-page en-lesson"><div class="en-tagline"><span class="en-tag ${L.lvl}">${L.lvl}</span> ${esc(LESSON_CATS[L.cat].name)}</div><h2>${esc(L.title)}</h2><p class="en-tiphint">💡 Appui long sur un exemple anglais pour le traduire.</p>${lessonBody(L.body)}
      <button class="btn primary en-sticky" data-a="ex">✏️ S'entraîner (${expand(L.ex).length} exercices)</button></div>`;
    root.querySelectorAll('[data-say]').forEach((b) => (b.onclick = () => sayOne(b.dataset.say)));
    root.querySelector('[data-a="ex"]').onclick = () => { fx?.tap(); go('lessonEx', id); };
  };
  V.lessonEx = (id) => { const L = LESSONS.find((l) => l.id === id); play(shuffle(L.ex).map((e) => ({ ...e, lvl: e.lvl || L.lvl, sk: e.sk || L.sk })), L.title, { key: 'l:' + id, again: () => draw() }); };

  // ---------- Thèmes ----------
  V.themes = () => {
    setTitle('Thèmes');
    root.innerHTML = `<div class="en-page"><div class="en-themes">${THEMES.map((t) => {
      const n = t.units.filter((u) => d.done['u:' + u.id]).length;
      return `<button data-t="${t.id}" style="--c:${t.color}"><span>${t.icon}</span><b>${esc(t.name)}</b><small>${n} / ${t.units.length} unités</small></button>`;
    }).join('')}</div></div>`;
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { fx?.tap(); go('theme', b.dataset.t); }));
  };
  V.theme = (id) => {
    const T = THEMES.find((t) => t.id === id); setTitle(T.name);
    root.innerHTML = `<div class="en-page"><h2>${T.icon} ${esc(T.name)}</h2><p class="muted">${esc(T.desc || '')}</p><div class="en-list">${T.units.map((u) => `<button data-u="${u.id}"><span class="en-tag ${u.lvl}">${u.lvl}</span><div><b>${esc(u.title)}</b><small>${esc(u.sub || '')}</small></div><em class="en-st">${stars(d.done['u:' + u.id] || 0)}</em></button>`).join('')}</div></div>`;
    root.querySelectorAll('[data-u]').forEach((b) => (b.onclick = () => { fx?.tap(); go('unit', id, b.dataset.u); }));
  };
  V.unit = (tid, uid) => {
    const T = THEMES.find((t) => t.id === tid), U = T.units.find((u) => u.id === uid); setTitle(U.title);
    root.innerHTML = `<div class="en-page en-lesson"><div class="en-tagline"><span class="en-tag ${U.lvl}">${U.lvl}</span> ${esc(T.name)}</div><h2>${esc(U.title)}</h2>
      <p>${esc(U.sub || '')}</p>
      <h3>📚 Vocabulaire clé</h3><div class="en-vocab">${U.vocab.map(([en, fr, ex]) => `<div><button class="en-say" data-say="${esc(en)}">🔊</button><b>${esc(en)}</b> — ${esc(fr)}${ex ? `<p class="en-exs">${md(ex)}</p>` : ''}</div>`).join('')}</div>
      <h3>🗺️ Au programme</h3><ul><li>📖 Lecture : « ${esc(U.read.title)} » (${U.read.qs.length} questions)</li><li>🎧 Écoute : ${esc(U.listen.intro || 'dialogue')} (${U.listen.qs.length} questions)</li><li>🧠 ${U.ex.length} exercices de vocabulaire et de grammaire</li><li>🖋️ Rédaction guidée</li></ul>
      <button class="btn primary en-sticky" data-a="go">▶ Commencer l'unité</button></div>`;
    root.querySelectorAll('[data-say]').forEach((b) => (b.onclick = () => sayOne(b.dataset.say)));
    root.querySelector('[data-a="go"]').onclick = () => { fx?.tap(); go('unitRun', tid, uid); };
  };
  V.unitRun = (tid, uid) => {
    const T = THEMES.find((t) => t.id === tid), U = T.units.find((u) => u.id === uid);
    const match = { t: 'match', q: 'Associe chaque mot à sa traduction.', pairs: shuffle(U.vocab).slice(0, 6).map(([en, fr]) => [en, fr]), sk: 'V', lvl: U.lvl };
    const items = [{ t: 'read', ...U.read, lvl: U.lvl }, { t: 'listenset', ...U.listen, lvl: U.lvl }, match, ...U.ex.map((e) => ({ ...e, lvl: e.lvl || U.lvl })), ...(U.write ? [{ t: 'write', sk: 'W', lvl: U.lvl, ...U.write }] : [])];
    play(items, U.title, {
      key: 'u:' + uid, again: () => draw(),
      after: () => { for (const [en, fr, ex] of U.vocab) P.addCard(d, { front: `🇫🇷 ${fr}`, back: `**${en}**`, ex, say: en }, `${T.name} · vocabulaire`); },
    });
  };

  // ---------- TOEIC ----------
  V.toeic = () => {
    setTitle('Tests TOEIC');
    const best = (id) => d.toeic.filter((t) => t.id === id).reduce((m, t) => Math.max(m, t.total), 0);
    root.innerHTML = `<div class="en-page"><div class="en-intro"><h2>📜 Tests type TOEIC</h2>
      <p>Même format que le TOEIC Listening & Reading, en version courte : questions-réponses à l'oral, conversations, exposés, phrases à compléter, textes à trous et lecture de documents. Ton score est converti sur l'échelle officielle (10 à 990).</p>
      <p class="muted small">Au vrai TOEIC, chaque audio n'est entendu qu'une fois : joue le jeu !</p></div>
      <div class="en-list">${TOEIC.map((t) => { const n = t.parts.reduce((a, p) => a + expand(p.items).length, 0); const b = best(t.id); return `<button data-t="${t.id}"><span class="en-tag C1">${n}</span><div><b>${esc(t.name)}</b><small>${esc(t.sub || '')} · ≈ ${Math.round(n * 0.75)} min</small></div><em>${b ? `<b>${b}</b>/990` : ''}</em></button>`; }).join('')}</div>
      ${d.toeic.length ? `<h3 class="en-h">📊 Historique</h3><div class="en-hist">${d.toeic.slice(-10).reverse().map((t) => `<div><span>${t.date}</span><b>${esc(TOEIC.find((x) => x.id === t.id)?.name || t.id)}</b><em>🎧 ${t.L} · 📖 ${t.R} · <b>${t.total}</b></em></div>`).join('')}</div>` : ''}</div>`;
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { fx?.tap(); go('toeicRun', b.dataset.t); }));
  };
  V.toeicRun = (id) => {
    const T = TOEIC.find((t) => t.id === id);
    const items = [];
    for (const p of T.parts) expand(p.items).forEach((ex, k) => items.push({ ...ex, sk: p.sec === 'L' ? 'L' : (ex.sk || 'R'), lvl: ex.lvl || 'B2', part: p.part, sec: p.sec, intro: k === 0 ? `**${p.title}** — ${p.how}` : ex.intro, noAuto: ex.noAuto }));
    play(items, T.name, {
      onEnd: (results, secs) => {
        const by = (s) => results.filter((r) => r.ex.sec === s);
        const lr = by('L'), rr = by('R');
        const sc = P.toeicScore(lr.filter((r) => r.ok).length, lr.length, rr.filter((r) => r.ok).length, rr.length);
        d.toeic.push({ id, date: P.today(), ...sc }); P.gainXp(d, 40);
        const parts = T.parts.map((p) => { const rs = results.filter((r) => r.ex.part === p.part); return `<div><span>Partie ${p.part} · ${esc(p.title)}</span><b>${rs.filter((r) => r.ok).length} / ${rs.length}</b></div>`; }).join('');
        finish(results, T.name, {
          extra: `<div class="en-toeic"><div class="en-toeic-total">${sc.total}<small>/ 990</small></div><div class="en-toeic-sub">🎧 Listening <b>${sc.L}</b> · 📖 Reading <b>${sc.R}</b></div><p>Équivalence : niveau <b>${P.toeicLevel(sc.total)}</b> · ${Math.round(secs / 60)} min</p><div class="en-parts">${parts}</div></div>`,
          onAgain: () => draw(),
        });
      },
    });
  };

  // ---------- Entraînement par compétence ----------
  V.train = (sk) => {
    if (sk && P.SKILLS[sk]) return V.trainRun(sk);
    setTitle('Entraînement');
    const cats = Object.keys(DRILLS);
    root.innerHTML = `<div class="en-page"><h3 class="en-h">Par compétence</h3><div class="en-list">${Object.entries(P.SKILLS).map(([k, s]) => `<button data-sk="${k}"><span class="en-tag ${P.cefr(d.skills[k])}">${P.cefr(d.skills[k])}</span><div><b>${s.icon} ${s.name}</b><small>10 exercices à ton niveau</small></div></button>`).join('')}</div>
      <h3 class="en-h">Ateliers ciblés</h3><div class="en-list">${cats.map((c) => `<button data-c="${esc(c)}"><span class="en-tag B2">${DRILLS[c].length}</span><div><b>${esc(c)}</b><small>${esc(DRILL_DESC[c] || '')}</small></div></button>`).join('')}</div>
      <h3 class="en-h">Rédaction</h3><div class="en-list"><button data-w="1"><span class="en-tag C1">✍️</span><div><b>Sujet de rédaction</b><small>Un sujet à ton niveau, contraintes et modèle de réponse</small></div></button></div></div>`;
    root.querySelectorAll('[data-sk]').forEach((b) => (b.onclick = () => { fx?.tap(); go('trainRun', b.dataset.sk); }));
    root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { fx?.tap(); go('drill', b.dataset.c); }));
    root.querySelector('[data-w]').onclick = () => { fx?.tap(); go('writeRun'); };
  };
  V.trainRun = (sk) => play(pick(d, sk, 10, 6), `Entraînement · ${P.SKILLS[sk].name}`, { again: () => draw() });
  V.drill = (c) => play(shuffle(DRILLS[c]).slice(0, 12), c, { again: () => draw() });
  V.writeRun = () => {
    const w = pool().filter((e) => e.t === 'write');
    const t = P.LV[P.cefr(d.skills.W)];
    const pickW = shuffle(w).sort((a, b) => Math.abs((P.LV[a.lvl] || 50) - t) - Math.abs((P.LV[b.lvl] || 50) - t))[Math.floor(Math.random() * Math.min(4, w.length))];
    play([{ ...pickW, sk: 'W' }], 'Rédaction', { again: () => draw() });
  };

  // ---------- Carnet ----------
  V.notebook = () => {
    setTitle('Carnet');
    const all = Object.entries(d.srs), due = P.dueCards(d);
    const boxes = [0, 1, 2, 3, 4, 5, 6].map((b) => all.filter(([, c]) => c.box === b).length);
    root.innerHTML = `<div class="en-page"><div class="en-intro"><h2>📒 Mon carnet</h2>
      <p>Chaque erreur et chaque mot nouveau devient une fiche. Elle revient le lendemain, puis après 3, 7, 16, 35 et 90 jours : c'est la répétition espacée, la méthode la plus efficace pour retenir.</p>
      <div class="en-boxes">${boxes.map((n, b) => `<div><b>${n}</b><small>${['Nouvelles', '1 j', '3 j', '7 j', '16 j', '35 j', '90 j'][b]}</small></div>`).join('')}</div>
      <button class="btn primary" data-a="rev" ${due.length ? '' : 'disabled'}>${due.length ? `Réviser ${Math.min(due.length, 20)} fiche${due.length > 1 ? 's' : ''}` : 'Rien à réviser aujourd\'hui 🎉'}</button></div>
      <h3 class="en-h">Toutes les fiches (${all.length})</h3><div class="en-cards">${all.slice(-150).reverse().map(([k, c]) => `<div class="en-mini"><div>${md(c.front)}</div><div class="muted">${md(c.back.split('\n')[0])}</div><span>${c.box >= 4 ? '✅' : '📦' + c.box}</span><button data-del="${esc(k)}" aria-label="Supprimer">🗑</button></div>`).join('') || '<p class="muted">Ton carnet est vide pour l\'instant : il se remplit avec tes erreurs et le vocabulaire des thèmes.</p>'}</div></div>`;
    const rv = root.querySelector('[data-a="rev"]');
    if (rv) rv.onclick = () => { fx?.tap(); go('review'); };
    root.querySelectorAll('[data-del]').forEach((b) => (b.onclick = () => { delete d.srs[b.dataset.del]; save(); draw(); }));
  };
  V.review = () => {
    const cards = shuffle(P.dueCards(d)).slice(0, 20).map((c) => ({ t: 'card', key: c.key, front: c.front, back: c.back, ex: c.ex, say: c.say, lvl: 'B2', sk: 'V' }));
    play(cards, 'Révision du carnet', { again: () => draw() });
  };

  // ---------- Progrès ----------
  V.stats = () => {
    setTitle('Progrès');
    const h = d.hist.slice(-60), W = 320, H = 150;
    const line = (k) => h.map((s, i) => `${(i / Math.max(1, h.length - 1)) * W},${H - (s[k] / 100) * H}`).join(' ');
    const days = Object.entries(d.days).slice(-28);
    const maxXp = Math.max(30, ...days.map(([, x]) => x));
    root.innerHTML = `<div class="en-page">
      <div class="en-statgrid"><div><b>${d.xp}</b><small>XP</small></div><div><b>🔥 ${d.streak}</b><small>série (record ${d.best})</small></div><div><b>${d.answered}</b><small>exercices</small></div><div><b>${d.answered ? Math.round((d.correct / d.answered) * 100) : 0}%</b><small>réussite</small></div><div><b>${P.mastered(d)}</b><small>fiches maîtrisées</small></div><div><b>${d.wpm.length ? Math.round(d.wpm.slice(-5).reduce((a, b) => a + b, 0) / Math.min(5, d.wpm.length)) : '—'}</b><small>mots/min en lecture</small></div></div>
      <h3 class="en-h">Niveau par compétence</h3>
      <div class="en-gauges">${Object.entries(P.SKILLS).map(([k, s]) => `<div class="en-g"><span>${s.icon}</span><div><b>${s.name} · ${P.rankOf(d.skills[k])}</b><div class="en-gbar"><i style="width:${d.skills[k]}%;background:${s.color}"></i></div></div><em>${P.cefr(d.skills[k])}</em></div>`).join('')}</div>
      <h3 class="en-h">Évolution</h3>
      ${h.length > 1 ? `<svg class="en-chart" viewBox="-8 -8 ${W + 16} ${H + 16}">${[38, 58, 78].map((v) => `<line x1="0" x2="${W}" y1="${H - (v / 100) * H}" y2="${H - (v / 100) * H}" stroke="rgba(255,255,255,.15)" stroke-dasharray="4 4"/><text x="${W}" y="${H - (v / 100) * H - 3}" fill="rgba(255,255,255,.5)" font-size="9" text-anchor="end">${P.cefr(v)}</text>`).join('')}${Object.entries(P.SKILLS).map(([k, s]) => `<polyline points="${line(k)}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}</svg>
        <div class="en-legend">${Object.entries(P.SKILLS).map(([, s]) => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>` : '<p class="muted">La courbe apparaîtra après quelques jours d\'entraînement.</p>'}
      <h3 class="en-h">Activité (28 derniers jours)</h3>
      <div class="en-days">${days.map(([dd, x]) => `<i title="${dd} : ${x} XP" style="height:${(x / maxXp) * 100}%"></i>`).join('') || '<p class="muted">—</p>'}</div>
      <h3 class="en-h">Badges (${d.badges.length} / ${P.BADGES.length})</h3>
      <div class="en-badges">${P.BADGES.map((b) => `<div class="${d.badges.includes(b.id) ? 'on' : ''}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>
      <button class="btn ghost" data-a="reset">Remettre ma progression d'anglais à zéro</button></div>`;
    root.querySelector('[data-a="reset"]').onclick = () => { if (confirm('Effacer toute ta progression en anglais ?')) { d = P.fresh(); save(); views.length = 1; draw(); } };
  };

  // ---------- Réglages ----------
  V.settings = () => {
    setTitle('Voix et réglages');
    root.innerHTML = `<div class="en-page"><div class="mode-card"><h3>Accent de la voix</h3><div class="seg" id="enAcc">${Object.entries(ACCENTS).map(([k, v]) => `<button data-v="${k}" class="${d.settings.accent === k ? 'sel' : ''}">${v}</button>`).join('')}</div>
      <h3>Vitesse</h3><div class="seg" id="enRate">${[[0.8, 'Lente'], [1, 'Normale'], [1.2, 'Rapide (natif)']].map(([v, n]) => `<button data-v="${v}" class="${d.settings.rate === v ? 'sel' : ''}">${n}</button>`).join('')}</div>
      <button class="btn ghost" data-a="test">🔊 Tester la voix</button>
      <p class="muted small">Les voix dépendent de ton téléphone. Sur Android : Paramètres › Langues › Synthèse vocale, puis installe les voix anglaises (Google) pour un meilleur rendu.</p></div></div>`;
    const bind = (id, key, num) => root.querySelector('#' + id).onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b) return; fx?.tap(); d.settings[key] = num ? +b.dataset.v : b.dataset.v; setVoice(d.settings); save(); draw(); };
    bind('enAcc', 'accent'); bind('enRate', 'rate', true);
    root.querySelector('[data-a="test"]').onclick = () => sayOne('Good morning! Shall we get down to business? I reckon this is going to be a productive session.');
  };

  go('home');
  // au retour des Réglages : redessine (le coach a pu être activé ou désactivé)
  const refresh = () => { if (!session && views.length && /^(home|coach)$/.test(views[views.length - 1][0])) draw(); };
  return { back, refresh, stop: () => { stopSpeech(); session?.stop(); } };
}
