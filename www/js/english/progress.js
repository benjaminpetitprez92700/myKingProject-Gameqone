// Progression : niveau par compétence (façon Elo), carnet à répétition espacée, série de jours, badges.
export const SKILLS = {
  L: { name: 'Compréhension orale', icon: '🎧', color: '#3a86ff' },
  R: { name: 'Lecture', icon: '📖', color: '#06d6a0' },
  V: { name: 'Vocabulaire', icon: '🧠', color: '#ffbe0b' },
  G: { name: 'Grammaire & usage', icon: '✍️', color: '#ff006e' },
  W: { name: 'Écriture', icon: '🖋️', color: '#8338ec' },
};
export const LV = { B1: 30, B2: 50, C1: 70, C2: 88 };
export const cefr = (r) => (r < 38 ? 'B1' : r < 58 ? 'B2' : r < 78 ? 'C1' : 'C2');
// progression dans le palier courant (0..1)
export const cefrProgress = (r) => { const b = [0, 38, 58, 78, 100]; for (let i = 0; i < 4; i++) if (r < b[i + 1]) return (r - b[i]) / (b[i + 1] - b[i]); return 1; };
export const RANKS = ['Cadet', 'Private', 'Corporal', 'Sergeant', 'Lieutenant', 'Captain', 'Major', 'Colonel', 'General', 'Ambassador'];
export const rankOf = (r) => RANKS[Math.max(0, Math.min(9, Math.floor((r - 20) / 8)))];

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const INTERVALS = [0, 1, 3, 7, 16, 35, 90];

export function fresh() {
  return { skills: { L: 50, R: 50, V: 50, G: 50, W: 50 }, placed: false, xp: 0, streak: 0, best: 0, lastDay: null, days: {}, srs: {}, done: {}, toeic: [], hist: [], badges: [], answered: 0, correct: 0, wpm: [], missions: 0, perfect: 0, settings: { accent: 'en-GB', rate: 1 } };
}
export function migrate(d) { const f = fresh(); d = { ...f, ...(d || {}) }; d.skills = { ...f.skills, ...d.skills }; d.settings = { ...f.settings, ...d.settings }; return d; }

// mise à jour du niveau après un exercice
export function rate(d, res) {
  if (res.silent && res.ex?.t !== 'card') return 0;
  const sk = res.sk, r = d.skills[sk] ?? 50, diff = LV[res.lvl] ?? 50;
  const e = 1 / (1 + 10 ** ((diff - r) / 22));
  const k = d.placed ? 2.6 : 5;
  const nr = Math.max(5, Math.min(99, r + k * (res.part - e)));
  d.skills[sk] = Math.round(nr * 10) / 10;
  d.answered++; if (res.ok) d.correct++;
  const xp = res.ok ? 8 + Math.round((diff - 30) / 10) * 2 : 2;
  gainXp(d, xp);
  return xp;
}
export function gainXp(d, xp) {
  d.xp += xp; const t = today();
  d.days[t] = (d.days[t] || 0) + xp;
  if (d.lastDay !== t) {
    d.streak = d.lastDay === addDays(-1) ? d.streak + 1 : 1;
    d.best = Math.max(d.best, d.streak); d.lastDay = t;
  }
}
// une photo des niveaux par jour, pour le graphique
export function snapshot(d) {
  const t = today(), s = { d: t, ...d.skills };
  if (d.hist.length && d.hist[d.hist.length - 1].d === t) d.hist[d.hist.length - 1] = s; else d.hist.push(s);
  if (d.hist.length > 120) d.hist.shift();
}
export const globalRating = (d) => Object.values(d.skills).reduce((a, b) => a + b, 0) / 5;

// ---------- Carnet (répétition espacée) ----------
export function cardFrom(ex, res) {
  if (ex.noCard || res.noCard) return null;
  if (ex.card) return ex.card;
  const why = ex.why ? `\n💡 ${ex.why}` : '';
  switch (ex.t) {
    case 'gap': return { front: ex.q.replace('___', '_____'), back: `**${ex.a[0]}**${why}` };
    case 'spot': return { front: `Trouve l'erreur : _${ex.s}_`, back: `**${ex.fix || 'Phrase correcte'}**${why}` };
    case 'trans': return { front: `🇫🇷 ${ex.fr}`, back: `**${ex.a[0]}**${why}` };
    case 'rewrite': return { front: `${ex.task}\n_${ex.src}_`, back: `**${ex.a[0]}**${why}` };
    case 'wordform': return { front: `${ex.q.replace('___', '_____')}\n(${ex.root})`, back: `**${ex.a[0]}**${why}` };
    case 'fix': return { front: `Corrige : _${ex.s}_`, back: `**${ex.a[0]}**${why}` };
    case 'stress': return { front: `Accent tonique : ${ex.syl.join('·')}`, back: `**${ex.syl.map((s, i) => (i === ex.a ? s.toUpperCase() : s)).join('·')}**${why}`, say: ex.say || ex.syl.join('') };
    case 'mcq': return ex.ctx ? null : { front: ex.q, back: `**${ex.o[ex.a]}**${why}` };
    default: return null;
  }
}
const keyOf = (c) => (c.front + '|' + c.back).slice(0, 120);
export function addCard(d, c, source = '') {
  if (!c) return false;
  const k = keyOf(c);
  if (d.srs[k]) { d.srs[k].box = Math.min(d.srs[k].box, 1); d.srs[k].due = today(); return false; }
  d.srs[k] = { ...c, src: source, box: 0, due: today(), seen: 0 };
  return true;
}
export function gradeCard(d, key, g) {
  const c = d.srs[key]; if (!c) return;
  c.seen++;
  if (g === 0) c.box = 1; else if (g === 2) c.box = Math.min(INTERVALS.length - 1, c.box + 1); else c.box = Math.max(1, c.box);
  c.due = addDays(INTERVALS[c.box] || 1);
}
export const dueCards = (d) => Object.entries(d.srs).filter(([, c]) => c.due <= today()).map(([k, c]) => ({ key: k, ...c }));
export const mastered = (d) => Object.values(d.srs).filter((c) => c.box >= 4).length;

// ---------- Badges ----------
export const BADGES = [
  { id: 'placed', icon: '🎯', name: 'Évalué', desc: 'Faire le test de niveau', ok: (d) => d.placed },
  { id: 'streak3', icon: '🔥', name: 'Régulier', desc: '3 jours de suite', ok: (d) => d.best >= 3 },
  { id: 'streak7', icon: '🔥', name: 'Une semaine', desc: '7 jours de suite', ok: (d) => d.best >= 7 },
  { id: 'streak30', icon: '🏆', name: 'Inarrêtable', desc: '30 jours de suite', ok: (d) => d.best >= 30 },
  { id: 'q100', icon: '💯', name: 'Centurion', desc: '100 exercices', ok: (d) => d.answered >= 100 },
  { id: 'q500', icon: '⚡', name: 'Machine', desc: '500 exercices', ok: (d) => d.answered >= 500 },
  { id: 'cards50', icon: '📒', name: 'Mémoire d\'éléphant', desc: '50 fiches maîtrisées', ok: (d) => Object.values(d.srs).filter((c) => c.box >= 4).length >= 50 },
  { id: 'lessons10', icon: '🎓', name: 'Studieux', desc: '10 leçons terminées', ok: (d) => Object.keys(d.done).filter((k) => k.startsWith('l:')).length >= 10 },
  { id: 'themes5', icon: '🌍', name: 'Globe-trotter', desc: '5 unités de thèmes terminées', ok: (d) => Object.keys(d.done).filter((k) => k.startsWith('u:')).length >= 5 },
  { id: 'toeic750', icon: '📜', name: 'TOEIC 750+', desc: 'Score TOEIC ≥ 750', ok: (d) => d.toeic.some((t) => t.total >= 750) },
  { id: 'toeic900', icon: '👑', name: 'TOEIC 900+', desc: 'Score TOEIC ≥ 900', ok: (d) => d.toeic.some((t) => t.total >= 900) },
  { id: 'c1', icon: '🥈', name: 'Niveau C1', desc: 'Moyenne C1 sur les 5 compétences', ok: (d) => globalRating(d) >= 58 },
  { id: 'c2', icon: '🥇', name: 'Niveau C2', desc: 'Moyenne C2 sur les 5 compétences', ok: (d) => globalRating(d) >= 78 },
  { id: 'perfect', icon: '⭐', name: 'Sans faute', desc: 'Une série parfaite', ok: (d) => d.perfect >= 1 },
  { id: 'speed', icon: '🏎️', name: 'Lecteur rapide', desc: 'Lire à plus de 250 mots/min', ok: (d) => d.wpm.some((w) => w >= 250) },
];
export function newBadges(d) {
  const out = [];
  for (const b of BADGES) if (!d.badges.includes(b.id) && b.ok(d)) { d.badges.push(b.id); out.push(b); }
  return out;
}

// ---------- TOEIC : score sur 990 ----------
export function toeicScore(lOk, lTot, rOk, rTot) {
  const sc = (p) => Math.round((5 + 490 * Math.pow(p, 1.15)) / 5) * 5;
  const L = lTot ? sc(lOk / lTot) : 5, R = rTot ? sc(rOk / rTot) : 5;
  return { L, R, total: L + R };
}
export const toeicLevel = (t) => (t >= 945 ? 'C2' : t >= 785 ? 'C1' : t >= 550 ? 'B2' : t >= 225 ? 'B1' : 'A2');
