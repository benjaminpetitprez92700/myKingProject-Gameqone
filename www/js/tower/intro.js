// Animation d'ouverture de « Défense du Royaume » (≈ 18,5 s), en 3D :
// une vallée paisible, l'armée ennemie qui surgit, quatre tours qui sortent de terre,
// la bataille (flèches, boulets, givre, foudre), un dragon, puis la foudre royale et le titre.
// Un toucher sur « Passer » l'interrompt.
import * as THREE from '../../vendor/three.module.js';
import { fx, audio, isSoundOn } from '../fx.js';
import { stopMusic, playSong, isMusicOn } from '../music.js';

const V3 = THREE.Vector3;
const sfx = (name, ...a) => { try { fx[name]?.(...a); } catch (e) {} };
const DUR = 18.6, FLASH = 15.4, STORM = 12.5;
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const backOut = (k) => { const c = 1.7; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };

// ---------- textures dessinées ----------
function canvasTex(w, h, draw, rep = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); }
  return t;
}
const softTex = (inner, outer) => canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });

// ---------- musique : marche guerrière (tambours, cuivres, cordes, cor) ----------
function playScore() {
  if (!isSoundOn() && !isMusicOn()) return null;
  const a = audio(); if (!a) return null;
  const { ctx, master } = a;
  const out = ctx.createGain(); out.gain.value = 0.9; out.connect(master);
  const t0 = ctx.currentTime + 0.1, hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const env = (g, t, a0, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a0); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  const noise = (dur) => { const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate), d = b.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / d.length) ** 2; return b; };
  // grosse caisse de guerre
  const drum = (at, vol = 0.5, m = 33) => {
    const t = t0 + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(hz(m) * 2.2, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.09);
    env(g, t, 0.005, vol, 0.9); o.connect(g).connect(out); o.start(t); o.stop(t + 1);
    const n = ctx.createBufferSource(); n.buffer = noise(0.18); const f = ctx.createBiquadFilter(), ng = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 700; ng.gain.value = vol * 0.45;
    n.connect(f).connect(ng).connect(out); n.start(t);
  };
  // caisse claire
  const snare = (at, vol = 0.12) => {
    const t = t0 + at, n = ctx.createBufferSource(); n.buffer = noise(0.16); const f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'highpass'; f.frequency.value = 1500; g.gain.value = vol;
    n.connect(f).connect(g).connect(out); n.start(t);
  };
  // cuivres : dents de scie filtrées
  const brass = (notes, at, d, vol = 0.05) => {
    const t = t0 + at, f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.Q.value = 2;
    f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.12); f.frequency.exponentialRampToValueAtTime(900, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.05); g.gain.setValueAtTime(vol, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.25);
    f.connect(g).connect(out);
    for (const m of notes) for (const det of [-7, 7]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + d + 0.3); }
  };
  // cordes tenues
  const strings = (notes, at, d, vol = 0.03) => {
    const t = t0 + at, f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1600, t + d * 0.8);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(1.2, d * 0.4)); g.gain.setValueAtTime(vol, t + d - 0.4); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.4);
    f.connect(g).connect(out);
    for (const m of notes) for (const det of [-5, 5]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + d + 0.5); }
  };
  // cor d'alerte
  const horn = (m, at, d, vol = 0.06) => {
    const t = t0 + at, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(m);
    o.frequency.setValueAtTime(hz(m) * 0.94, t); o.frequency.linearRampToValueAtTime(hz(m), t + 0.15);
    f.type = 'lowpass'; f.frequency.value = 1400; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.2); g.gain.setValueAtTime(vol, t + d - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.3);
    o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + d + 0.4);
  };
  // 0-2,5 s : cordes calmes puis cor d'alerte
  strings([50, 57, 62], 0, 2.6, 0.025);
  horn(50, 1.5, 0.5); horn(57, 2.05, 0.9);
  // 2,6-12,4 s : marche en ré mineur (boum-boum-tchak)
  const chords = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]];
  for (let k = 0; k < 20; k++) {
    const at = 2.6 + k * 0.49;
    drum(at, 0.45); if (k % 2) snare(at + 0.245, 0.1); if (k % 4 === 3) drum(at + 0.245, 0.3);
    if (k % 2 === 0) brass(chords[(k / 2) % 4], at, 0.4, 0.035);
  }
  strings([38, 45, 50], 2.6, 4.9, 0.03); strings([34, 41, 46], 7.5, 2.5, 0.035); strings([33, 40, 45, 49], 10.0, 2.5, 0.04);
  // la foudre royale : roulement puis grand coup
  for (let k = 0; k < 14; k++) drum(STORM - 0.7 + k * 0.05, 0.1 + k * 0.025, 33);
  drum(STORM, 0.9, 29); brass([50, 57, 62, 65], STORM, 1.1, 0.06);
  strings([38, 45, 50, 53], STORM + 0.2, 2.6, 0.04);
  // final : accord de ré majeur
  drum(FLASH, 0.9, 29); brass([50, 54, 57, 62, 66], FLASH, 2.6, 0.06); strings([38, 50, 54, 57, 62], FLASH, 3, 0.05);
  horn(62, FLASH + 0.1, 1.6, 0.05);
  return { stop() { try { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(out.gain.value, ctx.currentTime); out.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4); setTimeout(() => out.disconnect(), 500); } catch (e) {} } };
}

export function playTowerIntro(onDone) {
  const host = document.createElement('div');
  host.className = 'chi-wrap';
  host.innerHTML = `<canvas></canvas><div class="chi-vig"></div>
    <div class="chi-flash"></div>
    <div class="chi-title tdi-title"><div class="chi-crown">♜</div><h1>DÉFENSE<br><span>DU ROYAUME</span></h1><p>30 niveaux · 6 mondes · 8 armes</p></div>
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
    setTimeout(() => { renderer?.dispose(); host.remove(); if (isMusicOn()) playSong('tower'); onDone?.(); }, 480);
  };
  host.querySelector('.chi-skip').onclick = (e) => { e.stopPropagation(); sfx('tap'); finish(); };
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { finish(); return; }
  const mobile = matchMedia('(pointer: coarse)').matches;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  // ---------- la vallée ----------
  const scene = new THREE.Scene();
  const SKY = new THREE.Color('#a9c8e4');
  scene.background = canvasTex(4, 256, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#5f8fc8'); r.addColorStop(0.55, '#b9d4ea'); r.addColorStop(1, '#f1e3c4'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  scene.fog = new THREE.Fog(SKY, 22, 52);
  const hemi = new THREE.HemisphereLight('#e8f2ff', '#4a5a2a', 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.6); sun.position.set(-10, 16, -8); sun.target.position.set(0, 0, 0);
  sun.castShadow = true; const sm = mobile ? 1024 : 2048; sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 50 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const boomLight = new THREE.PointLight('#ffb050', 0, 7, 1.6); scene.add(boomLight);
  const boltLight = new THREE.PointLight('#c9a0ff', 0, 12, 1.4); scene.add(boltLight);

  const grassT = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#5c8f36'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 140; k++) { const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 60, q = g.createRadialGradient(x, y, 1, x, y, r); q.addColorStop(0, rnd() < 0.5 ? 'rgba(40,80,20,.35)' : 'rgba(150,190,80,.28)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let k = 0; k < 9000; k++) { g.strokeStyle = ['#3f6f25', '#7fb04a', '#4f8a30', '#9cc85a'][k % 4]; g.globalAlpha = 0.5; g.lineWidth = 1; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 4, y - 3 - rnd() * 5); g.stroke(); }
    g.globalAlpha = 1; for (let k = 0; k < 120; k++) { g.fillStyle = ['#ffe08a', '#fff', '#ffb3c6'][k % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1.6, 0, Math.PI * 2); g.fill(); }
  }, 14);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // collines au loin
  const hillM = new THREE.MeshStandardMaterial({ color: '#4f7f33', roughness: 1 });
  for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + rnd() * 0.3, R = 22 + rnd() * 8, s = 5 + rnd() * 6; const h = new THREE.Mesh(new THREE.SphereGeometry(s, 20, 12), hillM); h.scale.y = 0.35 + rnd() * 0.3; h.position.set(Math.cos(a) * R, -0.5, Math.sin(a) * R); scene.add(h); }

  // ---------- le chemin ----------
  const P = [[-9, -6], [-4, -6], [-4, 1], [1, 1], [1, -4], [5, -4], [5, 3.6]];
  const segs = []; let LEN = 0;
  for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], l = Math.hypot(bx - ax, bz - az); segs.push({ ax, az, bx, bz, l, s0: LEN }); LEN += l; }
  const posAt = (s) => { const g = segs.find((q) => s <= q.s0 + q.l) || segs[segs.length - 1], u = Math.min(1, Math.max(0, (s - g.s0) / g.l)); return { x: g.ax + (g.bx - g.ax) * u, z: g.az + (g.bz - g.az) * u, dir: Math.atan2(g.bx - g.ax, g.bz - g.az) }; };
  const distPath = (x, z) => Math.min(...segs.map((q) => { const dx = q.bx - q.ax, dz = q.bz - q.az, u = Math.max(0, Math.min(1, ((x - q.ax) * dx + (z - q.az) * dz) / (q.l * q.l))); return Math.hypot(q.ax + dx * u - x, q.az + dz * u - z); }));
  const dirtT = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#a88356'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 2500; k++) { g.fillStyle = ['#8a6a42', '#c4a274', '#6f5434', '#b8956a'][k % 4]; g.globalAlpha = 0.6; g.beginPath(); g.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 2.2, 0, Math.PI * 2); g.fill(); }
  }, 1);
  dirtT.wrapS = dirtT.wrapT = THREE.RepeatWrapping;
  const dirtM = new THREE.MeshStandardMaterial({ map: dirtT, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  const edgeM = new THREE.MeshStandardMaterial({ color: '#4a3a22', roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const q of segs) {
    for (const [w, m, y] of [[1.75, edgeM, 0.01], [1.4, dirtM, 0.02]]) {
      const len = q.l + w, geo = new THREE.PlaneGeometry(w, len);
      const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 1.5, uv.getY(k) * len / 1.5);
      const p = new THREE.Mesh(geo, m); p.rotation.x = -Math.PI / 2; p.rotation.z = -Math.atan2(q.bx - q.ax, q.bz - q.az);
      p.position.set((q.ax + q.bx) / 2, y, (q.az + q.bz) / 2); p.receiveShadow = true; scene.add(p);
    }
  }

  // ---------- pierre, bois ----------
  const stoneT = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#8d8a82'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) {
      const x = c * 52 + (r % 2) * 26 - 26, y = r * 32, v = 120 + Math.floor(rnd() * 50);
      g.fillStyle = `rgb(${v},${v - 4},${v - 12})`; g.fillRect(x + 2, y + 2, 48, 28);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 2, y + 2, 48, 4);
    }
  });
  stoneT.wrapS = stoneT.wrapT = THREE.RepeatWrapping;
  const stoneM = new THREE.MeshStandardMaterial({ map: stoneT, roughness: 0.9 });
  const woodM = new THREE.MeshStandardMaterial({ color: '#7a5230', roughness: 0.85 });
  const darkWood = new THREE.MeshStandardMaterial({ color: '#4a2e18', roughness: 0.9 });
  const roofRed = new THREE.MeshStandardMaterial({ color: '#b0402a', roughness: 0.7 });
  const roofBlue = new THREE.MeshStandardMaterial({ color: '#3a4a78', roughness: 0.6 });
  const iron = new THREE.MeshStandardMaterial({ color: '#2b2f36', metalness: 0.7, roughness: 0.4 });
  const gold = new THREE.MeshStandardMaterial({ color: '#d8a93a', metalness: 0.9, roughness: 0.3 });
  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (parent || scene).add(m); return m; };

  // ---------- château ----------
  const castle = new THREE.Group(); castle.position.set(5, 0, 5.4); scene.add(castle);
  mesh(new THREE.BoxGeometry(4, 1.8, 1.5), stoneM, 0, 0.9, 0, castle);
  for (let k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(0.32, 0.3, 1.5), stoneM, -1.8 + k * 0.6, 1.95, 0, castle);
  mesh(new THREE.BoxGeometry(1.8, 3.2, 1.6), stoneM, 0, 1.6, 1.2, castle);
  for (let k = 0; k < 4; k++) mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), stoneM, -0.7 + k * 0.47, 3.35, 0.45, castle);
  const gate = mesh(new THREE.BoxGeometry(0.9, 1.2, 0.1), darkWood, 0, 0.6, -0.76, castle);
  gate.castShadow = false;
  for (const x of [-2.1, 2.1]) {
    mesh(new THREE.CylinderGeometry(0.62, 0.7, 3, 20), stoneM, x, 1.5, 0, castle);
    mesh(new THREE.ConeGeometry(0.85, 1.5, 20), roofBlue, x, 3.75, 0, castle);
  }
  mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.6, 6), darkWood, 0, 4, 1.2, castle);
  const flagGeo = new THREE.PlaneGeometry(0.9, 0.55, 10, 1); flagGeo.translate(0.45, 0, 0);
  const flag = mesh(flagGeo, new THREE.MeshStandardMaterial({ color: '#c0392b', side: THREE.DoubleSide, roughness: 0.8 }), 0.03, 4.5, 1.2, castle);
  const flagBase = flagGeo.attributes.position.array.slice();

  // ---------- arbres et rochers ----------
  const leafMs = ['#4f8f35', '#3f7a2a', '#6aa846', '#2f6a22'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const pineM = new THREE.MeshStandardMaterial({ color: '#2a5a32', roughness: 0.9, flatShading: true });
  const rockM = new THREE.MeshStandardMaterial({ color: '#8a867e', roughness: 1, flatShading: true });
  const TOWER_SPOTS = [[-2.6, -3], [-1.4, 2.7], [2.5, -1.6], [6.6, -1.4]];
  const free = (x, z) => distPath(x, z) > 1.5 && Math.hypot(x - 5, z - 5.6) > 3.2 && TOWER_SPOTS.every(([a, b]) => Math.hypot(a - x, b - z) > 1.4);
  for (let k = 0, n = 0; k < 400 && n < (mobile ? 70 : 110); k++) {
    const x = (rnd() - 0.5) * 34, z = (rnd() - 0.5) * 30; if (!free(x, z)) continue; n++;
    const s = 0.7 + rnd() * 0.6;
    if (rnd() < 0.3) { mesh(new THREE.ConeGeometry(0.7 * s, 2.2 * s, 7), pineM, x, 1.4 * s, z); mesh(new THREE.CylinderGeometry(0.1 * s, 0.13 * s, 0.4 * s, 6), darkWood, x, 0.2 * s, z); }
    else if (rnd() < 0.85) {
      mesh(new THREE.CylinderGeometry(0.1 * s, 0.15 * s, 1 * s, 6), darkWood, x, 0.5 * s, z);
      const L = leafMs[Math.floor(rnd() * 4)];
      mesh(new THREE.IcosahedronGeometry(0.7 * s, 0), L, x, 1.35 * s, z).rotation.set(rnd(), rnd(), rnd());
      mesh(new THREE.IcosahedronGeometry(0.5 * s, 0), L, x + 0.3 * s, 1.75 * s, z - 0.1).rotation.set(rnd(), rnd(), rnd());
    } else { const r = mesh(new THREE.DodecahedronGeometry(0.4 * s, 0), rockM, x, 0.2 * s, z); r.scale.y = 0.6; r.rotation.y = rnd() * 3; }
  }

  // ---------- les tours (sortent de terre) ----------
  const towers = [];
  const makeTower = (type, [x, z], tb) => {
    const root = new THREE.Group(); root.position.set(x, -4, z); scene.add(root);
    mesh(new THREE.CylinderGeometry(0.72, 0.8, 0.5, 8), stoneM, 0, 0.25, 0, root);
    const head = new THREE.Group(); root.add(head);
    let top = 1.2, color = '#ffd34d';
    if (type === 'archer') {
      mesh(new THREE.CylinderGeometry(0.5, 0.6, 1.8, 10), stoneM, 0, 1.4, 0, root);
      mesh(new THREE.CylinderGeometry(0.72, 0.6, 0.25, 10), woodM, 0, 2.4, 0, root);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), darkWood, Math.cos(a) * 0.6, 2.85, Math.sin(a) * 0.6, root); }
      mesh(new THREE.ConeGeometry(0.95, 0.8, 10), roofRed, 0, 3.55, 0, root);
      head.position.y = 2.75;
      mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.4, 8), new THREE.MeshStandardMaterial({ color: '#2f6b2c' }), 0, 0, 0, head);
      mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshStandardMaterial({ color: '#e9b98a' }), 0, 0.3, 0, head);
      const bow = mesh(new THREE.TorusGeometry(0.22, 0.025, 6, 12, Math.PI), darkWood, 0, 0.05, 0.2, head); bow.rotation.z = Math.PI / 2;
      top = 2.85;
    } else if (type === 'canon') {
      mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.6, 12), stoneM, 0, 0.75, 0, root);
      head.position.y = 1.2;
      mesh(new THREE.BoxGeometry(0.6, 0.3, 0.7), woodM, 0, 0, 0, head);
      for (const sx of [-0.33, 0.33]) mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 14), darkWood, sx, -0.02, 0, head).rotation.z = Math.PI / 2;
      const barrel = mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.1, 14), iron, 0, 0.2, 0.35, head); barrel.rotation.x = Math.PI / 2 - 0.25;
      top = 1.5; color = '#ffb050';
    } else if (type === 'givre') {
      mesh(new THREE.CylinderGeometry(0.3, 0.5, 1.8, 8), new THREE.MeshStandardMaterial({ color: '#cfe6f5', roughness: 0.4 }), 0, 1.4, 0, root);
      head.position.y = 2.9;
      const ice = new THREE.MeshPhysicalMaterial({ color: '#9fe2ff', emissive: '#2f8fd0', emissiveIntensity: 0.9, roughness: 0.1, transmission: 0.3, thickness: 0.5 });
      mesh(new THREE.OctahedronGeometry(0.45, 0), ice, 0, 0, 0, head).scale.y = 1.6;
      for (let k = 0; k < 3; k++) { const a = k * 2.1; const s = mesh(new THREE.OctahedronGeometry(0.14, 0), ice, Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7, head); s.scale.y = 1.8; }
      top = 2.9; color = '#bff4ff';
    } else {
      mesh(new THREE.CylinderGeometry(0.28, 0.5, 2.6, 8), stoneM, 0, 1.8, 0, root);
      for (const y of [1.2, 2, 2.8]) mesh(new THREE.TorusGeometry(0.36, 0.06, 6, 16), gold, 0, y, 0, root).rotation.x = Math.PI / 2;
      head.position.y = 3.5;
      mesh(new THREE.SphereGeometry(0.38, 20, 14), new THREE.MeshStandardMaterial({ color: '#c99bff', emissive: '#8a3cff', emissiveIntensity: 2.2 }), 0, 0, 0, head);
      top = 3.5; color = '#d9b8ff';
    }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color, transparent: true, opacity: type === 'eclair' || type === 'givre' ? 0.7 : 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.setScalar(type === 'eclair' ? 1.8 : 1.3); glow.position.y = top; root.add(glow);
    root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const T = { type, root, head, x, z, top, tb, built: false, cd: 0.3, glow, range: { archer: 4.2, canon: 3.8, givre: 3.6, eclair: 4.6 }[type] };
    towers.push(T); return T;
  };
  const glowT = softTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), dustT = softTex('rgba(190,165,120,.8)', 'rgba(190,165,120,0)');
  makeTower('archer', TOWER_SPOTS[0], 3.1); makeTower('canon', TOWER_SPOTS[1], 4.15); makeTower('givre', TOWER_SPOTS[2], 5.0); makeTower('eclair', TOWER_SPOTS[3], 5.85);

  // ---------- l'armée ennemie ----------
  const skin = new THREE.MeshStandardMaterial({ color: '#e9b98a', roughness: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: '#cfd6dd', metalness: 0.8, roughness: 0.3 });
  const tunics = { soldat: new THREE.MeshStandardMaterial({ color: '#2f5fb0', roughness: 0.8 }), coureur: new THREE.MeshStandardMaterial({ color: '#4f7f2a', roughness: 0.8 }) };
  const golemM = new THREE.MeshStandardMaterial({ color: '#8f8b80', roughness: 1, flatShading: true });
  const eyeM = new THREE.MeshBasicMaterial({ color: '#9ffcff' });
  const dragonM = new THREE.MeshStandardMaterial({ color: '#b8342a', roughness: 0.6 });
  const wingM = new THREE.MeshStandardMaterial({ color: '#8a1f16', roughness: 0.7, side: THREE.DoubleSide });
  const hornM = new THREE.MeshStandardMaterial({ color: '#e8c24a', roughness: 0.5 });
  const makeEnemy = (kind) => {
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const u = { legs: [] };
    if (kind === 'golem') {
      mesh(new THREE.BoxGeometry(0.9, 0.9, 0.6), golemM, 0, 1.05, 0, body);
      mesh(new THREE.BoxGeometry(0.5, 0.42, 0.45), golemM, 0, 1.7, 0.05, body);
      for (const x of [-0.2, 0.2]) { const e = mesh(new THREE.BoxGeometry(0.1, 0.06, 0.02), eyeM, x * 0.6, 1.75, 0.28, body); e.castShadow = false; }
      for (const x of [-0.62, 0.62]) u.legs.push(mesh(new THREE.BoxGeometry(0.32, 0.9, 0.34), golemM, x, 1.0, 0.05, body));
      for (const x of [-0.25, 0.25]) u.legs.push(mesh(new THREE.BoxGeometry(0.34, 0.6, 0.36), golemM, x, 0.3, 0, body));
      g.scale.setScalar(0.95);
    } else if (kind === 'dragon') {
      const b = mesh(new THREE.SphereGeometry(0.5, 16, 12), dragonM, 0, 0, 0, body); b.scale.set(0.8, 0.7, 1.6);
      const neck = mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.8, 8), dragonM, 0, 0.3, 0.85, body); neck.rotation.x = 0.9;
      mesh(new THREE.BoxGeometry(0.32, 0.26, 0.5), dragonM, 0, 0.55, 1.25, body);
      for (const x of [-0.1, 0.1]) mesh(new THREE.ConeGeometry(0.05, 0.3, 6), hornM, x, 0.75, 1.1, body).rotation.x = -0.6;
      const tail = mesh(new THREE.ConeGeometry(0.2, 1.6, 8), dragonM, 0, -0.05, -1.4, body); tail.rotation.x = -Math.PI / 2;
      const ws = new THREE.Shape(); ws.moveTo(0, 0); ws.lineTo(2.2, 0.5); ws.lineTo(1.9, -0.2); ws.lineTo(1.4, -0.1); ws.lineTo(1.1, -0.6); ws.lineTo(0.7, -0.2); ws.lineTo(0, -0.7); ws.closePath();
      for (const sd of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0.25 * sd, 0.15, 0.1); body.add(piv); const w = mesh(new THREE.ShapeGeometry(ws), wingM, 0, 0, 0, piv); w.rotation.x = -Math.PI / 2; w.scale.x = sd; u.legs.push(piv); }
      g.scale.setScalar(1.15);
    } else {
      const T = tunics[kind];
      for (const x of [-0.09, 0.09]) u.legs.push(mesh(new THREE.BoxGeometry(0.1, 0.3, 0.12), darkWood, x, 0.15, 0, body));
      mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.4, 10), T, 0, 0.5, 0, body);
      mesh(new THREE.SphereGeometry(0.13, 12, 10), skin, 0, 0.82, 0, body);
      if (kind === 'soldat') {
        mesh(new THREE.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), steel, 0, 0.86, 0, body);
        for (const x of [-1, 1]) { const w = mesh(new THREE.BoxGeometry(0.02, 0.14, 0.1), new THREE.MeshStandardMaterial({ color: '#fff' }), x * 0.14, 0.98, -0.02, body); w.rotation.z = -x * 0.4; }
        const sh = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), woodM, -0.2, 0.5, 0.05, body); sh.rotation.z = Math.PI / 2;
        mesh(new THREE.BoxGeometry(0.03, 0.03, 0.45), steel, 0.2, 0.5, 0.18, body);
      } else {
        const hood = mesh(new THREE.ConeGeometry(0.16, 0.3, 10), T, 0, 0.98, -0.02, body);
        mesh(new THREE.BoxGeometry(0.03, 0.03, 0.7), darkWood, 0.18, 0.55, 0.15, body); void hood;
      }
    }
    scene.add(g); return { kind, g, body, u };
  };
  const enemies = [];
  const SPAWN = [];
  for (let k = 0; k < 12; k++) SPAWN.push([1.7 + k * 0.5, k % 3 === 2 ? 'coureur' : 'soldat']);
  SPAWN.push([5.6, 'golem']); for (let k = 0; k < 6; k++) SPAWN.push([7.2 + k * 0.45, k % 2 ? 'coureur' : 'soldat']);
  SPAWN.push([9.4, 'dragon']);
  const STATS = { soldat: [5, 2.2], coureur: [3.5, 3.0], golem: [40, 1.35], dragon: [999, 3.4] };

  // ---------- effets ----------
  const parts = [];
  const puff = (p, o = {}) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.tex || dustT, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, color: o.color || '#ffffff' }));
    s.position.copy(p); scene.add(s);
    parts.push({ s, v: o.v || new V3((rnd() - 0.5) * 1.2, 0.4 + rnd() * 0.6, (rnd() - 0.5) * 1.2), life: o.life || 1.2, t: 0, s0: o.s0 ?? 0.3, s1: o.s1 ?? 1.4, a0: o.a0 ?? 0.6, g: o.g || 0 });
  };
  const burst = (p, power = 1, color = '#ffb050') => {
    for (let k = 0; k < 14 * power; k++) puff(p.clone(), { tex: glowT, add: true, color, life: 0.4 + rnd() * 0.5, s0: 0.18, s1: 0.03, a0: 1, g: 7, v: new V3((rnd() - 0.5) * 6, 2 + rnd() * 4, (rnd() - 0.5) * 6).multiplyScalar(power * 0.7) });
    puff(p.clone(), { tex: glowT, add: true, color, life: 0.35, s0: 0.6, s1: 2.6 * power, a0: 0.95, v: new V3() });
    for (let k = 0; k < 5 * power; k++) puff(p.clone().setY(0.3), { life: 1.6, s0: 0.4, s1: 1.8 * power, a0: 0.4, color: '#776a5a' });
    boomLight.position.copy(p).setY(1.2); boomLight.intensity = 30 * power;
  };
  const shots = [];
  const bolts = [];
  const boltMat = new THREE.MeshBasicMaterial({ color: '#f0e0ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const zap = (pts, width = 0.05, life = 0.18) => {
    const z = [];
    for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k]; for (let s = 0; s < 6; s++) { const p = a.clone().lerp(b, s / 6); if (s) p.add(new V3((rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5)); z.push(p); } }
    z.push(pts[pts.length - 1].clone());
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(z), z.length * 3, width, 5), boltMat.clone()); scene.add(m);
    const halo = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(z), z.length * 3, width * 4, 5), new THREE.MeshBasicMaterial({ color: '#8a3cff', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(halo);
    bolts.push({ m, halo, t: 0, life });
  };
  const hurt = (e, d) => {
    if (e.dead) return; e.hp -= d;
    if (e.hp <= 0) { e.dead = true; e.deadT = 0; burst(e.g.position.clone().setY(0.6), e.kind === 'golem' ? 1.4 : 0.6, e.kind === 'golem' ? '#cfd6dd' : '#ffd9a0'); sfx(e.kind === 'golem' ? 'slam' : 'ballClick', 0.5); }
  };

  // ---------- caméra ----------
  const keys = [
    [0, [-15, 9, -16], [-3, 0, -2]],
    [1.6, [-12, 5.5, -11], [-6, 0.6, -5.5]],
    [2.9, [-7, 4.2, -7.5], [-3.6, 0.6, -3.6]],
    [3.9, [-6.4, 4.6, -6.6], [-2.8, 1.2, -2.8]],
    [4.3, [-5.2, 4.2, 6.8], [-1, 0.8, 1.6]],
    [5.1, [-1.2, 4.8, 5.6], [1.8, 0.8, -0.8]],
    [5.9, [10.2, 5.2, -6.8], [5, 1, -1.8]],
    [6.9, [9.4, 6.4, -6.2], [3.5, 0.6, -1]],
    [7.3, [-8.5, 8.5, 9], [-1, 0, -1]],
    [9.2, [-6.5, 7, 9.5], [-1, 0.3, -1]],
    [9.6, [-10.5, 1.6, -9], [-5.5, 2.4, -4]],
    [11.2, [-9.5, 2.2, -6], [-4, 2.6, -1]],
    [11.6, [-6, 7.5, 9.5], [-1.2, 1.6, -0.5]],
    [13.4, [-5, 6.5, 8.5], [-1, 1, -0.5]],
    [13.9, [5, 2.6, -2.2], [5, 2.2, 5.4]],
    [FLASH, [5, 3.2, -3.4], [5, 2.4, 5.4]],
    [FLASH + 1.2, [0, 17, 13], [0.5, 0, -0.5]],
    [DUR, [0, 21, 15], [0.5, 0, -0.5]],
  ];
  const cam = new THREE.PerspectiveCamera(46, 1, 0.1, 160);
  const camAt = (t) => {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, p0, a0] = keys[i], [t1, p1, a1] = keys[i + 1], k = smooth(t0, t1, t);
    return [new V3(...p0).lerp(new V3(...p1), k), new V3(...a0).lerp(new V3(...a1), k)];
  };
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 66 : 46; cam.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize);

  const SUBS = [[0.3, 'Le royaume vivait en paix…'], [1.6, 'Mais l\'ennemi approche !'], [3.0, 'Bâtis tes défenses !'], [6.9, 'Archers, canons, givre et foudre…'], [9.6, 'Un dragon !'], [STORM - 0.4, 'La foudre du roi s\'abat !'], [13.9, 'Le royaume est sauvé !'], [FLASH - 0.2, '']];
  const LBL = { 3.1: '🏹 Archers', 4.15: '💣 Canon', 5.0: '❄️ Givre', 5.85: '⚡ Éclair' };
  const sub = host.querySelector('.chi-sub'), title = host.querySelector('.chi-title'), flash = host.querySelector('.chi-flash');
  stopMusic(0.5); music = playScore();
  let t = 0, last = performance.now(), shake = 0, spawned = 0, storm = false;

  const loop = (now) => {
    if (done) return;
    try { frame(now); } catch (e) { console.error(e); }
    if (t >= DUR) return finish();
    raf = requestAnimationFrame(loop);
  };
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    let cur = SUBS[0]; for (const s of SUBS) if (t >= s[0]) cur = s;
    let lbl = ''; for (const k of Object.keys(LBL)) if (t >= +k && t < +k + 1) lbl = LBL[k];
    const txt = cur[1] ? `${cur[1]}${lbl ? `<small>${lbl}</small>` : ''}` : '';
    if (sub.dataset.k !== txt) { sub.dataset.k = txt; sub.innerHTML = txt; sub.classList.toggle('on', !!txt); }

    // apparition des ennemis
    while (spawned < SPAWN.length && t >= SPAWN[spawned][0]) {
      const kind = SPAWN[spawned++][1], E = makeEnemy(kind), [hp, sp] = STATS[kind];
      Object.assign(E, { hp, sp, s: 0, slowT: 0, ph: rnd() * 6, fly: kind === 'dragon' });
      enemies.push(E);
      if (kind === 'dragon') sfx('whoosh', 0.8);
    }
    // les tours sortent de terre
    for (const T of towers) {
      if (t < T.tb) continue;
      const k = Math.min(1, (t - T.tb) / 0.55);
      T.root.position.y = -4 + 4 * backOut(k);
      if (!T.built) { T.built = true; sfx('thud', 0.9); shake = 0.25; for (let n = 0; n < 14; n++) { const a = n / 14 * Math.PI * 2; puff(new V3(T.x + Math.cos(a) * 0.8, 0.2, T.z + Math.sin(a) * 0.8), { v: new V3(Math.cos(a) * 1.8, 0.6 + rnd(), Math.sin(a) * 1.8), life: 1.3, s0: 0.4, s1: 1.6, a0: 0.55 }); } }
      if (k >= 1 && !T.ready) { T.ready = true; sfx('star', 1); }
    }
    // déplacement des ennemis
    for (const e of enemies) {
      if (e.dead) {
        e.deadT += dt;
        if (e.fly) { e.vy -= 9.8 * dt; e.g.position.y = Math.max(0.3, e.g.position.y + e.vy * dt); e.g.position.x += e.vx * dt; e.g.position.z += e.vz * dt; e.g.rotation.z += dt * 5; if (e.g.position.y <= 0.3 && !e.crashed) { e.crashed = true; burst(e.g.position.clone().setY(0.5), 2.2, '#ff7a2a'); sfx('slam'); shake = 0.6; } }
        else { e.body.rotation.x = Math.min(Math.PI / 2, e.deadT * 5); }
        const fade = e.fly ? 2.2 : 0.7;
        if (e.deadT > fade) { e.g.scale.multiplyScalar(Math.max(0, 1 - dt * 6)); if (e.g.scale.x < 0.02) e.g.visible = false; }
        continue;
      }
      if (e.slowT > 0) e.slowT -= dt;
      e.s += e.sp * (e.slowT > 0 ? 0.45 : 1) * dt;
      if (e.s >= LEN) { e.dead = true; e.deadT = 9; e.g.visible = false; puff(e.g.position.clone().setY(0.5), { life: 0.8 }); continue; }
      const p = posAt(e.s); e.g.position.x = p.x; e.g.position.z = p.z; e.g.rotation.y = p.dir;
      const w = Math.sin(t * (e.kind === 'golem' ? 6 : 13) + e.ph);
      if (e.fly) { e.g.position.y = 2.6 + Math.sin(t * 2) * 0.25; e.u.legs.forEach((piv, i) => { piv.rotation.z = (i ? -1 : 1) * Math.sin(t * 7) * 0.6; }); }
      else { e.g.position.y = Math.abs(w) * 0.05; e.u.legs.forEach((l, i) => { l.rotation.x = (i % 2 ? w : -w) * 0.5; }); }
    }
    // tirs des tours
    for (const T of towers) {
      if (!T.ready || storm) continue;
      T.cd -= dt;
      let tgt = null;
      for (const e of enemies) if (!e.dead && !e.fly && Math.hypot(e.g.position.x - T.x, e.g.position.z - T.z) <= T.range && (!tgt || e.s > tgt.s)) tgt = e;
      if (!tgt) continue;
      const want = Math.atan2(tgt.g.position.x - T.x, tgt.g.position.z - T.z);
      let da = want - T.head.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); T.head.rotation.y += da * Math.min(1, dt * 10);
      if (T.cd > 0) continue;
      const from = new V3(T.x, T.top, T.z);
      if (T.type === 'archer') {
        T.cd = 0.32;
        const m = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), darkWood); m.castShadow = false;
        shots.push({ kind: 'arrow', m, from, tgt, t: 0, dur: 0.28, dmg: 1 }); sfx('tick');
      } else if (T.type === 'canon') {
        T.cd = 1.1;
        const lead = posAt(Math.min(LEN, tgt.s + tgt.sp * (tgt.slowT > 0 ? 0.45 : 1) * 0.7)), to = new V3(lead.x, 0.2, lead.z);
        const m = mesh(new THREE.SphereGeometry(0.13, 12, 8), iron);
        shots.push({ kind: 'ball', m, from: from.clone().setY(1.5), to, t: 0, dur: 0.7, dmg: 2.4 }); sfx('thud', 0.4);
        puff(from.clone().setY(1.6), { life: 0.8, s0: 0.3, s1: 1.1, a0: 0.6, color: '#ddd' });
      } else if (T.type === 'givre') {
        T.cd = 0.7;
        const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: '#bff4ff', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); m.scale.setScalar(0.45); scene.add(m);
        shots.push({ kind: 'frost', m, from, tgt, t: 0, dur: 0.35, dmg: 0.6 });
      } else {
        T.cd = 1.0;
        const hits = [tgt]; let c = tgt;
        for (let k = 0; k < 2; k++) { let nx = null, best = 2.2; for (const e of enemies) { if (e.dead || e.fly || hits.includes(e)) continue; const d = e.g.position.distanceTo(c.g.position); if (d < best) { best = d; nx = e; } } if (!nx) break; hits.push(nx); c = nx; }
        zap([from, ...hits.map((e) => e.g.position.clone().setY(0.6))]);
        hits.forEach((e, k) => hurt(e, k ? 2 : 3)); sfx('metal', 0.4);
        boltLight.position.copy(from); boltLight.intensity = 25;
      }
    }
    // projectiles
    for (let k = shots.length - 1; k >= 0; k--) {
      const s = shots[k]; s.t += dt; const u = Math.min(1, s.t / s.dur);
      if (s.kind === 'ball') {
        s.m.position.lerpVectors(s.from, s.to, u); s.m.position.y += Math.sin(u * Math.PI) * 2;
        if (u >= 1) { burst(s.to.clone().setY(0.4), 0.8); sfx('thud', 0.6); shake = Math.max(shake, 0.12); for (const e of enemies) if (!e.dead && !e.fly && e.g.position.distanceTo(s.to) < 1.3) hurt(e, s.dmg); }
      } else {
        const to = s.tgt.g.position.clone().setY(0.6), pos = s.from.clone().lerp(to, u);
        if (s.kind === 'arrow') { s.m.position.copy(pos); s.m.lookAt(to); s.m.rotateX(Math.PI / 2); }
        else s.m.position.copy(pos);
        if (u >= 1) { hurt(s.tgt, s.dmg); if (s.kind === 'frost') { s.tgt.slowT = 1.4; for (let n = 0; n < 5; n++) puff(to.clone(), { tex: glowT, add: true, color: '#bff4ff', life: 0.5, s0: 0.2, s1: 0.05, a0: 1, v: new V3((rnd() - 0.5) * 2, rnd() * 2, (rnd() - 0.5) * 2) }); } }
      }
      if (u >= 1) { scene.remove(s.m); s.m.geometry?.dispose(); s.m.material.dispose?.(); shots.splice(k, 1); }
    }
    // la foudre royale : l'éclair s'abat sur toute l'armée
    if (t >= STORM - 0.5 && !storm) {
      const T = towers[3]; T.glow.scale.setScalar(1.8 + smooth(STORM - 0.5, STORM, t) * 3); boltLight.position.set(T.x, T.top, T.z); boltLight.intensity = 40 * smooth(STORM - 0.5, STORM, t);
    }
    if (t >= STORM && !storm) {
      storm = true; shake = 0.7; sfx('slam'); sfx('metal', 1);
      const T = towers[3]; zap([new V3(T.x, T.top, T.z), new V3(T.x, 16, T.z)], 0.12, 0.5);
      enemies.forEach((e, i) => {
        if (e.dead) return;
        const p = e.g.position.clone(); zap([new V3(p.x + (rnd() - 0.5) * 2, 15, p.z + (rnd() - 0.5) * 2), p.clone().setY(e.fly ? p.y : 0.5)], e.fly ? 0.12 : 0.07, 0.45);
        if (e.fly) { const d = posAt(e.s).dir; Object.assign(e, { vx: Math.sin(d) * 3, vz: Math.cos(d) * 3, vy: 1 }); burst(p, 1.4, '#ff9a3a'); }
        e.hp = 0.0001; hurt(e, 1); void i;
      });
      boltLight.position.set(0, 8, 0); boltLight.intensity = 120;
      for (const T2 of towers) T2.glow.material.opacity = 0.9;
    }
    boltLight.intensity = Math.max(0, boltLight.intensity - dt * (storm ? 160 : 120));
    boomLight.intensity = Math.max(0, boomLight.intensity - dt * 90);
    towers[3].glow.material.opacity = 0.6 + Math.sin(t * 8) * 0.2;
    if (storm) towers[3].glow.scale.setScalar(Math.max(1.8, towers[3].glow.scale.x - dt * 4));
    towers[2].head.rotation.y += dt * 1.2;
    for (let k = bolts.length - 1; k >= 0; k--) { const b = bolts[k]; b.t += dt; const a = 1 - b.t / b.life; b.m.material.opacity = Math.max(0, a); b.halo.material.opacity = Math.max(0, a * 0.35); if (a <= 0) { scene.remove(b.m, b.halo); b.m.geometry.dispose(); b.halo.geometry.dispose(); bolts.splice(k, 1); } }

    // drapeau qui ondule
    const fp = flagGeo.attributes.position;
    for (let k = 0; k < fp.count; k++) { const x = flagBase[k * 3]; fp.setZ(k, Math.sin(x * 6 - t * 7) * 0.08 * x); }
    fp.needsUpdate = true;
    if (t >= FLASH && !title.classList.contains('on')) { title.classList.add('on'); flash.classList.add('on'); sfx('star', 3); }

    // particules
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k]; p.t += dt; const u = p.t / p.life;
      if (u >= 1) { scene.remove(p.s); p.s.material.dispose(); parts.splice(k, 1); continue; }
      p.v.y -= p.g * dt; p.s.position.addScaledVector(p.v, dt); p.v.multiplyScalar(1 - dt * 1.5);
      p.s.scale.setScalar(Math.max(0.001, p.s0 + (p.s1 - p.s0) * Math.sqrt(u))); p.s.material.opacity = p.a0 * (1 - u);
    }
    const [p, a] = camAt(t);
    // caméra qui suit le dragon en vol
    const dr = enemies.find((e) => e.fly);
    const wf = dr ? smooth(9.7, 10.3, t) * (1 - smooth(STORM - 0.1, STORM + 0.5, t)) : 0;
    if (wf > 0) {
      const dp = dr.g.position, d = posAt(dr.s).dir, fx0 = Math.sin(d), fz0 = Math.cos(d);
      const cp = new V3(dp.x - fx0 * 5 + fz0 * 2.2, 5.2, dp.z - fz0 * 5 - fx0 * 2.2), ct = new V3(dp.x + fx0 * 2, dp.y - 0.8, dp.z + fz0 * 2);
      dr.camP = dr.camP ? dr.camP.lerp(cp, Math.min(1, dt * 3)) : cp; dr.camT = dr.camT ? dr.camT.lerp(ct, Math.min(1, dt * 4)) : ct;
      p.lerp(dr.camP, wf); a.lerp(dr.camT, wf);
    }
    if (shake > 0) { shake = Math.max(0, shake - dt * 1.2); p.x += (rnd() - 0.5) * shake; p.y += (rnd() - 0.5) * shake; }
    cam.position.copy(p); cam.lookAt(a);
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
}
