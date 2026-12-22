// Catalogue des pièces (briques compatibles) et palette de couleurs.
// Unités : 1 = un tenon (8 mm). Hauteur en « plaques » (3,2 mm) : une brique = 3 plaques.

export const COLORS = {
  white: { fr: 'Blanc', hex: '#f4f4f4' },
  lgray: { fr: 'Gris clair', hex: '#a3a6ab' },
  dgray: { fr: 'Gris foncé', hex: '#5f6469' },
  black: { fr: 'Noir', hex: '#1d1f22' },
  red: { fr: 'Rouge', hex: '#c8202b' },
  dred: { fr: 'Rouge foncé', hex: '#7a1a20' },
  orange: { fr: 'Orange', hex: '#f07c1c' },
  yellow: { fr: 'Jaune', hex: '#f6c90e' },
  tan: { fr: 'Beige', hex: '#dcc38d' },
  brown: { fr: 'Marron', hex: '#6b3e22' },
  lime: { fr: 'Vert clair', hex: '#a5ca18' },
  green: { fr: 'Vert', hex: '#1f8a3c' },
  dgreen: { fr: 'Vert foncé', hex: '#184d2c' },
  azure: { fr: 'Bleu ciel', hex: '#3fb6e6' },
  blue: { fr: 'Bleu', hex: '#1f5bc6' },
  dblue: { fr: 'Bleu foncé', hex: '#16305e' },
  purple: { fr: 'Violet', hex: '#7b3fa8' },
  pink: { fr: 'Rose', hex: '#f08cc0' },
  trans: { fr: 'Transparent', hex: '#cfe9f7', trans: true },
  transred: { fr: 'Transparent rouge', hex: '#e0303a', trans: true },
};
export const COLOR_IDS = Object.keys(COLORS);

// kind : brick | plate | tile | slope | round | cone | wheel | holder
// w × d : encombrement au sol (tenons), h : hauteur en plaques
const T = {};
const add = (id, fr, kind, w, d, h, cat, extra = {}) => (T[id] = { id, fr, kind, w, d, h, cat, ...extra });
for (const [w, d] of [[1, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 8], [1, 10], [1, 12], [2, 2], [2, 3], [2, 4], [2, 6], [2, 8], [2, 10]]) add(`b${w}x${d}`, `Brique ${w}×${d}`, 'brick', w, d, 3, 'brick');
for (const [w, d] of [[1, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 8], [2, 2], [2, 3], [2, 4], [1, 10], [1, 12], [2, 6], [2, 8], [2, 10], [2, 12], [2, 16], [4, 4], [4, 6], [4, 8], [4, 10], [4, 12], [6, 6], [6, 8], [6, 10], [6, 12], [6, 14], [6, 16], [8, 8], [8, 16], [16, 16]]) add(`p${w}x${d}`, w >= 8 ? `Plaque de base ${w}×${d}` : `Plaque ${w}×${d}`, 'plate', w, d, 1, 'plate');
for (const [w, d] of [[1, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 8], [2, 2], [2, 3], [2, 4]]) add(`t${w}x${d}`, `Tuile lisse ${w}×${d}`, 'tile', w, d, 1, 'tile');
// pentes 45° : w = largeur le long du faîte, d = 2 (une rangée à tenons + la pente)
for (const w of [1, 2, 4]) add(`s${w}`, `Pente 45° 2×${w}`, 'slope', w, 2, 3, 'slope');
add('s1i', 'Pente inversée 2×1', 'slope', 1, 2, 3, 'slope', { inv: true });
add('sc', 'Pente 1×1 « fromage »', 'slope', 1, 1, 1, 'slope', { cheese: true });
add('r1', 'Brique ronde 1×1', 'round', 1, 1, 3, 'round');
add('rp1', 'Plaque ronde 1×1', 'round', 1, 1, 1, 'round');
add('r2', 'Brique ronde 2×2', 'round', 2, 2, 3, 'round');
add('rp2', 'Plaque ronde 2×2', 'round', 2, 2, 1, 'round');
add('cone', 'Cône 1×1', 'cone', 1, 1, 3, 'round');
add('whp', 'Plaque 2×2 porte-roues', 'holder', 2, 2, 1, 'wheel');
add('wheel', 'Roue avec pneu', 'wheel', 1, 2, 5, 'wheel');
// pièces City variées (sans brique) : vitres, porte, pare-brise, garde-boue, roues, pentes courbes, barres…
const city = (id, fr, kind, w, d, h, extra = {}) => add(id, fr, kind, w, d, h, 'city', { free: true, ...extra });
city('win12', 'Fenêtre 1×2×2', 'win', 2, 1, 6);
city('win14', 'Fenêtre 1×4×3', 'win', 4, 1, 9);
city('door', 'Porte 1×4×6', 'door', 4, 1, 18);
city('wscr', 'Pare-brise 3×4', 'wscr', 4, 3, 4);
city('mud', 'Garde-boue 2×4', 'mud', 4, 2, 1);
city('wcity', 'Roue City avec pneu', 'wheel', 1, 2, 4, { r: 0.85, free: false });
city('cs21', 'Pente courbe 2×1', 'curve', 1, 2, 2);
city('cs41', 'Pente courbe 4×1', 'curve', 1, 4, 3);
city('cs22', 'Pente courbe 2×2', 'curve', 2, 2, 2);
city('bar', 'Barre / lampadaire', 'bar', 1, 1, 12);
city('fence', 'Barrière 1×4×1', 'fence', 4, 1, 3);
city('arch', 'Arche 1×6×2', 'arch', 6, 1, 6);
city('hl', 'Brique 1×1 phare', 'hl', 1, 1, 3);
city('jump', 'Plaque 1×2 décalée', 'jump', 2, 1, 1);
city('grille', 'Tuile grille 1×2', 'grille', 2, 1, 1);
city('rtile', 'Tuile ronde 2×2', 'rtile', 2, 2, 1);
city('bush', 'Plante / buisson', 'bush', 2, 2, 6);
city('fig', 'Figurine', 'fig', 2, 1, 12);
export const TYPES = T;
export const TYPE_IDS = Object.keys(T);
export const CATS = [
  ['brick', '🧱 Briques'], ['plate', '▭ Plaques'], ['tile', '⬜ Tuiles lisses'], ['slope', '📐 Pentes'], ['round', '⚪ Rondes et cônes'], ['wheel', '🛞 Roues'], ['city', '🏙️ Pièces City'],
];

// remplacements possibles quand une pièce manque (même place, même hauteur)
export const SUBST = {
  r1: ['b1x1'], cone: ['r1', 'b1x1'], rp1: ['p1x1', 't1x1'], r2: ['b2x2'], rp2: ['p2x2'],
  t1x1: ['p1x1', 'rp1'], t1x2: ['p1x2'], t1x4: ['p1x4'], t2x2: ['p2x2'],
  wcity: ['wheel'], wheel: ['wcity'], rtile: ['rp2', 't2x2'],
  s1: ['b1x2'], s2: ['b2x2'], s4: ['b2x4'], s1i: ['b1x2'], sc: ['p1x1', 't1x1'],
};

// couleurs proches (si le joueur n'a pas la bonne)
export const NEAR = {
  white: ['lgray', 'tan', 'trans'], lgray: ['white', 'dgray'], dgray: ['lgray', 'black'], black: ['dgray', 'dblue', 'brown'],
  red: ['dred', 'orange', 'pink'], dred: ['red', 'brown'], orange: ['yellow', 'red', 'tan'], yellow: ['orange', 'tan', 'lime'],
  tan: ['white', 'yellow', 'orange'], brown: ['dred', 'black', 'orange'], lime: ['green', 'yellow'], green: ['dgreen', 'lime'],
  dgreen: ['green', 'black'], azure: ['blue', 'trans', 'white'], blue: ['dblue', 'azure'], dblue: ['blue', 'black'],
  purple: ['pink', 'dblue', 'red'], pink: ['purple', 'red', 'white'], trans: ['azure', 'white'], transred: ['red', 'orange'],
};

export const key = (t, c) => `${t}|${c}`;
export const unkey = (k) => { const [t, c] = k.split('|'); return { t, c }; };
export const pieceName = (t, c) => `${T[t]?.fr || t}${c ? ' · ' + (COLORS[c]?.fr || c) : ''}`;

// découpe d'une brique/plaque absente en morceaux plus petits (même hauteur)
export function rectSizes(kind) {
  return TYPE_IDS.filter((id) => T[id].kind === kind).map((id) => T[id]).sort((a, b) => b.w * b.d - a.w * a.d);
}
export const typeFor = (kind, w, d) => TYPE_IDS.find((id) => T[id].kind === kind && ((T[id].w === w && T[id].d === d) || (T[id].w === d && T[id].d === w)));
