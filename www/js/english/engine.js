// Moteur d'exercices : affiche une série d'exercices, corrige, explique, puis renvoie le bilan.
// Types : mcq, gap, spot, order, match, listen, dict, diff, pairs, trans, rewrite, write, card,
// cloze (texte à trous), wordform, sort (classer), stress (accent), fix (corriger), find (repérer), shadow (répéter), retell (résumer),
// + groupes « read » (texte + questions), « listenset » (audio + questions) et « speed » (lecture chronométrée).
import { sayOne, sayDialogue, stopSpeech } from './speech.js';
import { hasKey } from './ai.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// mise en forme légère : **gras**, _italique_
export const md = (s) => esc(s).replace(/_{3,}/g, '\u0001').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>').replace(/\u0001/g, '<span class="en-blank">_____</span>').replace(/\n/g, '<br>');
export const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/[.!?;:,"]+/g, ' ').replace(/\s+/g, ' ').trim();
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const words = (s) => s.split(/\s+/).filter(Boolean);
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// réponse tapée : exacte, presque (faute de frappe), ou fausse
export function check(input, accepted, strict = false) {
  const x = norm(input); if (!x) return 0;
  const list = accepted.map(norm);
  if (list.includes(x)) return 1;
  if (!strict && list.some((a) => a.length > 5 && lev(a, x) <= 1)) return 0.8;
  return 0;
}
const SKILL_OF = { listen: 'L', dict: 'L', diff: 'L', pairs: 'L', speed: 'R', trans: 'W', rewrite: 'W', write: 'W', match: 'V', card: 'V', cloze: 'R', wordform: 'V', sort: 'V', stress: 'L', fix: 'G', find: 'R', shadow: 'L', retell: 'L' };

// pièges classiques des francophones, repérés dans les textes libres
export const FR_TRAPS = [
  [/\bi am agree\b/i, "On dit « I agree », sans « am »."],
  [/\bsince \d+ (years?|months?|weeks?|days?)\b/i, "Une durée se dit avec « for » : « for 3 years ». « since » s'emploie avec un point de départ (since 2019)."],
  [/\binformations\b/i, "« information » est indénombrable : pas de -s."],
  [/\badvices\b/i, "« advice » est indénombrable : « some advice », « a piece of advice »."],
  [/\b(an? )?evidences\b/i, "« evidence » est indénombrable."],
  [/\bmake (a|some) (photo|picture)s?\b/i, "On dit « take a photo »."],
  [/\bdepend of\b/i, "On dit « depend on »."],
  [/\bexplain me\b/i, "On dit « explain to me » ou « explain it to me »."],
  [/\bactually\b/i, "Attention : « actually » veut dire « en fait », pas « actuellement » (= currently)."],
  [/\beventually\b/i, "Attention : « eventually » veut dire « finalement », pas « éventuellement » (= possibly)."],
  [/\bthe people is\b/i, "« people » est pluriel : « the people are »."],
  [/\bi have \w+ed (yesterday|last \w+|\d+ (years|days) ago)\b/i, "Avec un moment passé précis, on utilise le prétérit : « I worked yesterday »."],
  [/\b(he|she|it) (don't|have been|go|want|need|like)\b/i, "Pense au -s de la 3e personne : « he doesn't », « she wants », « it has been »."],
  [/\bpropose to (do|meet|go|help)\b/i, "Pour suggérer, on dit plutôt « suggest + -ing » : « I suggest meeting »."],
  [/\bfor to\b/i, "« for to » n'existe pas : utilise « to » (in order to)."],
  [/\bmore (easy|big|cheap|fast|simple|happy)\b/i, "Adjectif court : « easier », « bigger », « cheaper »…"],
];

// ---------- Exercices ----------
const R = {};

R.mcq = (el, ex, done) => {
  const order = shuffle(ex.o.map((o, i) => i));
  el.innerHTML = `${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-opts">${order.map((i) => `<button data-i="${i}">${md(ex.o[i])}</button>`).join('')}</div>`;
  el.querySelector('.en-opts').onclick = (e) => {
    const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; el.dataset.done = 1;
    const i = +b.dataset.i, ok = i === ex.a;
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (+x.dataset.i === ex.a) x.classList.add('good'); });
    if (!ok) b.classList.add('bad');
    done({ ok, part: ok ? 1 : 0, answer: ex.o[ex.a], pick: i });
  };
};

R.gap = (el, ex, done) => {
  const parts = ex.q.split('___');
  el.innerHTML = `${ex.hintHtml || ex.hint ? `<div class="en-hint">${ex.hintHtml || md(ex.hint)}</div>` : ''}<div class="en-q en-gapline">${md(parts[0])}<input class="en-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…">${md(parts[1] || '')}</div><button class="btn primary en-check">Valider</button>`;
  const inp = el.querySelector('input'); setTimeout(() => inp.focus(), 50);
  const go = () => {
    if (el.dataset.done) return; el.dataset.done = 1; inp.disabled = true;
    const r = check(inp.value, ex.a, ex.strict);
    inp.classList.add(r === 1 ? 'good' : r ? 'near' : 'bad');
    done({ ok: r > 0, part: r, answer: ex.a[0], note: r && r < 1 ? 'Presque : vérifie l\'orthographe.' : '' });
  };
  el.querySelector('.en-check').onclick = go; inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
};

R.spot = (el, ex, done) => {
  const w = words(ex.s);
  el.innerHTML = `<div class="en-hint">Touche le mot (ou le groupe) qui contient l'erreur.</div><div class="en-spot">${w.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div><button class="btn ghost en-none">Il n'y a pas d'erreur</button>`;
  const finish = (i) => {
    if (el.dataset.done) return; el.dataset.done = 1;
    const ok = ex.bad.length ? ex.bad.includes(i) : i === -1;
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (ex.bad.includes(+x.dataset.i)) x.classList.add('good'); });
    if (!ok && i >= 0) el.querySelector(`[data-i="${i}"]`).classList.add('bad');
    done({ ok, part: ok ? 1 : 0, answer: ex.fix || 'La phrase est correcte.' });
  };
  el.querySelector('.en-spot').onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) finish(+b.dataset.i); };
  el.querySelector('.en-none').onclick = () => finish(-1);
};

R.order = (el, ex, done) => {
  let pool = shuffle(ex.o.map((o, i) => i)); if (pool.every((v, k) => v === k)) pool = pool.reverse();
  const chosen = [];
  const draw = () => {
    el.innerHTML = `${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-order-done">${chosen.map((i, k) => `<button data-c="${k}"><b>${k + 1}</b> ${md(ex.o[i])}</button>`).join('') || '<div class="en-hint">Touche les éléments dans le bon ordre.</div>'}</div>
      <div class="en-order-pool">${pool.map((i) => `<button data-p="${i}">${md(ex.o[i])}</button>`).join('')}</div>${pool.length ? '' : '<button class="btn primary en-check">Valider</button>'}`;
    el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { chosen.push(+b.dataset.p); pool = pool.filter((x) => x !== +b.dataset.p); draw(); }));
    el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { if (el.dataset.done) return; const k = +b.dataset.c; pool.push(chosen[k]); chosen.splice(k, 1); draw(); }));
    const c = el.querySelector('.en-check');
    if (c) c.onclick = () => {
      if (el.dataset.done) return; el.dataset.done = 1;
      const good = chosen.filter((v, k) => v === k).length, ok = good === ex.o.length;
      el.querySelectorAll('[data-c]').forEach((b, k) => b.classList.add(chosen[k] === k ? 'good' : 'bad'));
      c.remove();
      done({ ok, part: good / ex.o.length, answer: ex.o.map((o, k) => `${k + 1}. ${o}`).join('\n') });
    };
  };
  draw();
};

R.match = (el, ex, done) => {
  const left = shuffle(ex.pairs.map((p, i) => i)), right = shuffle(ex.pairs.map((p, i) => i));
  let pick = null, found = 0, errors = 0;
  el.innerHTML = `${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-match"><div>${left.map((i) => `<button data-l="${i}">${md(ex.pairs[i][0])}</button>`).join('')}</div><div>${right.map((i) => `<button data-r="${i}">${md(ex.pairs[i][1])}</button>`).join('')}</div></div>`;
  el.onclick = (e) => {
    const l = e.target.closest('[data-l]'), r = e.target.closest('[data-r]');
    if (l && !l.disabled) { el.querySelectorAll('[data-l]').forEach((x) => x.classList.remove('sel')); l.classList.add('sel'); pick = +l.dataset.l; return; }
    if (r && !r.disabled && pick != null) {
      if (+r.dataset.r === pick) {
        r.disabled = true; r.classList.add('good'); const lb = el.querySelector(`[data-l="${pick}"]`); lb.disabled = true; lb.classList.remove('sel'); lb.classList.add('good'); pick = null;
        if (++found === ex.pairs.length) done({ ok: errors <= 1, part: Math.max(0, 1 - errors / ex.pairs.length), answer: '' });
      } else { errors++; r.classList.add('bad'); setTimeout(() => r.classList.remove('bad'), 450); }
    }
  };
};

const playBtn = (label = 'Écouter') => `<div class="en-audio"><button class="en-play" data-rate="1">🔊 ${label}</button><button class="en-play slow" data-rate="0.75">🐢 Plus lent</button></div>`;
function audio(el, ex) {
  const play = (rate) => (ex.dlg ? sayDialogue(ex.dlg, { rate }) : sayOne(ex.say, { rate }));
  el.querySelectorAll('.en-play').forEach((b) => (b.onclick = () => play(+b.dataset.rate)));
  if (!ex.noAuto) setTimeout(() => play(1), 250);
}
const transcript = (ex) => `<details class="en-trans"><summary>Afficher le texte</summary><button class="en-trb">🇫🇷 Traduire</button>${ex.dlg ? ex.dlg.map((l) => `<p><b>${esc(l.name || l.who)} :</b> ${esc(l.t)}</p>`).join('') : `<p>${esc(ex.say)}</p>`}</details>`;

R.listen = (el, ex, done) => {
  // options lues à voix haute (TOEIC partie 2) : seules les lettres sont affichées, dans un ordre mélangé
  const spoken = ex.spoken;
  let perm = null;
  if (spoken) { perm = shuffle(ex.o.map((o, i) => i)); ex = { ...ex, o: perm.map((i) => ex.o[i]), a: perm.indexOf(ex.a) }; }
  const fullSay = spoken ? `${ex.say} ... ${ex.o.map((o, i) => `${'ABCD'[i]}. ${o}`).join(' ... ')}` : ex.say;
  const e2 = { ...ex, say: fullSay };
  el.innerHTML = `${playBtn()}${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-opts">${ex.o.map((o, i) => `<button data-i="${i}">${spoken ? `<b>${'ABCD'[i]}</b>` : md(o)}</button>`).join('')}</div>`;
  audio(el, e2);
  el.querySelector('.en-opts').onclick = (e) => {
    const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; el.dataset.done = 1;
    const i = +b.dataset.i, ok = i === ex.a;
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (spoken) x.innerHTML = `<b>${'ABCD'[+x.dataset.i]}</b> ${md(ex.o[+x.dataset.i])}`; if (+x.dataset.i === ex.a) x.classList.add('good'); });
    if (!ok) b.classList.add('bad');
    el.insertAdjacentHTML('beforeend', transcript(e2));
    done({ ok, part: ok ? 1 : 0, answer: ex.o[ex.a], pick: perm ? perm[i] : i });
  };
};

R.dict = (el, ex, done) => {
  const w = words(ex.say), gaps = ex.gaps;
  el.innerHTML = `${playBtn()}<div class="en-hint">Complète les mots manquants.</div><div class="en-q en-dict">${w.map((x, i) => (gaps.includes(i) ? `<input class="en-in" data-g="${i}" style="width:${Math.max(3, x.replace(/[^\w']/g, '').length + 1)}ch" autocomplete="off" autocapitalize="off" spellcheck="false">${/[,.!?;:]$/.test(x) ? x.slice(-1) : ''}` : esc(x))).join(' ')}</div><button class="btn primary en-check">Valider</button>`;
  audio(el, ex);
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done) return; el.dataset.done = 1;
    let good = 0;
    el.querySelectorAll('[data-g]').forEach((inp) => {
      const target = w[+inp.dataset.g].replace(/[,.!?;:]$/, ''); const r = check(inp.value, [target], true);
      inp.disabled = true; inp.classList.add(r ? 'good' : 'bad'); if (!r) inp.value = target; good += r;
    });
    done({ ok: good >= gaps.length - (gaps.length > 3 ? 1 : 0), part: good / gaps.length, answer: ex.say });
  };
};

R.diff = (el, ex, done) => {
  const w = words(ex.shown); const sel = new Set();
  // les mots différents sont retrouvés en comparant l'audio et le texte affiché
  const ws = words(ex.say), cl = (x) => norm(x).replace(/[^a-z0-9']/g, '');
  if (ws.length === w.length) ex = { ...ex, diffs: w.map((x, i) => (cl(x) !== cl(ws[i]) ? i : -1)).filter((i) => i >= 0) };
  el.innerHTML = `${playBtn()}<div class="en-hint">Le texte écrit contient <b>${ex.diffs.length}</b> mot(s) différent(s) de l'audio : touche-les.</div><div class="en-spot">${w.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div><button class="btn primary en-check">Valider</button>`;
  audio(el, ex);
  el.querySelector('.en-spot').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; const i = +b.dataset.i; if (sel.has(i)) sel.delete(i); else sel.add(i); b.classList.toggle('sel'); };
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done) return; el.dataset.done = 1;
    let good = 0;
    el.querySelectorAll('[data-i]').forEach((b) => { const i = +b.dataset.i; b.disabled = true; if (ex.diffs.includes(i)) b.classList.add(sel.has(i) ? 'good' : 'miss'); else if (sel.has(i)) b.classList.add('bad'); });
    for (const i of sel) good += ex.diffs.includes(i) ? 1 : -0.5;
    const part = Math.max(0, good / ex.diffs.length);
    done({ ok: part >= 0.99, part, answer: `Audio : « ${ex.say} »` });
  };
};

R.pairs = (el, ex, done) => {
  el.innerHTML = `${playBtn('Écouter le mot')}<div class="en-hint">Quel mot entends-tu ?</div><div class="en-opts row">${ex.w.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
  audio(el, { say: ex.w[ex.a] });
  el.querySelector('.en-opts').onclick = (e) => {
    const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; el.dataset.done = 1;
    const ok = +b.dataset.i === ex.a;
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (+x.dataset.i === ex.a) x.classList.add('good'); });
    if (!ok) b.classList.add('bad');
    done({ ok, part: ok ? 1 : 0, answer: ex.w[ex.a] });
  };
};

// traduction / reformulation : plusieurs réponses acceptées, sinon contrôle des mots-clés
function freeText(el, ex, done, head) {
  el.innerHTML = `${head}<textarea class="en-area" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Écris ta réponse en anglais…"></textarea><button class="btn primary en-check">Valider</button>`;
  const ta = el.querySelector('textarea'); setTimeout(() => ta.focus(), 50);
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done || !ta.value.trim()) return; el.dataset.done = 1; ta.disabled = true;
    let part = check(ta.value, ex.a);
    const x = norm(ta.value), keys = ex.keys || [];
    const found = keys.filter((k) => x.includes(norm(k)));
    if (!part && keys.length) part = found.length === keys.length ? 0.75 : (found.length / keys.length) * 0.5;
    const traps = FR_TRAPS.filter(([re]) => re.test(ta.value)).map(([, m]) => m);
    ta.classList.add(part >= 0.75 ? 'good' : part > 0 ? 'near' : 'bad');
    let note = part === 1 ? '' : part >= 0.75 ? 'Formulation différente mais les éléments clés sont là 👍' : keys.length ? `Éléments attendus : ${keys.map((k) => (found.includes(k) ? `✅ ${k}` : `❌ ${k}`)).join(' · ')}` : '';
    if (traps.length) note += `${note ? '\n' : ''}⚠️ ${traps.join('\n⚠️ ')}`;
    done({ ok: part >= 0.75, part, answer: ex.a.join('\nou : '), note });
  };
}
R.trans = (el, ex, done) => freeText(el, ex, done, `<div class="en-hint">Traduis en anglais :</div><div class="en-q fr">${md(ex.fr)}</div>`);
R.rewrite = (el, ex, done) => freeText(el, ex, done, `<div class="en-hint">${md(ex.task)}</div><div class="en-q">${md(ex.src)}</div>`);

// rédaction guidée : contraintes vérifiées, pièges détectés, puis auto-évaluation avec un modèle
R.write = (el, ex, done) => {
  el.innerHTML = `<div class="en-q">${md(ex.prompt)}</div>
    <div class="en-hint">${ex.min}–${ex.max} mots${ex.must?.length ? ` · à placer : ${ex.must.map((m) => `<b>${esc(m)}</b>`).join(', ')}` : ''}</div>
    <textarea class="en-area big" rows="7" spellcheck="false" placeholder="Write here…"></textarea>
    <div class="en-wc">0 mot</div><button class="btn primary en-check">J'ai fini</button>`;
  const ta = el.querySelector('textarea'), wc = el.querySelector('.en-wc');
  ta.oninput = () => { const n = words(ta.value).length; wc.textContent = `${n} mot${n > 1 ? 's' : ''}`; wc.classList.toggle('ok', n >= ex.min && n <= ex.max); };
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done || words(ta.value).length < 5) return; el.dataset.done = 1; ta.disabled = true;
    const n = words(ta.value).length, x = norm(ta.value);
    const used = (ex.must || []).filter((m) => x.includes(norm(m)));
    const traps = FR_TRAPS.filter(([re]) => re.test(ta.value)).map(([, m]) => m);
    const lenOk = n >= ex.min && n <= ex.max;
    const crit = ex.grid || ['Le message est clair et répond à la consigne', 'Le registre (formel / familier) est adapté', 'Les phrases sont variées et reliées (linking words)', 'Peu ou pas de fautes de grammaire'];
    el.querySelector('.en-check').remove(); wc.remove();
    el.insertAdjacentHTML('beforeend', `<div class="en-report">
      <p>${lenOk ? '✅' : '⚠️'} Longueur : ${n} mots (attendu ${ex.min}–${ex.max})</p>
      ${ex.must?.length ? `<p>${used.length === ex.must.length ? '✅' : '⚠️'} Expressions : ${ex.must.map((m) => (used.includes(m) ? `✅ ${esc(m)}` : `❌ ${esc(m)}`)).join(' · ')}</p>` : ''}
      ${traps.length ? traps.map((t) => `<p>⚠️ ${esc(t)}</p>`).join('') : '<p>✅ Aucun piège de francophone repéré</p>'}
      <details open><summary>Exemple de réponse</summary><p class="en-model">${md(ex.model)}</p></details>
      ${hasKey() ? '<button class="btn primary en-ai">🤖 Correction détaillée par le coach IA</button><div class="en-aires"></div>' : '<p class="muted small">🤖 Astuce : active le <b>Coach IA</b> (accueil du module) pour une correction détaillée de tes rédactions.</p>'}
      <h4 class="en-selfh">Évalue-toi honnêtement</h4>${crit.map((c, i) => `<div class="en-grid"><span>${esc(c)}</span><div class="seg" data-c="${i}"><button data-v="0">Non</button><button data-v="1">Un peu</button><button data-v="2">Oui</button></div></div>`).join('')}
      <button class="btn primary en-eval" disabled>Valider mon évaluation</button></div>`);
    const val = {};
    el.querySelectorAll('.en-grid .seg').forEach((s) => (s.onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b) return; val[s.dataset.c] = +b.dataset.v; s.querySelectorAll('button').forEach((y) => y.classList.toggle('sel', y === b)); el.querySelector('.en-eval').disabled = Object.keys(val).length < crit.length; }));
    const aiB = el.querySelector('.en-ai');
    if (aiB) aiB.onclick = async () => {
      if (el.dataset.ai) return; el.dataset.ai = 1; aiB.disabled = true;
      const C = await import('./coach.js');
      const r = await C.correctInto(el.querySelector('.en-aires'), { text: ta.value, task: ex.prompt, level: ex.lvl || 'B2' });
      if (!r) { el.dataset.ai = ''; aiB.disabled = false; return; }
      C.bindCorrection(el.querySelector('.en-aires'), r);
      aiB.remove(); el.querySelectorAll('.en-selfh, .en-grid, .en-eval').forEach((x) => x.remove());
      el.insertAdjacentHTML('beforeend', '<button class="btn primary en-aiok">Valider</button>');
      el.querySelector('.en-aiok').onclick = (e) => { e.target.remove(); done({ ok: r.score >= 60, part: r.score / 100, answer: '', noCard: true, aiCards: C.cardsFromErrors(r.errors), note: `Note du coach : **${r.score}/100** (niveau ${r.level})` }); };
    };
    el.querySelector('.en-eval').onclick = () => {
      const self = Object.values(val).reduce((a, b) => a + b, 0) / (crit.length * 2);
      const part = Math.max(0, Math.min(1, self * 0.6 + (lenOk ? 0.15 : 0) + (ex.must?.length ? (used.length / ex.must.length) * 0.15 : 0.15) + (traps.length ? 0 : 0.1)));
      el.querySelector('.en-eval').remove();
      done({ ok: part >= 0.6, part, answer: '', noCard: true });
    };
  };
};

// fiche du carnet : se souvenir, retourner, s'évaluer
R.card = (el, ex, done) => {
  el.innerHTML = `<div class="en-card"><div class="en-front">${md(ex.front)}</div><div class="en-back hidden">${md(ex.back)}${ex.ex ? `<p class="en-exs">${md(ex.ex)}</p>` : ''}</div></div>
    <button class="btn primary en-flip">Retourner la fiche</button>`;
  if (ex.say) setTimeout(() => sayOne(ex.say), 200);
  el.querySelector('.en-flip').onclick = (e) => {
    el.querySelector('.en-back').classList.remove('hidden'); e.target.remove();
    el.insertAdjacentHTML('beforeend', `<div class="en-grade"><button data-g="0" class="bad">😕 Raté</button><button data-g="1" class="near">🤔 Hésité</button><button data-g="2" class="good">😎 Je savais</button></div>`);
    el.querySelector('.en-grade').onclick = (ev) => { const b = ev.target.closest('[data-g]'); if (!b || el.dataset.done) return; el.dataset.done = 1; const g = +b.dataset.g; done({ ok: g > 0, part: g / 2, grade: g, answer: '', silent: true }); };
  };
};

// lecture chronométrée : on lit, on arrête le chrono, puis on répond sans le texte
R.speedread = (el, ex, done) => {
  const n = words(ex.text).length; let t0 = 0;
  el.innerHTML = `<div class="en-hint">Lis le texte à ton rythme normal (${n} mots), puis touche « J'ai fini ». Les questions viendront ensuite, <b>sans le texte</b>.</div><button class="btn primary en-start">▶ Démarrer le chrono</button><div class="en-text hidden"><h3>${esc(ex.title || '')}</h3>${ex.text.split('\n').map((p) => `<p>${md(p)}</p>`).join('')}</div>`;
  el.querySelector('.en-start').onclick = (e) => {
    t0 = performance.now(); el.querySelector('.en-text').classList.remove('hidden');
    e.target.outerHTML = '<div class="en-timer">⏱️ 0 s</div>';
    const tm = setInterval(() => { const x = el.querySelector('.en-timer'); if (!x) return clearInterval(tm); x.textContent = `⏱️ ${Math.round((performance.now() - t0) / 1000)} s`; }, 500);
    el.insertAdjacentHTML('beforeend', '<button class="btn primary en-stop">J\'ai fini de lire</button>');
    el.querySelector('.en-stop').onclick = () => {
      clearInterval(tm); const s = (performance.now() - t0) / 1000, wpm = Math.round(n / (s / 60));
      done({ ok: true, part: 1, silent: true, wpm, answer: '', note: `Vitesse : ${wpm} mots/minute (un natif lit environ 230–300 mots/min).` });
    };
  };
};

// ---------- Nouveaux types ----------
// texte à trous (plusieurs blancs) : {1}, {2}… dans le texte ; chaque blanc = liste déroulante (o + a) ou saisie (a = réponses)
R.cloze = (el, ex, done) => {
  const html = md(ex.text).replace(/\{(\d+)\}/g, (m, n) => {
    const g = ex.gaps[+n - 1]; if (!g) return m;
    return g.o ? `<select class="en-sel" data-g="${+n - 1}"><option value="">…</option>${shuffle(g.o.map((o, i) => i)).map((i) => `<option value="${i}">${esc(g.o[i])}</option>`).join('')}</select>`
      : `<input class="en-in" data-g="${+n - 1}" style="width:${Math.max(5, (g.a[0] || '').length + 2)}ch" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  });
  el.innerHTML = `${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-text en-cloze">${html.split('<br>').map((p) => `<p>${p}</p>`).join('')}</div><button class="btn primary en-check">Valider</button>`;
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done) return; el.dataset.done = 1;
    let good = 0; const notes = [];
    el.querySelectorAll('[data-g]').forEach((f) => {
      const k = +f.dataset.g, g = ex.gaps[k];
      const r = g.o ? (f.value !== '' && +f.value === g.a ? 1 : 0) : check(f.value, g.a, true);
      const right = g.o ? g.o[g.a] : g.a[0];
      f.disabled = true; f.classList.add(r ? 'good' : 'bad'); good += r;
      if (!r) { if (g.o) f.insertAdjacentHTML('afterend', `<b class="en-corr">${esc(right)}</b>`); else f.value = right; notes.push(`**(${k + 1}) ${right}**${g.why ? ` : ${g.why}` : ''}`); }
    });
    const n = ex.gaps.length;
    done({ ok: good >= n - (n > 4 ? 1 : 0), part: good / n, answer: '', note: notes.join('\n') });
  };
};

// formation de mots : le mot de base est donné, il faut la bonne forme
R.wordform = (el, ex, done) => R.gap(el, { ...ex, hintHtml: `Transforme le mot : <span class="en-rootw">${esc(ex.root)}</span>${ex.hint ? ` · ${md(ex.hint)}` : ''}` }, done);

// classer : chaque élément va dans une catégorie (dénombrable/indénombrable, make/do, /s/ /z/ /ɪz/…)
R.sort = (el, ex, done) => {
  const order = shuffle(ex.items.map((x, i) => i)); const val = {};
  el.innerHTML = `${ex.q ? `<div class="en-q">${md(ex.q)}</div>` : ''}<div class="en-sort">${order.map((i) => `<div class="en-sort-row" data-r="${i}"><span>${md(ex.items[i][0])}</span><div class="seg">${ex.cats.map((c, k) => `<button data-v="${k}">${md(c)}</button>`).join('')}</div></div>`).join('')}</div><button class="btn primary en-check" disabled>Valider</button>`;
  const btn = el.querySelector('.en-check');
  el.querySelector('.en-sort').onclick = (e) => {
    const b = e.target.closest('[data-v]'); if (!b || el.dataset.done) return;
    const row = b.closest('[data-r]'); val[row.dataset.r] = +b.dataset.v;
    row.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('sel', x === b));
    btn.disabled = Object.keys(val).length < ex.items.length;
  };
  btn.onclick = () => {
    if (el.dataset.done) return; el.dataset.done = 1;
    let good = 0; const notes = [];
    el.querySelectorAll('[data-r]').forEach((row) => {
      const i = +row.dataset.r, [txt, a, why] = ex.items[i], ok = val[i] === a; good += ok;
      row.classList.add(ok ? 'good' : 'bad');
      row.querySelectorAll('[data-v]').forEach((x) => { x.disabled = true; if (+x.dataset.v === a) x.classList.add('right'); });
      if (!ok) notes.push(`**${txt.replace(/\*\*/g, '')}** → ${ex.cats[a]}${why ? ` : ${why}` : ''}`);
    });
    const n = ex.items.length;
    done({ ok: good >= n - (n > 5 ? 1 : 0), part: good / n, answer: '', note: notes.join('\n') });
  };
};

// accent tonique : on entend le mot, on touche la syllabe accentuée
R.stress = (el, ex, done) => {
  el.innerHTML = `${playBtn('Écouter le mot')}<div class="en-hint">Quelle syllabe est accentuée (prononcée plus fort) ?${ex.ctx ? ` <i>${md(ex.ctx)}</i>` : ''}</div><div class="en-stress">${ex.syl.map((s, i) => `<button data-i="${i}">${esc(s)}</button>`).join('<i>·</i>')}</div>`;
  audio(el, { say: ex.say || ex.syl.join('') });
  el.querySelector('.en-stress').onclick = (e) => {
    const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; el.dataset.done = 1;
    const ok = +b.dataset.i === ex.a;
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (+x.dataset.i === ex.a) x.classList.add('good'); });
    if (!ok) b.classList.add('bad');
    done({ ok, part: ok ? 1 : 0, answer: ex.syl.map((s, i) => (i === ex.a ? s.toUpperCase() : s)).join('·') });
  };
};

// corriger la phrase : on réécrit la phrase fautive directement
R.fix = (el, ex, done) => {
  freeText(el, ex, done, `<div class="en-hint">${md(ex.task || 'Cette phrase contient une ou plusieurs fautes : corrige-la directement dans la case.')}</div>`);
  const ta = el.querySelector('textarea'); ta.value = ex.s;
  const btn = el.querySelector('.en-check'), go = btn.onclick;
  btn.onclick = () => { if (norm(ta.value) === norm(ex.s) && !ex.a.some((x) => norm(x) === norm(ex.s))) { ta.classList.add('shake'); setTimeout(() => ta.classList.remove('shake'), 400); return; } go(); };
};

// trouver dans le texte : toucher le mot qui correspond à la définition
R.find = (el, ex, done) => {
  const w = words(ex.text), targets = [].concat(ex.w).map((x) => norm(x).replace(/[^a-z0-9'-]/g, ''));
  const clean = (x) => norm(x).replace(/[^a-z0-9'-]/g, '');
  el.innerHTML = `<div class="en-q">${md(ex.q)}</div><div class="en-spot en-find">${w.map((x, i) => `<button data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
  el.querySelector('.en-find').onclick = (e) => {
    const b = e.target.closest('[data-i]'); if (!b || el.dataset.done) return; el.dataset.done = 1;
    const ok = targets.includes(clean(w[+b.dataset.i]));
    el.querySelectorAll('[data-i]').forEach((x) => { x.disabled = true; if (targets.includes(clean(w[+x.dataset.i]))) x.classList.add('good'); });
    if (!ok) b.classList.add('bad');
    done({ ok, part: ok ? 1 : 0, answer: [].concat(ex.w)[0] });
  };
};

// shadowing : écouter, répéter à voix haute (reconnaissance vocale si disponible), puis s'évaluer
R.shadow = (el, ex, done) => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  el.innerHTML = `<div class="en-hint">🎧 Écoute, puis <b>répète à voix haute</b> en imitant le rythme et l'intonation.${ex.tip ? `<br>💡 ${md(ex.tip)}` : ''}</div>${playBtn()}<div class="en-q en-shadow">${md(ex.say)}</div>
    ${SR ? '<button class="btn ghost en-mic">🎙️ Je répète (micro)</button><div class="en-heard"></div>' : ''}
    <div class="en-hint">Comment ça s'est passé ?</div><div class="en-grade"><button data-g="0" class="bad">😕 Difficile</button><button data-g="1" class="near">🤔 Moyen</button><button data-g="2" class="good">😎 Fluide</button></div>`;
  audio(el, ex);
  if (SR) el.querySelector('.en-mic').onclick = (e) => {
    const rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = false; rec.maxAlternatives = 1;
    const out = el.querySelector('.en-heard'); e.target.disabled = true; e.target.textContent = '🎙️ J\'écoute…';
    rec.onresult = (r) => {
      const said = r.results[0][0].transcript, a = words(norm(ex.say)), b = new Set(words(norm(said)));
      const pct = Math.round((a.filter((x) => b.has(x)).length / a.length) * 100);
      out.innerHTML = `<p>Entendu : « ${esc(said)} » — <b>${pct} %</b> des mots reconnus</p>`;
    };
    rec.onerror = () => { out.innerHTML = '<p>Micro indisponible : évalue-toi simplement ci-dessous.</p>'; };
    rec.onend = () => { e.target.disabled = false; e.target.textContent = '🎙️ Recommencer'; };
    try { rec.start(); } catch (err) { rec.onerror(); }
  };
  el.querySelector('.en-grade').onclick = (e) => { const b = e.target.closest('[data-g]'); if (!b || el.dataset.done) return; el.dataset.done = 1; const g = +b.dataset.g; el.querySelectorAll('.en-grade button').forEach((x) => (x.disabled = true)); b.classList.add('sel'); done({ ok: g > 0, part: g / 2, answer: '', noCard: true, silent: true }); };
};

// restituer : écouter un passage puis le résumer en anglais (mots-clés vérifiés + modèle)
R.retell = (el, ex, done) => {
  el.innerHTML = `${playBtn()}<div class="en-hint">${md(ex.q || 'Écoute (2 fois si besoin), puis résume l\'essentiel en 1 ou 2 phrases en anglais.')}</div><textarea class="en-area" rows="4" spellcheck="false" placeholder="In short, …"></textarea><button class="btn primary en-check">Valider</button>`;
  audio(el, ex);
  const ta = el.querySelector('textarea');
  el.querySelector('.en-check').onclick = () => {
    if (el.dataset.done || words(ta.value).length < 3) return; el.dataset.done = 1; ta.disabled = true;
    const x = norm(ta.value), found = ex.keys.filter((k) => [].concat(k).some((v) => x.includes(norm(v))));
    const part = found.length / ex.keys.length;
    const traps = FR_TRAPS.filter(([re]) => re.test(ta.value)).map(([, m]) => m);
    ta.classList.add(part >= 0.6 ? 'good' : part > 0 ? 'near' : 'bad');
    el.insertAdjacentHTML('beforeend', transcript(ex));
    done({ ok: part >= 0.6, part, answer: '', noCard: true, note: `Idées clés : ${ex.keys.map((k) => `${found.includes(k) ? '✅' : '❌'} ${[].concat(k)[0]}`).join(' · ')}${traps.length ? `\n⚠️ ${traps.join('\n⚠️ ')}` : ''}\n**Modèle :** ${ex.model}` });
  };
};

// ---------- Série d'exercices ----------
// expansion des groupes (texte + questions, audio + questions)
export function expand(items) {
  const out = [];
  for (const it of items) {
    if (it.t === 'read') it.qs.forEach((q, k) => out.push({ ...q, t: q.t || 'mcq', sk: q.sk || 'R', lvl: q.lvl || it.lvl, ctx: { title: it.title, text: it.text, src: it.src }, gid: it.title, first: k === 0 }));
    else if (it.t === 'listenset') it.qs.forEach((q, k) => out.push({ ...q, t: 'listen', sk: 'L', lvl: q.lvl || it.lvl, say: it.say, dlg: it.dlg, noAuto: k > 0, intro: k === 0 ? it.intro : '' }));
    else if (it.t === 'speed') { out.push({ t: 'speedread', text: it.text, title: it.title, sk: 'R', lvl: it.lvl, noScore: true }); it.qs.forEach((q) => out.push({ ...q, t: 'mcq', sk: 'R', lvl: q.lvl || it.lvl })); }
    else out.push(it);
  }
  return out;
}

export const skillOf = (ex) => ex.sk || SKILL_OF[ex.t] || 'G';

// root : conteneur ; items : exercices ; onEnd(results) ; onResult(ex, res) pour la progression en direct
export function runSession(root, items, { title = '', fx, onEnd, onResult, counter } = {}) {
  const list = expand(items); let k = 0; const results = []; let stopped = false, t0 = performance.now();
  const step = () => {
    stopSpeech();
    if (stopped) return;
    if (k >= list.length) return onEnd?.(results, (performance.now() - t0) / 1000);
    const ex = list[k];
    root.innerHTML = `<div class="en-sess">
      <div class="en-bar"><i style="width:${((counter ? counter.i : k) / (counter ? counter.n : list.length)) * 100}%"></i></div>
      <div class="en-meta"><span>${esc(title)}</span><span>${counter ? `${counter.i + 1} / ${counter.n}` : `${k + 1} / ${list.length}`}</span></div>
      ${ex.ctx ? `<details class="en-ctx" ${ex.first || window.innerWidth >= 900 ? 'open' : ''}><summary>📖 ${esc(ex.ctx.title || 'Le texte')}</summary><div class="en-text">${ex.ctx.text.split('\n').map((p) => `<p>${md(p)}</p>`).join('')}</div><button class="en-trb">🇫🇷 Traduire</button></details>` : ''}
      ${ex.intro ? `<div class="en-hint">${md(ex.intro)}</div>` : ''}
      <div class="en-ex"></div><div class="en-fb"></div></div>`;
    root.scrollTop = 0; root.closest('.screen')?.scrollTo?.(0, 0);
    const box = root.querySelector('.en-ex'), fb = root.querySelector('.en-fb');
    (R[ex.t] || R.mcq)(box, ex, (res) => {
      res.sk = skillOf(ex); res.lvl = ex.lvl || 'B2'; res.ex = ex;
      box.querySelectorAll('.en-check, .en-none').forEach((b) => b.remove());
      if (!ex.noScore) results.push(res);
      onResult?.(ex, res);
      if (!res.silent) (res.ok ? fx?.star?.(1) : fx?.lose?.());
      const good = res.part >= 1 ? 'Exact !' : res.ok ? 'Bien !' : 'Pas tout à fait…';
      fb.innerHTML = `<div class="en-feed ${res.silent ? 'info' : res.ok ? 'ok' : 'ko'}">
        ${res.silent ? '' : `<b>${res.ok ? '✅' : '❌'} ${good}</b>`}
        ${!res.ok && res.answer ? `<p>Réponse : <b>${md(res.answer)}</b></p>` : ''}
        ${res.note ? `<p>${md(res.note)}</p>` : ''}
        ${!res.ok && res.pick != null && ex.ow?.[res.pick] ? `<p class="en-whyno">🚫 <b>Pourquoi « ${md(ex.o[res.pick])} » ne va pas :</b> ${md(ex.ow[res.pick])}</p>` : ''}
        ${ex.why ? `<p class="en-why">💡 <b>${res.ok ? 'Pourquoi c\'est juste' : 'L\'explication'} :</b> ${md(ex.why)}</p>` : ''}</div>
        <button class="btn primary en-next">${k + 1 >= list.length && !counter ? 'Voir le bilan' : 'Continuer ▶'}</button>`;
      const nb = fb.querySelector('.en-next'); nb.onclick = () => { fx?.tap?.(); k++; step(); };
      if (res.silent && ex.t === 'card') { k++; return setTimeout(step, 150); }
      setTimeout(() => nb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    });
  };
  step();
  return { stop() { stopped = true; stopSpeech(); }, get index() { return k; }, get total() { return list.length; } };
}
