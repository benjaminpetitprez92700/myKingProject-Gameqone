// Animation d'ouverture des échecs (≈ 18 s), en 3D : la partie célèbre de Légal contre Saint-Brie
// (Café de la Régence, Paris, 1750) jouée sur un vrai échiquier en bois, avec des pièces Staunton tournées.
// 1.e4 e5 2.Cf3 d6 3.Fc4 Fg4 4.Cc3 g6 5.Cxe5 !! Fxd1 6.Fxf7+ Re7 7.Cd5# — la dame est sacrifiée, les petites pièces matent.
// Un toucher sur « Passer » l'interrompt.
import * as THREE from '../../vendor/three.module.js';
import { fx, audio, isSoundOn } from '../fx.js';

const V3 = THREE.Vector3, V2 = THREE.Vector2;
const sfx = (name, ...a) => { try { fx[name]?.(...a); } catch (e) {} };
const DUR = 18.2, FLASH = 15.1;
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const sqXZ = (s) => [s.charCodeAt(0) - 97 - 3.5, 3.5 - (+s[1] - 1)];
const at = (s, y = 0) => { const [x, z] = sqXZ(s); return new V3(x, y, z); };

// ---------- textures dessinées ----------
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function grain(g, x, y, w, h, base, dark, n, rnd, vertical = false) {
  g.fillStyle = base; g.fillRect(x, y, w, h);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let k = 0; k < n; k++) {
    g.strokeStyle = dark; g.globalAlpha = 0.05 + rnd() * 0.12; g.lineWidth = 0.6 + rnd() * 1.8;
    g.beginPath();
    const o = rnd() * (vertical ? w : h), amp = 2 + rnd() * 5, fq = 0.01 + rnd() * 0.03, ph = rnd() * 6;
    for (let s = 0; s <= (vertical ? h : w); s += 6) {
      const d = o + Math.sin(s * fq + ph) * amp;
      if (vertical) g.lineTo(x + d, y + s); else g.lineTo(x + s, y + d);
    }
    g.stroke();
  }
  g.restore(); g.globalAlpha = 1;
}
const softTex = (inner, outer) => canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });

// ---------- pièces Staunton ----------
function lathe(pts, seg = 40) { return new THREE.LatheGeometry(pts.map(([r, y]) => new V2(r, y)), seg); }
const BASE = [[0, 0], [0.34, 0], [0.35, 0.03], [0.34, 0.07], [0.29, 0.09], [0.3, 0.12], [0.25, 0.14], [0.21, 0.17]];
function pieceGeo(type) {
  const parts = [];
  const add = (g, x = 0, y = 0, z = 0) => { g.translate(x, y, z); parts.push(g); };
  if (type === 'p') {
    add(lathe([...BASE, [0.15, 0.24], [0.11, 0.36], [0.17, 0.39], [0.17, 0.42], [0.1, 0.44], [0.07, 0.46], [0, 0.46]]));
    add(new THREE.SphereGeometry(0.135, 28, 20), 0, 0.56);
  } else if (type === 'r') {
    add(lathe([...BASE, [0.2, 0.22], [0.18, 0.5], [0.24, 0.55], [0.25, 0.68], [0.17, 0.68], [0.17, 0.62], [0, 0.62]]));
    for (let k = 0; k < 6; k++) { const b = new THREE.BoxGeometry(0.1, 0.09, 0.08); b.translate(0.205, 0.725, 0); b.rotateY(k * Math.PI / 3); parts.push(b); }
  } else if (type === 'n') {
    add(lathe([...BASE, [0.22, 0.22], [0.2, 0.27], [0, 0.27]]));
    const s = new THREE.Shape();
    const P = [[-0.2, 0.25], [-0.21, 0.45], [-0.17, 0.62], [-0.1, 0.76], [-0.08, 0.86], [-0.02, 0.78], [0.05, 0.75], [0.15, 0.66], [0.27, 0.53], [0.29, 0.45], [0.24, 0.41], [0.14, 0.44], [0.06, 0.47], [0.1, 0.38], [0.16, 0.25]];
    s.moveTo(...P[0]); P.slice(1).forEach((p) => s.lineTo(...p)); s.closePath();
    const h = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 4, curveSegments: 8 });
    h.translate(0, 0, -0.08); parts.push(h);
  } else if (type === 'b') {
    add(lathe([...BASE, [0.15, 0.26], [0.11, 0.5], [0.18, 0.54], [0.18, 0.57], [0.1, 0.6], [0, 0.6]]));
    const m = new THREE.SphereGeometry(0.14, 28, 20); m.scale(1, 1.4, 1); add(m, 0, 0.74);
    add(new THREE.SphereGeometry(0.05, 14, 10), 0, 0.96);
  } else if (type === 'q') {
    add(lathe([...BASE, [0.17, 0.28], [0.12, 0.6], [0.2, 0.65], [0.2, 0.69], [0.13, 0.72], [0.15, 0.78], [0.23, 0.9], [0.18, 0.9], [0.1, 0.86], [0, 0.86]]));
    for (let k = 0; k < 8; k++) { const b = new THREE.SphereGeometry(0.038, 10, 8); b.translate(0.21, 0.92, 0); b.rotateY(k * Math.PI / 4); parts.push(b); }
    add(new THREE.SphereGeometry(0.075, 16, 12), 0, 0.95);
  } else if (type === 'k') {
    add(lathe([...BASE, [0.18, 0.28], [0.13, 0.66], [0.21, 0.71], [0.21, 0.75], [0.14, 0.78], [0.16, 0.84], [0.22, 0.95], [0.12, 0.98], [0, 0.98]]));
    add(new THREE.BoxGeometry(0.06, 0.22, 0.06), 0, 1.08); add(new THREE.BoxGeometry(0.17, 0.06, 0.06), 0, 1.1);
  }
  return parts;
}

// ---------- musique : clavecin baroque, cordes graves, timbales ----------
function playScore() {
  if (!isSoundOn()) return null;
  const a = audio(); if (!a) return null;
  const { ctx, master } = a;
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(master);
  const t0 = ctx.currentTime + 0.1, hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const env = (g, t, a0, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a0); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  // clavecin : deux ondes vives, attaque sèche
  const harpsi = (m, at, vol = 0.05, d = 0.45) => {
    const t = t0 + at, f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.4;
    env(g, t, 0.004, vol, d); f.connect(g).connect(out);
    for (const [type, det] of [['sawtooth', -3], ['square', 4]]) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz(m); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + d + 0.05); }
  };
  // cordes graves tenues
  const strings = (notes, at, d, vol = 0.035) => {
    const t = t0 + at, f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1400, t + d * 0.7);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(1.2, d * 0.4)); g.gain.setValueAtTime(vol, t + d - 0.5); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.4);
    f.connect(g).connect(out);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5; lg.gain.value = 4; lfo.connect(lg); lfo.start(t); lfo.stop(t + d + 0.5);
    for (const m of notes) for (const det of [-6, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det; lg.connect(o.detune); o.connect(f); o.start(t); o.stop(t + d + 0.5); }
  };
  // timbale : son grave qui descend + bruit
  const timp = (at, vol = 0.5, m = 38) => {
    const t = t0 + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(hz(m) * 1.6, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.12);
    env(g, t, 0.006, vol, 1.3); o.connect(g).connect(out); o.start(t); o.stop(t + 1.4);
    const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate), d = b.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / d.length) ** 3;
    n.buffer = b; const nf = ctx.createBiquadFilter(), ng = ctx.createGain(); nf.type = 'lowpass'; nf.frequency.value = 900; ng.gain.value = vol * 0.5;
    n.connect(nf).connect(ng).connect(out); n.start(t);
  };
  // progression en ré mineur : arpèges de clavecin toutes les 0,25 s
  const prog = [[0, [62, 65, 69, 74]], [2, [58, 62, 65, 70]], [4, [55, 58, 62, 67]], [6, [57, 61, 64, 69]], [8, [62, 65, 69, 74]], [10, [58, 62, 65, 70]], [12, [55, 58, 62, 67]], [13.4, [57, 61, 64, 67]]];
  prog.forEach(([s, ch], i) => {
    const start = 1.6 + s, end = i + 1 < prog.length ? 1.6 + prog[i + 1][0] : 15.0;
    let k = 0; for (let tt = start; tt < end - 0.01; tt += 0.25, k++) harpsi(ch[[0, 1, 2, 3, 2, 1, 2, 3][k % 8]] + (k % 8 >= 4 ? 12 : 0), tt, 0.04);
    harpsi(ch[0] - 24, start, 0.06, 1.2);
  });
  strings([38, 45], 0.2, 7.5, 0.03); strings([34, 41, 46], 7.8, 4.2, 0.035); strings([33, 40, 45, 49], 12.0, 3.0, 0.04);
  // accents : captures, sacrifice, échec, mat
  [[7.75, 0.35], [9.2, 0.6], [10.9, 0.45], [13.1, 0.6], [14.3, 0.7]].forEach(([tt, v]) => timp(tt, v));
  for (let k = 0; k < 10; k++) timp(14.6 + k * 0.05, 0.12 + k * 0.03, 38);
  // final : grand accord en ré majeur
  strings([38, 50, 54, 57, 62, 66], FLASH, 3.2, 0.06);
  [62, 66, 69, 74, 78, 81].forEach((m, i) => harpsi(m, FLASH + i * 0.06, 0.06, 1.8));
  timp(FLASH, 0.9, 38);
  return { stop() { try { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4); setTimeout(() => out.disconnect(), 500); } catch (e) {} } };
}

export function playChessIntro(onDone) {
  const host = document.createElement('div');
  host.className = 'chi-wrap';
  host.innerHTML = `<canvas></canvas><div class="chi-vig"></div>
    <div class="chi-flash"></div>
    <div class="chi-title"><div class="chi-crown">♛</div><h1>ÉCHEC<br><span>ET MAT</span></h1><p>Le jeu des rois · contre l'ordi, à deux ou en ligne</p></div>
    <div class="chi-sub"></div>
    <button class="chi-skip">Passer ›</button>`;
  document.body.appendChild(host);
  requestAnimationFrame(() => host.classList.add('show'));
  const cv = host.querySelector('canvas');
  let renderer, music = null, done = false, raf = 0;
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize); music?.stop();
    host.classList.add('out');
    setTimeout(() => { renderer?.dispose(); host.remove(); onDone?.(); }, 480);
  };
  host.querySelector('.chi-skip').onclick = (e) => { e.stopPropagation(); sfx('tap'); finish(); };
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { finish(); return; }
  const mobile = matchMedia('(pointer: coarse)').matches;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  let seed = 11; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  // ---------- décor : salon du Café de la Régence, à la lueur d'une lampe ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0a0705');
  scene.fog = new THREE.Fog('#0a0705', 14, 34);
  // reflets pour le vernis des pièces (fenêtres et lampes floues)
  const envT = canvasTex(512, 256, (g, w, h) => {
    const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#3a2a1c'); r.addColorStop(0.5, '#1a120c'); r.addColorStop(1, '#070504');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
    for (const [x, y, s, c] of [[90, 70, 46, '#ffd9a0'], [300, 60, 60, '#ffe6c0'], [420, 90, 30, '#9fb7ff'], [200, 100, 24, '#ffb070']]) { const q = g.createRadialGradient(x, y, 1, x, y, s); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2); }
  });
  envT.mapping = THREE.EquirectangularReflectionMapping; scene.environment = envT;
  scene.add(new THREE.HemisphereLight('#ffdcb0', '#20140c', 0.35));
  const lamp = new THREE.SpotLight('#ffcf94', 140, 30, 0.62, 0.55, 1.6); lamp.position.set(2.5, 9, 4.5); lamp.target.position.set(0, 0, 0);
  lamp.castShadow = true; const sm = mobile ? 1024 : 2048; lamp.shadow.mapSize.set(sm, sm); lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.02;
  scene.add(lamp, lamp.target);
  const rim = new THREE.DirectionalLight('#8fb0ff', 0.9); rim.position.set(-6, 4, -8); scene.add(rim);
  const candle = new THREE.PointLight('#ff9a4a', 6, 9, 1.8); candle.position.set(-5.6, 1.6, 2.6); scene.add(candle);
  const fxLight = new THREE.PointLight('#ff3b2f', 0, 4, 1.5); scene.add(fxLight);
  const goldLight = new THREE.PointLight('#ffd36b', 0, 7, 1.4); scene.add(goldLight);

  // table en chêne
  const tableT = canvasTex(1024, 1024, (g, w, h) => {
    for (let k = 0; k < 6; k++) { grain(g, 0, k * h / 6, w, h / 6, ['#5a3a22', '#62402a', '#563820'][k % 3], '#2a170c', 26, rnd); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, k * h / 6, w, 3); }
  });
  tableT.wrapS = tableT.wrapT = THREE.RepeatWrapping; tableT.repeat.set(3, 3);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: tableT, roughness: 0.55, metalness: 0 }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.32; table.receiveShadow = true; scene.add(table);

  // échiquier : cadre en noyer, filet doré, coordonnées, cases érable / noyer
  const boardT = canvasTex(1152, 1152, (g, w) => {
    const u = w / 9;
    grain(g, 0, 0, w, w, '#3b2414', '#1a0d05', 70, rnd);
    g.strokeStyle = '#c9a14a'; g.lineWidth = 5; g.strokeRect(u * 0.42, u * 0.42, w - u * 0.84, w - u * 0.84);
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const light = (r + f) % 2 === 0;
      grain(g, u * 0.5 + f * u, u * 0.5 + r * u, u, u, light ? '#e2c497' : '#6b4226', light ? '#a8865a' : '#2e1709', 9, rnd, (r + f) % 4 < 2);
    }
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 3; g.strokeRect(u * 0.5, u * 0.5, u * 8, u * 8);
    g.fillStyle = '#d8b46a'; g.font = `700 ${u * 0.26}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let k = 0; k < 8; k++) { g.fillText('abcdefgh'[k], u * 1 + k * u, w - u * 0.22); g.fillText(String(8 - k), u * 0.22, u * 1 + k * u); }
  });
  const boardTop = new THREE.MeshPhysicalMaterial({ map: boardT, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const walnut = new THREE.MeshStandardMaterial({ color: '#2c1a0e', roughness: 0.5 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(9, 0.32, 9), [walnut, walnut, boardTop, walnut, walnut, walnut]);
  board.position.y = -0.16; board.receiveShadow = true; board.castShadow = true; scene.add(board);
  // décor flou : bougie, tasse, livres
  const brass = new THREE.MeshStandardMaterial({ color: '#b38a3a', metalness: 0.9, roughness: 0.3 });
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.12, 24), brass); holder.position.set(-5.6, -0.26, 2.6); scene.add(holder);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.1, 18), new THREE.MeshStandardMaterial({ color: '#f1e6cf', roughness: 0.7, emissive: '#3a2410' })); wax.position.set(-5.6, 0.35, 2.6); wax.castShadow = true; scene.add(wax);
  const flameT = softTex('rgba(255,220,140,1)', 'rgba(255,120,20,0)');
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); flame.scale.set(0.3, 0.55, 1); flame.position.set(-5.6, 1.05, 2.6); scene.add(flame);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.55, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: '#f4efe6', roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide }));
  cup.position.set(5.9, -0.04, -2.2); cup.castShadow = true; scene.add(cup);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.39, 24), new THREE.MeshStandardMaterial({ color: '#2a160a', roughness: 0.1 })); coffee.rotation.x = -Math.PI / 2; coffee.position.set(5.9, 0.15, -2.2); scene.add(coffee);
  ['#5b1f1f', '#203a5a', '#3a4a22'].forEach((c, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 1.5), new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })); b.position.set(-6.2 + i * 0.05, -0.17 + i * 0.3, -3.5); b.rotation.y = 0.3 - i * 0.12; b.castShadow = true; b.receiveShadow = true; scene.add(b); });

  // ---------- pièces ----------
  const ivory = new THREE.MeshPhysicalMaterial({ color: '#efe2c6', roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.15, sheen: 0.3 });
  const ebony = new THREE.MeshPhysicalMaterial({ color: '#16100d', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 });
  const felt = new THREE.MeshStandardMaterial({ color: '#1f4a2c', roughness: 1 });
  const geoCache = {};
  const makePiece = (type, white) => {
    const g = new THREE.Group();
    for (const geo of (geoCache[type] ||= pieceGeo(type))) { const m = new THREE.Mesh(geo, white ? ivory : ebony); m.castShadow = true; m.receiveShadow = true; g.add(m); }
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.33, 24), felt); f.rotation.x = Math.PI / 2; f.position.y = 0.002; g.add(f);
    if (type === 'n') g.rotation.y = white ? Math.PI / 2 : -Math.PI / 2;
    g.scale.setScalar(1.05);
    return g;
  };
  const pieces = {};
  const BACK = 'rnbqkbnr';
  for (let f = 0; f < 8; f++) for (const [rank, type, white] of [[1, BACK[f], true], [2, 'p', true], [7, 'p', false], [8, BACK[f], false]]) {
    const s = 'abcdefgh'[f] + rank, m = makePiece(type, white); m.position.copy(at(s)); scene.add(m); pieces[s] = { m, type, white };
  }

  // ---------- effets ----------
  const glowT = softTex('rgba(255,240,200,1)', 'rgba(255,160,60,0)'), dustT = softTex('rgba(200,170,130,.8)', 'rgba(200,170,130,0)');
  const parts = [];
  const puff = (p, o = {}) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.tex || dustT, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, color: o.color || '#ffffff' }));
    s.position.copy(p); scene.add(s);
    parts.push({ s, v: o.v || new V3((rnd() - 0.5) * 0.5, 0.3 + rnd() * 0.4, (rnd() - 0.5) * 0.5), life: o.life || 1.4, t: 0, s0: o.s0 ?? 0.2, s1: o.s1 ?? 0.9, a0: o.a0 ?? 0.6, g: o.g || 0 });
  };
  const burst = (p, power = 1, color = '#ffd27a') => {
    for (let k = 0; k < 18 * power; k++) puff(p.clone().setY(0.4), { tex: glowT, add: true, color, life: 0.5 + rnd() * 0.5, s0: 0.12, s1: 0.02, a0: 1, g: 6, v: new V3((rnd() - 0.5) * 5, 1.5 + rnd() * 3.5, (rnd() - 0.5) * 5).multiplyScalar(power * 0.8) });
    puff(p.clone().setY(0.45), { tex: glowT, add: true, color, life: 0.35, s0: 0.5, s1: 2.2 * power, a0: 0.9, v: new V3() });
    for (let k = 0; k < 6; k++) puff(p.clone().setY(0.1), { life: 1.6, s0: 0.3, s1: 1.4, a0: 0.35 });
  };
  const flying = [];
  const knock = (pc, dir, power = 1) => {
    if (!pc) return;
    // la pièce prise est éjectée vers l'extérieur du plateau, culbute, puis disparaît dans un nuage
    const out = pc.m.position.clone().setY(0); if (out.lengthSq() < 0.01) out.set(dir.x, 0, dir.z); out.normalize();
    const d = new V3(dir.x * 0.6 + out.x, 0, dir.z * 0.6 + out.z).normalize();
    flying.push({ m: pc.m, v: new V3(d.x * 3.6, 3.4 * power, d.z * 3.6), spin: new V3((rnd() - 0.5) * 14, (rnd() - 0.5) * 6, (rnd() - 0.5) * 14), t: 0, s0: pc.m.scale.x });
  };
  // anneau d'échec / de mat sous le roi
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 10, 48), new THREE.MeshBasicMaterial({ color: '#ff3b2f', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; scene.add(ring);
  // poussière dans le faisceau de la lampe
  const dustN = mobile ? 180 : 360, dP = new Float32Array(dustN * 3);
  for (let k = 0; k < dustN; k++) { dP[k * 3] = (rnd() - 0.5) * 10; dP[k * 3 + 1] = rnd() * 5; dP[k * 3 + 2] = (rnd() - 0.5) * 10; }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dP, 3));
  scene.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: '#ffe2b8', size: 0.03, transparent: true, opacity: 0.5, depthWrite: false })));

  // ---------- la partie ----------
  // [début, de, vers, durée, saut]
  const MOVES = [
    [1.8, 'e2', 'e4', 0.45], [2.35, 'e7', 'e5', 0.45], [2.9, 'g1', 'f3', 0.5, 0.7], [3.5, 'd7', 'd6', 0.4],
    [4.0, 'f1', 'c4', 0.55], [4.65, 'c8', 'g4', 0.55], [5.3, 'b1', 'c3', 0.5, 0.7], [5.9, 'g7', 'g6', 0.4],
    [7.0, 'f3', 'e5', 0.85, 0.9], [8.6, 'g4', 'd1', 0.7], [10.2, 'c4', 'f7', 0.8], [11.6, 'e8', 'e7', 0.5, 0.15], [12.1, 'c3', 'd5', 1.05, 1.1],
  ].map(([t0, a, b, d, hop = 0.12]) => ({ t0, a, b, d, hop, A: at(a), B: at(b) }));
  for (const mv of MOVES) { mv.pc = null; }
  const KING_FALL = 13.55;

  const SUBS = [[0.3, 'Paris, 1750 — Café de la Régence'], [1.9, 'Légal contre Saint-Brie'], [6.6, 'Légal abandonne sa dame ?!'], [8.6, 'Le fou noir la dévore…'], [10.2, 'Échec !'], [12.1, '…et mat avec les petites pièces !'], [FLASH - 0.3, '']];
  const LBL = { 1.8: '1. e4', 2.35: '1… e5', 2.9: '2. Cf3', 3.5: '2… d6', 4.0: '3. Fc4', 4.65: '3… Fg4', 5.3: '4. Cc3', 5.9: '4… g6', 7.0: '5. Cxe5 !!', 8.6: '5… Fxd1', 10.2: '6. Fxf7+', 11.6: '6… Re7', 12.1: '7. Cd5#' };

  // ---------- caméra ----------
  const keys = [
    [0, [7.5, 5.8, 9.5], [0, 0, 0]],
    [1.8, [5.2, 4.6, 7.6], [0, 0, 0.6]],
    [4.4, [-5.6, 4.4, 6.4], [0, 0, 0]],
    [6.3, [-4.6, 3.6, 4.2], [0.3, 0.2, 0.6]],
    [6.9, [3.4, 2.3, 3.4], [0.8, 0.3, 0.4]],
    [8.0, [3.9, 2.1, 1.8], [0.6, 0.3, -0.2]],
    [8.55, [-2.9, 3.4, 6.6], [-0.6, 0.2, 2.9]],
    [9.9, [-2.4, 3.1, 6.2], [-0.6, 0.2, 3.1]],
    [10.25, [4.4, 2.4, -0.2], [1.3, 0.35, -2.3]],
    [11.5, [3.9, 2.2, -1.0], [1.0, 0.35, -2.4]],
    [12.15, [-4.2, 2.9, -4.8], [-0.1, 0.3, -1.5]],
    [13.3, [-3.4, 2.5, -4.3], [0.1, 0.3, -1.8]],
    [13.7, [2.6, 3.0, 0.8], [0.5, 0.25, -2.4]],
    [14.8, [2.2, 2.7, 0.3], [0.5, 0.2, -2.5]],
    [15.3, [0, 8.5, 6.8], [0, 0, 0]],
    [DUR, [0, 10.5, 7.8], [0, 0, 0]],
  ];
  const cam = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
  const camAt = (t) => {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, p0, a0] = keys[i], [t1, p1, a1] = keys[i + 1], k = smooth(t0, t1, t);
    return [new V3(...p0).lerp(new V3(...p1), k), new V3(...a0).lerp(new V3(...a1), k)];
  };
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 64 : 44; cam.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize);

  const sub = host.querySelector('.chi-sub'), title = host.querySelector('.chi-title'), flash = host.querySelector('.chi-flash');
  music = playScore();
  let t = 0, last = performance.now(), check = 0, mate = 0, kingFall = 0, shake = 0;
  const started = new Set(), landed = new Set();

  const loop = (now) => {
    if (done) return;
    try { frame(now); } catch (e) { console.error(e); }
    if (t >= DUR) return finish();
    raf = requestAnimationFrame(loop);
  };
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    // sous-titres et notation
    let cur = SUBS[0]; for (const s of SUBS) if (t >= s[0]) cur = s;
    let lbl = ''; for (const k of Object.keys(LBL)) if (t >= +k && t < +k + 1.6) lbl = LBL[k];
    const txt = cur[1] ? `${cur[1]}${lbl ? `<small>${lbl}</small>` : ''}` : '';
    if (sub.dataset.k !== txt) { sub.dataset.k = txt; sub.innerHTML = txt; sub.classList.toggle('on', !!txt); }

    // coups
    for (const mv of MOVES) {
      if (t < mv.t0) continue;
      if (!started.has(mv)) { started.add(mv); mv.pc = pieces[mv.a]; delete pieces[mv.a]; mv.victim = pieces[mv.b]; sfx('whoosh', 0.15); }
      const u = Math.min(1, (t - mv.t0) / mv.d), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      mv.pc.m.position.lerpVectors(mv.A, mv.B, e); mv.pc.m.position.y = Math.sin(u * Math.PI) * mv.hop;
      if (mv.victim && u > 0.62 && !mv.hit) {
        mv.hit = true;
        const dir = mv.B.clone().sub(mv.A).setY(0).normalize();
        const queen = mv.victim.type === 'q';
        knock(mv.victim, dir, queen ? 1.35 : 1); burst(mv.B, queen ? 1.6 : 1, queen ? '#ffcf5a' : '#ffd9a0'); shake = queen ? 0.18 : 0.1;
        sfx('clack', 300); if (queen) sfx('slam');
      }
      if (u >= 1 && !landed.has(mv)) {
        landed.add(mv); pieces[mv.b] = mv.pc;
        for (let k = 0; k < 4; k++) puff(mv.B.clone().setY(0.05), { life: 1, s0: 0.15, s1: 0.6, a0: 0.3 });
        if (!mv.victim) sfx('tick');
        if (mv.b === 'f7') { check = 1; sfx('metal', 0.6); }
        if (mv.b === 'd5') { mate = 1; sfx('metal', 1); }
      }
    }
    // échec puis mat : halo rouge sous le roi noir
    const bk = pieces.e7 && pieces.e7.type === 'k' ? pieces.e7 : pieces.e8;
    if (bk && (check || mate)) {
      ring.position.x = bk.m.position.x; ring.position.z = bk.m.position.z;
      const pulse = 0.6 + 0.4 * Math.sin(t * 9);
      ring.material.opacity = (mate ? 1 : t < 11.6 ? 1 : 0.25) * pulse; ring.scale.setScalar(1 + 0.15 * Math.sin(t * 9));
      fxLight.position.set(bk.m.position.x, 1.2, bk.m.position.z); fxLight.intensity = (mate ? 18 : t < 11.6 ? 12 : 3) * pulse;
    }
    // le roi bascule
    if (t > KING_FALL && bk) {
      if (!kingFall) { kingFall = 0.0001; sfx('fall'); }
      kingFall = Math.min(1, kingFall + dt * 1.25);
      const e = kingFall < 1 ? kingFall * kingFall : 1, bounce = kingFall >= 1 ? 0 : 0;
      bk.m.rotation.x = -e * (Math.PI / 2 - 0.12) - bounce; bk.m.position.y = Math.sin(e * Math.PI / 2) * 0.16;
      if (kingFall >= 1 && !bk.thud) { bk.thud = true; sfx('thud', 1); shake = 0.12; for (let k = 0; k < 8; k++) puff(bk.m.position.clone().setY(0.08).add(new V3(0, 0, 0.5)), { life: 1.4, s0: 0.2, s1: 1, a0: 0.4 }); goldLight.position.set(bk.m.position.x, 1.5, bk.m.position.z + 0.6); }
    }
    goldLight.intensity = t > 14.2 && t < FLASH + 1 ? 22 * smooth(14.2, 14.8, t) * (1 - smooth(FLASH, FLASH + 1, t)) : 0;
    if (t >= FLASH && !title.classList.contains('on')) { title.classList.add('on'); flash.classList.add('on'); sfx('star', 3); }

    // pièces projetées, particules
    for (const f of flying) {
      f.t += dt; f.v.y -= 9.8 * dt; f.m.position.addScaledVector(f.v, dt);
      f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; f.m.rotation.z += f.spin.z * dt;
      const floor = Math.abs(f.m.position.x) < 4.5 && Math.abs(f.m.position.z) < 4.5 ? 0.1 : -0.2;
      if (f.m.position.y < floor) { f.m.position.y = floor; f.v.multiplyScalar(0.35); f.v.y = Math.abs(f.v.y) * 0.5; f.spin.multiplyScalar(0.5); if (!f.bonk) { f.bonk = true; sfx('clack', 300); } }
      if (f.t > 0.9 && f.m.visible) {
        const k = Math.max(0, 1 - (f.t - 0.9) / 0.35); f.m.scale.setScalar(f.s0 * k);
        if (k <= 0) { f.m.visible = false; for (let n = 0; n < 6; n++) puff(f.m.position.clone().setY(Math.max(0.1, f.m.position.y)), { life: 1.1, s0: 0.2, s1: 0.9, a0: 0.45 }); }
      }
    }
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k]; p.t += dt; const u = p.t / p.life;
      if (u >= 1) { scene.remove(p.s); p.s.material.dispose(); parts.splice(k, 1); continue; }
      p.v.y -= p.g * dt; p.s.position.addScaledVector(p.v, dt); p.v.multiplyScalar(1 - dt * 1.4);
      p.s.scale.setScalar(Math.max(0.001, p.s0 + (p.s1 - p.s0) * Math.sqrt(u))); p.s.material.opacity = p.a0 * (1 - u);
    }
    const dpos = dustGeo.attributes.position;
    for (let k = 0; k < dustN; k++) { let y = dpos.getY(k) + dt * 0.05; if (y > 5) y = 0; dpos.setY(k, y); dpos.setX(k, dpos.getX(k) + Math.sin(t * 0.7 + k) * dt * 0.04); }
    dpos.needsUpdate = true;
    // bougie qui vacille
    const fl = 0.85 + Math.sin(t * 13) * 0.08 + Math.sin(t * 29) * 0.05;
    candle.intensity = 6 * fl; flame.scale.set(0.3 * fl, 0.55 * (2 - fl), 1);

    const [p, a] = camAt(t);
    if (shake > 0) { shake = Math.max(0, shake - dt * 0.5); p.x += (rnd() - 0.5) * shake; p.y += (rnd() - 0.5) * shake; }
    cam.position.copy(p); cam.lookAt(a);
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
}
