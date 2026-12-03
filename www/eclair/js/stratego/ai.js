// Ordi de Guerre Éclair : il garde en mémoire ce qu'il a vu, devine les figurines cachées
// (celles qui ont bougé ne sont ni des mines ni des bombes, celles du fond sont souvent drapeau, plan, mines…),
// protège ses objectifs, fuit les menaces, chasse ce qu'il sait battre et fonce sur le drapeau et le plan découverts.
import { W, xy, isDark, isFighter, fight, raid, army, v1Path, objectives } from './rules.js';

export const VALUE = {
  corpsfranc: 2, sapeur: 4.5, parachutiste: 3.5, caporal: 4, sergent: 5, adjudant: 6, adjudantchef: 7, souslieutenant: 8, lieutenant: 9,
  capitaine: 10, commandant: 11, ltcolonel: 12, colonel: 13, general: 17, espion: 7, drapeau: 400, plan: 400,
  mine: 3, bomberet: 2.5, v1: 7, dca: 4, citerne: 6, barrage: 3, bombardier: 8,
};
const IMMOBILE = ['mine', 'bomberet', 'bombardier', 'drapeau', 'plan'];
const DIR4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// S = { G, board, lost, noFuel, acts, turn, hist, noise }
export function chooseMove(S) {
  const list = scoreMoves(S);
  if (!list.length) return null;
  if (!(S.depth ?? S.feat?.depth)) return list[0].m;
  // niveau Expert : pour les meilleurs coups, on regarde la riposte la plus dangereuse de l'adversaire
  const { G, board: b } = S, me = S.turn, foe = 1 - me;
  let best = null;
  const F = { ...LEVELS.difficile, ...(S.feat || {}) };
  for (const { m, s } of list.slice(0, F.top || 8)) {
    const undo = apply(b, m);
    if (!undo) { if (!best || s > best.s) best = { m, s }; continue; }
    const acts = S.allActions(G, { board: b, hist: S.hist, raids: [Infinity, Infinity], noFuel: S.noFuel }, foe);
    // l'adversaire ne voit que nos figurines révélées : on prend le pire cas sur ce qu'il peut attaquer
    let worst = 0;
    for (const a of acts) {
      if (a.k !== 'move' || !b[a.to] || b[a.to].side !== me) continue;
      const t = b[a.to], att = b[a.from];
      const known = att.revealed ? [[att.id, 1]] : null;
      const loss = known ? (fight(att.id, t.id) === 'win' ? VALUE[t.id] : 0) : (t.revealed ? VALUE[t.id] * 0.35 : VALUE[t.id] * 0.15);
      worst = Math.max(worst, loss);
    }
    undo();
    const v = s - worst * (F.look ?? 0.7);
    if (!best || v > best.s) best = { m, s: v };
  }
  return best.m;
}

// joue un coup « sûr » (déplacement ou attaque au résultat connu) pour regarder la suite, puis le défait
function apply(b, m) {
  if (m.k !== 'move') return null;
  const a = b[m.from], t = b[m.to];
  if (!t) { b[m.to] = a; b[m.from] = null; return () => { b[m.from] = a; b[m.to] = null; }; }
  if (!t.revealed) return null;
  const r = fight(a.id, t.id);
  if (r === 'win') { b[m.to] = a; b[m.from] = null; }
  else if (r === 'lose') b[m.from] = null; else { b[m.from] = null; b[m.to] = null; }
  return () => { b[m.from] = a; b[m.to] = t; };
}

// compétences par niveau : les petits niveaux « oublient » certaines réflexions
export const LEVELS = {
  facile: { noise: 5, risk: 0.2, pull: 0, priors: false, defend: false, recon: 0 },
  moyen: { noise: 1.6, risk: 0.6, pull: 0.6, priors: false, defend: false, recon: 0.6 },
  difficile: { noise: 0.3, risk: 1, pull: 1, priors: true, defend: true, recon: 1.2 },
  expert: { noise: 0.05, risk: 1, pull: 1, priors: true, defend: true, recon: 1.2, depth: 1 },
};
export function scoreMoves(S) {
  const F = { ...LEVELS.difficile, ...(S.feat || {}) };
  const { G, board: b, lost, acts } = S, me = S.turn, foe = 1 - me, dir = me === 0 ? -1 : 1;
  if (!acts.length) return [];
  const objs = objectives(G.mode);
  const lastObj = objs.filter((o) => !lost[foe].includes(o)).length; // objectifs ennemis restants

  // ---------- ce que peuvent être les figurines ennemies cachées ----------
  const pool = {};
  for (const id of army(G.mode)) pool[id] = (pool[id] || 0) + 1;
  for (const id of lost[foe]) pool[id]--;
  for (const p of b) if (p && p.side === foe && p.revealed) pool[p.id]--;
  const backRow = (y) => (foe === 0 ? G.H - 1 - y : y); // 0 = rangée du fond ennemie
  const cache = new Map();
  const guess = (i) => {
    const t = b[i];
    if (t.revealed) return [[t.id, 1]];
    if (cache.has(t)) return cache.get(t);
    let ids = Object.keys(pool).filter((id) => pool[id] > 0);
    if (t.dropped) ids = ids.filter((id) => ['parachutiste', 'bomberet'].includes(id));
    else if (t.moved) ids = ids.filter((id) => !IMMOBILE.includes(id));
    const row = backRow(xy(G, i)[1]), dark = isDark(...xy(G, i));
    const w = ids.map((id) => {
      let k = pool[id];
      if (!t.moved && F.priors) { // immobile depuis le début : plus souvent drapeau, plan, mines, matériel ; au fond surtout
        if (['drapeau', 'plan'].includes(id)) k *= row === 0 ? (dark ? 1.2 : 3) : 0.25;
        if (['mine'].includes(id)) k *= row <= 1 ? 1.8 : 0.8;
        if (['bombardier', 'citerne'].includes(id)) k *= row <= 1 ? 1.5 : 0.5;
        if (id === 'dca') k *= dark ? 1.4 : 0.8;
        if (id === 'corpsfranc') k *= row === G.R - 1 ? 1.5 : 0.5;
      }
      return [id, k];
    });
    const tot = w.reduce((s, [, k]) => s + k, 0) || 1;
    const out = w.map(([id, k]) => [id, k / tot]);
    cache.set(t, out); return out;
  };
  const exp = (i, f) => guess(i).reduce((acc, [id, pr]) => acc + pr * f(id), 0);
  const pOf = (i, ids) => guess(i).reduce((a, [id, pr]) => a + (ids.includes(id) ? pr : 0), 0);

  // valeur d'un combat (l'attaquant connaît son grade, pas forcément celui d'en face)
  const objBonus = (id) => (objs.includes(id) ? (lastObj <= 1 ? 2000 : 400) : 0);
  const groundVal = (att, def) => {
    const r = fight(att, def);
    if (r === 'win') return (objs.includes(def) ? objBonus(def) : VALUE[def]) + 0.5;
    if (r === 'lose') return -VALUE[att] * (att === 'general' ? 1.4 : 1);
    return VALUE[def] - VALUE[att];
  };

  // ---------- menaces ----------
  const neigh = (i) => { const [x, y] = xy(G, i), o = []; for (const [dx, dy] of DIR4) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < G.H) o.push(ny * W + nx); } return o; };
  // risque pour ma figurine `id` posée en `at` (révélée ou non) : ennemis voisins qui la battraient
  const risk = (at, id, revealed) => {
    let s = 0;
    for (const n of neigh(at)) {
      const t = b[n]; if (!t || t.side !== foe) continue;
      if (t.revealed) { if (isFighter(t.id) && fight(t.id, id) === 'win') s += VALUE[id] * 0.95; continue; }
      if (!t.moved && !t.dropped) { s += VALUE[id] * 0.05; continue; } // probablement immobile
      const pWin = exp(n, (e) => (isFighter(e) && fight(e, id) === 'win' ? 1 : 0));
      s += VALUE[id] * pWin * (revealed ? 0.8 : 0.35);
    }
    // exposé aux bombardiers ennemis sur une case noire
    if (isDark(...xy(G, at)) && VALUE[id] >= 6) s += VALUE[id] * 0.06;
    return s;
  };

  // ---------- cibles et objectifs ----------
  const myObj = []; const foePos = [];
  for (let i = 0; i < G.N; i++) { const p = b[i]; if (!p) continue; if (p.side === me && objs.includes(p.id)) myObj.push(i); if (p.side === foe) foePos.push(i); }
  const dist = (i, j) => { const [a, c] = xy(G, i), [d, e] = xy(G, j); return Math.abs(a - d) + Math.abs(c - e); };
  // ennemis qui approchent de mon drapeau / plan : à éliminer en priorité
  const intruders = F.defend ? foePos.filter((i) => b[i].moved && myObj.some((o) => dist(i, o) <= 3)) : [];
  // attrait d'une case pour une figurine : la meilleure cible qu'elle peut aller battre
  const pull = (id, at) => {
    if (!isFighter(id)) return 0;
    let best = 0;
    for (const i of foePos) {
      const t = b[i];
      let g;
      if (t.revealed) { if (objs.includes(t.id)) g = objBonus(t.id) * 0.02 + 8; else g = fight(id, t.id) === 'win' ? VALUE[t.id] : 0; }
      else if (id === 'sapeur' && !t.moved) g = pOf(i, ['mine', 'drapeau', 'plan']) * 6; // les sapeurs vont ouvrir les défenses
      else if (id === 'corpsfranc') g = 1.2; // éclaireur : découvrir l'ennemi
      else g = Math.max(0, exp(i, (e) => groundVal(id, e))) * 0.4;
      if (intruders.includes(i)) g += 4;
      if (g > 0) best = Math.max(best, g / (dist(at, i) + 1));
    }
    return best;
  };

  const last = [...S.hist].reverse().find((h) => h.side === me);
  const out = [];
  for (const m of acts) {
    const a = b[m.from]; let s = 0;
    if (m.k === 'raid') {
      s = exp(m.to, (id) => { const r = raid(id); return r === 'win' ? (objs.includes(id) ? 0 : VALUE[id]) : r === 'lose' ? -VALUE.bombardier : -0.5; });
      if (S.noFuel[me]) s -= 1.5; // dernier vol : le garder pour une bonne cible
      if (intruders.includes(m.to)) s += 3;
    } else if (m.k === 'v1') {
      let v = -VALUE.v1;
      for (const i of v1Path(G, b, m.from)) {
        const t = b[i]; if (!t || t.side === me) continue;
        if (t.revealed && t.id === 'barrage') { v += 2; break; }
        v += t.revealed ? (objs.includes(t.id) ? 0.5 : VALUE[t.id]) : exp(i, (e) => (objs.includes(e) ? 0.5 : e === 'barrage' ? 2 : VALUE[e])) * 0.9;
      }
      s = v - 1;
    } else if (m.k === 'drop') {
      if (a.id === 'parachutiste') {
        b[m.to] = a; b[m.from] = null;
        let att = -1, bv = -1;
        for (const t of neigh(m.to)) { const q = b[t]; if (!q || q.side !== foe) continue; const v = exp(t, (e) => groundVal(a.id, e)); if (v > bv) { bv = v; att = t; } }
        b[m.from] = a; b[m.to] = null;
        m.att = att; s = att >= 0 ? bv - 0.4 : -2;
      } else {
        // bombe à retardement : la poser sur le chemin des ennemis qui ont bougé
        const near = neigh(m.to).filter((n) => b[n] && b[n].side === foe && b[n].moved).length;
        s = near * 0.9 - 1.2;
      }
    } else {
      const t = b[m.to], [, fy] = xy(G, m.from), [, ty] = xy(G, m.to);
      const wasRisk = risk(m.from, a.id, a.revealed);
      if (t) {
        // attaque : gain attendu, puis ce qui menace le vainqueur révélé sur sa nouvelle case
        b[m.from] = null;
        let after = 0;
        for (const [id, pr] of guess(m.to)) if (fight(a.id, id) === 'win') { const keep = b[m.to]; b[m.to] = null; after += pr * risk(m.to, a.id, true); b[m.to] = keep; }
        b[m.from] = a;
        s = exp(m.to, (id) => groundVal(a.id, id)) - after * F.risk + wasRisk * 0.8 * F.risk;
        if (!b[m.to].revealed && VALUE[a.id] <= 4.5) s += F.recon; // reconnaissance avec une petite pièce
        if (intruders.includes(m.to)) s += 4;
        if (a.id === 'espion' && b[m.to].revealed && b[m.to].id === 'general') s += 20;
      } else {
        b[m.to] = a; b[m.from] = null;
        const nowRisk = risk(m.to, a.id, a.revealed || Math.max(Math.abs(ty - fy), Math.abs(xy(G, m.to)[0] - xy(G, m.from)[0])) > 1);
        const gain = pull(a.id, m.to) - pull(a.id, m.from);
        b[m.from] = a; b[m.to] = null;
        s = (wasRisk - nowRisk) * F.risk + gain * 2.2 * F.pull + (ty - fy) * dir * (isFighter(a.id) && VALUE[a.id] <= 9 ? 0.18 : 0.04);
        if (objs.includes(a.id)) s -= 2.5; // le drapeau et le plan restent cachés
        if (['dca', 'barrage', 'citerne'].includes(a.id)) s -= 0.6;
        if (a.id === 'general' && !intruders.length) s -= 0.4;
        // rester près de ses objectifs quand un ennemi approche
        if (intruders.length && VALUE[a.id] >= 8) s += (Math.min(...intruders.map((k) => dist(m.from, k))) - Math.min(...intruders.map((k) => dist(m.to, k)))) * 0.8;
      }
      if (last && last.from === m.to && last.to === m.from) s -= 0.8; // pas d'allers-retours
    }
    s += (Math.random() - 0.5) * (S.noise ?? F.noise);
    out.push({ m, s });
  }
  return out.sort((x, y) => y.s - x.s);
}
