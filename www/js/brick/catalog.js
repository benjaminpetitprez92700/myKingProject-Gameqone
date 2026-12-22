// Référentiel complet des pièces (catalogue Rebrickable filtré : ~5 600 moules, sans les impressions ni les autocollants).
// Sert à nommer les pièces reconnues sur les photos et à savoir lesquelles servent aux constructions.
import { TYPES, typeFor } from './parts.js';

let CAT = null, loading = null;

export function loadCatalog() {
  if (CAT) return Promise.resolve(CAT);
  if (!loading) loading = fetch(new URL('../../data/brick-catalog.json', import.meta.url)).then((r) => r.json()).then((j) => {
    const by = new Map(), base = new Map();
    for (const [num, name, cat] of j.parts) { by.set(num, { num, name, cat }); const b = num.replace(/[a-z]+$/, ''); if (!base.has(b)) base.set(b, by.get(num)); }
    CAT = { cats: j.cats, by, base, count: j.parts.length };
    return CAT;
  }).catch((e) => { loading = null; throw e; });
  return loading;
}
export const catalogReady = () => CAT;

export function findPart(num) {
  if (!CAT || !num) return null;
  const n = String(num).trim().toLowerCase().replace(/^#/, '');
  return CAT.by.get(n) || CAT.base.get(n.replace(/[a-z]+$/, '')) || null;
}

// nom anglais Rebrickable → type utilisable par le planificateur (ou null : pièce spéciale)
export function typeFromName(name) {
  const s = String(name || '').replace(/\s*\[[^\]]*\]/g, '').replace(/ with(?:out)? (?:Bottom )?(?:Groove|Pin|Tube|Stud Holder)s?$/, '').replace(/\s+/g, ' ').trim();
  let m;
  const sz = (k, a, b) => typeFor(k, +a, +b) || null;
  const raw = String(name || '');
  // pièces City variées
  if (/^Window 1 x 2 x 2(?! 2)/.test(raw)) return 'win12';
  if (/^Window 1 x 4 x 3/.test(raw)) return 'win14';
  if (/^Door 1 x 4 x 6/.test(raw)) return 'door';
  if (/^Windscreen 3 x 4 x 1/.test(raw)) return 'wscr';
  if (/^(Vehicle )?Mudguard (2 x 4|4 x 2)/.test(raw)) return 'mud';
  if (/^Tyre/.test(raw)) return 'wcity';
  if (/^Slope Curved 2 x 1(?! Inverted)/.test(raw)) return 'cs21';
  if (/^Slope Curved 4 x 1(?! Inverted| Double)/.test(raw)) return 'cs41';
  if (/^Slope Curved 2 x 2(?! Inverted)/.test(raw)) return 'cs22';
  if (/^Bar (3L|4L|6L|1 x 4|1 x 6)\b|Lamp Post|Lamppost/.test(raw)) return 'bar';
  if (/^Fence 1 x 4 x 1/.test(raw)) return 'fence';
  if (/^Arch 1 x 6 x 2/.test(raw)) return 'arch';
  if (/^Brick Special 1 x 1 with Headlight/.test(raw)) return 'hl';
  if (/^Plate Special 1 x 2 with 1 Stud.*Jumper/.test(raw)) return 'jump';
  if (/^Tile Special 1 x 2 Grille/.test(raw)) return 'grille';
  if (/^Tile Round 2 x 2/.test(raw)) return 'rtile';
  if (/^Plant, (Leaves|Bush|Shrub|Flower Stem|Tree)|^Plant Bush/.test(raw)) return 'bush';
  if (/^Minifig(ure)?$/.test(raw)) return 'fig';
  if ((m = s.match(/^Brick (\d+) x (\d+)$/))) return sz('brick', m[1], m[2]);
  if ((m = s.match(/^(?:Plate|Baseplate) (\d+) x (\d+)(?: with Rounded Corners)?$/))) return sz('plate', m[1], m[2]);
  if ((m = s.match(/^Tile (\d+) x (\d+)(?: with Groove)?$/))) return sz('tile', m[1], m[2]);
  if ((m = s.match(/^Slope 45° 2 x (\d)$/))) return TYPES['s' + m[1]] ? 's' + m[1] : null;
  if (/^Slope Inverted 45° 2 x 1$/.test(s)) return 's1i';
  if (/^Slope 30° 1 x 1 x 2\/3/.test(s)) return 'sc';
  if (/^Brick Round 1 x 1(?: Open Stud| with Hollow Stud)?$/.test(s)) return 'r1';
  if (/^Plate Round 1 x 1(?: Open Stud| with Hollow Stud)?$/.test(s)) return 'rp1';
  if (/^Brick Round 2 x 2(?: Open Stud| with Hollow Stud)?$/.test(s)) return 'r2';
  if (/^Plate Round 2 x 2(?: Open Stud| with Hollow Stud)?$/.test(s)) return 'rp2';
  if (/^Cone 1 x 1(?: Open Stud| with Hollow Stud)?$/.test(s)) return 'cone';
  return null;
}

// petite traduction des noms courants pour l'affichage
const WORDS = [
  [/\bBrick\b/g, 'Brique'], [/\bPlate\b/g, 'Plaque'], [/\bTile\b/g, 'Tuile'], [/\bSlope\b/g, 'Pente'], [/\bInverted\b/g, 'inversée'], [/\bCurved\b/g, 'courbe'],
  [/\bRound\b/g, 'ronde'], [/\bWedge\b/g, 'biseau'], [/\bModified\b/g, 'modifiée'], [/\bwith\b/g, 'avec'], [/\band\b/g, 'et'], [/\bWheel\b/g, 'Roue'],
  [/\bTyre\b|\bTire\b/g, 'Pneu'], [/\bWindow\b/g, 'Fenêtre'], [/\bDoor\b/g, 'Porte'], [/\bGlass\b/g, 'Vitre'], [/\bHinge\b/g, 'Charnière'], [/\bBracket\b/g, 'Équerre'],
  [/\bStuds?\b/g, 'tenon(s)'], [/\bOpen\b/g, 'creux'], [/\bBar\b/g, 'Barre'], [/\bClip\b/g, 'pince'], [/\bHole\b/g, 'trou'], [/\bAxle\b/g, 'axe'], [/\bPin\b/g, 'goujon'],
  [/\bMinifig\b/g, 'Figurine'], [/\bHair\b/g, 'cheveux'], [/\bHelmet\b/g, 'casque'], [/\bFence\b/g, 'barrière'], [/\bPanel\b/g, 'Panneau'], [/\bSide\b/g, 'côté'], [/\bCorner\b/g, 'coin'],
  [/\bJumper\b/g, 'décalage'], [/\bGrille\b/g, 'grille'], [/\bArch\b/g, 'Arche'], [/\bCylinder\b/g, 'Cylindre'], [/\bDish\b/g, 'Parabole'], [/\bFlower\b/g, 'Fleur'], [/\bPlant\b/g, 'Plante'], [/\bLeaves\b/g, 'feuilles'],
];
export const frName = (name) => WORDS.reduce((s, [a, b]) => s.replace(a, b), String(name || '')).replace(/ x /g, '×');

const CAT_ICON = { 13: '🧍', 27: '🔧', 59: '🙂', 60: '👕', 61: '👖', 65: '🎩', 28: '🌿', 29: '🛞', 16: '🚪', 47: '🛩️', 35: '⛵', 36: '🚗', 32: '🪜', 38: '🚩', 33: '🪨', 56: '🔨' };
export const catIcon = (cat) => CAT_ICON[cat] || (cat >= 40 && cat <= 55 || [8, 12, 25, 26].includes(cat) ? '⚙️' : '🧩');
export const catName = (cat) => CAT?.cats?.[cat] || 'Pièces spéciales';

// liste de référence des pièces de base (numéros) pour guider la reconnaissance
export function basicReference() {
  if (!CAT) return '';
  const per = {};
  for (const p of CAT.by.values()) { const t = typeFromName(p.name); if (t && (per[t] = per[t] || []).length < 2) per[t].push(p.num); }
  return Object.entries(per).map(([t, nums]) => `${nums.join(' / ')} = ${TYPES[t].fr} (${t})`).join('\n');
}
