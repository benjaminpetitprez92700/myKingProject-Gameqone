// Traduction hors connexion : appui long (ou clic droit) sur un mot anglais → info-bulle avec le sens du mot
// et la traduction de la phrase. Les traductions sont chargées à la première utilisation.
let PH = null, WD = null, loading = null;
const key = (s) => String(s).replace(/\*\*/g, '').replace(/_{3,}/g, '___').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
export const sentences = (s) => String(s).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+(?=["'(\[]?[A-Z0-9])/).map((x) => x.trim()).filter(Boolean);

export function loadTr() {
  if (!loading) loading = Promise.all([import('./data/fr_phrases.js'), import('./data/fr_words.js')]).then(([p, w]) => {
    PH = new Map(Object.entries(p.default).map(([k, v]) => [key(k), v]));
    WD = w.default;
  }).catch(() => { PH = new Map(); WD = {}; });
  return loading;
}
// traduction d'une phrase / d'un bloc (phrase par phrase si besoin)
export function trText(s) {
  if (!PH) return null;
  const t = String(s).replace(/^[A-D]\s+(?=\S)/, ''); // lettre d'option TOEIC
  const whole = PH.get(key(t)); if (whole) return whole;
  const parts = sentences(t).map((x) => PH.get(key(x)));
  return parts.length && parts.every(Boolean) ? parts.join(' ') : parts.some(Boolean) ? parts.map((x) => x || '…').join(' ') : null;
}
// sens d'un mot (avec quelques formes fléchies)
export function trWord(w) {
  if (!WD) return null;
  w = w.toLowerCase().replace(/[’]/g, "'").replace(/^'+|'+$/g, '');
  const tries = [w, w.replace(/'s$/, ''), w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/ing$/, ''), w.replace(/ing$/, 'e'), w.replace(/ly$/, '')];
  for (const t of tries) if (WD[t]) return { w: t, fr: WD[t] };
  return null;
}

const BLOCK = 'p, li, button, label, summary, h2, h3, h4, .en-q, .en-front, .en-back, .en-exl, .en-row span, .en-vocab > div, .en-model, .en-spot, .en-dict, .en-hint, .en-card, td, div';
function caretAt(x, y) {
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); return r && { node: r.startContainer, offset: r.startOffset }; }
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p && { node: p.offsetNode, offset: p.offset }; }
  return null;
}
function lookupAt(x, y) {
  const c = caretAt(x, y); if (!c || c.node.nodeType !== 3) return null;
  const txt = c.node.textContent;
  let a = c.offset, b = c.offset;
  while (a > 0 && /[A-Za-z'’-]/.test(txt[a - 1])) a--;
  while (b < txt.length && /[A-Za-z'’-]/.test(txt[b])) b++;
  const word = txt.slice(a, b).replace(/^['’-]+|['’-]+$/g, '');
  const block = c.node.parentElement.closest(BLOCK) || c.node.parentElement;
  // position du mot dans le bloc, pour retrouver sa phrase
  const r = document.createRange(); r.setStart(block, 0); r.setEnd(c.node, a);
  const before = r.toString().length;
  const full = block.innerText || block.textContent;
  let acc = 0, sentence = full;
  for (const s of sentences(full)) { const i = full.indexOf(s, acc); if (i >= 0 && before >= i && before <= i + s.length) { sentence = s; break; } if (i >= 0) acc = i + s.length; }
  return { word, sentence, block: full };
}

let bubble = null;
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function hide() { bubble?.remove(); bubble = null; }
async function show(x, y) {
  const info = lookupAt(x, y); if (!info || !/[A-Za-z]/.test(info.word + info.sentence)) return false;
  await loadTr();
  const w = info.word ? trWord(info.word) : null;
  const s = trText(info.sentence) || (info.sentence !== info.block ? trText(info.block) : null);
  if (!w && !s) return false;
  hide();
  bubble = document.createElement('div'); bubble.className = 'en-tip';
  bubble.innerHTML = `${w ? `<div class="en-tip-w"><b>${esc(info.word)}</b> → ${esc(w.fr)}</div>` : ''}${s ? `<div class="en-tip-s">🇫🇷 ${esc(s)}</div>` : ''}<small>Appuie ailleurs pour fermer</small>`;
  document.body.appendChild(bubble);
  const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
  bubble.style.left = `${Math.max(8, Math.min(window.innerWidth - bw - 8, x - bw / 2))}px`;
  bubble.style.top = `${y - bh - 18 > 8 ? y - bh - 18 : Math.min(window.innerHeight - bh - 8, y + 24)}px`;
  try { navigator.vibrate?.(10); } catch (e) {}
  return true;
}

// installe le geste sur une zone (une seule fois)
export function enableTranslate(root) {
  if (root.dataset.tr) return; root.dataset.tr = '1';
  let timer = 0, start = null, fired = false;
  root.addEventListener('pointerdown', (e) => {
    if (bubble && !bubble.contains(e.target)) hide();
    if (e.target.closest('input, textarea')) return;
    fired = false; start = { x: e.clientX, y: e.clientY };
    clearTimeout(timer);
    timer = setTimeout(async () => { fired = await show(start.x, start.y); }, 480);
  }, true);
  const cancel = (e) => { if (start && e && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) clearTimeout(timer); };
  root.addEventListener('pointermove', cancel, true);
  root.addEventListener('pointerup', () => clearTimeout(timer), true);
  root.addEventListener('pointercancel', () => clearTimeout(timer), true);
  // l'appui long ne doit pas valider une réponse
  root.addEventListener('click', (e) => { if (fired) { e.stopPropagation(); e.preventDefault(); fired = false; } }, true);
  root.addEventListener('contextmenu', (e) => { if (e.target.closest('input, textarea')) return; e.preventDefault(); clearTimeout(timer); show(e.clientX, e.clientY); });
  document.addEventListener('scroll', hide, true);
}

// bouton « 🇫🇷 Traduire » : affiche la traduction sous chaque paragraphe d'un texte
export async function toggleBlockTr(container, btn) {
  const on = container.classList.toggle('en-tr-on');
  btn.textContent = on ? '🇫🇷 Masquer la traduction' : '🇫🇷 Traduire';
  if (!on) { container.querySelectorAll('.en-trp').forEach((x) => x.remove()); return; }
  await loadTr();
  container.querySelectorAll('p').forEach((p) => {
    if (p.classList.contains('en-trp')) return;
    const t = trText(p.innerText.replace(/^[^:]{1,20}:\s*/, (m) => (/^[A-Z][a-z]+( [A-Z][a-z]+)?\s*:\s*$/.test(m) ? '' : m)));
    if (t) p.insertAdjacentHTML('afterend', `<p class="en-trp">${esc(t)}</p>`);
  });
}
