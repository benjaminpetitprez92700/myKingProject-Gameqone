// Mini générateur PDF (A4, polices Helvetica intégrées au lecteur, accents en WinAnsi) + rendu HTML,
// à partir d'une même description du document : une liste de blocs.
//   { t:'head', title, sub, right:[lignes] }       en-tête coloré
//   { t:'h', text }                                 titre de section
//   { t:'kv', cols:[ [[label, valeur], …], … ] }     colonnes d'informations
//   { t:'table', head:[…], rows:[[…]], w:[…], align:[…], bold:[index de lignes], foot:[…] }
//   { t:'total', rows:[[label, valeur, fort?]] }     encadré des totaux
//   { t:'p', text, small }                          paragraphe

const HW = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
const BASE = { 'à': 'a', 'â': 'a', 'ä': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'î': 'i', 'ï': 'i', 'ô': 'o', 'ö': 'o', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 'c', 'À': 'A', 'Â': 'A', 'É': 'E', 'È': 'E', 'Ê': 'E', 'Î': 'I', 'Ô': 'O', 'Ù': 'U', 'Û': 'U', 'Ç': 'C', 'œ': 'o', 'Œ': 'O' };
const CP = { '€': 0x80, '‚': 0x82, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, 'œ': 0x9c, 'Œ': 0x8c, '\u00a0': 0xa0, '\u202f': 0x20 };
function cw(ch, bold) {
  let c = ch.charCodeAt(0);
  if (BASE[ch]) c = BASE[ch].charCodeAt(0);
  const w = c >= 32 && c <= 126 ? HW[c - 32] : 556;
  return bold ? w * 1.06 : w;
}
export const textW = (s, size, bold) => [...String(s).replace(/[−≤≥⚠→✓✔]/g, (c) => SUBST[c])].reduce((a, ch) => a + cw(ch, bold), 0) * size / 1000;
const SUBST = { '−': '-', '≤': '<=', '≥': '>=', '⚠': '(!)', '→': '->', '✓': 'v', '✔': 'v' };
function enc(s) {
  let o = '';
  for (const ch of String(s).replace(/[−≤≥⚠→✓✔]/g, (c) => SUBST[c])) {
    let c = CP[ch] ?? ch.charCodeAt(0);
    if (c > 255) c = 63;
    const x = String.fromCharCode(c);
    o += x === '(' || x === ')' || x === '\\' ? '\\' + x : x;
  }
  return o;
}
function wrap(s, size, maxW, bold) {
  const out = []; let line = '';
  for (const w of String(s).split(/\s+/)) { const t = line ? line + ' ' + w : w; if (textW(t, size, bold) > maxW && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line); return out.length ? out : [''];
}
const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((v) => v.toFixed(3)).join(' '); };

export function toPDF(blocks, { title = 'Document', footer = '' } = {}) {
  const PW = 595.28, PH = 841.89, M = 36, CW = PW - 2 * M;
  const pages = []; let ops = [], y = PH - M;
  const newPage = () => { if (ops.length) pages.push(ops); ops = []; y = PH - M; };
  const need = (h) => { if (y - h < M + 18) newPage(); };
  const txt = (s, x, yy, size = 8, bold = false, col = '#1a1a2e') => ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb(col)} rg ${x.toFixed(2)} ${yy.toFixed(2)} Td (${enc(s)}) Tj ET`);
  const rect = (x, yy, w, h, fill, stroke) => ops.push(`${fill ? rgb(fill) + ' rg ' : ''}${stroke ? rgb(stroke) + ' RG 0.6 w ' : ''}${x.toFixed(2)} ${yy.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${fill && stroke ? 'B' : fill ? 'f' : 'S'}`);
  const line = (x1, y1, x2, y2, col = '#c9cfe0') => ops.push(`${rgb(col)} RG 0.5 w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
  const cell = (s, x, w, yy, size, bold, align, col) => { let t = String(s ?? ''); while (t.length > 1 && textW(t, size, bold) > w - 4) t = t.slice(0, -2) + '…'; const tw = textW(t, size, bold); txt(t, align === 'r' ? x + w - 2 - tw : align === 'c' ? x + (w - tw) / 2 : x + 2, yy, size, bold, col); };
  for (const b of blocks) {
    if (b.t === 'head') {
      const lines = b.right || [], h = Math.max(54, 20 + lines.length * 10);
      need(h + 8); rect(M, y - h, CW, h, '#1f2a5c');
      txt(b.title, M + 12, y - 24, 16, true, '#ffffff'); if (b.sub) txt(b.sub, M + 12, y - 38, 8.5, false, '#cfd6f5');
      lines.forEach((l, i) => cell(l, M + CW * 0.5, CW * 0.5 - 10, y - 16 - i * 10, 8, i === 0, 'r', '#ffffff'));
      y -= h + 10;
    } else if (b.t === 'h') {
      need(24); rect(M, y - 15, CW, 15, '#e8ecf8'); txt(b.text, M + 6, y - 11, 9, true, '#1f2a5c'); y -= 21;
    } else if (b.t === 'kv') {
      const n = b.cols.length, colW = CW / n, rows = Math.max(...b.cols.map((c) => c.length));
      need(rows * 11 + 6);
      b.cols.forEach((col, ci) => col.forEach(([k, v], ri) => { const x = M + ci * colW; cell(k, x, colW * 0.42, y - 9 - ri * 11, 7.5, true, 'l', '#555a70'); cell(v, x + colW * 0.42, colW * 0.58, y - 9 - ri * 11, 7.5, false, 'l'); }));
      y -= rows * 11 + 6;
    } else if (b.t === 'table') {
      const tw = b.w.reduce((a, v) => a + v, 0), ws = b.w.map((v) => (v / tw) * CW), xs = ws.map((_, i) => M + ws.slice(0, i).reduce((a, v) => a + v, 0));
      const head = () => { need(16); rect(M, y - 14, CW, 14, '#1f2a5c'); b.head.forEach((h, i) => cell(h, xs[i], ws[i], y - 10, 7, true, b.align?.[i] || 'l', '#ffffff')); y -= 14; };
      head();
      b.rows.forEach((r, ri) => {
        if (y - 12 < M + 18) { newPage(); head(); }
        const bold = b.bold?.includes(ri), grp = b.group?.includes(ri);
        if (grp) rect(M, y - 12, CW, 12, '#f2f4fa'); else if (ri % 2) rect(M, y - 12, CW, 12, '#fafbfe');
        r.forEach((v, i) => cell(v, xs[i], ws[i], y - 9, 7, bold || grp, b.align?.[i] || 'l', grp ? '#1f2a5c' : '#1a1a2e'));
        y -= 12;
      });
      if (b.foot) { need(14); rect(M, y - 13, CW, 13, '#dfe5f5'); b.foot.forEach((v, i) => cell(v, xs[i], ws[i], y - 9.5, 7.5, true, b.align?.[i] || 'l')); y -= 13; }
      line(M, y, M + CW, y); y -= 8;
    } else if (b.t === 'total') {
      const h = b.rows.length * 15 + 8; need(h + 4);
      rect(M + CW * 0.45, y - h, CW * 0.55, h, '#f6f7fc', '#c9cfe0');
      b.rows.forEach(([k, v, strong], i) => { const yy = y - 14 - i * 15; if (strong) rect(M + CW * 0.45 + 3, yy - 4, CW * 0.55 - 6, 14, '#ffe27a'); cell(k, M + CW * 0.45 + 6, CW * 0.33, yy, strong ? 10 : 8.5, !!strong, 'l'); cell(v, M + CW * 0.78, CW * 0.22 - 8, yy, strong ? 10 : 8.5, true, 'r'); });
      y -= h + 10;
    } else if (b.t === 'p') {
      const size = b.small ? 6.8 : 8, ls = wrap(b.text, size, CW, b.bold);
      need(ls.length * (size + 2.5) + 4); ls.forEach((l) => { txt(l, M, y - size, size, !!b.bold, b.small ? '#5a5f75' : '#1a1a2e'); y -= size + 2.5; }); y -= 4;
    }
  }
  pages.push(ops);
  // pied de page
  pages.forEach((p, i) => { p.push(`BT /F1 6.5 Tf ${rgb('#8a8fa8')} rg ${M} 22 Td (${enc(footer)}) Tj ET`); const s = `Page ${i + 1} / ${pages.length}`; p.push(`BT /F1 6.5 Tf ${rgb('#8a8fa8')} rg ${(PW - M - textW(s, 6.5)).toFixed(2)} 22 Td (${enc(s)}) Tj ET`); });
  // assemblage des objets PDF
  const objs = [];
  const add = (s) => { objs.push(s); return objs.length; };
  const cat = add(null), pagesId = add(null), f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'), f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = pages.map((p) => { const st = p.join('\n'); const c = add(`<< /Length ${st.length} >>\nstream\n${st}\nendstream`); return add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`); });
  objs[cat - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map((k) => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  const info = add(`<< /Title (${enc(title)}) /Producer (King Game Arena) >>`);
  let out = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${off.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}`;
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return bytes;
}

// rendu HTML (aperçu à l'écran) des mêmes blocs
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function toHTML(blocks) {
  return `<div class="pd-doc">${blocks.map((b) => {
    if (b.t === 'head') return `<div class="pd-head"><div><b>${esc(b.title)}</b><small>${esc(b.sub || '')}</small></div><div class="pd-hr">${(b.right || []).map((l, i) => (i ? `<span>${esc(l)}</span>` : `<b>${esc(l)}</b>`)).join('')}</div></div>`;
    if (b.t === 'h') return `<h5 class="pd-h">${esc(b.text)}</h5>`;
    if (b.t === 'kv') return `<div class="pd-kv">${b.cols.map((c) => `<dl>${c.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`).join('')}</div>`;
    if (b.t === 'table') return `<div class="pd-tw"><table class="pd-t"><thead><tr>${b.head.map((h, i) => `<th class="${b.align?.[i] || ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r, ri) => `<tr class="${b.group?.includes(ri) ? 'g' : ''} ${b.bold?.includes(ri) ? 'b' : ''}">${r.map((v, i) => `<td class="${b.align?.[i] || ''}">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>${b.foot ? `<tfoot><tr>${b.foot.map((v, i) => `<td class="${b.align?.[i] || ''}">${esc(v)}</td>`).join('')}</tr></tfoot>` : ''}</table></div>`;
    if (b.t === 'total') return `<div class="pd-tot">${b.rows.map(([k, v, s]) => `<div class="${s ? 's' : ''}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`;
    if (b.t === 'p') return `<p class="pd-p ${b.small ? 'sm' : ''}">${esc(b.text)}</p>`;
    return '';
  }).join('')}</div>`;
}

// enregistre un fichier : sur le téléphone (dossier Documents/FichesDePaye + partage), sinon téléchargement du navigateur
const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
export async function saveFiles(files, folder = '') {
  // files : [{ name, bytes (Uint8Array) | text, mime }]
  const C = window.Capacitor, P = C?.Plugins;
  if (C?.isNativePlatform?.() && P?.Filesystem) {
    const uris = [];
    for (const f of files) {
      const bytes = f.bytes || new TextEncoder().encode(f.text);
      const path = `FichesDePaye/${folder ? folder + '/' : ''}${f.name}`;
      let r;
      try { r = await P.Filesystem.writeFile({ path, data: b64(bytes), directory: 'DOCUMENTS', recursive: true }); }
      catch (e) { r = await P.Filesystem.writeFile({ path, data: b64(bytes), directory: 'CACHE', recursive: true }); }
      uris.push(r.uri);
    }
    try { if (P.Share) await P.Share.share(uris.length > 1 ? { title: 'Fiches de paye', files: uris } : { title: files[0].name, url: uris[0] }); } catch (e) { /* partage annulé */ }
    return 'native';
  }
  for (const f of files) {
    const blob = new Blob([f.bytes || f.text], { type: f.mime || 'application/octet-stream' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    if (files.length > 1) await new Promise((r) => setTimeout(r, 350));
  }
  return 'web';
}
