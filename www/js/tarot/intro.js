// Animation d'ouverture du compteur de tarot : on coupe le paquet, on distribue à 5 sur le tapis vert,
// puis quatre vraies cartes (le Petit, le 21, l'Excuse, le Roi de cœur) se retournent, sur une petite valse musette.
// Environ 5,5 secondes ; un toucher la passe.
import { fx, audio, isSoundOn } from '../fx.js';

// ---------- Cartes dessinées (SVG, 60 × 110 comme un vrai tarot) ----------
const SKIN = '#f1c7a0', RED = '#b3202a', GOLD = '#d9a520', BLUE = '#2b4c9b', INK = '#1b1530';
const frame = (inner, mirrored = true) => `<svg viewBox="0 0 60 110" xmlns="http://www.w3.org/2000/svg">
  <rect x=".6" y=".6" width="58.8" height="108.8" rx="4" fill="#fbf6e6" stroke="#c8b98a" stroke-width=".8"/>
  <rect x="3" y="3" width="54" height="104" rx="2" fill="none" stroke="${INK}" stroke-width=".45"/>
  ${mirrored ? `<g>${inner}</g><g transform="rotate(180 30 55)">${inner}</g><line x1="3" y1="55" x2="57" y2="55" stroke="${INK}" stroke-width=".45"/>` : inner}
</svg>`;
const corners = (t, color = INK, size = 8) => `<text x="5.5" y="11.5" font-size="${size}" font-family="Georgia,serif" font-weight="700" fill="${color}">${t}</text>
  <text x="54.5" y="11.5" font-size="${size}" font-family="Georgia,serif" font-weight="700" fill="${color}" text-anchor="end">${t}</text>`;

// 1 — le Petit : un gamin à casquette qui jongle
const PETIT = frame(`${corners('1')}
  <path d="M5 53 H55" stroke="#7a9a5a" stroke-width="1.2"/>
  <path d="M42 53 V40 L48 34 L54 40 V53Z" fill="#e8dcc0" stroke="${INK}" stroke-width=".4"/><rect x="46" y="45" width="4" height="8" fill="#8b5a2b"/>
  <path d="M22 53 L24 39 Q30 35 36 39 L38 53Z" fill="${BLUE}"/>
  <path d="M25.5 41 L19 28 M34.5 41 L41 28" stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="19" cy="27" r="1.4" fill="${SKIN}"/><circle cx="41" cy="27" r="1.4" fill="${SKIN}"/>
  <circle cx="30" cy="31" r="5.2" fill="${SKIN}"/>
  <circle cx="28.2" cy="30.6" r=".55" fill="${INK}"/><circle cx="31.8" cy="30.6" r=".55" fill="${INK}"/><path d="M28.4 33.2 Q30 34.4 31.6 33.2" stroke="${INK}" stroke-width=".45" fill="none"/>
  <path d="M24.6 29.5 Q30 21 35.4 29.5Z" fill="${RED}"/><circle cx="30" cy="23.6" r="1.3" fill="${GOLD}"/>
  <circle cx="16" cy="20" r="2.2" fill="${RED}"/><circle cx="30" cy="15.5" r="2.2" fill="${GOLD}"/><circle cx="44" cy="20" r="2.2" fill="#2f8a4e"/>
  <path d="M17.5 18.5 Q22 13 28 15 M32 15 Q38 13 42.5 18.5" stroke="${INK}" stroke-width=".3" stroke-dasharray="1 1" fill="none"/>`);

// 21 — le Monde : le globe dans un soleil
const MONDE = frame(`${corners('21')}
  ${Array.from({ length: 12 }, (_, i) => `<path d="M30 34 L${(30 + 22 * Math.cos(i * Math.PI / 6)).toFixed(1)} ${(34 + 19 * Math.sin(i * Math.PI / 6)).toFixed(1)}" stroke="${GOLD}" stroke-width="${i % 2 ? .6 : 1.4}"/>`).join('')}
  <circle cx="30" cy="34" r="13" fill="#3d6fb8" stroke="${INK}" stroke-width=".5"/>
  <path d="M22 27 Q26 23 30 26 Q29 31 25 32 Q21 31 22 27Z M32 34 Q37 31 40 35 Q38 41 34 42 Q31 39 32 34Z M24 38 Q27 37 28 40 Q26 43 23 41Z" fill="#5aa05a"/>
  <ellipse cx="30" cy="34" rx="6.5" ry="13" fill="none" stroke="#cfe0ff" stroke-width=".45"/>
  <ellipse cx="30" cy="34" rx="13" ry="4.5" fill="none" stroke="#cfe0ff" stroke-width=".45"/>
  <line x1="30" y1="21" x2="30" y2="47" stroke="#cfe0ff" stroke-width=".45"/>
  <path d="M10 18 l1 2.4 2.5.2-1.9 1.6.6 2.5-2.2-1.4-2.2 1.4.6-2.5-1.9-1.6 2.5-.2z M50 46 l.8 1.8 1.9.2-1.4 1.2.4 1.9-1.7-1-1.7 1 .4-1.9-1.4-1.2 1.9-.2z" fill="${GOLD}"/>`);

// Excuse : le fou à la mandoline (une seule scène, comme sur les vraies cartes)
const EXCUSE = frame(`
  <text x="6" y="12" font-size="9" fill="${INK}">★</text><text x="54" y="104" font-size="9" fill="${INK}" text-anchor="end">★</text>
  <path d="M20 33 Q15 19 9 17 Q21 18 26 28 Q27 13 30 9 Q33 13 34 28 Q39 18 51 17 Q45 19 40 33Z" fill="${RED}"/>
  <path d="M26 28 Q27 13 30 9 Q33 13 34 28 Q30 31 26 28Z" fill="${GOLD}"/>
  <circle cx="9" cy="17" r="2" fill="${GOLD}"/><circle cx="30" cy="9" r="2" fill="${RED}"/><circle cx="51" cy="17" r="2" fill="${GOLD}"/>
  <circle cx="30" cy="38" r="6.8" fill="${SKIN}"/>
  <circle cx="27.6" cy="37" r=".7" fill="${INK}"/><circle cx="32.4" cy="37" r=".7" fill="${INK}"/>
  <path d="M26.5 40.5 Q30 44 33.5 40.5" stroke="${INK}" stroke-width=".6" fill="none"/><circle cx="25.6" cy="40" r="1.1" fill="#e88" opacity=".6"/><circle cx="34.4" cy="40" r="1.1" fill="#e88" opacity=".6"/>
  <path d="M18 46 L21 49 L24 46 L27 49 L30 46 L33 49 L36 46 L39 49 L42 46 L40 51 H20Z" fill="#fff" stroke="${INK}" stroke-width=".4"/>
  <path d="M20 51 H30 V88 H22Z" fill="${RED}"/><path d="M30 51 H40 L38 88 H30Z" fill="${GOLD}"/>
  <path d="M24 58 l2 3-2 3-2-3z M24 72 l2 3-2 3-2-3z M36 58 l2 3-2 3-2-3z M36 72 l2 3-2 3-2-3z" fill="${INK}" opacity=".35"/>
  <rect x="21" y="78" width="18" height="2.4" fill="#5b3a1a"/>
  <rect x="23" y="88" width="6" height="12" fill="${GOLD}"/><rect x="31" y="88" width="6" height="12" fill="${RED}"/>
  <path d="M23 100 H29 L31 103 Q26 104 19 102Z M31 100 H37 L42 102 Q35 104 29 103Z" fill="#5b3a1a"/>
  <line x1="41" y1="62" x2="53" y2="44" stroke="#6b4320" stroke-width="2.2" stroke-linecap="round"/>
  <ellipse cx="38" cy="67" rx="6.5" ry="8.5" fill="#8b5a2b" stroke="${INK}" stroke-width=".4" transform="rotate(-34 38 67)"/>
  <circle cx="39" cy="66" r="1.8" fill="#3a2410"/>
  <path d="M21 56 Q27 66 34 66 M39 56 Q46 58 44 64" stroke="${SKIN}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`, false);

// Roi de cœur : la figure couronnée, en tête-bêche
const ROI = frame(`
  <text x="5.5" y="11.5" font-size="8" font-family="Georgia,serif" font-weight="700" fill="${RED}">R</text><text x="6" y="19" font-size="7" fill="${RED}">♥</text>
  <path d="M10 53 Q13 34 30 32 Q47 34 50 53Z" fill="${RED}"/>
  <rect x="28" y="38" width="4" height="15" fill="${GOLD}"/>
  <path d="M19 37 Q30 44 41 37 L40 41 Q30 48 20 41Z" fill="#fff" stroke="${INK}" stroke-width=".4"/>
  <circle cx="24" cy="41" r=".7" fill="${INK}"/><circle cx="30" cy="43.6" r=".7" fill="${INK}"/><circle cx="36" cy="41" r=".7" fill="${INK}"/>
  <circle cx="30" cy="27" r="6" fill="${SKIN}"/>
  <path d="M24 27.5 Q30 39 36 27.5 Q33.5 31.5 30 31.5 Q26.5 31.5 24 27.5Z" fill="#8a5a2b"/>
  <circle cx="28" cy="26" r=".6" fill="${INK}"/><circle cx="32" cy="26" r=".6" fill="${INK}"/>
  <path d="M23.5 22 L24.5 14 L27.5 19 L30 12.5 L32.5 19 L35.5 14 L36.5 22Z" fill="${GOLD}" stroke="#8a6a10" stroke-width=".5"/>
  <circle cx="30" cy="19.5" r="1.1" fill="${RED}"/>
  <line x1="47" y1="53" x2="48.5" y2="22" stroke="${GOLD}" stroke-width="1.6"/>
  <text x="48.6" y="23" font-size="6" fill="${RED}" text-anchor="middle">♥</text>`);

const FACES = [PETIT, MONDE, EXCUSE, ROI];

// ---------- Petite valse musette (3/4, ré majeur), synthétisée ----------
function playWaltz() {
  if (!isSoundOn()) return null;
  const a = audio(); if (!a) return null;
  const { ctx, master } = a;
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(master);
  const t0 = ctx.currentTime + 0.12, beat = 0.36;
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  // accordéon : deux dents de scie légèrement désaccordées + filtre, avec un petit vibrato
  const accordion = (m, at, dur, vol = 0.07) => {
    const t = t0 + at * beat, d = dur * beat;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.setValueAtTime(vol, t + Math.max(0.04, d - 0.06)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.08);
    f.connect(g).connect(out);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.value = 3; lfo.connect(lg);
    [-4, 4].forEach((cents) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = cents;
      lg.connect(o.detune); o.connect(f); o.start(t); o.stop(t + d + 0.1);
    });
    lfo.start(t); lfo.stop(t + d + 0.1);
  };
  // basse et accords pincés (le « poum-tchi-tchi »)
  const pluck = (m, at, vol = 0.12, dur = 0.3) => {
    const t = t0 + at * beat;
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
  };
  const melody = [[69, 0, 1], [78, 1, 1], [81, 2, 1], [83, 3, 1.5], [81, 4.5, .5], [79, 5, 1], [76, 6, .5], [78, 6.5, .5], [79, 7, 1], [76, 8, 1], [74, 9, 1], [78, 10, .5], [81, 10.5, .5], [86, 11, 1], [86, 12, 3]];
  melody.forEach(([m, at, d]) => accordion(m, at, d));
  const bars = [[50, [62, 66, 69]], [43, [59, 62, 67]], [45, [61, 64, 69]], [50, [62, 66, 69]]];
  bars.forEach(([bass, chord], b) => {
    pluck(bass, b * 3, 0.16, 0.4);
    [1, 2].forEach((k) => chord.forEach((m) => pluck(m, b * 3 + k, 0.045, 0.18)));
  });
  [50, 62, 66, 69, 74].forEach((m, i) => pluck(m, 12 + i * 0.04, i ? 0.06 : 0.16, 1.4));
  return { stop() { try { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3); setTimeout(() => out.disconnect(), 400); } catch (e) {} } };
}

export function playTarotIntro(onDone) {
  const el = document.createElement('div');
  el.className = 'tci-wrap';
  // 15 cartes distribuées vers 5 places autour de la table
  const seats = [[0, -36], [34, -11], [21, 30], [-21, 30], [-34, -11]];
  const dealt = Array.from({ length: 15 }, (_, k) => {
    const [x, y] = seats[k % 5], s = Math.floor(k / 5);
    return `<div class="tci-deal" style="--x:calc(${x}vmin + ${s * 1.2}vmin);--y:calc(${y}vmin + ${s * .6}vmin);--r:${(k % 5) * 72 + s * 7 - 7}deg;animation-delay:${0.75 + k * 0.08}s"></div>`;
  }).join('');
  el.innerHTML = `<div class="tci-felt"></div>
    <div class="tci-deck"><div class="tci-cut a"></div><div class="tci-cut b"></div></div>${dealt}
    <div class="tci-fan">${FACES.map((f, i) => `<div class="tci" style="--i:${i}"><div class="tci-in"><div class="tci-back"></div><div class="tci-face">${f}</div></div></div>`).join('')}</div>
    <div class="tci-title"><h1>Tarot <span>à 5</span></h1><p>Compteur de points · règles de la maison</p></div>
    <button class="tci-skip">Passer ›</button>`;
  document.body.appendChild(el);
  const music = playWaltz();
  const timers = [];
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  later(150, () => fx.whoosh?.(0.25));
  later(450, () => fx.whoosh?.(0.25));
  for (let k = 0; k < 15; k++) later(750 + k * 80, () => fx.flip?.(k % 5));
  for (let i = 0; i < 4; i++) later(2900 + i * 150, () => fx.flip?.(i + 2));
  later(3700, () => fx.star?.(3));
  let done = false;
  const end = () => {
    if (done) return; done = true;
    timers.forEach(clearTimeout); music?.stop();
    el.classList.add('out');
    setTimeout(() => { el.remove(); onDone?.(); }, 380);
  };
  el.onclick = end;
  later(5600, end);
}
