// Animation d'ouverture : un château se construit brique par brique sous le titre.
import { Viewer } from './render.js';
import { MODELS } from './models.js';
import { plan } from './plan.js';
import { TYPE_IDS, COLOR_IDS, key } from './parts.js';

export function playBrickIntro({ fx } = {}) {
  const inv = {}; for (const t of TYPE_IDS) for (const c of COLOR_IDS) inv[key(t, c)] = 999;
  const m = MODELS.find((x) => x.id === 'castle3d') || MODELS[0];
  let p; try { p = plan(m, 1, inv); } catch (e) { return; }
  const el = document.createElement('div');
  el.className = 'bk-intro';
  const title = 'Bâtisseur de briques';
  const cols = ['#d8202b', '#1f5bc6', '#f6c90e', '#1f8a3c', '#ff8a1f', '#ffffff'];
  el.innerHTML = `<canvas></canvas>
    <div class="bk-ititle">${(() => { let i = 0; return title.split(' ').map((w) => `<b class="w">${[...w].map((ch) => { i++; return `<span style="--d:${(0.25 + i * 0.07).toFixed(2)}s;--c:${cols[i % cols.length]}">${ch}</span>`; }).join('')}</b>`).join(' '); })()}</div>
    <p class="bk-isub">Photographie tes pièces · construis en 3D</p>
    <div class="bk-icount"><b>0</b> pièces</div>
    <button class="bk-iskip">Passer ›</button>`;
  document.body.appendChild(el);
  const v = new Viewer(el.querySelector('canvas'), { auto: true });
  v.setPlan(p); v.az = 0.3; v.el = 0.45; v.zoom = 1.15;
  v.meshes.forEach((mm) => (mm.visible = false));
  const N = p.steps.length, cnt = el.querySelector('.bk-icount b');
  let i = 0, done = false, placed = 0;
  const per = Math.max(110, Math.min(220, 4200 / N));
  const tick = setInterval(() => {
    if (i >= N) { clearInterval(tick); v.showAll(); el.classList.add('fin'); fx?.win?.(); setTimeout(close, 2200); return; }
    v.showStep(i, true); placed += p.steps[i].parts.length; cnt.textContent = placed; if (i % 3 === 0) fx?.tick?.(); i++;
  }, per);
  requestAnimationFrame(() => el.classList.add('show'));
  function close() {
    if (done) return; done = true; clearInterval(tick);
    el.classList.remove('show'); el.classList.add('out');
    setTimeout(() => { v.dispose(); el.remove(); }, 500);
  }
  el.addEventListener('click', close);
  return close;
}
