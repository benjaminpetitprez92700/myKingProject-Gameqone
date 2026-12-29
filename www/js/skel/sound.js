// Os & Flèches — bruitages et musique (synthétisés, rien à télécharger).
import { isSoundOn } from '../fx.js';
import { isMusicOn, stopMusic } from '../music.js';

let A = null, out = null, mus = null;
function ctx() {
  if (!A) { try { A = new (window.AudioContext || window.webkitAudioContext)(); out = A.createGain(); out.gain.value = 0.5; out.connect(A.destination); } catch (e) { return null; } }
  if (A.state === 'suspended') A.resume().catch(() => {});
  return A;
}
const note = (m) => 440 * Math.pow(2, (m - 69) / 12);
function tone(m, t, d, type = 'triangle', v = 0.3, dest = out, slide = 0) {
  const o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(note(m), t); if (slide) o.frequency.exponentialRampToValueAtTime(note(m + slide), t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + d + 0.05);
}
function noise(t, d, v = 0.3, f = 1200, q = 1, dest = out, type = 'bandpass') {
  const len = Math.max(1, Math.floor(A.sampleRate * d)), buf = A.createBuffer(1, len, A.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const s = A.createBufferSource(), fl = A.createBiquadFilter(), g = A.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = v;
  s.buffer = buf; s.connect(fl); fl.connect(g); g.connect(dest); s.start(t);
}

export const sfx = {
  shoot() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; noise(t, 0.12, 0.25, 2600, 2); tone(76, t, 0.08, 'square', 0.05, out, -12); },
  magic() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [84, 88, 91].forEach((m, i) => tone(m, t + i * 0.03, 0.18, 'sine', 0.12)); },
  hit() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; noise(t, 0.15, 0.4, 500, 1); tone(45, t, 0.18, 'sawtooth', 0.12, out, -8); tone(81, t, 0.12, 'triangle', 0.15); },
  kill() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [72, 76, 79, 84].forEach((m, i) => tone(m, t + i * 0.07, 0.25, 'triangle', 0.2)); noise(t, 0.4, 0.25, 300, 0.7); },
  wall() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; noise(t, 0.1, 0.35, 900, 3); tone(52, t, 0.25, 'square', 0.08, out, -5); },
  hurt() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; tone(57, t, 0.35, 'sawtooth', 0.18, out, -14); noise(t, 0.2, 0.3, 400, 0.8); },
  throw() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; noise(t, 0.22, 0.12, 700, 4); },
  pickup() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [79, 83, 86, 91].forEach((m, i) => tone(m, t + i * 0.05, 0.2, 'sine', 0.18)); },
  wave() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [55, 58, 62, 67].forEach((m, i) => tone(m, t + i * 0.12, 0.6, 'sawtooth', 0.08)); tone(43, t, 1, 'square', 0.1); },
  over() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [67, 63, 60, 55].forEach((m, i) => tone(m, t + i * 0.22, 0.5, 'triangle', 0.2)); },
  win() { if (!isSoundOn() || !ctx()) return; const t = A.currentTime; [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(m, t + i * 0.08, 0.4, 'triangle', 0.18)); },
  tap() { if (!isSoundOn() || !ctx()) return; tone(84, A.currentTime, 0.05, 'square', 0.05); },
};

// musique d'ambiance : orgue mineur + basse + percussions d'os, programmée mesure par mesure
// style : 'menu' (calme), 'game' (rythmé), 'boss' (plus rapide et grave) ; intensity 0..1 accélère
export function startMusic(style = 'game') {
  stopMusicLoop(0.2);
  if (!isMusicOn() || !ctx()) return;
  try { stopMusic(0.3); } catch (e) {}
  const g = A.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(style === 'menu' ? 0.22 : 0.26, A.currentTime + 1); g.connect(out);
  const bpm = { menu: 92, game: 118, boss: 138, intro: 104 }[style] || 118, b = 60 / bpm;
  const prog = style === 'boss' ? [[45, 48, 52], [46, 49, 53], [45, 48, 52], [44, 47, 51]] : [[45, 48, 52], [41, 45, 48], [43, 46, 50], [40, 44, 47]];
  let bar = 0, next = A.currentTime + 0.1;
  const sched = () => {
    while (next < A.currentTime + 0.6) {
      const ch = prog[bar % 4], T = next;
      // basse
      for (let i = 0; i < 4; i++) tone(ch[0] - 12, T + i * b, b * 0.8, 'square', i === 0 ? 0.18 : 0.1, g);
      // orgue (accord tenu)
      if (style !== 'game' || bar % 2 === 0) ch.forEach((m) => tone(m + 12, T, b * 3.8, 'sine', 0.05, g));
      // arpège de clochettes inquiétantes
      const arp = [0, 1, 2, 1, 2, 0, 2, 1];
      for (let i = 0; i < 8; i++) if (style !== 'menu' || i % 2 === 0) tone(ch[arp[i]] + 24 + (i === 7 && bar % 4 === 3 ? 1 : 0), T + i * b / 2, 0.25, 'triangle', 0.06, g);
      // percussions d'os (cliquetis) et grosse caisse
      if (style !== 'menu') for (let i = 0; i < 8; i++) { noise(T + i * b / 2, 0.04, i % 2 ? 0.05 : 0.09, 3200, 6, g); if (i % 4 === 0) tone(36, T + i * b / 2, 0.18, 'sine', 0.35, g, -12); if (i % 4 === 2) noise(T + i * b / 2, 0.12, 0.12, 1500, 0.8, g); }
      next += 4 * b; bar++;
    }
  };
  sched();
  mus = { g, iv: setInterval(sched, 200), style };
}
export function stopMusicLoop(fade = 0.5) {
  if (!mus) return; const m = mus; mus = null; clearInterval(m.iv);
  try { m.g.gain.setTargetAtTime(0, A.currentTime, fade / 3); setTimeout(() => m.g.disconnect(), fade * 1000 + 300); } catch (e) {}
}
export const musicStyle = () => mus?.style || null;
