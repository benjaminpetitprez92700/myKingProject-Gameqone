// Planificateur : transforme la description d'un modèle (zones à remplir, pièces précises, rangées de pentes)
// en une liste de pièces réelles choisies dans l'inventaire du joueur, puis en étapes de montage.
import { TYPES, TYPE_IDS, COLORS, COLOR_IDS, SUBST, NEAR, key, rectSizes } from './parts.js';

const KIND_H = { brick: 3, plate: 1, tile: 1 };

// ---------- outils pour décrire les modèles ----------
export const R = (x0, z0, w, d, role) => { const o = []; for (let z = z0; z < z0 + d; z++) for (let x = x0; x < x0 + w; x++) o.push([x, z, role]); return o; };
export const ring = (x0, z0, w, d, role) => R(x0, z0, w, d, role).filter(([x, z]) => x === x0 || z === z0 || x === x0 + w - 1 || z === z0 + d - 1);
export const cut = (cells, pts) => cells.filter(([x, z]) => !pts.some(([a, b]) => a === x && b === z));
export const paint = (cells, pts, role) => cells.map((c) => (pts.some(([a, b]) => a === c[0] && b === c[1]) ? [c[0], c[1], role] : c));
// dessin en caractères : une ligne = une rangée (z vers le bas), un caractère = un tenon
export const art = (rows, map, x0 = 0, z0 = 0) => { const o = []; rows.forEach((r, z) => [...r].forEach((ch, x) => { if (map[ch]) o.push([x0 + x, z0 + z, map[ch]]); })); return o; };

export function makeBuilder() {
  const needs = []; let y = 0;
  const B = {
    needs,
    get y() { return y; },
    set y(v) { y = v; },
    up(h) { y += h; return B; },
    fill(kind, cells, { stay = false, alt } = {}) { if (cells.length) needs.push({ n: 'area', kind, y, cells, alt }); if (!stay) y += KIND_H[kind]; return B; },
    put(t, role, x, z, r = 0, dy = 0) { needs.push({ n: 'part', t, role, x, z, r, y: y + dy }); return B; },
    slopes(x, z, len, dir, role) { needs.push({ n: 'slope', x, z, len, dir, role, y }); return B; },
    step() { needs.push({ n: 'break' }); return B; },
  };
  return B;
}

// ---------- inventaire ----------
export const invTotal = (inv) => Object.values(inv).reduce((a, b) => a + (b > 0 ? b : 0), 0);
function supplyByColor(inv) {
  const s = {};
  for (const [k, n] of Object.entries(inv)) {
    if (!(n > 0)) continue;
    const [t, c] = k.split('|'), T = TYPES[t]; if (!T) continue;
    s[c] = (s[c] || 0) + n * T.w * T.d * (T.h >= 3 ? 3 : 1);
  }
  return s;
}

// demande (en « volume ») par rôle
function demand(needs) {
  const d = {};
  const addR = (r, v) => (d[r] = (d[r] || 0) + v);
  for (const n of needs) {
    if (n.n === 'area') for (const c of n.cells) addR(c[2], KIND_H[n.kind]);
    else if (n.n === 'part') { const T = TYPES[n.t]; addR(n.role, T.w * T.d * Math.max(1, T.h)); }
    else if (n.n === 'slope') addR(n.role, n.len * 2 * 3);
  }
  return d;
}

// choix des couleurs : on suit les préférences du modèle, mais on s'adapte à ce que le joueur possède
export function chooseColors(model, needs, inv, forced = {}) {
  const dem = demand(needs), sup = supplyByColor(inv), left = { ...sup }, used = new Set(), out = {};
  const roles = Object.keys(dem).sort((a, b) => dem[b] - dem[a]);
  for (const r of roles) {
    if (forced[r]) { out[r] = forced[r]; used.add(forced[r]); left[forced[r]] = (left[forced[r]] || 0) - dem[r]; continue; }
    const pref = model.roles?.[r] || [];
    const cands = [...pref, ...COLOR_IDS.filter((c) => !pref.includes(c) && !COLORS[c].trans)];
    let best = null, bs = -1e9;
    cands.forEach((c, i) => {
      const have = Math.max(0, left[c] || 0), cover = Math.min(1, have / dem[r]);
      const inPref = i < pref.length;
      let s = cover * 100 - i * (inPref ? 2 : 0.5) + (inPref ? 25 : 0) - (used.has(c) ? 40 : 0);
      if (!inPref && cover < 0.2) s -= 200;
      if (s > bs) { bs = s; best = c; }
    });
    out[r] = best; used.add(best); left[best] = (left[best] || 0) - dem[r];
  }
  return out;
}

// ---------- emballage ----------
export function plan(model, size, inv, opts = {}) {
  const B = makeBuilder();
  model.build(B, size, opts);
  const needs = B.needs;
  const colors = chooseColors(model, needs, inv, opts.colors);
  const stock = { ...inv };
  const parts = [], top = new Map(); // top : 'x,z' -> { id, y }
  const has = (t, c) => (stock[key(t, c)] || 0) > 0;
  const take = (t, c) => { stock[key(t, c)]--; };
  const altColor = (t, want) => {
    for (const c of NEAR[want] || []) if ((stock[key(t, c)] || 0) > 0) return c; // une couleur proche d'abord
    let best = null, bn = 0;
    for (const c of COLOR_IDS) { const n = stock[key(t, c)] || 0; if (n > bn && c !== want) { bn = n; best = c; } }
    return best;
  };
  // choisit la meilleure source pour une pièce : couleur voulue > autre couleur > absente
  const source = (t, want) => (has(t, want) ? { c: want, st: 'ok', tier: 3 } : (() => { const a = altColor(t, want); return a ? { c: a, st: 'color', tier: 2 } : { c: want, st: 'miss', tier: 0 }; })());
  const push = (p) => { p.id = parts.length; parts.push(p); if (p.st !== 'miss') take(p.t, p.c); return p; };
  const mark = (p) => { for (let z = Math.floor(p.z); z < p.z + p.d; z++) for (let x = Math.floor(p.x); x < p.x + p.w; x++) top.set(`${x},${z}`, { id: p.id, y: p.y + p.h }); };
  let group = 0;

  for (const n of needs) {
    if (n.n === 'break') { group++; continue; }
    group++;
    if (n.n === 'part') {
      const want = colors[n.role] || 'lgray', chain = [n.t, ...(SUBST[n.t] || [])];
      let pick = null;
      for (const t of chain) if (has(t, want)) { pick = { t, c: want, st: t === n.t ? 'ok' : 'sub' }; break; }
      if (!pick) for (const t of chain) { const a = altColor(t, want); if (a) { pick = { t, c: a, st: t === n.t ? 'color' : 'sub' }; break; } }
      if (!pick) pick = { t: n.t, c: want, st: 'miss' };
      const T = TYPES[pick.t], rot = n.r % 2 === 1 && T.kind !== 'slope' && T.kind !== 'wheel' && T.kind !== 'holder';
      const p = push({ ...pick, want, x: n.x, z: n.z, y: n.y, w: rot ? T.d : T.w, d: rot ? T.w : T.d, h: T.h, r: n.r, g: group });
      if (T.kind !== 'wheel') mark(p);
      continue;
    }
    if (n.n === 'slope') {
      const want = colors[n.role] || 'red';
      let p0 = 0;
      while (p0 < n.len) {
        const rem = n.len - p0; let best = null;
        for (const w of [4, 2, 1]) {
          if (w > rem) continue;
          const t = `s${w}`, chain = [t, ...(SUBST[t] || [])];
          for (const tt of chain) {
            const s = source(tt, want); const tier = s.tier - (tt === t ? 0 : 0.5);
            const sc = tier * 100 + w;
            if (!best || sc > best.sc) best = { sc, t: tt, w, c: s.c, st: tt !== t && s.st !== 'miss' ? 'sub' : s.st };
          }
        }
        const along = n.dir % 2 === 0;
        const T = TYPES[best.t];
        const p = push({ t: best.t, c: best.c, st: best.st, want, x: along ? n.x + p0 : n.x, z: along ? n.z : n.z + p0, y: n.y, w: along ? best.w : 2, d: along ? 2 : best.w, h: T.h, r: n.dir, g: group });
        mark(p); p0 += best.w;
      }
      continue;
    }
    // zone à remplir de briques / plaques / tuiles
    const h = KIND_H[n.kind], sizes = rectSizes(n.kind), odd = Math.floor(n.y / 3) % 2 === 1;
    const byColor = {};
    for (const [x, z, role] of n.cells) { const c = colors[role] || 'lgray'; (byColor[c] = byColor[c] || new Map()).set(`${x},${z}`, [x, z]); }
    for (const [color, set] of Object.entries(byColor)) {
      const covered = new Set();
      const order = [...set.values()].sort((a, b) => (odd ? a[0] - b[0] || a[1] - b[1] : a[1] - b[1] || a[0] - b[0]));
      const free = (x, z) => set.has(`${x},${z}`) && !covered.has(`${x},${z}`);
      for (const [cx, cz] of order) {
        if (covered.has(`${cx},${cz}`)) continue;
        let best = null;
        const tryRect = (t, w, d, alt) => {
          for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) if (!free(cx + i, cz + j)) return;
          const s = alt ? alt(t) : source(t, color);
          const under = new Set(); for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { const u = top.get(`${cx + i},${cz + j}`); if (u && u.y === n.y) under.add(u.id); }
          const along = w >= d ? !odd : odd;
          const sc = s.tier * 1000 + w * d * 10 + under.size * 3 + (along ? 1 : 0);
          if (!best || sc > best.sc) best = { sc, t, w, d, c: s.c, st: s.st, tier: s.tier };
        };
        for (const T of sizes) { tryRect(T.id, T.w, T.d); if (T.w !== T.d) tryRect(T.id, T.d, T.w); }
        // tuile absente : une plaque de même taille fait l'affaire
        if (n.kind === 'tile' && (!best || best.tier < 2)) for (const T of rectSizes('plate')) { for (const [w, d] of [[T.w, T.d], [T.d, T.w]]) tryRect(T.id, w, d, (t) => { const s = source(t, color); return { ...s, st: s.st === 'miss' ? 'miss' : 'sub', tier: s.tier - 0.5 }; }); }
        // dessus d'une mosaïque : sans plaques, des briques font aussi l'affaire
        if (n.alt === 'brick' && (!best || best.tier < 2)) for (const T of rectSizes('brick')) { for (const [w, d] of [[T.w, T.d], [T.d, T.w]]) tryRect(T.id, w, d, (t) => { const s = source(t, color); return { ...s, st: s.st === 'miss' ? 'miss' : 'sub', tier: s.tier - 0.6 }; }); }
        // brique absente : trois plaques empilées
        if (n.kind === 'brick' && best && best.tier < 2) {
          let pb = null;
          for (const T of rectSizes('plate')) for (const [w, d] of [[T.w, T.d], [T.d, T.w]]) {
            let ok = true; for (let j = 0; j < d && ok; j++) for (let i = 0; i < w; i++) if (!free(cx + i, cz + j)) { ok = false; break; }
            if (!ok) continue;
            const n3 = COLOR_IDS.reduce((a, c) => a + (stock[key(T.id, c)] || 0), 0);
            if (n3 >= 3 && (!pb || w * d > pb.w * pb.d)) pb = { t: T.id, w, d };
          }
          if (pb) {
            for (let k = 0; k < 3; k++) {
              const s = source(pb.t, color);
              const p = push({ t: pb.t, c: s.c, st: 'sub', want: color, x: cx, z: cz, y: n.y + k, sy: n.y, w: pb.w, d: pb.d, h: 1, r: 0, g: group }); mark(p);
            }
            for (let j = 0; j < pb.d; j++) for (let i = 0; i < pb.w; i++) covered.add(`${cx + i},${cz + j}`);
            continue;
          }
        }
        const T = TYPES[best.t];
        const p = push({ t: best.t, c: best.c, st: best.st, want: color, x: cx, z: cz, y: n.y, w: best.w, d: best.d, h: T.h, r: 0, g: group });
        mark(p);
        for (let j = 0; j < best.d; j++) for (let i = 0; i < best.w; i++) covered.add(`${cx + i},${cz + j}`);
      }
    }
  }

  // ---------- étapes ----------
  const steps = []; let cur = null;
  const sy = (p) => p.sy ?? p.y;
  const sorted = [...parts].sort((a, b) => sy(a) - sy(b) || a.g - b.g || a.id - b.id);
  for (const p of sorted) {
    if (!cur || cur.y !== sy(p) || cur.parts.length >= 8 || (cur.g !== p.g && cur.parts.length >= 4)) { cur = { y: sy(p), g: p.g, parts: [] }; steps.push(cur); }
    cur.parts.push(p); cur.g = p.g; p.step = steps.length - 1;
  }

  // ---------- bilan ----------
  const need = {}, stat = { ok: 0, color: 0, sub: 0, miss: 0 };
  for (const p of parts) { const k = key(p.t, p.c); (need[k] = need[k] || { t: p.t, c: p.c, n: 0, miss: 0 }).n++; if (p.st === 'miss') need[k].miss++; stat[p.st]++; }
  const total = parts.length;
  const score = total ? (stat.ok + stat.color * 0.85 + stat.sub * 0.75) / total : 0;
  return { model, size, parts, steps, need: Object.values(need).sort((a, b) => TYPE_IDS.indexOf(a.t) - TYPE_IDS.indexOf(b.t) || a.c.localeCompare(b.c)), stat, total, score, colors };
}

// meilleure taille réalisable pour un modèle
export function bestPlan(model, inv, opts = {}) {
  const sizes = model.sizes || [''];
  const have = invTotal(inv);
  let best = null;
  for (let s = 0; s < sizes.length; s++) {
    const p = plan(model, s, inv, opts);
    if (!best || p.score >= 0.97 || p.score > best.score + 0.05) best = p;
    else if (p.score < 0.9) break; // ça se dégrade : les tailles au-dessus seront pires
    if (p.score < 0.6 && s > 0) break;
    if (s > 0 && p.total > have * 1.15) break; // plus de pièces qu'on n'en possède : inutile d'essayer plus grand
  }
  return best;
}
