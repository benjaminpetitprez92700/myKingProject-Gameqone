// Stade miniature de « Foot Royal » : un terrain de baby-foot (planches de bois, buts avec filets)
// au milieu d'un stade de nuit : gradins, foule qui saute et chante, drapeaux qui flottent, tifo,
// projecteurs, panneaux LED, écran géant et feux d'artifice. Partagé entre le jeu et l'intro.
import * as THREE from '../../vendor/three.module.js';

export const PITCH = { W: 6.5, L: 10, GOAL: 1.9, DEPTH: 1.3, BAR: 1.15 };

// équipes : maillot, short, chaussettes/socle, drapeau
export const TEAMS = [
  { id: 'fra', name: 'France', short: 'FRA', c1: '#1d3b9a', c2: '#ffffff', c3: '#c8102e', flag: 'v:#1d3b9a,#ffffff,#e1112d', chant: 'ALLEZ LES BLEUS' },
  { id: 'bra', name: 'Brésil', short: 'BRA', c1: '#f7d417', c2: '#1d4fb0', c3: '#ffffff', num: '#0d6b2f', flag: 'bra', chant: 'VAMOS BRASIL' },
  { id: 'arg', name: 'Argentine', short: 'ARG', c1: '#7cc3ee', c2: '#111111', c3: '#ffffff', stripes: '#ffffff', num: '#111', flag: 'arg', chant: 'VAMOS ARGENTINA' },
  { id: 'ger', name: 'Allemagne', short: 'GER', c1: '#f4f4f4', c2: '#111111', c3: '#111111', num: '#111', flag: 'h:#111111,#dd0000,#ffcc00', chant: 'DEUTSCHLAND' },
  { id: 'esp', name: 'Espagne', short: 'ESP', c1: '#c8102e', c2: '#1b2a6b', c3: '#1b2a6b', num: '#ffd200', flag: 'esp', chant: 'VAMOS ESPAÑA' },
  { id: 'ita', name: 'Italie', short: 'ITA', c1: '#1f63c7', c2: '#ffffff', c3: '#1f63c7', flag: 'v:#009246,#ffffff,#ce2b37', chant: 'FORZA AZZURRI' },
  { id: 'eng', name: 'Angleterre', short: 'ENG', c1: '#f6f6f6', c2: '#1b2a6b', c3: '#ffffff', num: '#1b2a6b', flag: 'eng', chant: 'COME ON ENGLAND' },
  { id: 'por', name: 'Portugal', short: 'POR', c1: '#a3122b', c2: '#0f6b3a', c3: '#a3122b', num: '#ffd200', flag: 'por', chant: 'FORÇA PORTUGAL' },
  { id: 'ned', name: 'Pays-Bas', short: 'NED', c1: '#ff7a00', c2: '#111111', c3: '#ff7a00', num: '#111', flag: 'h:#ae1c28,#ffffff,#21468b', chant: 'HUP HOLLAND' },
  { id: 'mar', name: 'Maroc', short: 'MAR', c1: '#c1272d', c2: '#0b6b3a', c3: '#c1272d', flag: 'mar', chant: 'DIMA MAGHRIB' },
  { id: 'bel', name: 'Belgique', short: 'BEL', c1: '#d50f1d', c2: '#111111', c3: '#d50f1d', num: '#ffd200', flag: 'v:#111111,#fdda24,#ef3340', chant: 'ALLEZ LES DIABLES' },
  { id: 'jpn', name: 'Japon', short: 'JPN', c1: '#0b2a7a', c2: '#ffffff', c3: '#0b2a7a', flag: 'jpn', chant: 'NIPPON' },
  { id: 'kga', name: 'Les Rois', short: 'ROI', c1: '#5b2ca0', c2: '#ffd36b', c3: '#ffd36b', num: '#ffd36b', flag: 'kga', chant: 'VIVE LE ROI' },
];

const rndS = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// dessine le drapeau d'une équipe dans un rectangle
export function drawFlag(g, team, x, y, w, h) {
  const f = team.flag;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (f.startsWith('v:') || f.startsWith('h:')) {
    const cols = f.slice(2).split(','), v = f[0] === 'v';
    cols.forEach((c, i) => { g.fillStyle = c; v ? g.fillRect(x + (w * i) / cols.length, y, w / cols.length + 1, h) : g.fillRect(x, y + (h * i) / cols.length, w, h / cols.length + 1); });
  } else if (f === 'bra') {
    g.fillStyle = '#009c3b'; g.fillRect(x, y, w, h); g.fillStyle = '#ffdf00';
    g.beginPath(); g.moveTo(x + w * 0.08, y + h / 2); g.lineTo(x + w / 2, y + h * 0.1); g.lineTo(x + w * 0.92, y + h / 2); g.lineTo(x + w / 2, y + h * 0.9); g.fill();
    g.fillStyle = '#002776'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.24, 0, 7); g.fill();
  } else if (f === 'arg') {
    g.fillStyle = '#74acdf'; g.fillRect(x, y, w, h); g.fillStyle = '#fff'; g.fillRect(x, y + h / 3, w, h / 3);
    g.fillStyle = '#f6b40e'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.11, 0, 7); g.fill();
  } else if (f === 'esp') {
    g.fillStyle = '#aa151b'; g.fillRect(x, y, w, h); g.fillStyle = '#f1bf00'; g.fillRect(x, y + h / 4, w, h / 2);
  } else if (f === 'eng') {
    g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.fillStyle = '#ce1124'; g.fillRect(x + w * 0.42, y, w * 0.16, h); g.fillRect(x, y + h * 0.39, w, h * 0.22);
  } else if (f === 'por') {
    g.fillStyle = '#da291c'; g.fillRect(x, y, w, h); g.fillStyle = '#046a38'; g.fillRect(x, y, w * 0.4, h);
    g.fillStyle = '#ffe900'; g.beginPath(); g.arc(x + w * 0.4, y + h / 2, h * 0.2, 0, 7); g.fill();
  } else if (f === 'mar') {
    g.fillStyle = '#c1272d'; g.fillRect(x, y, w, h); g.strokeStyle = '#006233'; g.lineWidth = Math.max(2, h * 0.05);
    const cx = x + w / 2, cy = y + h / 2, R = h * 0.26; g.beginPath(); for (let k = 0; k <= 5; k++) { const a = -Math.PI / 2 + k * (4 * Math.PI / 5); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); } g.stroke();
  } else if (f === 'jpn') {
    g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.fillStyle = '#bc002d'; g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.3, 0, 7); g.fill();
  } else {
    g.fillStyle = '#5b2ca0'; g.fillRect(x, y, w, h); g.fillStyle = '#ffd36b'; g.font = `900 ${h * 0.7}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♛', x + w / 2, y + h * 0.55);
  }
  g.restore();
}

// ---------- géométries partagées ----------
let GEO = null;
function geo() {
  if (GEO) return GEO;
  GEO = {
    base: new THREE.CylinderGeometry(0.5, 0.52, 0.14, 32),
    rim: new THREE.TorusGeometry(0.47, 0.035, 8, 40),
    leg: new THREE.CylinderGeometry(0.075, 0.06, 0.4, 10),
    boot: new THREE.BoxGeometry(0.13, 0.08, 0.22),
    shorts: new THREE.BoxGeometry(0.4, 0.17, 0.25),
    torso: new THREE.CylinderGeometry(0.21, 0.17, 0.44, 20, 1, true),
    torsoTop: new THREE.SphereGeometry(0.21, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    arm: new THREE.CapsuleGeometry(0.06, 0.26, 4, 8),
    head: new THREE.SphereGeometry(0.15, 20, 14),
    hair: new THREE.SphereGeometry(0.158, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
    ring: new THREE.RingGeometry(0.58, 0.74, 40),
    ball: new THREE.SphereGeometry(0.3, 32, 20),
  };
  return GEO;
}
const SKINS = ['#f2c9a5', '#e0ac85', '#c68863', '#8d5a3b', '#5e3a24', '#f7d9bf'];
const HAIRS = ['#1a120b', '#3b2412', '#6b3e1c', '#c9a14a', '#111111', '#8a4a20'];
const matCache = new Map();
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, ...o })); return matCache.get(k); };

function jerseyTex(team, num) {
  return canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = team.c1; g.fillRect(0, 0, w, h);
    if (team.stripes) { g.fillStyle = team.stripes; for (let k = 0; k < 10; k += 2) g.fillRect((k * w) / 10, 0, w / 10, h); }
    g.fillStyle = team.c2; g.fillRect(0, 0, w, 8); // col
    g.font = '900 64px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,.35)'; g.fillStyle = team.num || '#ffffff';
    for (const x of [w * 0.25, w * 0.75]) { g.strokeText(String(num), x, h * 0.56); g.fillText(String(num), x, h * 0.56); }
  });
}

// figurine de baby-foot sur son palet
export function makeFigure(team, num, seed = 1) {
  const G = geo(), r = rndS(seed * 97 + num * 13);
  const root = new THREE.Group();
  const base = new THREE.Mesh(G.base, mat(team.c3, { roughness: 0.35, metalness: 0.1 })); base.position.y = 0.07; base.castShadow = true; base.receiveShadow = true; root.add(base);
  const rim = new THREE.Mesh(G.rim, mat(team.c1, { roughness: 0.3 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.145; root.add(rim);
  const ring = new THREE.Mesh(G.ring, new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; ring.visible = false; root.add(ring);
  const body = new THREE.Group(); body.position.y = 0.14; root.add(body);
  const skin = mat(SKINS[Math.floor(r() * SKINS.length)], { roughness: 0.6 });
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(G.leg, s < 0 ? skin : skin); leg.position.set(s * 0.1, 0.22, 0); leg.castShadow = true; body.add(leg);
    const sock = new THREE.Mesh(G.leg, mat(team.c3)); sock.scale.set(1.08, 0.45, 1.08); sock.position.set(s * 0.1, 0.11, 0); body.add(sock);
    const boot = new THREE.Mesh(G.boot, mat('#111', { roughness: 0.3 })); boot.position.set(s * 0.1, 0.04, 0.04); body.add(boot);
  }
  const shorts = new THREE.Mesh(G.shorts, mat(team.c2)); shorts.position.y = 0.48; shorts.castShadow = true; body.add(shorts);
  const jm = new THREE.MeshStandardMaterial({ map: jerseyTex(team, num), roughness: 0.6 });
  const torso = new THREE.Mesh(G.torso, jm); torso.position.y = 0.78; torso.castShadow = true; body.add(torso);
  const top = new THREE.Mesh(G.torsoTop, mat(team.stripes ? team.c1 : team.c1)); top.scale.y = 0.45; top.position.y = 1.0; body.add(top);
  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(s * 0.25, 0.96, 0); body.add(pivot);
    const arm = new THREE.Mesh(G.arm, mat(team.c1)); arm.position.y = -0.17; arm.castShadow = true; pivot.add(arm);
    const hand = new THREE.Mesh(G.head, skin); hand.scale.setScalar(0.4); hand.position.y = -0.36; pivot.add(hand);
    pivot.rotation.z = s * 0.12; arms.push(pivot);
  }
  const head = new THREE.Mesh(G.head, skin); head.position.y = 1.2; head.castShadow = true; body.add(head);
  const hair = new THREE.Mesh(G.hair, mat(HAIRS[Math.floor(r() * HAIRS.length)], { roughness: 0.8 })); hair.position.y = 1.215; hair.rotation.x = -0.25; body.add(hair);
  root.userData = { body, ring, arms, rim };
  return root;
}

export function makeBall() {
  const t = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#fafafa'; g.fillRect(0, 0, w, h);
    const r = rndS(3);
    const pts = [[0.5, 0.5], [0, 0.5], [0.25, 0.2], [0.75, 0.2], [0.25, 0.8], [0.75, 0.8], [0.5, 0.05], [0.5, 0.95], [0.12, 0.5], [0.88, 0.5], [1, 0.5]];
    g.fillStyle = '#151515';
    for (const [u, v] of pts) {
      const cx = u * w, cy = v * h, R = h * 0.11 / Math.max(0.35, Math.sin(v * Math.PI)) * 0.55;
      g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5 + r() * 0.2; g.lineTo(cx + Math.cos(a) * R * 1.6, cy + Math.sin(a) * h * 0.11); } g.closePath(); g.fill();
    }
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2;
    for (let k = 0; k < 30; k++) { g.beginPath(); g.moveTo(r() * w, r() * h); g.lineTo(r() * w, r() * h); g.stroke(); }
  });
  const m = new THREE.Mesh(geo().ball, new THREE.MeshStandardMaterial({ map: t, roughness: 0.35 }));
  m.castShadow = true; return m;
}

// ---------- le stade ----------
export function buildStadium(scene, { mobile = false, home = TEAMS[0], away = TEAMS[1], seed = 7 } = {}) {
  const r = rndS(seed), { W, L, GOAL, DEPTH, BAR } = PITCH;
  const S = {};
  scene.background = new THREE.Color('#05070f');
  scene.fog = new THREE.Fog('#070a18', 40, 90);

  // ciel de nuit (étoiles, halo de la ville)
  const sky = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: canvasTex(1024, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#02030a'); gr.addColorStop(0.42, '#0a1030'); gr.addColorStop(0.5, '#2a2050'); gr.addColorStop(0.55, '#3a2a40'); gr.addColorStop(1, '#05060c');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; const s = r() < 0.08 ? 2 : 1; g.fillRect(r() * w, r() * h * 0.46, s, s); }
  }) }));
  scene.add(sky);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat('#0b0d12', { roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.6; scene.add(ground);

  // lumières
  const hemi = new THREE.HemisphereLight('#c8d6ff', '#1a1410', 0.9); scene.add(hemi);
  const key = new THREE.DirectionalLight('#fff4e0', 2.6); key.position.set(-8, 22, 10); key.castShadow = true;
  const sm = mobile ? 1024 : 2048; key.shadow.mapSize.set(sm, sm); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 15, bottom: -15, near: 1, far: 60 }); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03;
  scene.add(key);
  const fill = new THREE.DirectionalLight('#9fb8ff', 0.9); fill.position.set(10, 14, -12); scene.add(fill);
  S.lights = [hemi, key, fill]; S.lightBase = [0.9, 2.6, 0.9];

  // pelouse rayée et lignes
  const PX = 80;
  const grassT = canvasTex(Math.round(2 * W * PX), Math.round(2 * L * PX), (g, w, h) => {
    const bands = 14;
    for (let k = 0; k < bands; k++) { g.fillStyle = k % 2 ? '#2f8a35' : '#287a2e'; g.fillRect(0, (k * h) / bands, w, h / bands + 1); }
    for (let k = 0; k < 26000; k++) { g.fillStyle = r() < 0.5 ? 'rgba(10,40,10,0.18)' : 'rgba(150,210,110,0.12)'; g.fillRect(r() * w, r() * h, 1 + r() * 2, 2 + r() * 3); }
    g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 0.09 * PX;
    const X = (x) => (x + W) * PX, Z = (z) => (z + L) * PX, m = 0.35;
    g.strokeRect(X(-W + m), Z(-L + m), (2 * W - 2 * m) * PX, (2 * L - 2 * m) * PX);
    g.beginPath(); g.moveTo(X(-W + m), Z(0)); g.lineTo(X(W - m), Z(0)); g.stroke();
    g.beginPath(); g.arc(X(0), Z(0), 2.2 * PX, 0, 7); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(X(0), Z(0), 0.12 * PX, 0, 7); g.fill();
    for (const s of [-1, 1]) {
      const zl = s * (L - m);
      g.strokeRect(X(-4), Math.min(Z(zl), Z(zl - s * 3.4)), 8 * PX, 3.4 * PX);
      g.strokeRect(X(-2.3), Math.min(Z(zl), Z(zl - s * 1.3)), 4.6 * PX, 1.3 * PX);
      g.beginPath(); g.arc(X(0), Z(zl - s * 2.4), 0.1 * PX, 0, 7); g.fill();
      g.beginPath(); g.arc(X(0), Z(zl - s * 2.4), 1.6 * PX, s > 0 ? Math.PI + 0.9 : 0.9, s > 0 ? -0.9 : Math.PI - 0.9); g.stroke();
      for (const sx of [-1, 1]) { g.beginPath(); g.arc(X(sx * (W - m)), Z(zl), 0.45 * PX, 0, 7); g.stroke(); }
    }
  });
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 2 * L), new THREE.MeshStandardMaterial({ map: grassT, roughness: 0.95 }));
  pitch.rotation.x = -Math.PI / 2; pitch.receiveShadow = true; scene.add(pitch);
  // pelouse dans les buts
  for (const s of [-1, 1]) { const gm = new THREE.Mesh(new THREE.PlaneGeometry(2 * GOAL, DEPTH), mat('#26702b', { roughness: 1 })); gm.rotation.x = -Math.PI / 2; gm.position.set(0, 0.001, s * (L + DEPTH / 2)); gm.receiveShadow = true; scene.add(gm); }

  // planches de bois du baby-foot (avec le nom de l'arène)
  const woodT = canvasTex(1024, 64, (g, w, h) => {
    g.fillStyle = '#6a3d1c'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(${r() < 0.5 ? '30,15,5' : '160,100,50'},${0.15 + r() * 0.2})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const y = r() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 4, w * 0.6, y - 4, w, y + r() * 3); g.stroke(); }
    g.fillStyle = 'rgba(255,220,150,0.85)'; g.font = '900 30px system-ui'; g.textBaseline = 'middle';
    for (let x = 30; x < w; x += 360) g.fillText('♛ THE KING GAME ARENA', x, h / 2 + 2);
  });
  woodT.wrapS = THREE.RepeatWrapping;
  const woodM = new THREE.MeshStandardMaterial({ map: woodT, roughness: 0.4, metalness: 0.05 });
  const railM = mat('#3a2010', { roughness: 0.3 });
  const BH = 0.55, BT = 0.3;
  const board = (x, z, len, rotY) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, BH, BT), woodM); m.position.set(x, BH / 2, z); m.rotation.y = rotY; m.castShadow = true; m.receiveShadow = true;
    m.material = woodM.clone(); m.material.map = woodT.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(len / 9, 1);
    scene.add(m);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, BT + 0.06), railM); rail.position.set(x, BH + 0.03, z); rail.rotation.y = rotY; scene.add(rail);
  };
  for (const s of [-1, 1]) {
    board(s * (W + BT / 2), 0, 2 * L + 2 * BT, Math.PI / 2);
    for (const sx of [-1, 1]) board(sx * (GOAL + (W - GOAL) / 2), s * (L + BT / 2), W - GOAL, 0);
    for (const sx of [-1, 1]) board(sx * (GOAL + BT / 2), s * (L + DEPTH / 2), DEPTH + BT, Math.PI / 2);
    board(0, s * (L + DEPTH + BT / 2), 2 * GOAL + 2 * BT, 0);
    for (const sx of [-1, 1]) { // coins arrondis (biseaux)
      const c = new THREE.Mesh(new THREE.BoxGeometry(1.3, BH, 0.25), woodM); c.position.set(sx * (W - 0.38), BH / 2, s * (L - 0.38)); c.rotation.y = sx * s > 0 ? Math.PI / 4 : -Math.PI / 4; c.castShadow = true; scene.add(c);
    }
  }
  // socle du baby-foot
  const table = new THREE.Mesh(new THREE.BoxGeometry(2 * W + 1.2, 0.6, 2 * (L + DEPTH) + 1.2), mat('#2a160a', { roughness: 0.5 })); table.position.y = -0.31; scene.add(table);

  // buts : poteaux, barre, filets
  const netT = canvasTex(256, 256, (g, w, h) => { g.strokeStyle = '#fff'; g.lineWidth = 3; for (let k = 0; k <= 16; k++) { g.beginPath(); g.moveTo((k * w) / 16, 0); g.lineTo((k * w) / 16, h); g.stroke(); g.beginPath(); g.moveTo(0, (k * h) / 16); g.lineTo(w, (k * h) / 16); g.stroke(); } }, false);
  netT.wrapS = netT.wrapT = THREE.RepeatWrapping;
  const netM = new THREE.MeshStandardMaterial({ map: netT, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.8, color: '#f2f2f2' });
  const postM = mat('#ffffff', { roughness: 0.2, metalness: 0.2 });
  S.nets = [];
  for (const s of [-1, 1]) {
    const z = s * L;
    for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, BAR, 12), postM); p.position.set(sx * GOAL, BAR / 2, z); p.castShadow = true; scene.add(p); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2 * GOAL + 0.14, 12), postM); bar.rotation.z = Math.PI / 2; bar.position.set(0, BAR, z); bar.castShadow = true; scene.add(bar);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * GOAL, BAR, 14, 6), netM); back.position.set(0, BAR / 2, z + s * DEPTH); scene.add(back);
    back.userData.base = back.geometry.attributes.position.array.slice();
    const topN = new THREE.Mesh(new THREE.PlaneGeometry(2 * GOAL, DEPTH), netM); topN.rotation.x = Math.PI / 2; topN.position.set(0, BAR, z + s * DEPTH / 2); scene.add(topN);
    for (const sx of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, BAR), netM); sd.rotation.y = Math.PI / 2; sd.position.set(sx * GOAL, BAR / 2, z + s * DEPTH / 2); scene.add(sd); }
    S.nets.push({ side: s, back, amp: 0, x: 0, y: 0.4 });
  }

  // ---------- gradins et foule ----------
  const ROWS = 7, STEP = 0.75, RISE = 0.5, sp = mobile ? 0.66 : 0.56;
  const X0 = W + 1.6, Z0 = L + DEPTH + 1.6;
  const concrete = mat('#3c404a', { roughness: 0.9 });
  const seatCols = [home.c1, away.c1];
  const persons = [];
  const addRow = (cx, cz, len, rotY, k, fanOf) => {
    const step = new THREE.Mesh(new THREE.BoxGeometry(len, RISE * (k + 1) + 0.6, STEP), concrete);
    step.position.set(cx, (RISE * (k + 1) + 0.6) / 2 - 0.6, cz); step.rotation.y = rotY; step.receiveShadow = true; scene.add(step);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.18), mat(k % 2 ? '#20242c' : (fanOf === 1 ? seatCols[1] : seatCols[0]), { roughness: 0.6 }));
    const off = new THREE.Vector3(0, 0, -STEP * 0.32).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    seat.position.set(cx + off.x, RISE * (k + 1) + 0.03, cz + off.z); seat.rotation.y = rotY; scene.add(seat);
    const n = Math.floor(len / sp);
    for (let j = 0; j < n; j++) {
      if (r() < 0.06) continue;
      const u = (j + 0.5) * sp - len / 2 + (r() - 0.5) * 0.12;
      const d = new THREE.Vector3(u, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
      const fan = fanOf === 2 ? (r() < 0.5 ? 0 : 1) : (r() < 0.82 ? fanOf : 1 - fanOf);
      persons.push({ x: cx + d.x, y: RISE * (k + 1) + 0.06, z: cz + d.z, rot: rotY, fan, ph: r() * 6.28, sp: 0.7 + r() * 0.6, row: k });
    }
  };
  for (let k = 0; k < ROWS; k++) {
    for (const s of [-1, 1]) {
      addRow(s * (X0 + k * STEP), 0, 2 * L + 1.5, s > 0 ? -Math.PI / 2 : Math.PI / 2, k, s > 0 ? 0 : 2);
      addRow(0, s * (Z0 + k * STEP), 2 * W + 1.2, s > 0 ? Math.PI : 0, k, s > 0 ? 0 : 1);
    }
  }
  // virages : blocs de béton dans les coins
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(ROWS * STEP + 1, RISE * ROWS + 0.6, ROWS * STEP + 1), mat('#2a2e36', { roughness: 0.9 }));
    c.position.set(sx * (X0 + ROWS * STEP / 2 - 0.2), (RISE * ROWS + 0.6) / 2 - 0.6, sz * (Z0 + ROWS * STEP / 2 - 0.2)); scene.add(c);
  }
  const N = persons.length;
  const bodyG = new THREE.CapsuleGeometry(0.15, 0.22, 3, 8), headG = new THREE.SphereGeometry(0.11, 10, 8), armG = new THREE.CapsuleGeometry(0.045, 0.2, 2, 6);
  const bodies = new THREE.InstancedMesh(bodyG, new THREE.MeshStandardMaterial({ roughness: 0.8 }), N);
  const heads = new THREE.InstancedMesh(headG, new THREE.MeshStandardMaterial({ roughness: 0.7 }), N);
  const armsM = new THREE.InstancedMesh(armG, new THREE.MeshStandardMaterial({ roughness: 0.8 }), N * 2);
  const col = new THREE.Color(), neutral = ['#d8d8d8', '#333a48', '#8a2a2a', '#2a5a8a', '#c9a14a', '#f2f2f2'];
  persons.forEach((p, i) => {
    const T = p.fan === 0 ? home : away;
    col.set(r() < 0.12 ? neutral[Math.floor(r() * neutral.length)] : (r() < 0.75 ? T.c1 : T.c2)); bodies.setColorAt(i, col); armsM.setColorAt(2 * i, col); armsM.setColorAt(2 * i + 1, col);
    col.set(SKINS[Math.floor(r() * SKINS.length)]); heads.setColorAt(i, col);
  });
  for (const m of [bodies, heads, armsM]) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; scene.add(m); }
  S.crowd = { persons, bodies, heads, arms: armsM };

  // drapeaux tenus par des supporters
  const flagTex = [home, away].map((T) => canvasTex(128, 80, (g, w, h) => drawFlag(g, T, 0, 0, w, h)));
  S.flags = [];
  const poleG = new THREE.CylinderGeometry(0.015, 0.015, 1.3, 5);
  for (let k = 0; k < (mobile ? 22 : 34); k++) {
    const p = persons[Math.floor(r() * N)]; if (p.flag) continue; p.flag = true;
    const g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = p.rot + Math.PI;
    const pole = new THREE.Mesh(poleG, mat('#ccc')); pole.position.set(0.2, 1.0, 0); g.add(pole);
    const fg = new THREE.PlaneGeometry(0.8, 0.5, 8, 3); fg.translate(0.4, 0, 0);
    const fl = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: flagTex[p.fan], side: THREE.DoubleSide, roughness: 0.8 }));
    fl.position.set(0.2, 1.4, 0); g.add(fl);
    fl.userData.base = fg.attributes.position.array.slice();
    scene.add(g); S.flags.push({ g, fl, p, ph: r() * 6.28 });
  }

  // tifo géant dans chaque virage (levé quand l'équipe marque)
  S.tifos = [home, away].map((T, i) => {
    const s = i === 0 ? 1 : -1;
    const tex = canvasTex(1024, 384, (g, w, h) => {
      drawFlag(g, T, 0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, h * 0.62, w, h * 0.3);
      g.fillStyle = '#fff'; g.font = '900 86px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(T.chant, w / 2, h * 0.78);
    });
    const len = Math.hypot(ROWS * STEP, ROWS * RISE), al = Math.atan2(RISE, STEP);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * W + 1, len), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 }));
    const g = new THREE.Group(); g.position.set(0, 0, s * (Z0 - STEP * 0.5)); g.rotation.y = s > 0 ? Math.PI : 0;
    m.rotation.x = -(Math.PI / 2 - al); m.position.set(0, 1.0 + (ROWS * RISE) / 2, -(ROWS * STEP) / 2);
    g.add(m); g.visible = false; scene.add(g);
    return { g, m, k: 0, target: 0 };
  });

  // toits au-dessus des tribunes latérales
  S.roofs = {};
  for (const s of [-1, 1]) {
    const grp = new THREE.Group(); scene.add(grp); S.roofs[s] = grp;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2 + ROWS * STEP, 2 * L + 3), mat('#2a2f3a', { metalness: 0.6, roughness: 0.4 }));
    roof.rotation.z = s * (Math.PI / 2 - 0.12); roof.position.set(s * (X0 + ROWS * STEP * 0.55), RISE * ROWS + 3.4, 0); grp.add(roof);
    for (const z of [-L, 0, L]) { const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4, 8), mat('#5a606c', { metalness: 0.5 })); pil.position.set(s * (X0 + ROWS * STEP + 0.3), RISE * ROWS + 1.2, z); grp.add(pil); }
  }

  // pylônes d'éclairage dans les coins
  const glowT = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.2, 'rgba(255,250,220,0.6)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  S.towers = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * (X0 + ROWS * STEP + 1.5), z = sz * (Z0 + ROWS * STEP + 1.5);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 15, 8), mat('#6a707c', { metalness: 0.6, roughness: 0.4 })); mast.position.set(x, 7, z); scene.add(mast);
    const panel = new THREE.Group(); panel.position.set(x, 14.8, z); panel.lookAt(0, 0, 0); scene.add(panel);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 0.25), mat('#2a2e36', { metalness: 0.5 })); panel.add(frame);
    const lampM = new THREE.MeshStandardMaterial({ color: '#222', emissive: '#fff6dc', emissiveIntensity: 0 });
    for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), lampM); l.position.set(-1.2 + a * 0.8, -0.55 + b * 0.55, 0.13); panel.add(l); }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: '#fff8e0', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    glow.scale.set(9, 9, 1); glow.position.set(0, 0, 0.6); panel.add(glow);
    S.towers.push({ lampM, glow, on: 1 });
  }

  // panneaux LED au bord des tribunes
  S.ledCanvas = document.createElement('canvas'); S.ledCanvas.width = 2048; S.ledCanvas.height = 64;
  S.ledTex = new THREE.CanvasTexture(S.ledCanvas); S.ledTex.colorSpace = THREE.SRGBColorSpace; S.ledTex.wrapS = THREE.RepeatWrapping;
  const ledM = new THREE.MeshBasicMaterial({ map: S.ledTex, toneMapped: false });
  for (const s of [-1, 1]) {
    const a = new THREE.Mesh(new THREE.PlaneGeometry(2 * L + 1.5, 0.45), ledM); a.position.set(s * (X0 - 0.42), 0.32, 0); a.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(a);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(2 * W + 1.2, 0.45), ledM); b.position.set(0, 0.32, s * (Z0 - 0.42)); b.rotation.y = s > 0 ? Math.PI : 0; scene.add(b);
  }
  const drawLed = (msg, c1 = '#ffd36b', c2 = '#ffffff') => {
    const g = S.ledCanvas.getContext('2d'), w = 2048, h = 64;
    g.fillStyle = '#05060a'; g.fillRect(0, 0, w, h);
    g.font = '900 40px system-ui'; g.textBaseline = 'middle';
    let x = 10, k = 0; while (x < w) { g.fillStyle = k++ % 2 ? c2 : c1; g.fillText(msg, x, h / 2 + 2); x += g.measureText(msg).width + 60; }
    g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    S.ledTex.needsUpdate = true;
  };
  S.led = (msg, c1, c2) => drawLed(msg, c1, c2);
  drawLed(`♛ FOOT ROYAL   ${home.name.toUpperCase()} - ${away.name.toUpperCase()}   THE KING GAME ARENA`);

  // écran géant au-dessus du virage nord
  S.boardCanvas = document.createElement('canvas'); S.boardCanvas.width = 768; S.boardCanvas.height = 300;
  S.boardTex = new THREE.CanvasTexture(S.boardCanvas); S.boardTex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Group(); screen.position.set(0, RISE * ROWS + 4.4, -(Z0 + ROWS * STEP + 0.6)); scene.add(screen);
  const sframe = new THREE.Mesh(new THREE.BoxGeometry(8.4, 3.5, 0.4), mat('#15181f', { metalness: 0.4 })); screen.add(sframe);
  const splane = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.12), new THREE.MeshBasicMaterial({ map: S.boardTex, toneMapped: false })); splane.position.z = 0.21; screen.add(splane);
  for (const sx of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.5, 0.3), mat('#3a3f4a')); leg.position.set(sx * 3.5, -3.6, -0.2); screen.add(leg); }
  S.score = (a, b, msg = '', hi = null) => {
    const g = S.boardCanvas.getContext('2d'), w = 768, h = 300;
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1230'); gr.addColorStop(1, '#03050f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    drawFlag(g, home, 30, 40, 120, 80); drawFlag(g, away, w - 150, 40, 120, 80);
    g.fillStyle = '#fff'; g.font = '900 44px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(home.short, 90, 160); g.fillText(away.short, w - 90, 160);
    g.font = '900 130px system-ui'; g.fillStyle = hi === 0 ? '#ffd36b' : '#fff'; g.fillText(String(a), w / 2 - 95, 110); g.fillStyle = '#9aa'; g.fillText('-', w / 2, 105); g.fillStyle = hi === 1 ? '#ffd36b' : '#fff'; g.fillText(String(b), w / 2 + 95, 110);
    g.font = '800 40px system-ui'; g.fillStyle = '#ffd36b'; g.fillText(msg, w / 2, 245);
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
    S.boardTex.needsUpdate = true;
  };
  S.score(0, 0, 'COUP D\'ENVOI');

  // feux d'artifice et confettis
  const FN = 1600;
  const fpos = new Float32Array(FN * 3), fcol = new Float32Array(FN * 3), fvel = new Float32Array(FN * 3), flife = new Float32Array(FN);
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fpos, 3)); fg.setAttribute('color', new THREE.BufferAttribute(fcol, 3));
  const sparkT = canvasTex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
  const fpts = new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.45, map: sparkT, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  fpts.frustumCulled = false; scene.add(fpts);
  for (let i = 0; i < FN; i++) fpos[i * 3 + 1] = -100;
  let fptr = 0;
  S.firework = (x, y, z, colors) => {
    const c = new THREE.Color();
    for (let k = 0; k < 90; k++) {
      const i = fptr; fptr = (fptr + 1) % FN;
      const a = Math.random() * 6.28, b = Math.acos(2 * Math.random() - 1), v = 4 + Math.random() * 3;
      fpos.set([x, y, z], i * 3); fvel.set([Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v], i * 3);
      c.set(colors[k % colors.length]); fcol.set([c.r, c.g, c.b], i * 3); flife[i] = 1.4 + Math.random() * 0.6;
    }
  };
  // confettis (petits carrés qui virevoltent)
  const CN = mobile ? 300 : 500;
  const confG = new THREE.PlaneGeometry(0.09, 0.06);
  const conf = new THREE.InstancedMesh(confG, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }), CN); conf.frustumCulled = false; scene.add(conf);
  const cst = Array.from({ length: CN }, () => ({ x: 0, y: -50, z: 0, vy: 0, ph: Math.random() * 6.28, s: 0.5 + Math.random() }));
  const dummy = new THREE.Object3D();
  cst.forEach((q, i) => { dummy.position.set(0, -50, 0); dummy.updateMatrix(); conf.setMatrixAt(i, dummy.matrix); conf.setColorAt(i, col.set('#fff')); });
  S.confetti = (team) => {
    const T = team === 0 ? home : away, cols = [T.c1, T.c2, '#ffd36b', '#ffffff'];
    cst.forEach((q, i) => { q.x = (Math.random() - 0.5) * 2 * W * 1.3; q.z = (Math.random() - 0.5) * 2 * L * 1.2; q.y = 8 + Math.random() * 10; q.vy = 1 + Math.random() * 1.2; conf.setColorAt(i, col.set(cols[i % cols.length])); });
    conf.instanceColor.needsUpdate = true;
  };

  // ---------- animation ----------
  const st = { chantT: -99, chantTeam: 0, chantDur: 0, cheerT: -99, cheerTeam: 0, cheerDur: 0, olaT: -99, excite: 0, lights: 1 };
  S.chant = (team, t, dur = 6) => { st.chantT = t; st.chantTeam = team; st.chantDur = dur; };
  S.cheer = (team, t, dur = 5) => { st.cheerT = t; st.cheerTeam = team; st.cheerDur = dur; const tf = S.tifos[team]; tf.target = 1; tf.until = t + dur + 2; };
  S.ola = (t) => { st.olaT = t; };
  S.setLights = (k) => {
    st.lights = k;
    S.lights.forEach((l, i) => (l.intensity = S.lightBase[i] * (i === 0 ? 0.15 + 0.85 * k : k)));
  };
  S.towerOn = (i, k) => { const T = S.towers[i]; T.on = k; T.lampM.emissiveIntensity = 2.5 * k; T.glow.material.opacity = 0.9 * k; };
  S.towers.forEach((_, i) => S.towerOn(i, 1));
  S.bulge = (side, x, y) => { const n = S.nets.find((q) => q.side === side); if (n) { n.amp = 0.55; n.x = x; n.y = y; } };

  const D = new THREE.Object3D();
  let frame = 0;
  S.update = (t, dt) => {
    frame++;
    const chantOn = t - st.chantT < st.chantDur, cheerOn = t - st.cheerT < st.cheerDur, olaOn = t - st.olaT < 6;
    const beat = 0.5;
    const ups = (persons.length > 900 && frame % 2) ? false : true;
    if (ups) {
      for (let i = 0; i < N; i++) {
        const p = persons[i];
        let y = Math.sin(t * 2 * p.sp + p.ph) * 0.015, arm = 0.15 + 0.08 * Math.sin(t * 1.3 + p.ph);
        if (cheerOn) {
          if (p.fan === st.cheerTeam) { y = 0.12 + Math.abs(Math.sin(t * 7 * p.sp + p.ph)) * 0.3; arm = 2.5 + Math.sin(t * 9 + p.ph) * 0.4; }
          else { y = -0.04; arm = 0.05; }
        } else if (chantOn && p.fan === st.chantTeam) {
          const ph = ((t - st.chantT) / beat) % 2;
          y = Math.abs(Math.sin((t - st.chantT) * Math.PI / beat)) * 0.14; arm = ph < 1 ? 2.6 : 0.6;
        }
        if (olaOn) {
          const wa = (t - st.olaT) * 1.6 - Math.PI, a = Math.atan2(p.z, p.x);
          let d = Math.abs(((a - wa) % 6.283 + 9.42) % 6.283 - 3.14);
          if (d < 0.4) { const k = Math.cos((d / 0.4) * Math.PI / 2); y = Math.max(y, 0.35 * k); arm = Math.max(arm, 2.9 * k); }
        }
        const s = Math.sin(p.rot), c = Math.cos(p.rot), by = p.y + y;
        D.position.set(p.x, by + 0.26, p.z); D.rotation.set(0, p.rot, 0); D.updateMatrix(); bodies.setMatrixAt(i, D.matrix);
        D.position.set(p.x, by + 0.6, p.z); D.updateMatrix(); heads.setMatrixAt(i, D.matrix);
        for (const sd of [-1, 1]) {
          const a = sd * arm, sx = sd * 0.19, h = 0.14;
          D.position.set(p.x + sx * c + h * Math.sin(a) * c, by + 0.46 - h * Math.cos(a), p.z - sx * s - h * Math.sin(a) * s);
          D.rotation.set(0, p.rot, a, 'YZX'); D.updateMatrix(); armsM.setMatrixAt(2 * i + (sd > 0 ? 1 : 0), D.matrix);
        }
        p.cy = y;
      }
      bodies.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = armsM.instanceMatrix.needsUpdate = true;
    }
    // drapeaux
    for (const f of S.flags) {
      const pos = f.fl.geometry.attributes.position, base = f.fl.userData.base, wild = (cheerOn && f.p.fan === st.cheerTeam) || (chantOn && f.p.fan === st.chantTeam);
      for (let k = 0; k < pos.count; k++) { const x = base[k * 3]; pos.array[k * 3 + 2] = Math.sin(x * 6 - t * (wild ? 11 : 6) + f.ph) * 0.09 * (x / 0.8) * (wild ? 1.8 : 1); }
      pos.needsUpdate = true;
      f.g.position.y = f.p.y + (f.p.cy || 0);
      f.g.rotation.z = wild ? Math.sin(t * 6 + f.ph) * 0.5 : Math.sin(t * 1.2 + f.ph) * 0.08;
    }
    // tifos
    for (const tf of S.tifos) {
      if (tf.until && t > tf.until) tf.target = 0;
      tf.k += (tf.target - tf.k) * Math.min(1, dt * 3);
      tf.g.visible = tf.k > 0.02; tf.g.scale.set(1, Math.max(0.01, tf.k), 1); tf.m.position.y = 1.0 + (ROWS * RISE) / 2 + Math.sin(t * 3) * 0.05 * tf.k;
    }
    // filets
    for (const n of S.nets) {
      if (n.amp < 0.003) continue; n.amp *= Math.exp(-dt * 3);
      const pos = n.back.geometry.attributes.position, base = n.back.userData.base;
      for (let k = 0; k < pos.count; k++) { const x = base[k * 3], y = base[k * 3 + 1] + BAR / 2; const d = Math.hypot(x - n.x, y - n.y); pos.array[k * 3 + 2] = -n.side * 0 + Math.max(0, 1 - d / 1.6) * n.amp * Math.cos(t * 18) * (n.side > 0 ? -1 : 1) * -1; }
      pos.needsUpdate = true;
    }
    // panneaux LED qui défilent
    S.ledTex.offset.x = (t * 0.06) % 1;
    // feux d'artifice
    let any = false;
    for (let i = 0; i < FN; i++) {
      if (flife[i] <= 0) continue; any = true;
      flife[i] -= dt; const j = i * 3;
      fvel[j + 1] -= 3 * dt; fvel[j] *= 0.985; fvel[j + 2] *= 0.985;
      fpos[j] += fvel[j] * dt; fpos[j + 1] += fvel[j + 1] * dt; fpos[j + 2] += fvel[j + 2] * dt;
      if (flife[i] <= 0) fpos[j + 1] = -100;
    }
    if (any) fg.attributes.position.needsUpdate = true;
    // confettis
    let anyC = false;
    cst.forEach((q, i) => {
      if (q.y < -1) return; anyC = true;
      q.y -= q.vy * dt; q.x += Math.sin(t * 2 + q.ph) * dt * 0.6;
      D.position.set(q.x, q.y, q.z); D.rotation.set(t * 4 * q.s + q.ph, t * 3 + q.ph, 0, 'XYZ'); D.updateMatrix(); conf.setMatrixAt(i, D.matrix);
    });
    if (anyC) conf.instanceMatrix.needsUpdate = true;
  };
  S.X0 = X0; S.Z0 = Z0; S.ROWS = ROWS; S.STEP = STEP; S.RISE = RISE;
  return S;
}
