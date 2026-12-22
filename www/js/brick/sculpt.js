// Sculptures 3D : un modèle est décrit par des formes simples (ellipsoïdes, boîtes, cylindres, cônes, tores, toits).
// On les « voxelise » (1 voxel = 1 tenon × 1 brique), à une échelle choisie selon le nombre de pièces du joueur,
// puis le planificateur transforme chaque couche en vraies briques.
import { R } from './plan.js';
import { NEAR } from './parts.js';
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
  const mult = spec.mult || [0.7, 1, 1.4, 1.9, 2.5];
  return {
    id: meta.id || spec.id, name: meta.name || spec.name, icon: meta.icon || spec.icon || '✨', cat: meta.cat || spec.cat || 'Sculptures 3D',
    sizes: meta.sizes || ['Mini', 'Petit', 'Moyen', 'Grand', 'Géant', 'Expert', 'Ultime'].slice(0, mult.length), sculpt: true, kit: !!spec.kit, spec, roles, mult,
    build(B, s, opts = {}) {
      // mode plaques (pièces City) : une couche = une plaque (0,4 tenon de haut) au lieu d'une brique → plus fin et détaillé
      const pm = !!opts.plates, k = mult[s] * (spec.scale || 1);
      const raw = voxelize(spec, k, pm ? 0.4 : 1.2);
      const v = spec.hollow === false ? raw : hollow(raw, pm ? 6 : 2);
      const layers = [];
      let i0 = 1e9, i1 = -1e9, j0 = 1e9, j1 = -1e9;
      for (const [kk, c] of v) { const [i, l, j] = kk.split(',').map(Number); (layers[l] = layers[l] || []).push([i, j, c]); if (l === 0) { i0 = Math.min(i0, i); i1 = Math.max(i1, i); j0 = Math.min(j0, j); j1 = Math.max(j1, j); } }
      if (spec.base !== false && i0 < 1e9) { B.fill('plate', R(i0 - 1, j0 - 1, i1 - i0 + 3, j1 - j0 + 3, 'base')); B.step(); }
      for (let l = 0; l < layers.length; l++) { if (layers[l]) B.fill(pm ? 'plate' : 'brick', layers[l]); else B.up(pm ? 1 : 3); }
    },
  };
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
const wheel = (x, z, r, hw = 0.8) => [cy(x, r, z, hw, r, r, 'black', { axis: 'x' }), cy(x + Math.sign(x) * 0.15, r, z, hw, r * 0.45, r * 0.45, 'lgray', { axis: 'x' })];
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
