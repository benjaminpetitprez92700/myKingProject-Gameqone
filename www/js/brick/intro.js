// Animation d'ouverture : un château se construit brique par brique sous le titre.
import { Viewer } from './render.js';
import { MODELS } from './models.js';
import { plan } from './plan.js';
import { TYPE_IDS, COLOR_IDS, key } from './parts.js';
import { isSoundOn } from '../fx.js';
import { stopMusic, isMusicOn } from '../music.js';

// petite musique joyeuse façon « jouet » : basse qui rebondit, arpèges en marimba, clochettes à la fin
function playJingle(total) {
  let A; try { A = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return () => {}; }
  const out = A.createGain(); out.gain.value = 0.32; out.connect(A.destination);
  const t0 = A.currentTime + 0.08, bpm = 132, b = 60 / bpm;
  const note = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const pluck = (m, t, d, type = 'triangle', v = 0.5) => {
    const o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.value = note(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.05);
  };
  const knock = (t, v = 0.35) => { const len = 0.06, buf = A.createBuffer(1, A.sampleRate * len, A.sampleRate), ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 4); const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; g.gain.value = v; s.buffer = buf; s.connect(f); f.connect(g); g.connect(out); s.start(t); };
  const chords = [[60, 64, 67], [65, 69, 72], [57, 60, 64], [67, 71, 74]];
  const bars = Math.max(2, Math.ceil(total / (b * 4)));
  for (let bar = 0; bar < bars; bar++) {
    const ch = chords[bar % 4], T = t0 + bar * 4 * b;
    pluck(ch[0] - 24, T, b * 0.9, 'square', 0.18); pluck(ch[0] - 12, T + 2 * b, b * 0.9, 'square', 0.15);
    for (let i = 0; i < 8; i++) { pluck(ch[i % 3] + (i >= 4 ? 12 : 0), T + i * b / 2, 0.35, 'triangle', 0.32); knock(T + i * b / 2, i % 2 ? 0.12 : 0.25); }
  }
  const end = t0 + bars * 4 * b;
  [72, 76, 79, 84].forEach((m, i) => { pluck(m, end + i * 0.09, 1.4, 'sine', 0.35); pluck(m + 12, end + i * 0.09, 0.8, 'triangle', 0.12); });
  pluck(48, end, 1.6, 'square', 0.15);
  return (fade = 0.4) => { try { out.gain.setTargetAtTime(0, A.currentTime, fade / 3); setTimeout(() => A.close(), fade * 1000 + 200); } catch (e) {} };
}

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
  let stopJ = () => {};
  if (isSoundOn() || isMusicOn()) { try { stopMusic(0.4); } catch (e) {} stopJ = playJingle((N * per) / 1000); }
  const tick = setInterval(() => {
    if (i >= N) { clearInterval(tick); v.showAll(); el.classList.add('fin'); fx?.win?.(); setTimeout(close, 2200); return; }
    v.showStep(i, true); placed += p.steps[i].parts.length; cnt.textContent = placed; if (i % 3 === 0) fx?.tick?.(); i++;
  }, per);
  requestAnimationFrame(() => el.classList.add('show'));
  function close() {
    if (done) return; done = true; clearInterval(tick); stopJ(1.2);
    el.classList.remove('show'); el.classList.add('out');
    setTimeout(() => { v.dispose(); el.remove(); }, 500);
  }
  el.addEventListener('click', close);
  return close;
}
