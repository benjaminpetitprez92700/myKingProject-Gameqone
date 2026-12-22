// Sculptures 3D : un modèle est décrit par des formes simples (ellipsoïdes, boîtes, cylindres, cônes, tores, toits).
// On les « voxelise » (1 voxel = 1 tenon × 1 brique), à une échelle choisie selon le nombre de pièces du joueur,
// puis le planificateur transforme chaque couche en vraies briques.
import { R } from './plan.js';
import { NEAR, TYPES } from './parts.js';
export { NEAR };

export const SHAPES = ['ellipsoid', 'box', 'cylinder', 'cone', 'torus', 'wedge'];
const BH = 1.2; // hauteur d'une brique en tenons


function inside(p, x, y, z) {
  let dx = x - p.x, dy = y - p.y, dz = z - p.z;
  if (p.yaw) { const a = -p.yaw * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); [dx, dz] = [dx * c - dz * s, dx * s + dz * c]; }
  const sx = Math.max(0.3, p.sx), sy = Math.max(0.3, p.sy), sz = Math.max(0.3, p.sz);
  // coordonnées locales selon l'axe (cylindre, cône, tore, toit)
  const ax = p.axis || 'y';
  let u, a, w, su, sa, sw;
  if (ax === 'x') { u = dy; a = dx; w = dz; su = sy; sa = sx; sw = sz; }
  else if (ax === 'z') { u = dx; a = dz; w = dy; su = sx; sa = sz; sw = sy; }
  else { u = dx; a = dy; w = dz; su = sx; sa = sy; sw = sz; }
  switch (p.shape) {
    case 'ellipsoid': return (dx / sx) ** 2 + (dy / sy) ** 2 + (dz / sz) ** 2 <= 1;
    case 'box': return Math.abs(dx) <= sx && Math.abs(dy) <= sy && Math.abs(dz) <= sz;
    case 'cylinder': return Math.abs(a) <= sa && (u / su) ** 2 + (w / sw) ** 2 <= 1;
    case 'cone': { const t = (a + sa) / (2 * sa); return t >= 0 && t <= 1 && (u / su) ** 2 + (w / sw) ** 2 <= (1 - t) ** 2; }
    case 'torus': { const r = Math.hypot(u / su, w / sw) * su; return (r - su) ** 2 + a ** 2 <= Math.min(sa, su * 0.9) ** 2; }
    case 'wedge': { // toit à deux pentes : faîte le long de l'axe (x par défaut), sommet en haut
      const al = ax === 'z' ? dz : dx, sal = ax === 'z' ? sz : sx, cr = ax === 'z' ? dx : dz, scr = ax === 'z' ? sx : sz;
      if (Math.abs(al) > sal || Math.abs(dy) > sy) return false;
      return Math.abs(cr) <= scr * (1 - (dy + sy) / (2 * sy));
    }
  }
  return false;
}

// renvoie Map 'i,l,j' -> couleur
export function voxelize(spec, k, BH = 1.2) {
  const parts = spec.parts;
  let x0 = 1e9, x1 = -1e9, y1 = 0, z0 = 1e9, z1 = -1e9;
  for (const p of parts) {
    if (p.op === 'sub') continue;
    const e = Math.max(p.sx, p.sy, p.sz);
    x0 = Math.min(x0, p.x - e); x1 = Math.max(x1, p.x + e); z0 = Math.min(z0, p.z - e); z1 = Math.max(z1, p.z + e); y1 = Math.max(y1, p.y + e);
  }
  const vox = new Map();
  const I0 = Math.floor(x0 * k), I1 = Math.ceil(x1 * k), J0 = Math.floor(z0 * k), J1 = Math.ceil(z1 * k), L1 = Math.ceil((y1 * k) / BH);
  for (let l = 0; l < L1; l++) for (let j = J0; j < J1; j++) for (let i = I0; i < I1; i++) {
    const x = (i + 0.5) / k, y = ((l + 0.5) * BH) / k, z = (j + 0.5) / k;
    let col = null;
    for (const p of parts) if (inside(p, x, y, z)) col = p.op === 'sub' ? null : p.color;
    if (col) vox.set(`${i},${l},${j}`, col);
  }
  return vox;
}

// évide l'intérieur (les voxels entourés de partout) pour économiser des pièces
export function hollow(vox, keep = 2) {
  const out = new Map();
  for (const [kk, c] of vox) {
    const [i, l, j] = kk.split(',').map(Number);
    const full = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every(([a, b, d]) => vox.has(`${i + a},${l + b},${j + d}`))
      && [[1, 1], [-1, 1], [1, -1], [-1, -1]].every(([a, d]) => vox.has(`${i + a},${l},${j + d}`));
    // on garde un plancher plein sous les couches pour que les plafonds aient un appui
    if (!full || !vox.has(`${i},${l + keep},${j}`)) out.set(kk, c);
  }
  return out;
}

export function voxelCount(spec, k, hol = true) { const v = voxelize(spec, k); return (hol ? hollow(v) : v).size; }

// fabrique un modèle utilisable par le planificateur
export function sculptModel(spec, meta = {}) {
  const roles = {};
  for (const p of spec.parts) if (p.op !== 'sub' && p.color) roles[p.color] = [p.color, ...(NEAR[p.color] || [])];
  if (spec.base !== false) roles.base = spec.baseColors || ['green', 'lgray', 'dgray', 'tan', 'blue'];
  Object.assign(roles, { tire: ['black', 'dgray'], cframe: ['white', 'lgray', 'black', 'tan', 'dgray', 'red', 'blue'], cdoor: ['brown', 'red', 'blue', 'white', 'dgreen', 'black'], chl: ['trans', 'white', 'yellow'], cfig: ['red', 'blue', 'orange', 'white', 'dblue'], cfig2: ['lime', 'azure', 'yellow', 'green', 'purple'], cbush: ['green', 'dgreen', 'lime'] });
  for (const c of spec.city || []) if (!roles[c.role]) roles[c.role] = [c.role, ...(NEAR[c.role] || [])];
  const mult = spec.mult || [0.7, 1, 1.4, 1.9, 2.5];
  return {
    id: meta.id || spec.id, name: meta.name || spec.name, icon: meta.icon || spec.icon || '✨', cat: meta.cat || spec.cat || 'Sculptures 3D',
    sizes: meta.sizes || ['Mini', 'Petit', 'Moyen', 'Grand', 'Géant', 'Expert', 'Ultime'].slice(0, mult.length), sculpt: true, kit: !!spec.kit, spec, roles, mult,
    build(B, s, opts = {}) {
      // mode plaques (pièces City) : une couche = une plaque (0,4 tenon de haut) au lieu d'une brique → plus fin et détaillé
      const pm = !!opts.plates, k = mult[s] * (spec.scale || 1);
      // en mode City : vraies roues, fenêtres, portes, phares à la place des formes en briques
      const conv = pm ? cityItems(spec, k) : { skip: new Set(), wheels: [], faces: [], extra: [] };
      const raw = voxelize(conv.skip.size ? { ...spec, parts: spec.parts.filter((p) => !conv.skip.has(p)) } : spec, k, pm ? 0.4 : 1.2);
      const v = spec.hollow === false ? raw : hollow(raw, pm ? 6 : 2);
      const items = pm ? placeItems(v, conv, k) : [];
      const occ = new Set(); for (const it of items) for (let l = it.l; l < it.l + it.h; l++) for (let j = it.z; j < it.z + it.d; j++) for (let i = it.x; i < it.x + it.w; i++) occ.add(`${i},${l},${j}`);
      const layers = [];
      let i0 = 1e9, i1 = -1e9, j0 = 1e9, j1 = -1e9;
      for (const [kk, c] of v) { const [i, l, j] = kk.split(',').map(Number); (layers[l] = layers[l] || []).push([i, j, c]); if (l === 0) { i0 = Math.min(i0, i); i1 = Math.max(i1, i); j0 = Math.min(j0, j); j1 = Math.max(j1, j); } }
      if (spec.base !== false && i0 < 1e9) {
        B.fill('plate', R(i0 - 1, j0 - 1, i1 - i0 + 3, j1 - j0 + 3, 'base')); B.step();
        if (pm && spec.base) { // petit décor City devant : figurines et buissons
          const mid = Math.round((i0 + i1) / 2), w = i1 - i0;
          items.push({ t: 'fig', role: 'cfig', x: mid - 4, z: j1 + 1, l: 0, h: 0 }, { t: 'fig', role: 'cfig2', x: mid + 2, z: j1 + 1, l: 0, h: 0 });
          if (w >= 6) items.push({ t: 'bush', role: 'cbush', x: i0 - 1, z: j1, l: 0, h: 0 }, { t: 'bush', role: 'cbush', x: i1, z: j1, l: 0, h: 0 });
        }
      }
      const at = {}; for (const it of items) (at[it.l] = at[it.l] || []).push(it);
      const L = Math.max(layers.length, ...items.map((it) => it.l + 1));
      for (let l = 0; l < L; l++) {
        for (const it of at[l] || []) B.put(it.t, it.role, it.x, it.z, it.r || 0);
        const cells = layers[l] || [];
        if (!cells.length) { B.up(pm ? 1 : 3); continue; }
        if (!pm) { B.fill('brick', cells); continue; }
        // les dessus visibles sont finis en tuiles lisses, comme dans les boîtes City
        const top = [], under = [];
        for (const c of cells) (raw.has(`${c[0]},${l + 1},${c[1]}`) || occ.has(`${c[0]},${l + 1},${c[1]}`) ? under : top).push(c);
        if (top.length && under.length) { B.fill('tile', top, { stay: true }); B.fill('plate', under); }
        else B.fill(top.length ? 'tile' : 'plate', cells);
      }
    },
  };
}

// repère dans la description les formes qui deviennent de vraies pièces City
function cityItems(spec, k) {
  const skip = new Set(), wheels = [], faces = [];
  for (const p of spec.parts) {
    if (p.op === 'sub') continue;
    if (p.wh) { if (p.wh.r * k <= 2.4) { skip.add(p); if (p.wh.tire) wheels.push(p.wh); } continue; }
    if (p.shape !== 'box' || p.yaw) continue;
    const thinZ = p.sz <= 0.6 && (p.face || Math.abs(p.z) > 0.5), W = 2 * p.sx * k, H = (2 * p.sy * k) / 0.4;
    if (p.color === 'trans' && thinZ && W >= 1.8 && H >= 5.5) faces.push({ kind: 'win', p });
    else if (p.color === 'brown' && thinZ && W >= 1.8 && H >= 13 && p.y - p.sy < 1.4) faces.push({ kind: 'door', p });
    else if (p.color === 'yellow' && Math.max(p.sx, p.sy, p.sz) <= 0.8 && Math.abs(p.z) > 2) faces.push({ kind: 'hl', p });
  }
  return { skip, wheels, faces, extra: spec.city || [] };
}

function placeItems(v, conv, k) {
  const out = [], has = (i, l, j) => v.has(`${i},${l},${j}`);
  let I0 = 1e9, I1 = -1e9, J0 = 1e9, J1 = -1e9, LM = 0;
  for (const kk of v.keys()) { const [i, l, j] = kk.split(',').map(Number); I0 = Math.min(I0, i); I1 = Math.max(I1, i); J0 = Math.min(J0, j); J1 = Math.max(J1, j); LM = Math.max(LM, l); }
  // rangée de façade (avant +z ou arrière −z) sur une zone : la plus en avant où il y a de la matière
  const frontRow = (ia, ib, la, lb, dir, ja = J0, jb = J1) => {
    let best = null;
    for (let i = ia; i < ib; i++) for (let l = la; l < lb; l++) for (let j = Math.max(J0, ja); j <= Math.min(J1, jb); j++) if (has(i, l, j) && (best === null || (dir > 0 ? j > best : j < best))) best = j;
    return best;
  };
  const carve = (it) => { for (let l = it.l; l < it.l + it.h; l++) for (let j = it.z; j < it.z + it.d; j++) for (let i = it.x; i < it.x + it.w; i++) v.delete(`${i},${l},${j}`); };
  const taken = new Set(), free = (it) => { for (let l = it.l; l < it.l + Math.max(1, it.h); l++) for (let i = it.x; i < it.x + it.w; i++) for (let j = it.z; j < it.z + it.d; j++) if (taken.has(`${i},${l},${j}`)) return false; return true; };
  const add = (it, cut = true) => { if (!free(it)) return; for (let l = it.l; l < it.l + Math.max(1, it.h); l++) for (let i = it.x; i < it.x + it.w; i++) for (let j = it.z; j < it.z + it.d; j++) taken.add(`${i},${l},${j}`); if (cut) carve(it); out.push(it); };
  for (const { kind, p } of conv.faces) {
    const dir = p.face || (p.z > 0 ? 1 : -1), r = dir > 0 ? 0 : 2, ja = Math.floor((p.z - p.sz - 1.5) * k), jb = Math.ceil((p.z + p.sz + 1.5) * k);
    const xa = Math.round((p.x - p.sx) * k), xb = Math.round((p.x + p.sx) * k), la = Math.max(0, Math.round(((p.y - p.sy) * k) / 0.4)), lb = Math.min(LM + 1, Math.round(((p.y + p.sy) * k) / 0.4));
    const row = frontRow(xa, xb, la, lb, dir, ja, jb); if (row === null) continue;
    if (kind === 'hl') { const x = Math.round(p.x * k - 0.5), l = Math.max(0, Math.round((p.y * k) / 0.4) - 1); if (has(x, l, row)) add({ t: 'hl', role: 'chl', x, z: row, l, h: 3, w: 1, d: 1, r }); continue; }
    if (kind === 'door') { const T = TYPES.door, x = Math.round(p.x * k - T.w / 2); add({ t: 'door', role: 'cdoor', x, z: row, l: la, h: T.h, w: T.w, d: 1, r }); continue; }
    const W = xb - xa, H = lb - la, T = W >= 4 && H >= 9 ? TYPES.win14 : TYPES.win12;
    if (H < T.h) continue;
    const n = Math.max(1, Math.floor(W / (T.w + 1))), span = n * T.w + (n - 1), x0 = xa + Math.floor((W - span) / 2);
    const rows = Math.max(1, Math.floor((H + 1) / (T.h + 1)));
    for (let q = 0; q < rows; q++) for (let m = 0; m < n; m++) {
      const l = la + Math.floor((H - rows * T.h - (rows - 1)) / 2) + q * (T.h + 1);
      const it = { t: T.id, role: 'cframe', x: x0 + m * (T.w + 1), z: row, l, h: T.h, w: T.w, d: 1, r };
      let ok = true; for (let i = it.x; i < it.x + it.w && ok; i++) if (!has(i, l, row) || !has(i, l + T.h - 1, row)) ok = false;
      if (ok) add(it);
    }
  }
  // pièces City posées par le modèle lui-même (figurines, lampadaires, barrières…)
  for (const c of conv.extra) { const T = TYPES[c.t], rot = (c.r || 0) % 2 === 1, w = rot ? T.d : T.w, d = rot ? T.w : T.d; add({ t: c.t, role: c.role, x: Math.round(c.x * k - w / 2), z: Math.round(c.z * k - d / 2), l: Math.max(0, Math.round((c.y * k) / 0.4)), h: 0, w, d, r: c.r || 0 }, false); }
  // vraies roues : posées au sol, contre le flanc du véhicule
  for (const w of conv.wheels) {
    const z = Math.round(w.z * k) - 1, side = w.x > 0 ? 1 : -1;
    let edge = null; for (const kk of v.keys()) { const [i, , j] = kk.split(',').map(Number); if (j >= z && j <= z + 1 && (edge === null || (side > 0 ? i > edge : i < edge))) edge = i; }
    if (edge === null) edge = Math.round(w.x * k) - side;
    add({ t: 'wcity', role: 'tire', x: edge + side, z, l: 0, h: 0, w: 1, d: 2 }, false);
  }
  return out;
}

// ---------- bibliothèque ----------
const e = (x, y, z, sx, sy, sz, color, more = {}) => ({ shape: 'ellipsoid', x, y, z, sx, sy, sz, color, ...more });
const b = (x, y, z, sx, sy, sz, color, more = {}) => ({ shape: 'box', x, y, z, sx, sy, sz, color, ...more });
const cy = (x, y, z, sx, sy, sz, color, more = {}) => ({ shape: 'cylinder', x, y, z, sx, sy, sz, color, ...more });
const co = (x, y, z, sx, sy, sz, color, more = {}) => ({ shape: 'cone', x, y, z, sx, sy, sz, color, ...more });
const sym = (f) => [f(1), f(-1)];

const castle = (() => {
  const P = [b(0, 3, 0, 9, 3, 9, 'lgray'), b(0, 4.2, 0, 7.6, 3, 7.6, null, { op: 'sub' }), b(0, 1.8, 9, 1.8, 1.8, 1.4, null, { op: 'sub' })];
  for (let i = -8; i <= 8; i += 2.4) for (const s of [-1, 1]) { P.push(b(i, 6.5, s * 9, 0.55, 0.6, 1.4, null, { op: 'sub' })); P.push(b(s * 9, 6.5, i, 1.4, 0.6, 0.55, null, { op: 'sub' })); }
  for (const [x, z] of [[9, 9], [-9, 9], [9, -9], [-9, -9]]) { P.push(cy(x, 4.5, z, 2.6, 4.5, 2.6, 'lgray')); P.push(co(x, 11.2, z, 3, 2.3, 3, 'red')); }
  P.push(b(0, 5.5, -2, 3.2, 5.5, 3.2, 'dgray'), co(0, 13, -2, 3.8, 2.2, 3.8, 'blue'), b(0, 2.2, 9.1, 1.9, 2.2, 0.4, 'brown'));
  return P;
})();

export const SCULPTS = [
  { id: 'owl', name: 'Hibou', icon: '🦉', parts: [
    e(0, 5, 0, 4, 5, 3.5, 'brown'), e(0, 4.6, 1.6, 2.8, 3.6, 2.2, 'tan'), e(0, 10.4, 0, 3.8, 3.1, 3.3, 'brown'),
    ...sym((s) => e(s * 1.6, 10.8, 2.5, 1.35, 1.35, 1, 'white')), ...sym((s) => e(s * 1.6, 10.8, 3.3, 0.6, 0.6, 0.5, 'black')),
    co(0, 9.4, 3.2, 0.7, 0.9, 0.7, 'orange'), ...sym((s) => co(s * 2.5, 13.6, 0, 1, 1.2, 1, 'brown')),
    ...sym((s) => e(s * 3.7, 5.5, -0.4, 1.2, 3.8, 2.6, 'dred')), ...sym((s) => b(s * 1.4, 0.6, 1.8, 0.9, 0.6, 0.9, 'orange')),
  ] },
  { id: 'penguin', name: 'Pingouin', icon: '🐧', parts: [
    e(0, 6, 0, 3.6, 6, 3.2, 'black'), e(0, 5.5, 1.4, 2.6, 4.8, 2.2, 'white'), e(0, 12, 0, 2.8, 2.6, 2.6, 'black'), e(0, 11.8, 1.2, 2, 1.8, 1.6, 'white'),
    ...sym((s) => e(s * 0.9, 12.4, 2.4, 0.45, 0.45, 0.45, 'black')), co(0, 11.5, 3.1, 0.7, 1, 0.6, 'orange', { axis: 'z' }),
    ...sym((s) => b(s * 1.3, 0.5, 1.6, 1, 0.5, 1.2, 'orange')), ...sym((s) => e(s * 3.4, 6.5, 0, 0.9, 3.8, 2, 'black', { yaw: s * 8 })),
  ] },
  { id: 'snowman', name: 'Bonhomme de neige', icon: '⛄', parts: [
    e(0, 4, 0, 4.2, 4, 4.2, 'white'), e(0, 10, 0, 3.1, 3, 3.1, 'white'), e(0, 14.8, 0, 2.3, 2.2, 2.3, 'white'),
    cy(0, 16.6, 0, 2.7, 0.35, 2.7, 'black'), cy(0, 17.8, 0, 1.8, 1.2, 1.8, 'black'), cy(0, 17, 0, 1.85, 0.3, 1.85, 'red'),
    co(0, 14.6, 2.6, 0.55, 1.5, 0.55, 'orange', { axis: 'z' }), ...sym((s) => e(s * 0.9, 15.4, 2, 0.4, 0.4, 0.4, 'black')),
    { shape: 'torus', x: 0, y: 12.6, z: 0, sx: 2.6, sy: 0.65, sz: 2.6, color: 'red' }, b(1.4, 10.5, 2.7, 0.6, 2, 0.5, 'red'),
    e(0, 10.6, 3, 0.45, 0.45, 0.45, 'black'), e(0, 9, 3.05, 0.45, 0.45, 0.45, 'black'), e(0, 5, 4.1, 0.5, 0.5, 0.5, 'black'),
  ] },
  { id: 'rocket3d', name: 'Fusée spatiale', icon: '🚀', parts: [
    cy(0, 1, 0, 2, 1, 2, 'dgray'), cy(0, 8.5, 0, 3, 6.5, 3, 'white'), cy(0, 6, 0, 3.05, 0.6, 3.05, 'red'), cy(0, 12.5, 0, 3.05, 0.4, 3.05, 'red'),
    co(0, 17.5, 0, 3, 2.6, 3, 'red'), cy(0, 10.5, 2.7, 1.3, 0.5, 1.3, 'azure', { axis: 'z' }),
    ...sym((s) => b(s * 3.6, 4, 0, 1.3, 3, 0.5, 'red')), ...sym((s) => b(0, 4, s * 3.6, 0.5, 3, 1.3, 'red')),
  ] },
  { id: 'castle3d', name: 'Château fort', icon: '🏰', mult: [0.55, 0.75, 1, 1.3], base: true, baseColors: ['green', 'dgreen', 'lime'], parts: castle },
  { id: 'car3d', name: 'Voiture de sport', icon: '🏎️', hollow: false, mult: [0.8, 1, 1.4, 1.8], parts: [
    b(0, 2.3, 0, 3.4, 1.1, 7, 'red'), e(0, 3.6, -0.6, 2.9, 1.7, 3.6, 'trans'), b(0, 2.9, 4.8, 3.4, 0.5, 2.2, 'red'), b(0, 2.9, -5.2, 3.4, 0.6, 1.8, 'red'),
    ...[4.6, -4.6].flatMap((z) => sym((s) => cy(s * 3.5, 1.6, z, 0.8, 1.6, 1.6, 'black', { axis: 'x' }))),
    ...[4.6, -4.6].flatMap((z) => sym((s) => cy(s * 3.95, 1.6, z, 0.4, 0.7, 0.7, 'lgray', { axis: 'x' }))),
    b(0, 4.3, -6.5, 3.4, 0.35, 0.8, 'black'), ...sym((s) => b(s * 2.6, 2.7, 7, 0.7, 0.4, 0.3, 'yellow')),
  ] },
  { id: 'turtle', name: 'Tortue', icon: '🐢', parts: [
    e(0, 2.2, 0, 5, 3.6, 6, 'green'), ...[[0, 2], [2.4, -1.4], [-2.4, -1.4], [0, -3.6]].map(([x, z]) => e(x, 4.8, z, 1.5, 0.9, 1.5, 'dgreen')),
    e(0, 2.4, 7, 1.8, 1.6, 2, 'lime'), ...sym((s) => e(s * 0.8, 3, 8.6, 0.4, 0.4, 0.4, 'black')),
    ...[[4, 3.6], [4, -3.6]].flatMap(([x, z]) => sym((s) => cy(s * x, 0.9, z, 1.3, 0.9, 1.3, 'lime'))), co(0, 1.4, -6.5, 0.8, 1.4, 0.8, 'lime', { axis: 'z', yaw: 180 }),
  ] },
  { id: 'tree3d', name: 'Grand arbre', icon: '🌳', parts: [
    cy(0, 4, 0, 1.5, 4, 1.5, 'brown'), e(0, 10.5, 0, 5.5, 4.5, 5.5, 'green'), e(3, 8.5, 2, 3, 3, 3, 'dgreen'), e(-3, 8.5, -1.5, 3, 3, 3, 'dgreen'),
    ...[[2, 12, 4.6], [-4, 10, 3.2], [4.6, 10.5, -2], [-1, 14.4, 1.8]].map(([x, y, z]) => e(x, y, z, 0.6, 0.6, 0.6, 'red')),
  ] },
  { id: 'lighthouse', name: 'Phare', icon: '🗼', parts: [
    cy(0, 1, 0, 5, 1, 5, 'dgray'), cy(0, 8.5, 0, 2.6, 7, 2.6, 'white'), ...[4.5, 8.5, 12.5].map((y) => cy(0, y, 0, 2.65, 0.7, 2.65, 'red')),
    cy(0, 15.8, 0, 3.3, 0.3, 3.3, 'black'), cy(0, 17.4, 0, 2, 1.4, 2, 'yellow'), co(0, 20, 0, 2.6, 1.4, 2.6, 'red'),
  ] },
  { id: 'house3d', name: 'Maison de ville', icon: '🏡', hollow: true, base: true, parts: [
    b(0, 4, 0, 6, 4, 5, 'white'), { shape: 'wedge', x: 0, y: 10.4, z: 0, sx: 6.6, sy: 2.4, sz: 6, color: 'red' }, b(4, 11, -2, 0.8, 2.2, 0.8, 'dgray'),
    b(0, 2, 4.8, 1, 2, 0.3, 'brown'), ...sym((s) => b(s * 3.4, 4.6, 4.8, 1, 1, 0.3, 'azure')), ...sym((s) => b(s * 5.8, 4.6, 0, 0.3, 1, 1.4, 'azure')),
    b(0, 7.1, 4.8, 0.9, 0.8, 0.3, 'azure'),
  ] },
  { id: 'donut', name: 'Donut géant', icon: '🍩', hollow: false, parts: [
    { shape: 'torus', x: 0, y: 2, z: 0, sx: 5, sy: 2, sz: 5, color: 'tan' }, { shape: 'torus', x: 0, y: 2.8, z: 0, sx: 5, sy: 1.6, sz: 5, color: 'pink' },
    { shape: 'torus', x: 0, y: 2, z: 0, sx: 5, sy: 2.05, sz: 5, color: 'tan', op: 'add' }, b(0, 0.6, 0, 8, 0.6, 8, null, { op: 'sub' }),
    ...[[3, 4.2, 3], [-3.6, 4.2, 1], [0.5, 4.2, -4.4], [4.4, 4.1, -1], [-2, 4.2, -3.6]].map(([x, y, z], i) => e(x, y, z, 0.5, 0.5, 0.5, ['yellow', 'azure', 'white', 'lime', 'red'][i])),
  ] },
  { id: 'strawberry', name: 'Fraise', icon: '🍓', parts: [
    e(0, 5, 0, 4, 5, 4, 'red'), co(0, 10, 0, 3.4, 1.2, 3.4, 'green'), cy(0, 11.6, 0, 0.6, 1, 0.6, 'green'),
    ...[[2, 6, 3.3], [-2, 4, 3.4], [0, 2.5, 3.2], [3.6, 4, 0.5], [-3.6, 6, 0], [1, 8, 3], [-1, 6.5, -3.6], [2.5, 3, -2.8]].map(([x, y, z]) => e(x, y, z, 0.45, 0.45, 0.45, 'yellow')),
  ] },
];

// ---------- modèles tout faits : véhicules et engins (inspirés des grandes gammes du commerce) ----------
const wheel = (x, z, r, hw = 0.8) => [cy(x, r, z, hw, r, r, 'black', { axis: 'x', wh: { x, z, r, tire: true } }), cy(x + Math.sign(x) * 0.15, r, z, hw, r * 0.45, r * 0.45, 'lgray', { axis: 'x', wh: { x, z, r } })];
const axle = (zs, x, r, hw) => zs.flatMap((z) => [...wheel(x, z, r, hw), ...wheel(-x, z, r, hw)]);
const K = (o) => ({ cat: 'Véhicules et engins', kit: true, base: false, mult: [0.8, 1.1, 1.5, 2, 2.7, 3.5], ...o });

export const KITS = [
  K({ id: 'f1', name: 'Formule 1', icon: '🏎️', parts: [
    b(0, 1.5, 0, 1.6, 0.8, 8, 'red'), b(0, 1.5, -1.5, 2.8, 0.9, 3.5, 'red'), b(0, 1.2, 9, 1, 0.6, 1.6, 'red'),
    b(0, 0.6, 10.4, 4.3, 0.35, 0.9, 'black'), b(0, 4.1, -8.6, 4, 0.45, 1, 'red'), b(0, 2.9, -8.2, 0.6, 1.2, 0.6, 'black'),
    b(0, 2.5, -3.5, 1.3, 1.1, 3, 'red'), b(0, 2.5, 1.8, 1.2, 0.7, 2, 'black'), e(0, 3, 1.4, 0.8, 0.8, 0.8, 'yellow'),
    b(0, 2.2, 5, 0.5, 0.4, 3.5, 'white'), ...axle([7], 3.7, 1.3, 0.8), ...axle([-6], 3.8, 1.5, 1),
  ] }),
  K({ id: 'supercar', name: 'Supercar', icon: '🚘', parts: [
    b(0, 1.7, 0, 3, 0.9, 7, 'orange'), e(0, 2.7, -0.8, 2.6, 1.4, 3.4, 'black'), b(0, 2.5, 4.4, 2.6, 0.5, 2.4, 'orange'),
    b(0, 0.8, 7, 3, 0.35, 0.7, 'black'), b(0, 3.3, -6.6, 3, 0.4, 0.8, 'black'), ...[1, -1].flatMap((s) => [b(s * 2.2, 1.9, 6.8, 0.6, 0.4, 0.5, 'white'), b(s * 2.2, 1.9, -6.8, 0.7, 0.4, 0.5, 'transred')]),
    ...axle([4.5, -4.5], 3.1, 1.4, 0.8),
  ] }),
  K({ id: 'police', name: 'Voiture de police', icon: '🚓', parts: [
    b(0, 1.9, 0, 3.2, 1, 7, 'white'), b(0, 1.2, 0, 3.25, 0.45, 7.05, 'black'), b(0, 2.2, 0, 3.3, 0.4, 2.6, 'dblue'),
    b(0, 3.9, -0.6, 3, 1.2, 3.6, 'white'), b(0, 3.7, -0.6, 3.1, 0.55, 3.7, 'trans'),
    b(-0.8, 5.4, -0.6, 0.8, 0.45, 0.6, 'blue'), b(0.8, 5.4, -0.6, 0.8, 0.45, 0.6, 'red'),
    ...[1, -1].map((s) => b(s * 2, 2, 6.8, 0.7, 0.4, 0.5, 'yellow')), ...axle([4.5, -4.5], 3.2, 1.4, 0.8),
  ] }),
  K({ id: 'firetruck', name: 'Camion de pompiers', icon: '🚒', parts: [
    b(0, 3.2, 8, 3.3, 2.6, 3, 'red'), b(0, 4.4, 10.7, 2.8, 0.8, 0.5, 'trans'), b(0, 2.8, -3, 3.3, 2.2, 8, 'red'), b(0, 2.6, -3, 3.4, 1.1, 6.5, 'lgray'),
    b(0, 5.6, -2, 1.2, 0.45, 10, 'lgray'), cy(0, 5.2, -8, 1.6, 0.45, 1.6, 'dgray'), b(0, 6.2, 8, 2, 0.45, 0.6, 'blue'),
    ...axle([8, -2, -7], 3.3, 1.6, 0.9),
  ] }),
  K({ id: 'bus', name: 'Bus de ville', icon: '🚌', parts: [
    b(0, 4, 0, 3.2, 2.8, 11, 'azure'), b(0, 2.1, 0, 3.25, 0.9, 11.05, 'white'), b(0, 4.8, 0, 3.3, 1, 10, 'trans'),
    b(0, 4.4, 10.8, 2.8, 1.6, 0.5, 'trans'), b(0, 7.2, -3, 2, 0.5, 3, 'lgray'), ...axle([7, -7], 3.1, 1.5, 0.8),
  ] }),
  K({ id: 'tractor', name: 'Tracteur', icon: '🚜', parts: [
    b(0, 3, 4, 1.8, 1.4, 4, 'green'), b(0, 3, 8, 1.6, 1.2, 0.5, 'dgray'), b(0, 4.5, -2, 2.6, 3, 2.6, 'green'),
    b(0, 5.3, -2, 2.7, 1.3, 2.7, 'trans'), b(0, 7.8, -2, 3, 0.45, 3, 'white'), cy(1.2, 6, 3, 0.35, 1.6, 0.35, 'black'),
    ...[1, -1].map((s) => b(s * 3.5, 5.8, -2, 1.1, 0.4, 3.2, 'green')),
    ...axle([-2], 3.5, 3, 1), ...axle([5.5], 2.7, 1.7, 0.7),
  ] }),
  K({ id: 'harvester', name: 'Moissonneuse-batteuse', icon: '🌾', parts: [
    b(0, 4.5, -1, 3.4, 3.2, 6, 'green'), b(0, 8.4, -2.5, 3, 1.2, 3.4, 'green'), b(0, 8.6, 3.6, 2, 1.8, 2, 'trans'), b(0, 10.7, 3.6, 2.3, 0.45, 2.3, 'white'),
    b(0, 1.8, 8.6, 6.5, 1, 1.5, 'yellow'), cy(0, 3.4, 8.8, 6, 1, 1, 'red', { axis: 'x' }), b(-4, 9, -3, 2.5, 0.5, 0.5, 'green'),
    ...axle([2.5], 3.7, 2.2, 0.9), ...axle([-5.5], 3.2, 1.4, 0.7),
  ] }),
  K({ id: 'excavator', name: 'Pelleteuse', icon: '🏗️', parts: [
    ...[1, -1].map((s) => b(s * 2.6, 1.1, 0, 1.1, 1.1, 5, 'black')), cy(0, 2.6, 0, 3, 0.45, 3, 'dgray'),
    b(0, 4, -1, 3, 1.6, 3, 'yellow'), b(0, 4, -4, 3, 1.4, 1, 'dgray'), b(-1.5, 5.8, 1.6, 1.4, 1.8, 1.4, 'yellow'), b(-1.5, 6.2, 1.6, 1.45, 0.9, 1.45, 'trans'),
    b(1.2, 6, 3.5, 0.7, 0.9, 1.5, 'yellow'), b(1.2, 7.6, 5.4, 0.7, 0.9, 1.5, 'yellow'), b(1.2, 8.3, 7.4, 0.7, 0.8, 1.2, 'yellow'),
    b(1.2, 6, 9, 0.6, 2.5, 0.7, 'yellow'), b(1.2, 2.8, 9.6, 1.4, 1, 1.2, 'dgray'),
  ] }),
  K({ id: 'bulldozer', name: 'Bulldozer', icon: '🚧', parts: [
    ...[1, -1].map((s) => b(s * 2.6, 1.2, 0, 1, 1.2, 4.5, 'black')), b(0, 3.4, -0.5, 2.4, 1.4, 4, 'yellow'),
    b(0, 6, -2, 2, 1.6, 2, 'yellow'), b(0, 6.3, -2, 2.05, 0.8, 2.05, 'trans'), b(0, 2, 5.6, 4.2, 1.8, 0.6, 'dgray'),
    ...[1, -1].map((s) => b(s * 2.4, 2, 4, 0.45, 0.5, 1.8, 'yellow')), cy(1.2, 5.8, 2, 0.35, 1.2, 0.35, 'black'),
  ] }),
  K({ id: 'dumper', name: 'Camion-benne', icon: '🚛', parts: [
    b(0, 1.8, 0, 2.8, 0.45, 9, 'dgray'), b(0, 4, 7, 3, 2, 2, 'orange'), b(0, 4.8, 8.9, 2.6, 0.8, 0.5, 'trans'),
    b(0, 4.3, -2, 3.3, 2, 6, 'yellow'), b(0, 5.2, -2, 2.6, 1.6, 5.3, null, { op: 'sub' }), ...axle([7.5, -3, -6.3], 3, 1.6, 0.9),
  ] }),
  K({ id: 'crane', name: 'Grue mobile', icon: '🏗️', parts: [
    b(0, 2.2, 0, 3, 0.8, 10, 'yellow'), b(0, 3.8, 8.5, 3, 1.6, 1.6, 'yellow'), b(0, 4.1, 9.7, 2.6, 0.7, 0.5, 'trans'), b(0, 4, -2, 2.4, 1.2, 2.4, 'dgray'),
    ...Array.from({ length: 7 }, (_, i) => b(0, 5.5 + i * 1.3, -1 + i * 1.4, 0.7, 0.8, 0.9, 'yellow')),
    b(0, 9.4, 9.4, 0.25, 4.2, 0.25, 'black'), b(0, 4.8, 9.4, 0.6, 0.6, 0.6, 'dgray'), b(0, 1, -4, 4.5, 0.4, 0.5, 'black'),
    ...axle([7, 3, -3, -7], 3.1, 1.4, 0.8),
  ] }),
  K({ id: 'helico', name: 'Hélicoptère', icon: '🚁', parts: [
    e(0, 4, 1, 2.6, 2.4, 4, 'red'), e(0, 4.6, 3.2, 2.2, 1.6, 2, 'trans'), b(0, 4.6, -6, 0.6, 0.6, 4.5, 'red'), b(0, 6, -10, 0.35, 1.6, 1, 'red'),
    cy(0.7, 6, -10, 0.3, 1.3, 1.3, 'black', { axis: 'x' }), cy(0, 6.8, 0.5, 0.45, 0.7, 0.45, 'dgray'),
    b(0, 7.8, 0.5, 8, 0.45, 0.5, 'black'), b(0, 7.8, 0.5, 0.5, 0.45, 8, 'black'), ...[1, -1].map((s) => b(s * 1.8, 0.5, 1, 0.35, 0.4, 4.5, 'dgray')),
    ...[1, -1].flatMap((s) => [b(s * 1.8, 1.3, 3, 0.3, 0.6, 0.3, 'dgray'), b(s * 1.8, 1.3, -1, 0.3, 0.6, 0.3, 'dgray')]),
  ] }),
];

// ---------- encore plus de modèles, rangés par gamme ----------
const CATS_KIT = { f1: 'Course', supercar: 'Course', police: 'Ville', firetruck: 'Ville', bus: 'Ville', helico: 'Mer et air', tractor: 'Chantier et ferme', harvester: 'Chantier et ferme', excavator: 'Chantier et ferme', bulldozer: 'Chantier et ferme', dumper: 'Chantier et ferme', crane: 'Chantier et ferme' };
for (const k of KITS) k.cat = CATS_KIT[k.id] || k.cat;
const G = (cat, list) => list.map((o) => { const k = K({ ...o, cat }); if (k.mult.length < 6) { const m = k.mult, r = m[m.length - 1] / m[m.length - 2]; while (m.length < 6) m.push(+(m[m.length - 1] * Math.max(1.25, r)).toFixed(2)); } return k; });
const sd = (f) => [f(1), f(-1)];
const glass = (y, z, w, h) => b(0, y, z, w, h, 0.5, 'trans');

KITS.push(
  ...G('Ville', [
    { id: 'ambulance', name: 'Ambulance', icon: '🚑', parts: [b(0, 3.2, -1, 3, 2.2, 6, 'white'), b(0, 2.6, 6, 3, 1.6, 1.8, 'white'), glass(3.4, 7.4, 2.6, 0.6), b(0, 2.4, -1, 3.05, 0.4, 6.05, 'red'), b(0, 5.7, 4, 1.6, 0.45, 0.6, 'blue'), b(0, 3.6, -7, 2, 1, 0.5, 'trans'), ...axle([5, -4], 3.1, 1.3, 0.8)] },
    { id: 'garbage', name: 'Camion poubelle', icon: '🗑️', parts: [b(0, 1.5, 0, 2.6, 0.45, 9, 'dgray'), b(0, 3, 7, 3, 2, 2, 'green'), glass(3.8, 8.9, 2.6, 0.7), b(0, 4, -2, 3.2, 2.8, 6, 'dgreen'), b(0, 4, -8.4, 3, 2.6, 0.6, 'lgray'), b(0, 5.6, 7, 1.2, 0.4, 0.5, 'orange'), ...axle([7, -3, -6.3], 3.1, 1.5, 0.8)] },
    { id: 'towtruck', name: 'Dépanneuse', icon: '🛻', parts: [b(0, 3, 4, 3, 2, 2, 'yellow'), glass(3.8, 6, 2.6, 0.7), b(0, 1.9, -4, 3, 0.5, 5, 'dgray'), b(0, 3.6, -8, 0.6, 1.6, 0.6, 'dgray'), b(0, 5, -6.5, 0.4, 0.4, 2, 'dgray'), b(0, 5.4, 4, 1.4, 0.4, 0.6, 'orange'), ...axle([4.5, -5], 3.1, 1.4, 0.8)] },
    { id: 'icecream', name: 'Camion de glaces', icon: '🍦', parts: [b(0, 3.4, -1, 3, 2.4, 5.5, 'pink'), b(0, 2.6, 5.5, 3, 1.6, 1.5, 'white'), glass(3.4, 6.9, 2.6, 0.6), b(3, 3.8, -1, 0.5, 1, 3, 'trans'), b(3.5, 5.2, -1, 0.8, 0.35, 4, 'azure'), cy(0, 6.6, -1, 0.9, 0.9, 0.9, 'tan'), e(0, 8.2, -1, 1.5, 1.2, 1.5, 'white'), e(0, 9.4, -1, 0.5, 0.5, 0.5, 'red'), ...axle([4.5, -4.5], 3.1, 1.3, 0.8)] },
    { id: 'camper', name: 'Camping-car', icon: '🚐', parts: [b(0, 3.6, -1.5, 3, 2.6, 6.5, 'white'), b(0, 2.6, 6, 3, 1.6, 1.8, 'white'), b(0, 5.6, 5, 3, 0.9, 2, 'white'), glass(3.4, 7.5, 2.6, 0.6), b(0, 2.4, -1, 3.05, 0.45, 8, 'tan'), b(3, 4.4, -2, 0.5, 0.8, 2, 'trans'), b(-3, 4.4, -2, 0.5, 0.8, 2, 'trans'), b(0, 6.6, -3, 1.5, 0.4, 1.5, 'lgray'), ...axle([5, -5], 3.1, 1.4, 0.8)] },
    { id: 'schoolbus', name: 'Bus scolaire', icon: '🚌', parts: [b(0, 4, -1, 3.2, 2.8, 9.5, 'yellow'), b(0, 2.8, 9.5, 3, 1.6, 1.5, 'yellow'), b(0, 4.8, -1, 3.3, 0.9, 9, 'trans'), b(0, 3.2, 0, 3.3, 0.3, 11, 'black'), glass(4.8, 8.6, 2.8, 1), b(0, 2.2, 11, 3, 0.4, 0.5, 'black'), ...axle([7.5, -7], 3.2, 1.5, 0.8)] },
    { id: 'tram', name: 'Tramway', icon: '🚋', parts: [b(0, 3.6, 0, 2.8, 2.6, 13, 'white'), b(0, 4.4, 0, 2.9, 1, 12.5, 'trans'), b(0, 2, 0, 2.85, 0.5, 13.05, 'red'), e(0, 3.6, 13, 2.8, 2.6, 1.5, 'white'), e(0, 4.4, 13.4, 2.4, 1, 1.2, 'trans'), b(0, 6.8, 0, 0.3, 0.8, 1.5, 'dgray'), b(0, 7.6, 0, 1.5, 0.3, 0.3, 'dgray'), ...axle([9, -9], 2.4, 0.9, 0.4)] },
    { id: 'monstertruck', name: 'Monster truck', icon: '🚙', parts: [b(0, 3.8, 0, 1.5, 0.6, 4.5, 'dgray'), b(0, 5.2, 0, 2.8, 1.4, 5, 'blue'), b(0, 7.2, -0.5, 2.4, 1, 2.5, 'trans'), b(0, 8.4, -0.5, 2.5, 0.35, 2.6, 'blue'), b(0, 5.6, 5, 2.4, 0.5, 0.5, 'lime'), ...axle([3.8, -3.8], 3.6, 2.8, 1.2)] },
    { id: 'jeep', name: '4×4 tout-terrain', icon: '🚙', parts: [b(0, 3, 0, 3, 1.4, 6, 'dgreen'), b(0, 5.2, -1, 2.8, 1, 3.5, 'dgreen'), b(0, 5.2, -1, 2.9, 0.6, 3.6, 'trans'), cy(0, 3.6, -6.3, 1.3, 1.3, 0.4, 'black', { axis: 'z' }), b(0, 1.9, 6.2, 3, 0.45, 0.45, 'black'), b(0, 6.4, -1, 2.4, 0.3, 2.8, 'black'), ...sd((s) => b(s * 2, 3.2, 6, 0.6, 0.4, 0.4, 'yellow')), ...axle([4, -4], 3.1, 1.6, 0.8)] },
    { id: 'moto', name: 'Moto', icon: '🏍️', mult: [1.3, 1.7, 2.2, 2.8], parts: [b(0, 2.6, 0, 0.6, 0.6, 3, 'red'), e(0, 3.5, 1, 0.9, 0.7, 1.4, 'red'), b(0, 3.5, -1.4, 0.7, 0.35, 1.4, 'black'), b(0, 4.4, 2.6, 1.6, 0.3, 0.3, 'dgray'), b(0, 3, 3.2, 0.3, 1.4, 0.3, 'lgray'), b(0.6, 1.8, -1.5, 0.3, 0.3, 1.6, 'lgray'), cy(0, 1.4, 3.6, 0.5, 1.4, 1.4, 'black', { axis: 'x' }), cy(0, 1.4, -3, 0.5, 1.4, 1.4, 'black', { axis: 'x' }), cy(0, 1.4, 3.6, 0.55, 0.6, 0.6, 'lgray', { axis: 'x' }), cy(0, 1.4, -3, 0.55, 0.6, 0.6, 'lgray', { axis: 'x' })] },
  ]),
  ...G('Course', [
    { id: 'rally', name: 'Voiture de rallye', icon: '🏁', parts: [b(0, 2.4, 0, 3, 1, 6, 'azure'), b(0, 4.4, -0.5, 2.7, 1, 3, 'azure'), b(0, 4.4, -0.5, 2.8, 0.55, 3.1, 'trans'), b(0, 3.2, 3, 0.8, 0.4, 3, 'white'), b(0, 5.6, 1.2, 1.8, 0.35, 0.4, 'yellow'), b(0, 5.4, -3.6, 2.8, 0.35, 0.6, 'azure'), ...axle([4, -4], 3.1, 1.5, 0.8)] },
    { id: 'lemans', name: "Prototype d'endurance", icon: '🏎️', parts: [b(0, 1.7, 0, 3.2, 0.8, 8, 'white'), e(0, 2.6, 0.5, 1.4, 1.1, 2.4, 'black'), b(0, 3, -4, 0.3, 1.4, 3, 'blue'), b(0, 3.6, -7.5, 3.2, 0.35, 0.8, 'blue'), b(0, 2.4, 3.5, 3.25, 0.4, 2, 'blue'), b(0, 0.8, 8, 3.2, 0.3, 0.5, 'black'), ...axle([5.2, -5], 3.3, 1.3, 0.8)] },
    { id: 'dragster', name: 'Dragster', icon: '🔥', parts: [b(0, 1.5, 2, 0.8, 0.45, 8, 'red'), b(0, 1.3, 10, 0.6, 0.35, 1.2, 'red'), b(0, 3.2, -2.5, 1.2, 1.2, 1.4, 'dgray'), b(0, 4.8, -2.5, 0.7, 0.5, 0.7, 'lgray'), b(0, 5.6, -6.5, 3, 0.35, 1, 'red'), ...sd((s) => b(s * 1.5, 4, -6, 0.3, 1.6, 0.3, 'dgray')), e(0, 3, -4.5, 0.8, 0.8, 0.8, 'white'), ...axle([-5], 2.8, 2.4, 1.2), ...axle([9], 1.6, 0.8, 0.4)] },
    { id: 'kart', name: 'Kart', icon: '🏁', mult: [1.4, 2, 2.6, 3.2], parts: [b(0, 1, 0, 1.8, 0.3, 3, 'dgray'), b(0, 1.6, 0.6, 1.4, 0.5, 2.2, 'lime'), b(0, 2.2, -1, 0.8, 0.8, 0.8, 'black'), e(0, 3.6, -0.9, 0.7, 0.7, 0.7, 'red'), b(0, 2.6, 1.2, 0.6, 0.3, 0.3, 'dgray'), ...axle([2.2, -2], 2, 0.8, 0.5)] },
  ]),
  ...G('Chantier et ferme', [
    { id: 'loader', name: 'Chargeuse', icon: '🚜', parts: [b(0, 3.6, -1.5, 2.6, 1.6, 4, 'yellow'), b(0, 6.4, -1, 2, 1.4, 1.8, 'trans'), b(0, 8, -1, 2.3, 0.35, 2.2, 'yellow'), ...sd((s) => b(s * 1.6, 4, 4, 0.4, 0.5, 2.5, 'yellow')), b(0, 2.6, 6.8, 3.6, 1.4, 1, 'dgray'), ...axle([2.5, -4], 3.4, 1.9, 0.9)] },
    { id: 'roller', name: 'Rouleau compresseur', icon: '🛞', parts: [cy(0, 1.8, 4, 2.8, 1.8, 1.8, 'lgray', { axis: 'x' }), b(0, 3.4, 4, 3, 0.4, 2, 'yellow'), b(0, 3.6, -1.5, 2.4, 1.6, 3, 'yellow'), b(0, 6.4, -1.5, 1.8, 1.2, 1.6, 'trans'), b(0, 7.8, -1.5, 2.2, 0.35, 2, 'yellow'), ...axle([-2.5], 2.8, 1.6, 0.6)] },
    { id: 'mixer', name: 'Bétonnière', icon: '🚛', parts: [b(0, 1.6, 0, 2.6, 0.45, 9, 'dgray'), b(0, 3.2, 7, 3, 2, 2, 'white'), glass(4, 8.9, 2.6, 0.7), e(0, 5, -2, 2.4, 2.4, 4.2, 'orange'), b(0, 5, -2, 2.45, 0.5, 4.25, 'white'), cy(0, 6.4, -6.3, 0.7, 0.7, 0.6, 'dgray', { axis: 'z' }), ...axle([7, -3, -6.3], 3.1, 1.5, 0.8)] },
    { id: 'forklift', name: 'Chariot élévateur', icon: '📦', mult: [1, 1.4, 1.9, 2.4], parts: [b(0, 2.6, -0.5, 1.8, 1.2, 2.6, 'orange'), b(0, 1.8, -3, 1.8, 1, 0.6, 'dgray'), ...sd((s) => b(s * 1.6, 5.2, 0.5, 0.2, 1.6, 0.2, 'black')), b(0, 6.8, -0.5, 1.8, 0.2, 1.4, 'black'), b(0, 4, 2.6, 1.6, 4, 0.3, 'dgray'), ...sd((s) => b(s * 0.8, 0.6, 4, 0.3, 0.25, 1.4, 'dgray')), b(0, 1.6, 4.4, 1.4, 0.8, 1, 'brown'), ...axle([1.4, -2], 1.9, 1, 0.5)] },
    { id: 'towercrane', name: 'Grue à tour', icon: '🏗️', mult: [0.5, 0.7, 0.9, 1.2], parts: [b(0, 1, 0, 3, 1, 3, 'lgray'), b(0, 13, 0, 1, 12, 1, 'yellow'), b(4, 25.3, 0, 11, 0.6, 0.7, 'yellow'), b(-6, 25.3, 0, 4, 0.6, 0.7, 'yellow'), b(-8.5, 24, 0, 1.5, 1.2, 1.2, 'lgray'), b(1.5, 24, 0, 1.2, 1, 1.2, 'trans'), b(0, 27.5, 0, 0.4, 1.6, 0.4, 'yellow'), b(12, 20, 0, 0.2, 4.8, 0.2, 'black'), b(12, 14.7, 0, 0.8, 0.5, 0.8, 'red')] },
    { id: 'farm', name: 'Grange', icon: '🐄', base: true, baseColors: ['green', 'lime', 'tan'], mult: [0.7, 1, 1.3, 1.6], parts: [b(0, 4, 0, 5, 4, 6, 'red'), { shape: 'wedge', x: 0, y: 10, z: 0, sx: 5.6, sy: 2, sz: 6.6, color: 'dgray', axis: 'z' }, b(0, 3, 5.9, 2.4, 3, 0.4, 'white'), b(0, 3, 6.1, 2, 2.6, 0.4, 'brown'), b(0, 7, 5.9, 1, 0.8, 0.4, 'white'), cy(-8, 6, 0, 2, 6, 2, 'lgray'), co(-8, 13, 0, 2.2, 1, 2.2, 'dgray')] },
  ]),
  ...G('Bâtiments', [
    { id: 'modernhouse', name: 'Maison moderne', icon: '🏡', base: true, mult: [0.6, 0.85, 1.1, 1.4], parts: [b(0, 3, 0, 6, 3, 4.5, 'white'), b(2, 8, -1, 3.5, 2, 3.5, 'dgray'), b(-2, 3, 4.4, 2.5, 1.8, 0.4, 'trans'), b(2.5, 2.2, 4.4, 1, 2.2, 0.4, 'brown'), b(2, 8, 2.4, 3, 1.2, 0.4, 'trans'), b(0, 6.3, 0, 6.3, 0.3, 4.8, 'lgray'), b(-4.5, 6.8, 2, 1.2, 0.4, 1.2, 'green')] },
    { id: 'cafe', name: 'Café', icon: '☕', base: true, baseColors: ['lgray', 'tan', 'dgray'], mult: [0.6, 0.85, 1.1, 1.4], parts: [b(0, 4, 0, 5, 4, 4, 'tan'), b(0, 2.6, 3.9, 3.8, 1.6, 0.4, 'trans'), b(3.5, 2.2, 3.9, 0.8, 2.2, 0.4, 'brown'), b(0, 4.9, 4.6, 5, 0.35, 1, 'red'), b(0, 6.8, 4.1, 2.5, 0.7, 0.3, 'yellow'), b(0, 8.4, 0, 5.4, 0.45, 4.4, 'brown'), b(-2, 6.4, 3.9, 1.2, 1, 0.4, 'trans'), b(2, 6.4, 3.9, 1.2, 1, 0.4, 'trans')] },
    { id: 'firestation', name: 'Caserne de pompiers', icon: '🚒', base: true, baseColors: ['dgray', 'lgray'], mult: [0.5, 0.7, 0.9, 1.2], parts: [b(0, 5, 0, 7, 5, 5, 'red'), b(-3, 3, 4.9, 2.4, 3, 0.4, 'lgray'), b(3, 3, 4.9, 2.4, 3, 0.4, 'lgray'), b(-5.5, 9, -2.5, 1.6, 9, 1.6, 'red'), b(0, 10.3, 0, 7.3, 0.4, 5.3, 'dgray'), b(0, 8, 5, 4, 0.8, 0.4, 'white'), b(-5.5, 18.4, -2.5, 1.8, 0.5, 1.8, 'dgray')] },
    { id: 'policestation', name: 'Commissariat', icon: '🚔', base: true, baseColors: ['dgray', 'lgray'], mult: [0.5, 0.7, 0.9, 1.2], parts: [b(0, 4.5, 0, 7, 4.5, 5, 'white'), b(0, 6, 0, 7.05, 0.5, 5.05, 'blue'), b(0, 2, 4.9, 1.4, 2, 0.4, 'trans'), ...sd((s) => b(s * 4.2, 3, 4.9, 1.6, 1.2, 0.4, 'trans')), ...sd((s) => b(s * 4.2, 7.6, 4.9, 1.6, 0.8, 0.4, 'trans')), b(0, 9.3, 0, 7.3, 0.4, 5.3, 'dgray'), b(5, 11.5, -3, 0.25, 2, 0.25, 'lgray'), b(0, 1, 6, 2.5, 0.4, 1, 'lgray')] },
    { id: 'skyscraper', name: 'Gratte-ciel', icon: '🏙️', base: true, baseColors: ['dgray', 'lgray'], mult: [0.45, 0.6, 0.8, 1], parts: [b(0, 16, 0, 4, 16, 4, 'azure'), ...Array.from({ length: 10 }, (_, i) => b(0, 1.6 + i * 3.2, 0, 4.05, 0.4, 4.05, 'lgray')), b(0, 33, 0, 2.5, 1, 2.5, 'lgray'), co(0, 36, 0, 0.6, 2.5, 0.6, 'lgray'), b(0, 1.6, 4, 1.4, 1.6, 0.4, 'trans')] },
    { id: 'treehouse', name: 'Cabane dans l’arbre', icon: '🌳', base: true, parts: [cy(0, 7, 0, 1.6, 7, 1.6, 'brown'), e(0, 16, 0, 6, 4, 6, 'green'), b(0, 10.5, 1.5, 3.4, 2, 3, 'tan'), { shape: 'wedge', x: 0, y: 13.6, z: 1.5, sx: 3.8, sy: 1.4, sz: 3.6, color: 'red' }, b(0, 10.4, 4.5, 0.8, 1.2, 0.3, 'brown'), b(0, 4.5, 4.4, 0.7, 4.5, 0.3, 'brown'), e(3, 14, 4, 2.5, 2, 2.5, 'dgreen')] },
    { id: 'windmill', name: 'Moulin à vent', icon: '🌬️', base: true, mult: [0.6, 0.85, 1.1, 1.4], parts: [cy(0, 6, 0, 3, 6, 3, 'white'), co(0, 14, 0, 3.4, 2, 3.4, 'red'), b(0, 9.5, 3.6, 7, 0.6, 0.4, 'brown'), b(0, 9.5, 3.6, 0.6, 7, 0.4, 'brown'), cy(0, 9.5, 3.4, 0.8, 0.8, 0.5, 'dgray', { axis: 'z' }), b(0, 1.6, 2.8, 0.9, 1.6, 0.4, 'brown'), b(0, 6, 2.8, 0.7, 0.7, 0.4, 'azure')] },
    { id: 'eiffel', name: 'Tour Eiffel', icon: '🗼', mult: [0.5, 0.7, 0.9, 1.2], base: true, baseColors: ['tan', 'lgray', 'green'], parts: [co(0, 14, 0, 6, 14, 6, 'brown'), e(0, 0, 0, 4, 5, 8, null, { op: 'sub' }), e(0, 0, 0, 8, 5, 4, null, { op: 'sub' }), b(0, 6.5, 0, 4.6, 0.5, 4.6, 'brown'), b(0, 13.5, 0, 2.8, 0.5, 2.8, 'brown'), cy(0, 29, 0, 0.3, 1.5, 0.3, 'lgray')] },
    { id: 'clocktower', name: "Tour de l'horloge", icon: '🕰️', mult: [0.5, 0.7, 0.9, 1.2], base: true, baseColors: ['lgray', 'tan', 'green'], parts: [b(0, 10, 0, 2.5, 10, 2.5, 'tan'), b(0, 16, 0, 2.7, 1.4, 2.7, 'white'), ...sd((s) => b(0, 16, s * 2.7, 0.3, 0.9, 0.2, 'black')), co(0, 23, 0, 2.8, 3, 2.8, 'dgreen'), cy(0, 27, 0, 0.3, 1.2, 0.3, 'yellow'), b(0, 1.6, 2.5, 0.9, 1.6, 0.3, 'brown')] },
  ]),
  ...G('Espace', [
    { id: 'shuttle', name: 'Navette spatiale', icon: '🛰️', parts: [cy(0, 3, 0, 1.8, 1.8, 6, 'white', { axis: 'z' }), co(0, 3, 7.5, 1.8, 1.8, 1.6, 'white', { axis: 'z' }), b(0, 1.6, 0, 1.6, 0.45, 6, 'black'), b(0, 1.8, -3, 5.5, 0.4, 2.5, 'white'), b(0, 1.8, 0, 3.5, 0.4, 2, 'white'), b(0, 6, -5, 0.35, 2.5, 1.5, 'white'), ...sd((s) => cy(s * 0.9, 3, -6.5, 0.7, 0.7, 0.6, 'dgray', { axis: 'z' })), b(0, 4.3, 5, 1.2, 0.45, 0.8, 'black')] },
    { id: 'rover', name: 'Rover martien', icon: '🤖', parts: [b(0, 4, 0, 3, 0.8, 4, 'white'), b(0, 5.2, -1, 3.4, 0.35, 3, 'dblue'), cy(1.5, 6.6, 2, 0.3, 1.8, 0.3, 'lgray'), b(1.5, 8.6, 2, 0.8, 0.5, 0.5, 'dgray'), b(-1.5, 4, 4.6, 0.3, 0.3, 1.2, 'lgray'), ...axle([3.5, 0, -3.5], 3.6, 1.2, 0.7)] },
    { id: 'starfighter', name: 'Chasseur spatial', icon: '🚀', parts: [b(0, 3, 0, 1.2, 1, 7, 'lgray'), co(0, 3, 8.5, 1.2, 1, 1.5, 'lgray', { axis: 'z' }), e(0, 4, 2, 0.9, 0.8, 1.6, 'trans'), b(0, 3, -3, 6, 0.4, 2.5, 'lgray'), ...sd((s) => b(s * 4, 3, -3, 1.6, 0.45, 2.55, 'red')), ...sd((s) => cy(s * 2, 3, -6, 0.8, 0.8, 1.5, 'dgray', { axis: 'z' })), ...sd((s) => cy(s * 2, 3, -7.6, 0.6, 0.6, 0.3, 'transred', { axis: 'z' })), ...sd((s) => b(s * 6, 3, -1, 0.3, 0.3, 3, 'dgray'))] },
    { id: 'mecha', name: 'Robot géant', icon: '🦾', mult: [0.7, 1, 1.3, 1.6], parts: [...sd((s) => b(s * 1.8, 4, 0, 1.1, 4, 1.2, 'lgray')), ...sd((s) => b(s * 1.8, 0.6, 0.5, 1.4, 0.6, 2, 'dgray')), b(0, 10.5, 0, 3, 2.5, 2, 'blue'), b(0, 10.5, 1.9, 1.6, 1, 0.4, 'yellow'), b(0, 14, 0, 1.2, 1, 1.2, 'white'), b(0, 14.2, 1.1, 0.9, 0.3, 0.3, 'transred'), ...sd((s) => b(s * 4, 10, 0, 0.9, 3, 0.9, 'lgray')), ...sd((s) => b(s * 4, 12.6, 0, 1.4, 0.9, 1.4, 'blue')), ...sd((s) => b(s * 4, 6.6, 0, 1.1, 0.8, 1.1, 'dgray'))] },
  ]),
  ...G('Mer et air', [
    { id: 'pirate', name: 'Bateau pirate', icon: '🏴‍☠️', mult: [0.6, 0.85, 1.1, 1.4], parts: [e(0, 3, 0, 3.4, 3, 9, 'brown'), b(0, 6.6, 0, 5, 2, 12, null, { op: 'sub' }), b(0, 5.6, -6.2, 2.6, 1.4, 2, 'brown'), cy(0, 10, 2, 0.35, 6, 0.35, 'brown'), cy(0, 9, -3, 0.35, 5, 0.35, 'brown'), b(0, 10, 2, 3, 3, 0.3, 'white'), b(0, 9, -3, 2.6, 2.6, 0.3, 'white'), b(0, 16.5, 2, 0.8, 0.5, 0.2, 'black'), b(0, 4, 9.4, 0.3, 0.3, 2, 'brown')] },
    { id: 'submarine', name: 'Sous-marin', icon: '🟡', parts: [e(0, 3, 0, 2.2, 2.2, 7, 'yellow'), b(0, 5.6, 1, 1, 1.2, 2, 'yellow'), cy(0, 7.6, 1.5, 0.25, 1, 0.25, 'dgray'), b(0, 3, -7.4, 2, 0.3, 0.3, 'dgray'), b(0, 3, -7.4, 0.3, 2, 0.3, 'dgray'), b(0, 3, -6, 3, 0.3, 0.8, 'yellow'), ...sd((s) => e(s * 2, 3.2, 2, 0.4, 0.6, 0.6, 'azure')), ...sd((s) => e(s * 2, 3.2, -1, 0.4, 0.6, 0.6, 'azure'))] },
    { id: 'airliner', name: 'Avion de ligne', icon: '✈️', parts: [cy(0, 3, 0, 1.6, 1.6, 9, 'white', { axis: 'z' }), e(0, 3, 9, 1.6, 1.6, 1.6, 'white'), co(0, 3.4, -10.5, 1.4, 1.4, 1.6, 'white', { axis: 'z', yaw: 180 }), b(0, 2.6, 0, 9, 0.4, 2, 'white'), ...sd((s) => cy(s * 4, 1.8, 1, 0.6, 0.6, 1.3, 'lgray', { axis: 'z' })), b(0, 6, -9.5, 0.35, 2.6, 1.4, 'blue'), b(0, 3.6, -9.8, 3.5, 0.35, 1, 'white'), b(0, 3.6, 0, 1.65, 0.3, 7, 'azure'), b(0, 0.7, 6, 0.3, 0.7, 0.3, 'dgray'), ...sd((s) => b(s * 1.5, 0.7, -1, 0.3, 0.7, 0.3, 'dgray'))] },
    { id: 'balloon', name: 'Montgolfière', icon: '🎈', parts: [e(0, 12, 0, 5, 6, 5, 'red'), e(0, 12, 0, 5.05, 6.05, 1.2, 'yellow'), e(0, 12, 0, 1.2, 6.05, 5.05, 'yellow'), b(0, 1.5, 0, 1.6, 1.5, 1.6, 'brown'), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, c]) => b(a * 1.3, 4.5, c * 1.3, 0.25, 1.6, 0.25, 'dgray')), b(0, 4, 0, 0.6, 0.4, 0.6, 'dgray')] },
  ]),
  ...G('Trains', [
    { id: 'steamtrain', name: 'Locomotive à vapeur', icon: '🚂', parts: [cy(0, 4, 2, 1.8, 1.8, 4.5, 'black', { axis: 'z' }), cy(0, 7, 5.5, 0.6, 1.2, 0.6, 'black'), e(0, 6, 2, 0.6, 0.6, 0.6, 'yellow'), b(0, 4.8, -4, 2.4, 2.6, 2, 'red'), b(0, 7.6, -4, 2.7, 0.4, 2.4, 'black'), b(0, 5.6, -4, 2.45, 0.6, 1.5, 'trans'), b(0, 1.6, 0, 2.2, 0.5, 7, 'red'), b(0, 1.6, 7.2, 2.5, 0.4, 0.4, 'red'), b(0, 0.8, 7, 1.8, 0.5, 0.6, 'dgray'), ...axle([4, 1, -2.5], 2.3, 1.2, 0.5)] },
    { id: 'tgv', name: 'Train à grande vitesse', icon: '🚄', parts: [b(0, 3, -3, 2.4, 2.2, 8, 'white'), e(0, 3, 5, 2.4, 2.2, 5, 'white'), b(0, 2.4, 0, 2.45, 0.4, 13, 'blue'), b(0, 3.8, -3, 2.45, 0.5, 7.5, 'black'), e(0, 4, 7, 1.8, 1, 2.2, 'black'), b(0, 6, -6, 0.3, 0.6, 1, 'dgray'), ...axle([6, -8], 2, 0.9, 0.4)] },
  ]),
  ...G('Animaux et créatures', [
    { id: 'dragon', name: 'Dragon', icon: '🐉', parts: [e(0, 6, 0, 3, 3, 5, 'red'), e(0, 5, 1, 2.2, 2.2, 4, 'yellow'), e(0, 6.5, 0, 3, 3, 5, 'red'), e(0, 9.5, 4.5, 1.4, 3, 1.4, 'red'), e(0, 12, 6.5, 1.6, 1.4, 2.4, 'red'), ...sd((s) => e(s * 1, 12.6, 7.6, 0.4, 0.4, 0.4, 'yellow')), ...sd((s) => co(s * 0.8, 14, 5.6, 0.4, 1, 0.4, 'white')), ...sd((s) => b(s * 5.5, 9.5, -0.5, 3.5, 0.4, 3, 'dred')), co(0, 5, -8, 1.4, 1.2, 4, 'red', { axis: 'z', yaw: 180 }), ...[2.5, -2.5].flatMap((z) => sd((s) => cy(s * 2, 2, z, 1, 2, 1, 'red')))] },
    { id: 'trex', name: 'Tyrannosaure', icon: '🦖', parts: [e(0, 9, 0, 2.8, 3, 4.5, 'green'), b(0, 13, 5, 1.6, 1.4, 2.4, 'green'), b(0, 11.6, 5.6, 1.4, 0.5, 2, 'dgreen'), b(0, 12.3, 7.4, 1.3, 0.35, 0.5, 'white'), ...sd((s) => e(s * 1.1, 13.8, 6, 0.35, 0.35, 0.35, 'yellow')), ...sd((s) => b(s * 1.8, 4, -1, 1, 4, 1.4, 'green')), ...sd((s) => b(s * 1.8, 0.6, 0.5, 1.2, 0.6, 2, 'dgreen')), ...sd((s) => b(s * 1.8, 9, 4, 0.4, 0.4, 1.2, 'green')), co(0, 8, -8, 1.8, 1.6, 5, 'green', { axis: 'z', yaw: 180 })] },
    { id: 'giraffe', name: 'Girafe', icon: '🦒', parts: [e(0, 8, 0, 2, 2, 3.5, 'yellow'), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, c]) => b(a * 1.2, 3.5, c * 2.2, 0.5, 3.5, 0.5, 'yellow')), b(0, 12.5, 3, 0.8, 4, 0.8, 'yellow'), b(0, 17, 3.8, 0.9, 0.9, 1.6, 'yellow'), e(1.6, 8.5, 1, 0.7, 0.7, 0.7, 'brown'), e(-1.7, 8, -1, 0.7, 0.7, 0.7, 'brown'), e(0, 10, -1.5, 0.7, 0.6, 0.7, 'brown'), e(0.6, 12, 3.7, 0.5, 0.6, 0.4, 'brown'), ...sd((s) => cy(s * 0.4, 18.3, 3.4, 0.25, 0.6, 0.25, 'brown')), ...sd((s) => e(s * 0.8, 17.4, 4.6, 0.25, 0.25, 0.25, 'black'))] },
    { id: 'elephant', name: 'Éléphant', icon: '🐘', parts: [e(0, 6, 0, 3.6, 3.2, 4.5, 'lgray'), ...[2.5, -2.5].flatMap((z) => sd((s) => cy(s * 1.8, 2, z, 1.1, 2, 1.1, 'lgray'))), e(0, 8, 4.8, 2.4, 2.4, 2, 'lgray'), ...sd((s) => b(s * 3, 8.2, 4.2, 1.4, 1.8, 0.35, 'lgray')), cy(0, 4.5, 6.8, 0.6, 2.5, 0.6, 'lgray'), ...sd((s) => co(s * 1, 5.5, 6.6, 0.3, 0.3, 1, 'white', { axis: 'z' })), ...sd((s) => e(s * 1.1, 9, 6.6, 0.3, 0.3, 0.3, 'black'))] },
    { id: 'shark', name: 'Requin', icon: '🦈', parts: [cy(0, 1, 0, 0.6, 1, 0.6, 'black'), e(0, 4, 0, 2, 2, 7, 'lgray'), e(0, 3.4, 0.5, 1.7, 1.4, 6, 'white'), e(0, 4.3, 0, 2, 1.8, 7, 'lgray'), co(0, 7, -0.5, 0.4, 1.6, 1.6, 'lgray'), b(0, 4.5, -7.5, 0.35, 2.4, 0.8, 'lgray'), b(0, 3, 2, 3.6, 0.35, 1, 'lgray'), ...sd((s) => e(s * 1.3, 4.8, 5, 0.3, 0.3, 0.3, 'black')), b(0, 3.2, 5.8, 0.9, 0.3, 0.6, 'dred')] },
  ]),
);

// ---------- scènes : plusieurs éléments sur un même décor (façon grandes boîtes de ville) ----------
const winRow = (x0, x1, y, z, step, hw, hh, depth) => { const o = []; for (let x = x0; x <= x1; x += step) o.push(b(x, y, z, hw, hh, depth, null, { op: 'sub' })); return o; };
const ci = (t, role, x, y, z, r = 0) => ({ t, role, x, y, z, r });
KITS.push(K({ id: 'beachtram', name: 'Tram de bord de mer', icon: '🏖️', cat: 'Scènes', mult: [0.5, 0.7, 0.9, 1.2, 1.5],
  city: [ci('fig', 'yellow', 3, 1.25, 5), ci('fig', 'white', 7, 1.25, 1.5), ci('fig', 'orange', 16, 2.3, -6.5), ci('fig', 'azure', -8, 1.25, 1),
    ci('bar', 'black', -15, 1.25, -1.5), ci('bar', 'black', 2.5, 1.25, -1.5), ci('fence', 'white', 13, 2.3, -3.5), ci('fence', 'white', 13, 2.3, -7.5),
    ci('rtile', 'red', -2, 1.25, 9), ci('bush', 'green', -13, 1.25, 9), ci('bush', 'dgreen', 3, 1.25, 10), ci('grille', 'lgray', -10, 2.05, 3)],
  parts: [
  // décor : sable, mer, voie
  b(0, 0.6, 0, 20, 0.6, 12, 'tan'), b(14, 0.6, -6, 6, 0.65, 6, 'azure'), b(17, 0.6, 3, 3, 0.65, 9, 'azure'),
  b(-5, 0.6, -5, 15, 0.65, 3, 'lgray'), ...[-6.2, -3.8].map((z) => b(-5, 1.5, z, 15, 0.3, 0.4, 'dgray')),
  // tram : châssis, caisse bleue, haut beige ajouré, toit, lanternes dorées
  b(-6, 2.4, -5, 8, 0.6, 2.6, 'dgray'), b(-6, 4, -5, 8, 1.1, 2.6, 'azure'), b(-6, 6.6, -5, 8, 1.6, 2.6, 'tan'),
  ...winRow(-12, 0, 6.6, -5, 2.4, 0.8, 1.1, 3), b(-6, 8.6, -5, 8.4, 0.5, 2.9, 'lgray'), b(-6, 9.3, -5, 6, 0.4, 1.6, 'dgray'),
  ...[-14.2, 2.2].flatMap((x) => [b(x, 5.2, -5, 0.6, 2.8, 2.4, 'azure'), b(x, 6.6, -5, 0.65, 1, 1.6, 'trans')]),
  e(-14.9, 4, -5, 0.3, 0.5, 0.5, 'yellow'), ...[-11, -1].map((x) => cy(x, 10.2, -5, 0.45, 0.6, 0.45, 'yellow')),
  // arche blanche de la plage avec son panneau
  cy(9, 8, -1, 3.9, 2.6, 0.9, 'white', { axis: 'z' }), cy(9, 8, -1, 2.1, 1.9, 1.3, null, { axis: 'z', op: 'sub' }),
  ...[6, 12].map((x) => b(x, 4, -1, 0.9, 4, 0.9, 'white')), b(9, 9.6, -0.2, 2.2, 0.8, 0.4, 'azure'), ...[6, 12].map((x) => cy(x, 8.6, -0.1, 0.35, 0.5, 0.35, 'yellow')),
  // ponton en bois au-dessus de l'eau
  b(15.5, 1.9, -5.5, 4.5, 0.4, 2, 'brown'), ...[12, 19].flatMap((x) => [b(x, 1, -4, 0.35, 1, 0.35, 'brown'), b(x, 1, -7, 0.35, 1, 0.35, 'brown')]), cy(17, 2.8, -3.6, 0.8, 0.6, 0.25, 'red', { axis: 'z' }),
  // palmiers
  ...[[-17, 7], [18.5, 9]].flatMap(([x, z]) => [cy(x, 4, z, 0.6, 4, 0.6, 'brown'), e(x, 8.4, z, 3.2, 0.8, 3.2, 'green'), e(x, 9, z, 1.5, 0.8, 1.5, 'dgreen')]),
  // marchand de glaces, barrière de chantier, planche de surf, phoque, ballon
  b(9, 2, 3.5, 1.5, 1, 1, 'white'), cy(9, 3.8, 3.5, 0.15, 1.2, 0.15, 'lgray'), co(9, 5.4, 3.5, 2.2, 0.6, 2.2, 'red'),
  b(1, 2, -1.2, 2.2, 0.5, 0.3, 'yellow'), ...[-0.6, 2.6].map((x) => b(x, 1.4, -1.2, 0.3, 0.9, 0.3, 'black')),
  e(5, 3, 7, 0.4, 2.4, 1, 'azure'), e(13, 1.8, 7, 1.3, 0.7, 2.2, 'brown'), e(12.6, 2.4, 8.8, 0.6, 0.6, 0.6, 'brown'),
  e(-3, 1.8, 6, 0.8, 0.8, 0.8, 'red'), b(-10, 1.6, 3, 2.5, 0.4, 0.8, 'brown'), ...[-12, -8].map((x) => b(x, 1, 3, 0.3, 0.5, 0.6, 'dgray')),
] }));

// ---------- autres scènes ----------
const wz = (x, y, z, r = 0.9) => [cy(x, y, z, r, r, 0.35, 'black', { axis: 'z' }), cy(x, y, z + Math.sign(z || 1) * 0.05, r * 0.45, r * 0.45, 0.4, 'lgray', { axis: 'z' })];
const tree = (x, z, h = 4, c = 'green') => [cy(x, 1.2 + h / 2, z, 0.6, h / 2, 0.6, 'brown'), e(x, 1.2 + h + 1.2, z, 2.4, 2, 2.4, c), e(x + 0.8, 1.2 + h + 2.4, z - 0.5, 1.3, 1, 1.3, c === 'green' ? 'dgreen' : 'green')];
const S5 = [0.5, 0.7, 0.9, 1.2, 1.5];
KITS.push(
  K({ id: 'station', name: 'Gare et son train', icon: '🚉', cat: 'Scènes', mult: S5,
    city: [ci('fig', 'blue', -4, 2.2, 1), ci('fig', 'red', 5, 2.2, -0.5), ci('fig', 'yellow', 9, 1.25, 10.5), ci('fig', 'white', -9, 1.25, 10.5), ci('bar', 'black', -16, 1.25, 4), ci('bar', 'black', 16, 1.25, 4),
      ci('bush', 'green', -14, 1.25, 10.5), ci('bush', 'dgreen', 14, 1.25, 10.5), ci('fence', 'white', -17, 1.25, -10.5), ci('fence', 'white', 17, 1.25, -10.5), ci('grille', 'dgray', 0, 2.2, 1.5)],
    parts: [b(0, 0.6, 0, 20, 0.6, 12, 'lgray'), b(0, 1.4, -6, 20, 0.25, 2.6, 'dgray'), ...[-7.3, -4.7].map((z) => b(0, 1.8, z, 20, 0.2, 0.35, 'lgray')),
      b(-8, 3.8, -6, 5, 1.8, 2.2, 'red'), b(-11.5, 6, -6, 1.6, 0.6, 2.2, 'red'), b(-13.1, 4.4, -6, 0.3, 1, 1.6, 'trans'), cy(-5, 6.1, -6, 0.5, 0.6, 0.5, 'dgray'), e(-13.2, 2.9, -6, 0.4, 0.4, 0.8, 'yellow'),
      b(4, 3.8, -6, 6.5, 1.8, 2.2, 'white'), b(4, 3, -6, 6.55, 0.35, 2.25, 'red'), b(4, 4.4, -6, 5.8, 0.6, 2.25, 'trans'), b(4, 5.8, -6, 6.6, 0.3, 2.3, 'dgray'),
      ...[-11, -5, 0, 8].flatMap((x) => [...wz(x, 2.1, -8.3, 0.8), ...wz(x, 2.1, -3.7, 0.8)]),
      b(0, 1.7, 0, 18, 0.5, 2.6, 'lgray'), b(0, 1.72, -2.5, 18, 0.5, 0.35, 'yellow'), ...[-12, 0, 12].map((x) => b(x, 4.8, 1.5, 0.5, 2.6, 0.5, 'dgreen')), b(0, 7.6, 0.5, 16, 0.35, 2.6, 'dgreen'),
      ...[-6, 6].map((x) => b(x, 2.6, 1.6, 1.4, 0.3, 0.5, 'brown')),
      b(0, 5.2, 7.5, 10, 4, 3.5, 'tan'), { shape: 'wedge', x: 0, y: 10.6, z: 7.5, sx: 10.5, sy: 1.4, sz: 4, color: 'dred' }, cy(0, 8, 3.9, 1.2, 1.2, 0.25, 'white', { axis: 'z' }), e(0, 8, 3.7, 0.3, 0.3, 0.2, 'black'),
      b(0, 4.2, 4, 1.3, 3, 0.3, 'brown', { face: -1 }), ...[-5.5, 5.5].map((x) => b(x, 5.2, 4, 1.6, 1.8, 0.3, 'trans', { face: -1 })),
      b(0, 9.6, 3.8, 3, 0.5, 0.3, 'azure')] }),
  K({ id: 'harbor', name: 'Port et cargo', icon: '⚓', cat: 'Scènes', mult: S5,
    city: [ci('fig', 'blue', -2, 1.85, 6), ci('fig', 'orange', 6, 1.85, 5.5), ci('fig', 'white', 4, 3.25, -5), ci('fence', 'white', -15, 1.85, 4.6), ci('fence', 'white', -1, 1.85, 4.6),
      ci('rtile', 'black', 14, 1.85, 4.8), ci('rtile', 'black', -8, 1.85, 4.8), ci('bar', 'black', 16, 1.85, 10), ci('bush', 'green', -16, 1.85, 10.5)],
    parts: [b(0, 0.6, -4, 20, 0.6, 8, 'azure'), b(0, 0.9, 8, 20, 0.9, 4, 'lgray'), b(-10, 1.5, -2, 1.8, 0.3, 6, 'brown'), ...[-11.5, -8.5].flatMap((x) => [-6, -1].map((z) => cy(x, 0.9, z, 0.3, 0.6, 0.3, 'brown'))),
      b(5, 1.8, -5, 7, 1, 2.6, 'red'), e(12, 1.8, -5, 2.2, 1, 2.6, 'red'), b(5, 1.1, -5, 7, 0.35, 2.6, 'black'), b(5, 2.95, -5, 7.5, 0.2, 2.4, 'white'),
      b(1, 4.3, -5, 2.4, 1.3, 2, 'white'), b(1, 4.6, -5, 2.45, 0.45, 2.05, 'trans'), cy(-1.5, 5.6, -5, 0.7, 1.2, 0.7, 'yellow'), cy(-1.5, 6.9, -5, 0.75, 0.2, 0.75, 'black'),
      ...[5.5, 9].map((x) => b(x, 3.9, -5, 1.4, 0.9, 1, x > 6 ? 'blue' : 'green')),
      b(-4, 3, 9, 3, 1.2, 1.2, 'blue'), b(-4, 5.4, 9, 3, 1.2, 1.2, 'orange'), b(3, 3, 9, 3, 1.2, 1.2, 'green'), b(3, 3, 6.4, 3, 1.2, 1.2, 'red'), b(-11, 3, 8.5, 3, 1.2, 1.2, 'yellow'),
      ...[[9, 5], [11, 5], [9, 9], [11, 9]].map(([x, z]) => b(x, 5.2, z, 0.35, 3.4, 0.35, 'yellow')), b(10, 8.9, 7, 1.4, 0.5, 2.4, 'yellow'), b(10, 9.6, 2, 0.4, 0.3, 7, 'yellow'), b(10, 9.6, 6.6, 1, 0.6, 1, 'trans'), b(10, 7.6, -3.5, 0.15, 1.8, 0.15, 'black'),
      cy(-10, 4.2, -7, 1, 2.6, 1, 'white'), cy(-10, 4, -7, 1.05, 0.5, 1.05, 'red'), cy(-10, 7.2, -7, 0.8, 0.5, 0.8, 'trans'), co(-10, 8.3, -7, 1.1, 0.6, 1.1, 'red')] }),
  K({ id: 'firescene', name: 'Caserne en intervention', icon: '🚒', cat: 'Scènes', mult: S5,
    city: [ci('fig', 'red', -6, 1.25, -1.6), ci('fig', 'red', 1, 1.25, -1.8), ci('fig', 'yellow', 15, 1.25, -2.5), ci('fig', 'white', -14, 1.25, -2), ci('bar', 'black', -17, 1.25, -2), ci('bar', 'black', 17, 1.25, -11),
      ci('fence', 'white', 13, 1.25, -12), ci('bush', 'green', 15, 1.25, -7), ci('bush', 'dgreen', 15, 1.25, -9.5), ci('grille', 'black', -2, 1.25, 8.5)],
    parts: [b(0, 0.6, 4, 20, 0.6, 5, 'dgray'), ...[-14, -6, 2, 10].map((x) => b(x, 1.25, 4, 1.5, 0.1, 0.25, 'white')), b(0, 0.7, -7, 20, 0.7, 6, 'lgray'),
      b(-4, 6.4, -8.5, 11, 5, 4.5, 'red'), ...[-9.5, -3].map((x) => b(x, 4.4, -3.9, 2.6, 3, 0.3, 'lgray', { face: 1 })), b(3.5, 4.4, -3.9, 1.3, 3, 0.3, 'brown', { face: 1 }),
      ...[-9.5, -3, 3.5].map((x) => b(x, 9, -3.9, 1.8, 1.4, 0.3, 'trans', { face: 1 })), b(-4, 11.7, -8.5, 11.4, 0.35, 4.8, 'dgray'), b(-4, 11.9, -3.9, 4, 0.7, 0.25, 'white'),
      b(9.5, 9, -10, 2, 7.6, 2, 'red'), b(9.5, 16.9, -10, 2.3, 0.4, 2.3, 'dgray'), b(9.5, 13, -7.9, 1, 1, 0.25, 'trans', { face: 1 }),
      b(4, 3.4, 4, 6, 1.4, 2.2, 'red'), b(11.6, 3.8, 4, 1.8, 1.8, 2.2, 'red'), b(13.45, 4.6, 4, 0.2, 0.9, 1.8, 'trans'), b(3, 5.1, 4, 6.5, 0.25, 0.7, 'lgray'), b(11.4, 5.9, 4, 0.7, 0.3, 0.9, 'blue'), b(4, 2.6, 4, 6.05, 0.3, 2.25, 'white'),
      ...[0, 7, 11.5].flatMap((x) => [...wz(x, 2.1, 1.6, 0.9), ...wz(x, 2.1, 6.4, 0.9)]), cy(15, 2, -2.2, 0.45, 0.8, 0.45, 'red'), cy(15, 2.9, -2.2, 0.3, 0.15, 0.3, 'red')] }),
  K({ id: 'parkscene', name: 'Parc et aire de jeux', icon: '🌳', cat: 'Scènes', mult: S5,
    city: [ci('fig', 'blue', -3, 1.55, 2.7), ci('fig', 'pink', 6, 1.25, 4), ci('fig', 'yellow', 9, 1.25, -2), ci('fig', 'red', -12, 1.25, -1.5), ci('bar', 'black', -2.5, 1.55, -2.2), ci('bar', 'black', 2.5, 1.55, 2.2),
      ci('bush', 'green', -16, 1.25, -10), ci('bush', 'dgreen', 16, 1.25, 10), ci('bush', 'green', -4, 1.25, 10), ci('fence', 'white', -15, 1.25, 11), ci('fence', 'white', 15, 1.25, -11), ci('rtile', 'yellow', 12, 1.25, 1)],
    parts: [b(0, 0.6, 0, 18, 0.6, 12, 'green'), b(0, 1.35, 0, 18, 0.2, 1.6, 'tan'), b(0, 1.35, 0, 1.6, 0.2, 12, 'tan'), e(-10, 1.2, -6, 5, 0.3, 3.5, 'azure'),
      cy(0, 1.9, 0, 2.6, 0.5, 2.6, 'lgray'), cy(0, 2.4, 0, 2.1, 0.15, 2.1, 'azure'), cy(0, 3.4, 0, 0.45, 1.2, 0.45, 'lgray'), e(0, 4.8, 0, 1, 0.5, 1, 'azure'),
      ...tree(-14, 8), ...tree(-6, 9, 5, 'dgreen'), ...tree(14, -8, 5), ...tree(8, 8), ...tree(-15, -2, 3.5, 'dgreen'),
      b(10, 3.2, -6, 1.3, 2, 1.3, 'red'), { shape: 'wedge', x: 10, y: 6, z: -6, sx: 1.5, sy: 0.8, sz: 1.5, color: 'blue' }, b(10, 2.4, -2.8, 0.8, 0.25, 2, 'yellow'),
      ...[2.5, 6.5].map((x) => b(x, 4, -8, 0.3, 2.8, 0.3, 'blue')), b(4.5, 6.7, -8, 2.4, 0.25, 0.25, 'blue'), ...[3.6, 5.4].map((x) => b(x, 2.6, -8, 0.5, 0.15, 0.4, 'black')),
      ...[[-4, 2.6], [4, -2.6]].map(([x, z]) => b(x, 1.9, z, 1.6, 0.3, 0.5, 'brown')), e(-12, 1.5, 2, 1.5, 0.45, 1.5, 'red'), e(12, 1.5, 4, 1.5, 0.45, 1.5, 'yellow'), e(-7, 1.5, -10, 1.3, 0.45, 1.3, 'pink')] }),
  K({ id: 'worksite', name: 'Grand chantier', icon: '🏗️', cat: 'Scènes', mult: S5,
    city: [ci('fig', 'orange', -6, 1.85, -3), ci('fig', 'orange', 3, 1.25, 1), ci('fig', 'yellow', -6, 9.1, -6), ci('fig', 'white', 14, 1.25, 9),
      ...[-15, -9, -3, 3, 9].map((x) => ci('fence', 'white', x, 1.25, 11.2)), ci('grille', 'yellow', -16, 1.25, 4), ci('grille', 'yellow', -16, 1.25, 6), ci('bar', 'black', 17, 1.25, 11)],
    parts: [b(0, 0.6, 0, 20, 0.6, 12, 'tan'), b(-6, 1.5, -5, 7, 0.3, 5, 'lgray'), ...[[-12.5, -9.5], [0.5, -9.5], [-12.5, -0.5], [0.5, -0.5], [-6, -9.5], [-6, -0.5]].map(([x, z]) => b(x, 5, z, 0.5, 3.5, 0.5, 'dgray')),
      b(-6, 8.7, -5, 7, 0.3, 5, 'lgray'), ...[[-12.5, -9.5], [-6, -9.5], [0.5, -9.5]].map(([x, z]) => b(x, 11, z, 0.5, 2.2, 0.5, 'dgray')), b(-3, 9.5, -8, 2, 0.5, 1, 'red'),
      b(8, 1.6, -8, 2, 0.4, 2, 'dgray'), b(8, 9.4, -8, 1, 7.6, 1, 'yellow'), b(5, 17.4, -8, 11, 0.45, 0.6, 'yellow'), b(14, 16.4, -8, 1.5, 0.8, 1, 'dgray'), b(8, 16.2, -6.6, 1, 0.8, 0.6, 'trans'),
      b(-3, 14, -8, 0.15, 3, 0.15, 'black'), b(-3, 10.6, -8, 1.6, 0.4, 1.6, 'brown'),
      ...[2.6, 5.4].map((z) => b(8, 1.9, z, 2.8, 0.7, 0.6, 'black')), b(8, 3.3, 4, 2.4, 0.8, 2, 'yellow'), b(7, 5, 4.5, 1.2, 1, 1.1, 'yellow'), b(7, 5, 4.5, 1.25, 0.5, 1.15, 'trans'), b(11, 5, 4, 0.4, 1.6, 0.4, 'yellow'), b(13, 6.4, 4, 2, 0.35, 0.35, 'yellow'), b(14.6, 4.6, 4, 0.7, 0.7, 0.7, 'dgray'),
      b(-10, 3.6, 6, 3, 1, 2, 'orange'), b(-5.6, 3.6, 6, 1.4, 1.5, 2, 'yellow'), b(-4.15, 4.2, 6, 0.1, 0.6, 1.6, 'trans'), ...[-11.5, -8, -5.5].flatMap((x) => [...wz(x, 2.1, 3.7, 0.9), ...wz(x, 2.1, 8.3, 0.9)]),
      e(-15, 1.2, -7, 3, 2, 3, 'brown'), ...[[-1, 4], [1, 7], [3, 4]].map(([x, z]) => co(x, 1.8, z, 0.45, 0.6, 0.45, 'orange'))] }),
);
