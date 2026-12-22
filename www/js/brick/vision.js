// Reconnaissance des pièces sur une photo avec Claude (vision).
// Pour voir aussi les petites pièces, on envoie la photo entière + 4 zooms (un par quart de la photo).
// La clé API est celle du coach IA : elle reste sur l'appareil (localStorage), jamais dans le code.
import { getClient, explain, AiError, hasKey } from '../english/ai.js';
import { TYPES, TYPE_IDS, COLORS, COLOR_IDS } from './parts.js';

export { hasKey };
export const VISION_MODEL = 'claude-opus-5-6'; // le meilleur modèle pour compter précisément des petites pièces
const PRICE = { in: 4 / 1e6, out: 20 / 1e6 };
const USAGE = 'kga.brickUsage';
export function visionCost() { try { return +localStorage.getItem(USAGE) || 0; } catch (e) { return 0; } }
function track(u) { const c = ((u?.input_tokens || 0) + (u?.cache_creation_input_tokens || 0)) * PRICE.in + (u?.cache_read_input_tokens || 0) * PRICE.in * 0.1 + (u?.output_tokens || 0) * PRICE.out; try { localStorage.setItem(USAGE, String(visionCost() + c)); } catch (e) {} return c; }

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
const CATALOG = TYPE_IDS.map((id) => {
  const T = TYPES[id];
  const desc = {
    brick: `brick, ${T.w}x${T.d} studs, standard height`, plate: `plate (1/3 brick height), ${T.w}x${T.d} studs`, tile: `smooth tile without studs (plate height), ${T.w}x${T.d}`,
    slope: T.cheese ? '1x1 cheese slope (small wedge, plate height)' : T.inv ? 'inverted 45° slope 2x1' : `45° slope, ${T.w} studs wide, 2 deep (one row of studs + slope)`,
    round: `round ${T.h === 3 ? 'brick' : 'plate'} ${T.w}x${T.d}`, cone: '1x1 cone', holder: '2x2 plate with wheel pins/axles on the sides', wheel: 'wheel with tyre (count each wheel)',
  }[T.kind];
  return `- ${id}: ${desc}`;
}).join('\n');
const PALETTE = COLOR_IDS.map((c) => `- ${c}: ${COLORS[c].fr} (${COLORS[c].hex})`).join('\n');

const SYSTEM = `You are an expert at identifying and counting LEGO-compatible construction bricks in photos.
The user photographed a pile of loose pieces. You receive the WHOLE photo first, then 4 zoomed crops of the same photo: zone 1 = top-left quarter, zone 2 = top-right, zone 3 = bottom-left, zone 4 = bottom-right. The 4 zones do not overlap and together cover the whole photo.

Method:
1. Look at the whole photo to understand the scene, the scale (stud size) and the lighting.
2. Go through each zone carefully, piece by piece. Count each piece in the zone that contains its centre (use the whole photo to avoid counting a piece cut by a zone border twice).
3. Identify the exact size by counting studs (length x width) and distinguish bricks (tall) from plates (thin, 1/3 height) and tiles (thin, no studs). Look at the side profile when the piece is seen from the side.
4. Pieces upside down or seen from the side still count: use the tubes underneath and the proportions to recognise them.
5. Partly hidden pieces count if you can identify them reasonably; give your best guess of the size.

Allowed piece types (use these ids only):
${CATALOG}

Allowed colours (map each piece to the closest one):
${PALETTE}

Pieces that match none of the types (minifigures, technic beams, special parts, windows, doors...) go in "others" with a short French description; never force them into a wrong type.
Group identical pieces (same type and colour) into one entry with the total count. Be exhaustive: missing pieces is worse than a small error on a size.
"hidden_estimate": rough number of pieces that are probably hidden under others. "advice_fr": one or two short tips in French to take a better photo next time (only if useful, else empty).`;

const S = { type: 'string' }, I = { type: 'integer' };
const SCHEMA = {
  type: 'object', additionalProperties: false, required: ['pieces', 'others', 'hidden_estimate', 'advice_fr'],
  properties: {
    pieces: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['type', 'color', 'count', 'confidence'], properties: { type: { type: 'string', enum: TYPE_IDS }, color: { type: 'string', enum: COLOR_IDS }, count: I, confidence: { type: 'string', enum: ['high', 'medium', 'low'] } } } },
    others: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['desc_fr', 'count'], properties: { desc_fr: S, count: I } } },
    hidden_estimate: I, advice_fr: S,
  },
};

export async function analyze(img, { onStatus } = {}) {
  if (!hasKey()) throw new AiError('nokey', 'Aucune clé API Claude enregistrée.');
  const c = await getClient();
  const im = (d) => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: d } });
  const content = [
    { type: 'text', text: 'Whole photo:' }, im(img.full),
    ...img.zones.flatMap((z, i) => [{ type: 'text', text: `Zone ${i + 1} (${['top-left', 'top-right', 'bottom-left', 'bottom-right'][i]}):` }, im(z)]),
    { type: 'text', text: 'List and count every piece.' },
  ];
  const params = {
    model: VISION_MODEL, max_tokens: 32000, system: SYSTEM,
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
    track(r.usage);
    if (r.stop_reason !== 'schema_enforcement_failed') break;
  }
  if (r.stop_reason === 'refusal') throw new AiError('refusal', 'Claude n\'a pas pu analyser cette photo. Essaie une autre photo.');
  if (r.stop_reason === 'max_tokens') throw new AiError('long', 'Trop de pièces d\'un coup : prends le tas en plusieurs photos.');
  if (r.stop_reason === 'schema_enforcement_failed') throw new AiError('parse', 'Réponse illisible, réessaie.');
  const txt = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  let data; try { data = JSON.parse(txt); } catch (e) { throw new AiError('parse', 'Réponse illisible, réessaie.'); }
  data.pieces = (data.pieces || []).filter((p) => TYPES[p.type] && COLORS[p.color] && p.count > 0);
  return data;
}
