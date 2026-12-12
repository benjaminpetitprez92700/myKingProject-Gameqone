// Instruments synthétisés en direct (Web Audio) : aucun fichier audio.
// Piano à queue, piano électrique, synthé, orgue d'église, clavecin, boîte à musique.
import { audio } from '../fx.js';

export const INSTRUMENTS = {
  piano: { name: 'Piano à queue', icon: '🎹' },
  epiano: { name: 'Piano électrique', icon: '🎛️' },
  synth: { name: 'Synthé', icon: '🌈' },
  orgue: { name: 'Orgue d\'église', icon: '⛪' },
  clavecin: { name: 'Clavecin', icon: '🎼' },
  boite: { name: 'Boîte à musique', icon: '🎁' },
};

const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let bus = null, rev = null, revGain = null, dry = null, ctxRef = null;

function setup() {
  const a = audio(); if (!a?.ctx) return null;
  const ctx = a.ctx;
  if (ctxRef === ctx && bus) return ctx;
  ctxRef = ctx;
  bus = ctx.createGain(); bus.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 4; comp.knee.value = 10;
  bus.connect(comp).connect(ctx.destination);
  dry = ctx.createGain(); dry.connect(bus);
  // réverbération : salle de concert (longue) générée
  const len = ctx.sampleRate * 3.2, buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6; }
  rev = ctx.createConvolver(); rev.buffer = buf; revGain = ctx.createGain(); revGain.gain.value = 0.25;
  rev.connect(revGain).connect(bus);
  return ctx;
}

// réglage du volume de réverbération selon l'instrument
const REV = { piano: 0.22, epiano: 0.18, synth: 0.25, orgue: 0.65, clavecin: 0.22, boite: 0.35 };

// Joue une note ; renvoie un objet { stop() } pour relâcher la touche.
export function noteOn(inst, midi, vel = 0.8) {
  const ctx = setup(); if (!ctx) return { stop() {} };
  const t = ctx.currentTime + 0.005, f = hz(midi);
  revGain.gain.setTargetAtTime(REV[inst] ?? 0.25, t, 0.1);
  const out = ctx.createGain(); out.connect(dry);
  const send = ctx.createGain(); send.gain.value = 1; out.connect(send).connect(rev);
  const nodes = [];
  const osc = (type, freq, g, det = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = det; const gg = ctx.createGain(); gg.gain.value = g; o.connect(gg); o.start(t); nodes.push(o); return gg; };
  let release = 0.25, sustainLevel = null;
  const v = Math.max(0.15, Math.min(1, vel));
  // les basses sonnent plus longtemps que les aigus
  const decay = Math.max(0.6, 5.5 - (midi - 36) * 0.07);

  if (inst === 'piano') {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(Math.min(16000, f * (6 + v * 10)), t); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 2.5), t + decay * 0.6);
    const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.32 * v, t + 0.004);
    env.gain.exponentialRampToValueAtTime(0.14 * v, t + 0.25); env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    lp.connect(env).connect(out);
    // harmoniques légèrement inharmoniques, trois cordes un peu désaccordées
    const B = 0.0004;
    [[1, 1], [2, 0.5], [3, 0.28], [4, 0.16], [5, 0.09], [6, 0.05], [8, 0.025]].forEach(([n, g]) => {
      const fr = f * n * Math.sqrt(1 + B * n * n);
      if (fr > 18000) return;
      for (const d of n === 1 ? [-2.5, 0, 2.5] : [0]) osc(n === 1 ? 'triangle' : 'sine', fr, g / (n === 1 ? 3 : 1), d).connect(lp);
    });
    // coup de marteau
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4;
    const ns = ctx.createBufferSource(); ns.buffer = nb; const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = Math.min(6000, f * 4); nf.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.value = 0.18 * v; ns.connect(nf).connect(ng).connect(out); ns.start(t); nodes.push(ns);
    release = 0.18;
    return finish(env);
  }
  if (inst === 'epiano') {
    // synthèse FM façon Rhodes : modulateur 1:1 qui s'éteint, plus une pointe de cloche
    const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.3 * v, t + 0.006); env.gain.exponentialRampToValueAtTime(0.0001, t + decay * 1.1);
    env.connect(out);
    const car = ctx.createOscillator(); car.frequency.value = f; car.connect(env); car.start(t); nodes.push(car);
    const mod = ctx.createOscillator(); mod.frequency.value = f; const mi = ctx.createGain();
    mi.gain.setValueAtTime(f * (1.2 + v * 2), t); mi.gain.exponentialRampToValueAtTime(f * 0.15, t + 0.8);
    mod.connect(mi).connect(car.frequency); mod.start(t); nodes.push(mod);
    const bell = ctx.createOscillator(); bell.frequency.value = f * 14; const bg = ctx.createGain(); bg.gain.setValueAtTime(0.04 * v, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    bell.connect(bg).connect(out); bell.start(t); nodes.push(bell);
    // trémolo stéréo léger
    const lfo = ctx.createOscillator(); lfo.frequency.value = 4.5; const lg = ctx.createGain(); lg.gain.value = 0.05; lfo.connect(lg).connect(env.gain); lfo.start(t); nodes.push(lfo);
    release = 0.25;
    return finish(env);
  }
  if (inst === 'synth') {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6;
    lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(Math.min(12000, f * 12), t + 0.08); lp.frequency.exponentialRampToValueAtTime(Math.min(6000, f * 5), t + 0.6);
    const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.16 * v, t + 0.015); env.gain.exponentialRampToValueAtTime(0.11 * v, t + 0.3);
    lp.connect(env).connect(out);
    osc('sawtooth', f, 0.5, -9).connect(lp); osc('sawtooth', f, 0.5, 9).connect(lp); osc('square', f / 2, 0.3).connect(lp);
    release = 0.35; sustainLevel = true;
    return finish(env);
  }
  if (inst === 'orgue') {
    // jeux d'orgue additionnés (16', 8', 4', 2 2/3', 2', 1'), attaque douce, son tenu
    const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(0.11 * (0.6 + v * 0.4), t + 0.06);
    env.connect(out);
    const trem = ctx.createOscillator(); trem.frequency.value = 5.6; const tg = ctx.createGain(); tg.gain.value = 0.012; trem.connect(tg).connect(env.gain); trem.start(t); nodes.push(trem);
    [[0.5, 0.6], [1, 1], [2, 0.7], [3, 0.35], [4, 0.4], [8, 0.18]].forEach(([n, g]) => { if (f * n < 16000) osc('sine', f * n, g * 0.45, (n - 1) * 1.2).connect(env); });
    // souffle des tuyaux
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length);
    const ns = ctx.createBufferSource(); ns.buffer = nb; const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = f * 3; nf.Q.value = 3;
    const ng = ctx.createGain(); ng.gain.value = 0.05; ns.connect(nf).connect(ng).connect(out); ns.start(t); nodes.push(ns);
    release = 0.5; sustainLevel = true;
    return finish(env);
  }
  if (inst === 'clavecin') {
    const bp = ctx.createBiquadFilter(); bp.type = 'highpass'; bp.frequency.value = f * 0.8;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(15000, f * 18), t); lp.frequency.exponentialRampToValueAtTime(f * 3, t + 1.2);
    const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.14 * v + 0.04, t + 0.002); env.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(3, decay * 0.7));
    bp.connect(lp).connect(env).connect(out);
    osc('sawtooth', f, 0.6, -3).connect(bp); osc('sawtooth', f * 2, 0.3, 3).connect(bp); osc('square', f, 0.2).connect(bp);
    release = 0.12;
    return finish(env);
  }
  // boîte à musique : lames métalliques, partiels de cloche
  const env = ctx.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.28 * v, t + 0.002); env.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  env.connect(out);
  const fr = midi < 72 ? f * 2 : f;
  [[1, 1], [2.76, 0.35], [5.4, 0.12], [8.93, 0.05]].forEach(([n, g]) => osc('sine', fr * n, g).connect(env));
  release = 1.2;
  return finish(env);

  function finish(env) {
    let stopped = false;
    const end = (when) => { nodes.forEach((n) => { try { n.stop(when + 0.05); } catch (e) {} }); setTimeout(() => { try { out.disconnect(); } catch (e) {} }, (when - ctx.currentTime + 0.3) * 1000); };
    if (!sustainLevel) end(t + (inst === 'boite' ? 2.3 : inst === 'piano' ? decay : inst === 'clavecin' ? 3 : decay * 1.1) + 0.1);
    return {
      stop() {
        if (stopped) return; stopped = true;
        const n = ctx.currentTime;
        env.gain.cancelScheduledValues(n); env.gain.setValueAtTime(Math.max(0.0001, env.gain.value), n); env.gain.exponentialRampToValueAtTime(0.0001, n + release);
        end(n + release);
      },
    };
  }
}

// note courte jouée automatiquement (main gauche/droite de l'accompagnement, intro)
export function playNote(inst, midi, dur, vel = 0.7) {
  const v = noteOn(inst, midi, vel);
  setTimeout(() => v.stop(), Math.max(60, dur * 1000));
  return v;
}

// noms des notes en français
const NAMES = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
export const noteName = (m, oct = false) => NAMES[m % 12] + (oct ? Math.floor(m / 12) - 1 : '');
export const isBlack = (m) => [1, 3, 6, 8, 10].includes(m % 12);
