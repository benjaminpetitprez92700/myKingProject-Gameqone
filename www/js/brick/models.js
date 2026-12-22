// Bibliothèque de constructions. Chaque modèle décrit ses couches ; le planificateur choisit les vraies pièces.
// Coordonnées : x vers la droite, z vers l'avant (vers le joueur), y en plaques (brique = 3).
import { R, ring, cut, paint, art } from './plan.js';
import { SCULPTS, KITS, sculptModel } from './sculpt.js';

const FONT = { // police 3×5 pour les prénoms
  A: ['###', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['###', '#..', '#..', '#..', '###'], D: ['##.', '#.#', '#.#', '#.#', '##.'],
  E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], G: ['###', '#..', '#.#', '#.#', '###'], H: ['#.#', '#.#', '###', '#.#', '#.#'],
  I: ['###', '.#.', '.#.', '.#.', '###'], J: ['..#', '..#', '..#', '#.#', '###'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'],
  M: ['#.#', '###', '###', '#.#', '#.#'], N: ['##.', '#.#', '#.#', '#.#', '#.#'], O: ['###', '#.#', '#.#', '#.#', '###'], P: ['###', '#.#', '###', '#..', '#..'],
  Q: ['###', '#.#', '#.#', '###', '..#'], R: ['###', '#.#', '##.', '#.#', '#.#'], S: ['###', '#..', '###', '..#', '###'], T: ['###', '.#.', '.#.', '.#.', '.#.'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'], ' ': ['...', '...', '...', '...', '...'], '-': ['...', '...', '###', '...', '...'],
  '0': ['###', '#.#', '#.#', '#.#', '###'], '1': ['.#.', '##.', '.#.', '.#.', '###'], '2': ['###', '..#', '###', '#..', '###'], '3': ['###', '..#', '.##', '..#', '###'],
  '4': ['#.#', '#.#', '###', '..#', '..#'], '5': ['###', '#..', '###', '..#', '###'], '6': ['###', '#..', '###', '#.#', '###'], '7': ['###', '..#', '.#.', '.#.', '.#.'],
  '8': ['###', '#.#', '###', '#.#', '###'], '9': ['###', '#.#', '###', '..#', '###'], '♥': ['#.#', '###', '###', '.#.', '...'],
};
export const cleanName = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9 \-]/g, '').slice(0, 10) || 'ROI';

// sculpture en relief (vue de face) : chaque ligne du dessin = une couche de briques, épaisseur t
function sculpt(rows, map, { t = 2, base = 'base' } = {}) {
  return (B, s) => {
    const k = s === 1 ? 2 : 1, W = Math.max(...rows.map((r) => r.length)) * k, th = t * k;
    if (base) B.fill('plate', R(-1, -1, W + 2, th + 2, base));
    const lines = [...rows].reverse();
    lines.forEach((line) => {
      const cells = [];
      [...line].forEach((ch, x) => { if (map[ch]) for (let i = 0; i < k; i++) for (let z = 0; z < th; z++) cells.push([x * k + i, z, map[ch]]); });
      for (let r = 0; r < k; r++) B.fill('brick', cells);
    });
  };
}
// mosaïque à plat sur une plaque de fond
function mosaic(rows, map, { bg = 'bg', pad = 1 } = {}) {
  return (B) => {
    const W = Math.max(...rows.map((r) => r.length)), D = rows.length;
    B.fill('plate', R(-pad, -pad, W + 2 * pad, D + 2 * pad, bg));
    B.step();
    B.fill('plate', art(rows, map), { alt: 'brick' });
  };
}

// arc-en-ciel : bandes concentriques calculées
const RAINBOW = (() => {
  const B = 'rhygbv', out = [];
  for (let z = 0; z < 8; z++) {
    let row = '';
    for (let x = 0; x < 14; x++) {
      const d = Math.hypot(x + 0.5 - 7, z + 0.5 - 8.2), i = Math.floor(7.4 - d);
      row += i >= 0 && i < 6 ? B[i] : z >= 6 && (x < 3 || x > 10) ? 'c' : '.';
    }
    out.push(row);
  }
  return out;
})();

export const MODELS = [
  {
    id: 'house', name: 'Maison', icon: '🏠', cat: 'Bâtiments', sizes: ['Petite', 'Moyenne', 'Grande'],
    roles: { base: ['green', 'lime', 'dgreen'], wall: ['white', 'tan', 'yellow', 'lgray', 'red', 'blue'], win: ['trans', 'azure', 'white', 'yellow'], roof: ['red', 'dred', 'dgray', 'black', 'brown', 'blue'], door: ['brown', 'dred', 'blue', 'black'], flower: ['yellow', 'red', 'pink', 'white', 'orange'] },
    build(B, s) {
      const W = [6, 8, 10][s], D = [6, 6, 8][s], H = [3, 4, 4][s];
      B.fill('plate', R(-1, -1, W + 2, D + 2, 'base'));
      B.put('rp1', 'flower', -1, -1, 0, -0).put('rp1', 'flower', W, -1).put('rp1', 'flower', -1, D).put('rp1', 'flower', W, D);
      const dx = Math.floor(W / 2) - 1;
      for (let k = 0; k < H; k++) {
        let c = ring(0, 0, W, D, 'wall');
        if (k < 2) c = cut(c, [[dx, 0], [dx + 1, 0]]);
        if (k === 1 || (k === 2 && H > 3)) c = paint(c, [[1, 0], [W - 2, 0], [0, Math.floor(D / 2)], [W - 1, Math.floor(D / 2)], [1, D - 1], [W - 2, D - 1]], 'win');
        B.fill('brick', c);
      }
      // toit à deux pentes
      let i = 0;
      while (true) {
        const zf = i, zb = D - 2 - i, mid = zb - (zf + 2);
        B.slopes(0, zf, W, 2, 'roof').slopes(0, zb, W, 0, 'roof');
        if (mid > 0) B.fill('brick', R(0, zf + 2, W, mid, 'roof'));
        else { B.up(3); break; }
        i++;
      }
      B.fill('tile', R(0, i + 1, W, D - 2 * i - 2, 'roof'));
    },
  },
  {
    id: 'car', name: 'Voiture', icon: '🚗', cat: 'Véhicules', sizes: ['Citadine', 'Berline', 'Limousine'],
    roles: { body: ['red', 'blue', 'yellow', 'orange', 'lime', 'white', 'black'], tire: ['black', 'dgray'], hold: ['lgray', 'dgray', 'black'], win: ['trans', 'azure', 'black'], light: ['yellow', 'white', 'trans'], roof: ['black', 'white', 'dgray'], chassis: ['dgray', 'black', 'lgray'] },
    build(B, s) {
      const L = [6, 8, 10][s];
      B.y = 2;
      B.put('whp', 'hold', 1, 1).put('whp', 'hold', 1, L - 3);
      B.put('wheel', 'tire', 0, 1, 0, -2).put('wheel', 'tire', 3, 1, 0, -2).put('wheel', 'tire', 0, L - 3, 0, -2).put('wheel', 'tire', 3, L - 3, 0, -2);
      B.up(1).step();
      B.fill('plate', R(0, 0, 4, L, 'chassis'));
      B.fill('brick', paint(R(0, 0, 4, L, 'body'), [[0, 0], [3, 0]], 'light'));
      const st = B.y;
      B.fill('tile', R(0, 0, 4, 2, 'body'), { stay: true });
      B.slopes(0, 2, 4, 2, 'win');
      const cab = cut(R(0, 4, 4, L - 4, 'body'), L > 6 ? R(1, 4, 2, L - 6).map(([x, z]) => [x, z]) : []);
      B.fill('brick', paint(cab, [[0, 4], [3, 4]], 'win'), { stay: true });
      B.y = st + 3;
      B.fill('plate', R(0, 3, 4, L - 3, 'roof'));
    },
  },
  {
    id: 'castle', name: 'Tour de château', icon: '🏰', cat: 'Bâtiments', sizes: ['Tourelle', 'Tour', 'Donjon'],
    roles: { ground: ['green', 'dgreen', 'tan', 'lgray'], wall: ['lgray', 'dgray', 'tan', 'white'], top: ['dgray', 'lgray', 'black'], door: ['brown', 'black', 'dred'], flag: ['red', 'blue', 'yellow'] },
    build(B, s) {
      const N = [4, 6, 8][s], H = [5, 7, 9][s];
      B.fill('plate', R(-1, -1, N + 2, N + 2, 'ground'));
      const m = Math.floor(N / 2) - 1, door = N >= 6 ? [[m, 0], [m + 1, 0]] : [[m, 0]];
      for (let k = 0; k < H; k++) {
        let c = ring(0, 0, N, N, 'wall');
        if (k < 2) c = cut(c, door);
        if (k === 2 && N >= 6) c = cut(c, door);
        if (k === 3 || k === 6) c = cut(c, [[0, m], [N - 1, m + 1], [m + 1, N - 1]]);
        B.fill('brick', c);
      }
      B.fill('plate', R(-1, -1, N + 2, N + 2, 'top'));
      B.fill('brick', ring(-1, -1, N + 2, N + 2, 'wall').filter(([x, z]) => (x + z) % 2 === 0));
      B.put('r1', 'flag', 0, 0, 0, -3);
      B.put('cone', 'flag', 0, 0);
    },
  },
  {
    id: 'rocket', name: 'Fusée', icon: '🚀', cat: 'Véhicules', sizes: ['Mini', 'Moyenne', 'Géante'],
    roles: { body: ['white', 'lgray', 'yellow'], stripe: ['red', 'blue', 'orange', 'black'], fin: ['red', 'blue', 'dgray', 'black'], win: ['trans', 'azure', 'blue'], nose: ['red', 'orange', 'blue'], base: ['dgray', 'black', 'lgray'] },
    build(B, s) {
      const H = [4, 6, 8][s];
      const cross = cut(R(0, 0, 4, 4, 'body'), [[0, 0], [3, 0], [0, 3], [3, 3]]);
      B.fill('plate', R(-2, -2, 8, 8, 'base'));
      const fins = [[-1, 1], [-1, 2], [4, 1], [4, 2], [1, -1], [2, -1], [1, 4], [2, 4]].map(([x, z]) => [x, z, 'fin']);
      for (let k = 0; k < H; k++) {
        let c = k < 2 ? [...cross, ...fins] : cross;
        if (k % 3 === 2) c = c.map(([x, z, r]) => [x, z, r === 'body' ? 'stripe' : r]);
        if (k === H - 2) c = paint(c, [[1, 0], [2, 0]], 'win');
        B.fill('brick', c);
      }
      B.fill('plate', cross.map(([x, z]) => [x, z, 'stripe']));
      B.put('r2', 'nose', 1, 1).up(3);
      B.put('cone', 'nose', 1.5, 1.5);
    },
  },
  {
    id: 'tree', name: 'Arbre', icon: '🌳', cat: 'Nature', sizes: ['Arbuste', 'Arbre', 'Grand chêne'],
    roles: { grass: ['green', 'lime', 'dgreen'], trunk: ['brown', 'dred', 'tan', 'black'], leaf: ['green', 'dgreen', 'lime'], fruit: ['red', 'orange', 'yellow', 'pink'] },
    build(B, s) {
      const T = [2, 3, 4][s];
      B.fill('plate', R(-2, -2, 6, 6, 'grass'));
      for (let k = 0; k < T; k++) B.fill('brick', R(0, 0, 2, 2, 'trunk'));
      const n = s === 0 ? 4 : 6, o = -(n - 2) / 2;
      B.fill('brick', cut(R(o, o, n, n, 'leaf'), [[o, o], [o + n - 1, o], [o, o + n - 1], [o + n - 1, o + n - 1]]));
      B.fill('brick', R(o, o, n, n, 'leaf').filter(([x, z]) => !((x === o || x === o + n - 1) && (z === o || z === o + n - 1))));
      if (n === 6) B.fill('brick', R(-1, -1, 4, 4, 'leaf'));
      B.fill('brick', R(0, 0, 2, 2, 'leaf'));
      B.put('rp1', 'fruit', 0, 0).put('rp1', 'fruit', 1, 1);
    },
  },
  {
    id: 'robot', name: 'Robot', icon: '🤖', cat: 'Personnages', sizes: ['Robot'],
    roles: { base: ['dgray', 'black', 'lgray'], leg: ['dgray', 'black', 'blue'], body: ['lgray', 'white', 'blue', 'red'], arm: ['dgray', 'blue', 'black'], light: ['transred', 'red', 'yellow', 'azure'], head: ['lgray', 'white', 'yellow'], eye: ['azure', 'blue', 'black', 'trans'], ant: ['red', 'yellow'] },
    build(B) {
      B.fill('plate', R(-2, -1, 10, 4, 'base'));
      const arms = [...R(-1, 0, 1, 2, 'arm'), ...R(6, 0, 1, 2, 'arm')];
      B.fill('brick', [...R(0, 0, 2, 2, 'leg'), ...R(4, 0, 2, 2, 'leg'), ...arms]);
      B.fill('brick', [...R(0, 0, 2, 2, 'leg'), ...R(4, 0, 2, 2, 'leg'), ...arms]);
      B.fill('brick', [...R(0, 0, 6, 2, 'body'), ...arms]);
      B.fill('brick', [...paint(R(0, 0, 6, 2, 'body'), [[2, 0], [3, 0]], 'light'), ...arms]);
      B.fill('brick', R(-1, 0, 8, 2, 'body'));
      B.fill('plate', R(2, 0, 2, 2, 'body'));
      B.fill('brick', paint(R(1, 0, 4, 2, 'head'), [[1, 0], [4, 0]], 'eye'));
      B.fill('brick', R(1, 0, 4, 2, 'head'));
      B.put('cone', 'ant', 2, 1).put('cone', 'ant', 3, 1);
    },
  },
  {
    id: 'boat', name: 'Voilier', icon: '⛵', cat: 'Véhicules', sizes: ['Barque', 'Voilier', 'Trois-mâts'],
    roles: { sea: ['azure', 'blue', 'dblue'], hull: ['brown', 'red', 'dred', 'blue', 'black'], deck: ['tan', 'brown', 'white'], mast: ['brown', 'black', 'dgray', 'white'], sail: ['white', 'tan', 'yellow', 'red'], flag: ['red', 'yellow', 'black'] },
    build(B, s) {
      const L = [8, 10, 12][s];
      B.fill('plate', R(-2, -2, 8, L + 4, 'sea'));
      B.fill('brick', R(0, 1, 4, L - 2, 'hull'));
      B.fill('brick', R(0, 0, 4, L, 'hull'));
      B.fill('plate', R(0, 0, 4, L, 'deck'));
      const masts = s === 2 ? [3, 6, 9] : s === 1 ? [4] : [3];
      const H = [4, 6, 7][s];
      for (let k = 0; k < H; k++) {
        const c = [];
        for (const zm of masts) { const w = Math.max(0, 3 - Math.floor(k / 2)), nx = masts.find((m) => m > zm) ?? L; if (k < H - 1) for (let i = 1; i <= Math.min(w, nx - zm - 1); i++) c.push([1, zm + i, 'sail']); }
        const st = B.y;
        if (c.length) B.fill('brick', c, { stay: true });
        for (const zm of masts) B.put('r1', 'mast', 1, zm);
        B.y = st + 3;
      }
      for (const zm of masts) B.put('sc', 'flag', 1, zm);
    },
  },
  {
    id: 'plane', name: 'Avion', icon: '✈️', cat: 'Véhicules', sizes: ['Avionnette', 'Avion', 'Jet'],
    roles: { body: ['white', 'red', 'blue', 'yellow', 'lgray'], wing: ['red', 'blue', 'dgray', 'white', 'lgray'], win: ['trans', 'azure', 'black'], tail: ['red', 'blue', 'yellow'], base: ['lgray', 'dgray', 'black'] },
    build(B, s) {
      const L = [8, 10, 12][s], Wg = [3, 4, 5][s], zw = Math.floor(L / 2) - 2;
      B.fill('plate', R(-1, 1, 4, 2, 'base')).fill('plate', R(-1, L - 3, 4, 2, 'base'));
      B.fill('brick', R(0, 0, 2, L, 'body'));
      B.fill('plate', [...R(-Wg, zw, Wg, 3, 'wing'), ...R(0, 0, 2, L, 'body'), ...R(2, zw, Wg, 3, 'wing')]);
      const st = B.y;
      B.slopes(0, 0, 2, 2, 'body');
      B.fill('brick', paint(R(0, 2, 2, L - 2, 'body'), [[0, 2], [1, 2], [0, 3], [1, 3]], 'win'), { stay: true });
      B.y = st + 3;
      B.fill('plate', [...R(-2, L - 2, 6, 2, 'wing')]);
      B.fill('brick', R(0, L - 2, 2, 2, 'tail'));
      B.fill('brick', R(0, L - 1, 2, 1, 'tail'));
    },
  },
  {
    id: 'pyramid', name: 'Pyramide', icon: '🔺', cat: 'Bâtiments', sizes: ['Petite', 'Moyenne', 'Grande'],
    roles: { sand: ['tan', 'yellow', 'orange'], stone: ['tan', 'yellow', 'lgray', 'white'], top: ['yellow', 'orange', 'white'] },
    build(B, s) {
      const N = [6, 8, 10][s];
      B.fill('plate', R(-2, -2, N + 4, N + 4, 'sand'));
      for (let k = 0; k * 2 < N - 1; k++) {
        const w = N - 2 * k;
        B.fill('brick', (k === 0 || w <= 4 ? R(k, k, w, w, 'stone') : ring(k, k, w, w, 'stone')));
      }
      const c = Math.floor(N / 2) - 1;
      B.put('r1', 'top', c, c).put('r1', 'top', c + 1, c + 1, 0, 0);
    },
  },
  {
    id: 'dino', name: 'Dinosaure', icon: '🦖', cat: 'Personnages', sizes: ['Normal', 'Géant'],
    roles: { body: ['green', 'lime', 'dgreen', 'orange', 'red'], eye: ['white', 'yellow', 'black'], belly: ['yellow', 'tan', 'lime'], base: ['tan', 'green', 'dgray'] },
    build: sculpt([
      '.......gggg.',
      '.......gegg#',
      '.......ggggg',
      '.......ggg..',
      'g.....ggggg.',
      'gg...gyyg.g.',
      '.ggggyyyg...',
      '..gggggggg..',
      '...gggggg...',
      '...gg..gg...',
      '..ggg.ggg...',
    ], { g: 'body', e: 'eye', y: 'belly', '#': 'body' }),
  },
  {
    id: 'heart', name: 'Cœur', icon: '❤️', cat: 'Déco', sizes: ['Normal', 'Géant'],
    roles: { heart: ['red', 'pink', 'dred', 'purple'], shine: ['white', 'pink'], base: ['white', 'pink', 'lgray', 'black'] },
    build: sculpt([
      '.hh...hh.',
      'hswh.hhhh',
      'hshhhhhhh',
      'hhhhhhhhh',
      '.hhhhhhh.',
      '..hhhhh..',
      '...hhh...',
      '....h....',
    ], { h: 'heart', s: 'shine', w: 'heart' }),
  },
  {
    id: 'mushroom', name: 'Champignon', icon: '🍄', cat: 'Nature', sizes: ['Normal', 'Géant'],
    roles: { cap: ['red', 'orange', 'blue', 'purple'], dot: ['white', 'yellow'], stem: ['white', 'tan', 'yellow'], base: ['green', 'lime', 'dgreen'] },
    build: sculpt([
      '..rrrrr..',
      '.rrwrrrr.',
      'rrrrrrwrr',
      'rwrrrrrrr',
      'rrrrrrrrr',
      '...sss...',
      '...sss...',
      '..sssss..',
    ], { r: 'cap', w: 'dot', s: 'stem' }),
  },
  {
    id: 'cat', name: 'Chat', icon: '🐱', cat: 'Personnages', sizes: ['Normal', 'Géant'],
    roles: { fur: ['orange', 'black', 'white', 'lgray', 'tan', 'brown'], eye: ['green', 'lime', 'yellow', 'azure'], nose: ['pink', 'red', 'black'], base: ['blue', 'red', 'dgray', 'green'] },
    build: sculpt([
      'o.....o',
      'oo...oo',
      'ooooooo',
      'oeoooeo',
      'ooonooo',
      'ooooooo',
      '.ooooo.',
      '.ooooo.',
      '.ooooo.',
      '.oo.oo.',
    ], { o: 'fur', e: 'eye', n: 'nose' }),
  },
  {
    id: 'smiley', name: 'Mosaïque Smiley', icon: '😄', cat: 'Mosaïques', sizes: ['Mosaïque'],
    roles: { bg: ['blue', 'azure', 'white', 'dgray', 'green'], face: ['yellow', 'orange'], eye: ['black', 'dgray', 'brown'] },
    build: mosaic([
      '...yyyy...',
      '.yyyyyyyy.',
      '.yybyybyy.',
      'yyybyybyyy',
      'yyyyyyyyyy',
      'yybyyyybyy',
      'yyybbbbyyy',
      '.yyyyyyyy.',
      '.yyyyyyyy.',
      '...yyyy...',
    ], { y: 'face', b: 'eye' }),
  },
  {
    id: 'flower', name: 'Mosaïque Fleur', icon: '🌸', cat: 'Mosaïques', sizes: ['Mosaïque'],
    roles: { bg: ['azure', 'white', 'blue', 'lime'], petal: ['pink', 'red', 'purple', 'orange', 'white'], heart: ['yellow', 'orange'], stem: ['green', 'dgreen', 'lime'] },
    build: mosaic([
      '..pp.pp..',
      '.pppppppp',
      '..ppyypp.',
      '.ppyyypp.',
      '..pppppp.',
      '.pp.g.pp.',
      '....g....',
      '..ggg....',
      '...gg.gg.',
      '....ggg..',
      '....g....',
    ], { p: 'petal', y: 'heart', g: 'stem' }),
  },
  {
    id: 'star', name: 'Mosaïque Étoile', icon: '⭐', cat: 'Mosaïques', sizes: ['Mosaïque'],
    roles: { bg: ['dblue', 'black', 'blue', 'purple'], star: ['yellow', 'orange', 'white'], dot: ['white', 'yellow', 'azure'] },
    build: mosaic([
      'd....s....',
      '.....s...d',
      '....sss...',
      'sssssssss.',
      '.sssssss..',
      '..sssss...',
      '.sss.sss..',
      '.ss...ss.d',
      'd.........',
    ], { s: 'star', d: 'dot' }),
  },
  {
    id: 'rainbow', name: 'Mosaïque Arc-en-ciel', icon: '🌈', cat: 'Mosaïques', sizes: ['Mosaïque'],
    roles: { bg: ['azure', 'white', 'blue'], r: ['red', 'dred'], o: ['orange', 'yellow'], y: ['yellow', 'tan'], g: ['green', 'lime'], b: ['blue', 'dblue'], v: ['purple', 'pink'], c: ['white', 'lgray'] },
    build: mosaic(RAINBOW, { r: 'r', h: 'o', y: 'y', g: 'g', b: 'b', v: 'v', c: 'c' }),
  },
  {
    id: 'flag', name: 'Drapeau français', icon: '🇫🇷', cat: 'Mosaïques', sizes: ['Mosaïque'],
    roles: { bg: ['lgray', 'dgray', 'black'], b: ['blue', 'dblue'], w: ['white', 'lgray'], r: ['red', 'dred'] },
    build: mosaic(['bbbwwwrrr', 'bbbwwwrrr', 'bbbwwwrrr', 'bbbwwwrrr', 'bbbwwwrrr', 'bbbwwwrrr'], { b: 'b', w: 'w', r: 'r' }),
  },
  {
    id: 'name', name: 'Ton prénom', icon: '🔤', cat: 'Mosaïques', sizes: ['Mosaïque'], needsText: true,
    roles: { bg: ['white', 'lgray', 'black', 'blue'], txt: ['red', 'blue', 'black', 'purple', 'green'] },
    build(B, s, opts = {}) {
      const txt = cleanName(opts.text);
      const rows = ['', '', '', '', ''];
      [...txt].forEach((ch, i) => { const g = FONT[ch] || FONT[' ']; for (let r = 0; r < 5; r++) rows[r] += (i ? '.' : '') + g[r]; });
      mosaic(rows, { '#': 'txt' })(B, s);
    },
  },
];

// grandes sculptures 3D (jusqu'à plusieurs centaines de pièces)
MODELS.push(...SCULPTS.map((sp) => sculptModel(sp)), ...KITS.map((sp) => sculptModel(sp)));
