// Extrait tout le texte anglais du module The King's English (phrases et mots) pour la traduction.
// Usage : node tools/extract-en.mjs  → écrit tools/en-strings.json (phrases) et tools/en-words.json (mots)
import { writeFileSync } from 'fs';
const B = new URL('../www/js/english/data/', import.meta.url).href;
const { LESSONS } = await import(B + 'lessons.js');
const { THEMES } = await import(B + 'themes.js');
const { TOEIC } = await import(B + 'toeic.js');
const { PLACEMENT, DRILLS } = await import(B + 'bank.js');

// même normalisation que l'appli (www/js/english/translate.js)
export const clean = (s) => String(s).replace(/\*\*/g, '').replace(/(^|\W)_(?!_)(.+?)_(?=\W|$)/g, '$1$2').replace(/_{3,}/g, '___').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
export const sentences = (s) => clean(s).split(/(?<=[.!?…])\s+(?=["'(\[]?[A-Z0-9])/).map((x) => x.trim()).filter(Boolean);

const out = new Map(); // phrase -> source (fichier)
const add = (s, src) => { if (!s || typeof s !== 'string') return; for (const line of s.split('\n')) for (const x of sentences(line)) if (/[a-zA-Z]{2,}/.test(x) && !out.has(x)) out.set(x, src); };
const looksEn = (s) => typeof s === 'string' && !/[éèàùâêîôûçœ«»]/i.test(s);
function ex(e, src) {
  if (!e) return;
  ['q', 's', 'say', 'shown', 'src', 'text', 'title', 'prompt', 'model', 'fix', 'front', 'back'].forEach((k) => looksEn(e[k]) && add(e[k], src));
  (e.o || []).forEach((x) => looksEn(x) && add(x, src));
  (e.a && Array.isArray(e.a) ? e.a : []).forEach((x) => add(x, src));
  [].concat(e.w || []).forEach((x) => add(x, src));
  (e.dlg || []).forEach((l) => add(l.t, src));
  (e.pairs || []).forEach((p) => looksEn(p[0]) && add(p[0], src));
  (e.must || []).forEach((x) => add(x, src));
  (e.qs || []).forEach((q) => ex(q, src));
  if (e.t === 'cloze' && typeof e.text === 'string') { add(e.text.replace(/\{\d+\}/g, '___'), src); (e.gaps || []).forEach((g) => (g.o || g.a || []).forEach((x) => looksEn(x) && add(x, src))); }
  (e.items || []).forEach((x) => looksEn(x[0]) && add(x[0], src));
  (e.cats || []).forEach((x) => looksEn(x) && add(x, src));
}
for (const L of LESSONS) {
  for (const line of L.body.split('\n')) {
    if (line.startsWith('> ')) add(line.slice(2).replace(/\s*\(.*\)$/, ''), 'lessons');
    if (line.startsWith('|')) line.split('|').map((c) => c.trim()).filter((c) => looksEn(c)).forEach((c) => add(c, 'lessons'));
  }
  L.ex.forEach((e) => ex(e, 'lessons'));
}
for (const T of THEMES) for (const U of T.units) {
  const src = 'themes_' + T.id;
  add(U.title, src); ex({ t: 'read', ...U.read }, src); ex({ t: 'listenset', ...U.listen }, src);
  U.ex.forEach((e) => ex(e, src)); ex(U.write, src);
  U.vocab.forEach(([en, , exm]) => { add(en, src); add(exm, src); });
}
for (const T of TOEIC) for (const p of T.parts) p.items.forEach((e) => ex(e, 'toeic'));
PLACEMENT.forEach((e) => ex(e, 'bank'));
Object.values(DRILLS).forEach((l) => l.forEach((e) => ex(e, 'bank')));

const strings = [...out.entries()].map(([en, src]) => ({ en, src }));
const words = new Set();
for (const { en } of strings) for (const w of en.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) || []) words.add(w.replace(/'s$/, ''));
writeFileSync(new URL('./en-strings.json', import.meta.url), JSON.stringify(strings, null, 0));
writeFileSync(new URL('./en-words.json', import.meta.url), JSON.stringify([...words].sort()));
const bySrc = {}; for (const s of strings) bySrc[s.src] = (bySrc[s.src] || 0) + 1;
console.log('phrases', strings.length, 'mots', words.size, JSON.stringify(bySrc), 'caractères', strings.reduce((a, s) => a + s.en.length, 0));
