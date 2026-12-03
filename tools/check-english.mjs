import { fileURLToPath } from 'url';
const B = new URL('../www/js/english/data/', import.meta.url).href;
const FILE = process.argv.slice(2).find((a) => !a.startsWith('--')) || ''; // filtre optionnel : ne montrer que les problèmes d'un fichier (ex : themes_a)
const SRC = {};
const { LESSONS } = await import(B + 'lessons.js');
const { THEMES } = await import(B + 'themes.js');
const { TOEIC } = await import(B + 'toeic.js');
const { PLACEMENT, DRILLS } = await import(B + 'bank.js');
const words = (s) => s.split(/\s+/).filter(Boolean);
const errs = []; let n = 0;
const missing = [];
function chk(ex, where) {
  n++;
  // chaque exercice noté doit expliquer la réponse ; les QCM expliquent aussi chaque mauvaise option
  if (!['write', 'read', 'listenset', 'speed', 'match'].includes(ex.t) && !ex.why) missing.push(`${where} [${ex.t}] pas de « why » :: ${(ex.q || ex.s || ex.say || ex.fr || ex.src || ex.w?.join('/') || '').slice(0, 60)}`);
  if (['mcq', 'listen'].includes(ex.t) && (!Array.isArray(ex.ow) || ex.ow.length !== ex.o.length || ex.ow.some((x, i) => i !== ex.a && !x))) missing.push(`${where} [${ex.t}] « ow » incomplet :: ${(ex.q || ex.say || '').slice(0, 60)}`);
  const e = (m) => errs.push(`${where} [${ex.t}] ${m} :: ${(ex.q || ex.s || ex.say || ex.fr || ex.src || ex.prompt || '').slice(0, 60)}`);
  switch (ex.t) {
    case 'mcq': if (!(ex.a >= 0 && ex.a < ex.o.length)) e('a hors limites'); if (new Set(ex.o).size !== ex.o.length) e('options en double'); break;
    case 'gap': if (!ex.q.includes('___')) e('pas de ___'); if (!ex.a?.length) e('pas de réponse'); break;
    case 'spot': { const w = words(ex.s); if (ex.bad.some((i) => i >= w.length)) e('bad hors limites'); break; }
    case 'dict': { const w = words(ex.say); if (ex.gaps.some((i) => i >= w.length)) e('gaps hors limites ' + ex.gaps + ' / ' + w.length); break; }
    case 'diff': { const a = words(ex.say), b = words(ex.shown); if (a.length !== b.length) e(`longueurs différentes ${a.length}/${b.length}`); const d = a.filter((x, i) => x.toLowerCase() !== b[i]?.toLowerCase()).length; if (!d) e('aucune différence'); break; }
    case 'pairs': if (!(ex.a >= 0 && ex.a < ex.w.length)) e('a'); break;
    case 'match': if (ex.pairs.length < 3) e('trop peu'); break;
    case 'listen': if (!(ex.a >= 0 && ex.a < ex.o.length)) e('a'); if (!ex.say && !ex.dlg) e('pas d\'audio'); break;
    case 'trans': case 'rewrite': if (!ex.a?.length) e('pas de réponse'); for (const k of ex.keys || []) if (!ex.a.some((x) => x.toLowerCase().replace(/[’]/g, "'").includes(k.toLowerCase()))) e('mot-clé absent des réponses : ' + k); break;
    case 'write': if (!ex.model || !(ex.min < ex.max)) e('write'); for (const m of ex.must || []) if (!ex.model.toLowerCase().includes(m.toLowerCase())) e('expression absente du modèle : ' + m); break;
    case 'read': case 'listenset': case 'speed': for (const q of ex.qs) chk({ t: q.t || 'mcq', ...q }, where + ' > q'); break;
    default: e('type inconnu');
  }
}
for (const l of LESSONS) { if (!l.body || !l.ex.length) errs.push('leçon vide ' + l.id); l.ex.forEach((x) => chk(x, 'leçon ' + l.id)); }
for (const t of THEMES) for (const u of t.units) { chk({ t: 'read', ...u.read }, u.id + ' read'); chk({ t: 'listenset', ...u.listen }, u.id + ' listen'); u.ex.forEach((x) => chk(x, u.id)); chk({ t: 'write', ...u.write }, u.id + ' write'); if (u.vocab.length < 6) errs.push(u.id + ' vocab'); }
for (const T of TOEIC) for (const p of T.parts) p.items.forEach((x) => chk(x, T.id + ' P' + p.part));
PLACEMENT.forEach((x) => chk(x, 'placement'));
for (const [c, l] of Object.entries(DRILLS)) l.forEach((x) => chk(x, c));
const per = {}; for (const q of PLACEMENT) per[q.sk + q.lvl] = (per[q.sk + q.lvl] || 0) + 1;
console.log('exercices vérifiés :', n, '| leçons', LESSONS.length, '| unités', THEMES.reduce((a, t) => a + t.units.length, 0), '| placement', JSON.stringify(per));
console.log(errs.length ? errs.join('\n') : 'Aucune erreur de structure');
const m = FILE ? missing.filter((x) => x.toLowerCase().includes(FILE.toLowerCase())) : missing;
console.log(`Explications manquantes : ${m.length}${FILE ? ` (filtre « ${FILE} »)` : ''}`);
if (process.argv.includes('--list')) console.log(m.join('\n'));
process.exitCode = errs.length ? 1 : 0;
