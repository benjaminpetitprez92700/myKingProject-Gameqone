// Ambiance sonore du stade, entièrement synthétisée : rumeur de la foule, chants (« Allez ! », « Olé »),
// clameur du but, « Ohhh » sur le poteau, sifflet de l'arbitre, corne de supporters, frappes.
import { audio, isSoundOn } from '../fx.js';

let noiseBuf = null, bed = null, verb = null;
const A = () => (isSoundOn() ? audio() : null);

function noise(ctx) {
  if (noiseBuf) return noiseBuf;
  const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  let last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + 0.04 * w) / 1.04; d[i] = w * 0.5 + last * 6; }
  return (noiseBuf = b);
}
// petite réverbération de stade (échos)
function reverb(a) {
  if (verb && verb.ctx === a.ctx) return verb.in;
  const { ctx, master } = a, inp = ctx.createGain(), d1 = ctx.createDelay(1), d2 = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), wet = ctx.createGain();
  d1.delayTime.value = 0.13; d2.delayTime.value = 0.29; fb.gain.value = 0.38; lp.type = 'lowpass'; lp.frequency.value = 2200; wet.gain.value = 0.55;
  inp.connect(master); inp.connect(d1); d1.connect(lp); lp.connect(d2); d2.connect(fb); fb.connect(d1); lp.connect(wet); d2.connect(wet); wet.connect(master);
  verb = { ctx, in: inp }; return inp;
}

// rumeur continue de la foule
export function crowdStart() {
  const a = A(); if (!a || bed) return;
  const { ctx } = a, src = ctx.createBufferSource(); src.buffer = noise(ctx); src.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.6;
  const g = ctx.createGain(); g.gain.value = 0;
  src.connect(bp); bp.connect(g); g.connect(reverb(a)); src.start();
  g.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 1.5);
  bed = { src, g, ctx, bp };
}
export function crowdStop() {
  if (!bed) return; const { ctx, g, src } = bed;
  try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, 0.2); src.stop(ctx.currentTime + 1); } catch (e) {}
  bed = null;
}
export function crowdLevel(k, time = 0.4) { if (!bed) return; const { ctx, g, bp } = bed; g.gain.setTargetAtTime(0.05 + 0.2 * k, ctx.currentTime, time); bp.frequency.setTargetAtTime(600 + 500 * k, ctx.currentTime, time); }

function burst(a, at, dur, { vol = 0.3, f = 900, q = 0.7, type = 'bandpass', attack = 0.01 } = {}) {
  const { ctx } = a, s = ctx.createBufferSource(); s.buffer = noise(ctx);
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + attack); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  s.connect(fl); fl.connect(g); g.connect(reverb(a)); s.start(at, Math.random()); s.stop(at + dur + 0.05);
}
function tone(a, at, f, dur, { vol = 0.2, type = 'sine', slide = 0, dest } = {}) {
  const { ctx } = a, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, at); if (slide) o.frequency.linearRampToValueAtTime(f + slide, at + dur);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g); g.connect(dest || reverb(a)); o.start(at); o.stop(at + dur + 0.05);
}

// voix de foule : plusieurs scies désaccordées filtrées par les formants d'une voyelle
const VOW = { a: [800, 1250], e: [450, 1900], i: [320, 2300], o: [500, 850], u: [350, 750], é: [420, 2000] };
function sing(a, at, dur, vowel, midi, vol = 0.12) {
  const { ctx } = a, out = ctx.createGain(), [f1, f2] = VOW[vowel] || VOW.a;
  out.gain.setValueAtTime(0.0001, at); out.gain.exponentialRampToValueAtTime(vol, at + 0.05); out.gain.setValueAtTime(vol, at + dur * 0.7); out.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  const b1 = ctx.createBiquadFilter(), b2 = ctx.createBiquadFilter(); b1.type = b2.type = 'bandpass'; b1.frequency.value = f1; b2.frequency.value = f2; b1.Q.value = 5; b2.Q.value = 7;
  const g2 = ctx.createGain(); g2.gain.value = 0.6;
  b1.connect(out); b2.connect(g2); g2.connect(out); out.connect(reverb(a));
  for (let k = 0; k < 7; k++) {
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    const f = 440 * 2 ** ((midi - 69) / 12) * (k % 3 === 0 ? 0.5 : 1) * (1 + (Math.random() - 0.5) * 0.03);
    o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * (1 + (Math.random() - 0.5) * 0.02), at + dur);
    o.connect(b1); o.connect(b2); o.start(at + Math.random() * 0.04); o.stop(at + dur + 0.05);
  }
  burst(a, at, dur * 0.8, { vol: vol * 0.6, f: f1 * 1.5, q: 1.2 });
}

// chants : renvoie la durée ; le battement est de 0,5 s (la foule saute en rythme)
export function chant(kind = 0) {
  const a = A(); if (!a) return 0;
  const t0 = a.ctx.currentTime + 0.05, B = 0.5;
  const songs = [
    // « Al-lez ! Al-lez ! Al-lez ! »
    [['a', 0, 0.45, 55], ['é', 0.5, 0.45, 59], ['a', 1, 0.45, 55], ['é', 1.5, 0.45, 59], ['a', 2, 0.45, 55], ['é', 2.5, 0.9, 59], ['a', 4, 0.45, 55], ['é', 4.5, 0.45, 59], ['a', 5, 0.45, 55], ['é', 5.5, 0.45, 59], ['a', 6, 0.45, 55], ['é', 6.5, 0.9, 59]],
    // « O-lé, o-lé o-lé o-lé ! »
    [['o', 0, 0.45, 57], ['é', 0.5, 0.9, 55], ['o', 1.5, 0.45, 57], ['é', 2, 0.4, 59], ['o', 2.5, 0.45, 57], ['é', 3, 0.4, 55], ['o', 3.5, 0.45, 57], ['é', 4, 1.2, 55], ['o', 5.5, 0.45, 57], ['é', 6, 1.0, 55]],
    // « On est là ! On est là ! »
    [['o', 0, 0.4, 59], ['é', 0.5, 0.4, 59], ['a', 1, 0.9, 62], ['o', 2, 0.4, 59], ['é', 2.5, 0.4, 59], ['a', 3, 0.9, 62], ['o', 4, 0.4, 57], ['é', 4.5, 0.4, 59], ['a', 5, 0.4, 60], ['a', 5.5, 0.4, 59], ['a', 6, 1.0, 57]],
  ];
  const s = songs[kind % songs.length];
  for (const [v, t, d, m] of s) sing(a, t0 + t, d, v, m, 0.09);
  for (let k = 0; k < 16; k++) { // tambour et clapping
    tone(a, t0 + k * B, 62, 0.22, { vol: 0.4, slide: -20 }); burst(a, t0 + k * B, 0.12, { vol: 0.12, f: 90, type: 'lowpass' });
    burst(a, t0 + k * B + B / 2, 0.06, { vol: 0.16, f: 2200, q: 1.5 });
  }
  return 8 * 2 * B;
}
export function roar(big = 1) {
  const a = A(); if (!a) return; const t = a.ctx.currentTime;
  burst(a, t, 3.5 * big, { vol: 0.55 * big, f: 800, q: 0.5, attack: 0.25 });
  burst(a, t + 0.1, 3.2 * big, { vol: 0.35 * big, f: 1600, q: 0.7, attack: 0.3 });
  for (let k = 0; k < 6; k++) sing(a, t + 0.2 + k * 0.05, 2.2, 'a', 57 + k * 3, 0.06);
}
export function ooh() { const a = A(); if (!a) return; const t = a.ctx.currentTime; sing(a, t, 1.4, 'o', 52, 0.1); sing(a, t + 0.02, 1.3, 'u', 59, 0.07); burst(a, t, 1.2, { vol: 0.2, f: 500, attack: 0.2 }); }
export function groan() { const a = A(); if (!a) return; const t = a.ctx.currentTime; sing(a, t, 1.2, 'o', 50, 0.08); }
export function whistle(n = 1, long = false) {
  const a = A(); if (!a) return; const { ctx, master } = a, t0 = ctx.currentTime;
  for (let k = 0; k < n; k++) {
    const at = t0 + k * (long ? 0.75 : 0.35), d = long ? 0.6 : 0.28, o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
    o.frequency.value = 2900; lfo.frequency.value = 38; lg.gain.value = 140; lfo.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.16, at + 0.02); g.gain.setValueAtTime(0.16, at + d - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
    o.connect(g); g.connect(master); o.start(at); lfo.start(at); o.stop(at + d + 0.05); lfo.stop(at + d + 0.05);
  }
}
export function horn() {
  const a = A(); if (!a) return; const t = a.ctx.currentTime;
  for (const [d, f] of [[0, 233], [0.55, 233], [1.1, 311]]) { tone(a, t + d, f, 0.5, { vol: 0.14, type: 'sawtooth' }); tone(a, t + d, f * 1.5, 0.5, { vol: 0.06, type: 'square' }); }
}
export function kick(v = 0.6) { const a = A(); if (!a) return; const t = a.ctx.currentTime; tone(a, t, 110, 0.12, { vol: 0.35 * v, slide: -50 }); burst(a, t, 0.06, { vol: 0.25 * v, f: 1800, q: 1 }); }
export function bump(v = 0.5) { const a = A(); if (!a) return; const t = a.ctx.currentTime; tone(a, t, 180 + Math.random() * 60, 0.08, { vol: 0.25 * v, type: 'triangle' }); }
export function board(v = 0.5) { const a = A(); if (!a) return; const t = a.ctx.currentTime; tone(a, t, 95, 0.12, { vol: 0.3 * v, type: 'triangle' }); burst(a, t, 0.08, { vol: 0.15 * v, f: 400 }); }
export function post() { const a = A(); if (!a) return; const t = a.ctx.currentTime; tone(a, t, 1650, 0.5, { vol: 0.2 }); tone(a, t, 2480, 0.35, { vol: 0.1 }); tone(a, t, 990, 0.6, { vol: 0.08 }); }
export function firework() { const a = A(); if (!a) return; const t = a.ctx.currentTime; burst(a, t, 0.5, { vol: 0.3, f: 300, q: 0.5 }); burst(a, t + 0.05, 0.9, { vol: 0.08, f: 4000, q: 0.5 }); }
export function swoosh() { const a = A(); if (!a) return; const t = a.ctx.currentTime; burst(a, t, 0.5, { vol: 0.2, f: 1400, q: 0.6, attack: 0.15 }); }
