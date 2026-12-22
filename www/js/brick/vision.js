// Reconnaissance des pièces sur une photo avec Claude (vision).
// Pour voir aussi les petites pièces, on envoie la photo entière + 4 zooms (un par quart de la photo).
// La clé API est celle du coach IA : elle reste sur l'appareil (localStorage), jamais dans le code.
import { getClient, explain, AiError, hasKey } from '../english/ai.js';
import { TYPES, TYPE_IDS, COLORS, COLOR_IDS } from './parts.js';
import { loadCatalog, findPart, typeFromName, basicReference } from './catalog.js';

export { hasKey };
// mode économique par défaut ; mode précis (plus cher) proposé si la reconnaissance ne suffit pas
export const VISION_MODELS = {
  eco: { id: 'claude-sonnet-5-6', label: 'économique', price: { in: 2 / 1e6, out: 10 / 1e6 }, cost: '0,05 à 0,15 $' },
  pro: { id: 'claude-opus-5-6', label: 'précis', price: { in: 4 / 1e6, out: 20 / 1e6 }, cost: '0,10 à 0,30 $' },
};
const USAGE = 'kga.brickUsage';
export function visionCost() { try { return +localStorage.getItem(USAGE) || 0; } catch (e) { return 0; } }
function track(u, PRICE) { const c = ((u?.input_tokens || 0) + (u?.cache_creation_input_tokens || 0)) * PRICE.in + (u?.cache_read_input_tokens || 0) * PRICE.in * 0.1 + (u?.output_tokens || 0) * PRICE.out; try { localStorage.setItem(USAGE, String(visionCost() + c)); } catch (e) {} return c; }

// ---------- préparation des images ----------
async function loadImage(file) {
  if (window.createImageBitmap) { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) {} }
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('Image illisible')); im.src = URL.createObjectURL(file); });
}
function crop(img, sx, sy, sw, sh, max = 1568) {
  const k = Math.min(1, max / Math.max(sw, sh)), c = document.createElement('canvas');
  c.width = Math.round(sw * k); c.height = Math.round(sh * k);
  c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.86).split(',')[1];
}
export async function prepare(file) {
  const img = await loadImage(file), W = img.width, H = img.height;
  const thumb = (() => { const k = 360 / Math.max(W, H), c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.8); })();
  const full = crop(img, 0, 0, W, H);
  const hw = W / 2, hh = H / 2, ov = 0; // pas de chevauchement : chaque pièce compte une seule fois
  const zones = [[0, 0], [hw, 0], [0, hh], [hw, hh]].map(([x, y]) => crop(img, x - ov, y - ov, hw + ov, hh + ov));
  return { thumb, full, zones, w: W, h: H };
}

// ---------- requête ----------
const PALETTE = COLOR_IDS.map((c) => `- ${c}: ${COLORS[c].fr} (${COLORS[c].hex})`).join('\n');

function systemPrompt(cat) {
  return `You are an expert LEGO parts identifier (like a BrickLink / Rebrickable cataloguer).
The user photographed a pile of loose pieces, usually from modern sets (City, Friends, Ninjago, Technic, minifigures...): expect many plates, tiles, brackets, slopes, special parts and minifigure pieces, not only classic bricks.
You receive the WHOLE photo first, then 4 zoomed crops: zone 1 = top-left quarter, zone 2 = top-right, zone 3 = bottom-left, zone 4 = bottom-right (they overlap very slightly at the borders).

Method:
1. Look at the whole photo to understand the scene, the scale (stud size) and the lighting.
2. Go through each zone carefully, piece by piece. Count each piece once, in the zone that contains its centre.
3. Identify each piece by its official LEGO design number as used by Rebrickable / BrickLink (e.g. 3023 = Plate 1 x 2, 3069b = Tile 1 x 2, 3039 = Slope 45° 2 x 2, 99780 = Bracket 1 x 2 - 1 x 2 Inverted, 6141/4073 = Plate Round 1 x 1, 2412b = Tile 1 x 2 Grille, 3062b = Brick Round 1 x 1, 4865 = Panel 1 x 2 x 1, 973 = minifig torso). Count studs to get sizes; distinguish bricks (tall), plates (1/3 height) and tiles (no studs).
4. Every piece counts: special parts, Technic, wheels, windows, minifigure parts (heads, torsos, legs, hair, hats, accessories), plants, animals. A complete assembled minifigure counts as one "Minifigure" (part_num "minifig"). Pieces still attached together: list each piece you can identify.
5. If you are unsure of the exact number, give the closest standard part and set confidence "low". If you really cannot give a number, use part_num "?" with a precise English name.
6. "build_type": if the piece is (or behaves exactly like) one of these shapes (basic parts and common City parts: windows, doors, windscreens, mudguards, tyres, curved slopes, bars, fences, headlight bricks, jumpers, grille tiles, round tiles, plants, minifigures), give its id, otherwise "none":
${cat}

Allowed colours (map each piece to the closest one):
${PALETTE}

Group identical pieces (same part and colour) into one entry with the total count. Be exhaustive: missing pieces is worse than a small error on a size.
"hidden_estimate": rough number of pieces probably hidden under others. "advice_fr": one or two short tips in French to take a better photo next time (only if useful, else empty).`;
}

const S = { type: 'string' }, I = { type: 'integer' };
const SCHEMA = {
  type: 'object', additionalProperties: false, required: ['pieces', 'hidden_estimate', 'advice_fr'],
  properties: {
    pieces: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['part_num', 'name', 'build_type', 'color', 'count', 'confidence'], properties: {
      part_num: S, name: S, build_type: { type: 'string', enum: [...TYPE_IDS, 'none'] }, color: { type: 'string', enum: COLOR_IDS }, count: I, confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    } } },
    hidden_estimate: I, advice_fr: S,
  },
};

export async function analyze(img, { onStatus, mode = 'eco' } = {}) {
  const M = VISION_MODELS[mode] || VISION_MODELS.eco;
  if (!hasKey()) throw new AiError('nokey', 'Aucune clé API Claude enregistrée.');
  const c = await getClient();
  onStatus?.('Chargement du catalogue…');
  try { await loadCatalog(); } catch (e) { /* hors ligne : on garde les noms donnés par Claude */ }
  const im = (d) => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } });
  const content = [
    { type: 'text', text: 'Whole photo:' }, im(img.full),
    ...img.zones.flatMap((z, i) => [{ type: 'text', text: `Zone ${i + 1} (${['top-left', 'top-right', 'bottom-left', 'bottom-right'][i]}):` }, im(z)]),
    { type: 'text', text: 'Identify and count every piece.' },
  ];
  const params = {
    model: M.id, max_tokens: 64000, system: systemPrompt(basicReference() || TYPE_IDS.map((t) => `${t} = ${TYPES[t].fr}`).join('\n')),
    messages: [{ role: 'user', content }],
    output_config: { effort: 'high', format: { type: 'json_schema', schema: SCHEMA } },
    betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
  };
  let r;
  for (let attempt = 0; attempt < 2; attempt++) {
    onStatus?.(attempt ? 'Nouvel essai…' : 'Claude examine les pièces…');
    try {
      const api = c.beta.messages;
      r = api.stream ? await api.stream(params).finalMessage() : await api.create(params);
    } catch (e) { throw explain(e); }
    track(r.usage, M.price);
    if (r.stop_reason !== 'schema_enforcement_failed') break;
  }
  if (r.stop_reason === 'refusal') throw new AiError('refusal', 'Claude n\'a pas pu analyser cette photo. Essaie une autre photo.');
  if (r.stop_reason === 'max_tokens') throw new AiError('long', 'Trop de pièces d\'un coup : prends le tas en plusieurs photos.');
  if (r.stop_reason === 'schema_enforcement_failed') throw new AiError('parse', 'Réponse illisible, réessaie.');
  const txt = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  let data; try { data = JSON.parse(txt); } catch (e) { throw new AiError('parse', 'Réponse illisible, réessaie.'); }
  data.pieces = (data.pieces || []).filter((p) => COLORS[p.color] && p.count > 0).map(normalize);
  return data;
}

// rattache chaque pièce au référentiel : nom officiel, catégorie, et type utilisable pour construire
export function normalize(p) {
  const ref = p.part_num === 'minifig' ? null : findPart(p.part_num);
  const name = ref?.name || p.name || 'Pièce';
  const type = p.part_num === 'minifig' ? 'fig' : typeFromName(name) || (TYPES[p.build_type] ? p.build_type : null);
  const part = ref?.num || (p.part_num && p.part_num !== '?' ? String(p.part_num).toLowerCase() : 'n:' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40));
  return { type, part, name, cat: ref?.cat || (p.part_num === 'minifig' ? 13 : 0), color: p.color, count: p.count, confidence: p.confidence, known: !!ref };
}
