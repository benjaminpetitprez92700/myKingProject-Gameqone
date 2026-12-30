// Os & Flèches — dessins : squelette (et ses skins), zombies, projectiles, bonus et 5 plateaux.
// Tout est dessiné au canvas 2D. Repère « logique » du plateau : 360 × 640, personnages dessinés pieds en (0, 0).
export const W = 360;
export let H = 640;
export function setH(h) { H = Math.round(h); }

export const SKINS = [
  { id: 'skel', name: 'Squelette', price: 0, desc: "L'archer d'os, fidèle au poste", proj: 'arrow' },
  { id: 'witch', name: 'Sorcière', price: 30, desc: 'Lance des éclairs magiques violets', proj: 'magic' },
  { id: 'knight', name: 'Chevalier', price: 60, desc: 'Armure, heaume et flèches bleues', proj: 'arrow' },
  { id: 'pirate', name: 'Pirate', price: 100, desc: 'Tricorne, cache-œil et flèches dorées', proj: 'gold' },
  { id: 'spectre', name: 'Spectre', price: 200, desc: 'Capuche noire, yeux blancs, flèches fantômes', proj: 'ghost' },
];

export const THEMES = [
  { id: 'cimetiere', name: 'Cimetière au clair de lune', icon: '🪦' },
  { id: 'crypte', name: 'Crypte aux torches', icon: '🕯️' },
  { id: 'foret', name: 'Forêt hantée', icon: '🌲' },
  { id: 'volcan', name: 'Volcan en fusion', icon: '🌋' },
  { id: 'glace', name: 'Château de glace', icon: '❄️' },
];

const BONE = '#ece6d2', BONE_D = '#5b5243', BONE_S = '#c9c0a6';
// petit générateur pseudo-aléatoire (décors identiques à chaque partie)
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

function bone(c, x1, y1, x2, y2, w = 4) {
  c.lineCap = 'round';
  c.strokeStyle = BONE_D; c.lineWidth = w + 2.4; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.strokeStyle = BONE; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  for (const [x, y] of [[x1, y1], [x2, y2]]) { c.fillStyle = BONE; c.strokeStyle = BONE_D; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, w * 0.62, 0, 7); c.fill(); c.stroke(); }
}
function ell(c, x, y, rx, ry, fill, stroke, lw = 1.4) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } }
function poly(c, pts, fill, stroke, lw = 1.4) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } }

// ---------- le squelette archer ----------
// o : { skin, t (temps), walk (−1..1 : vitesse), draw (0..1 : corde tendue), hurt (0..1), shield }
export function drawSkeleton(c, o = {}) {
  const t = o.t || 0, sw = Math.sin(t * 11) * Math.min(1, Math.abs(o.walk || 0)) * 7, dr = o.draw || 0, sk = o.skin || 'skel';
  const bob = Math.abs(Math.sin(t * 11)) * Math.min(1, Math.abs(o.walk || 0)) * 1.6 + Math.sin(t * 2.2) * 0.6;
  c.save();
  if (o.hurt > 0 && Math.floor(o.hurt * 18) % 2) c.globalAlpha *= 0.35;
  // ombre au sol
  ell(c, 0, 1, 20, 5, 'rgba(0,0,0,0.35)');
  c.translate(0, -bob);
  if (sk === 'spectre') { // traînée fantôme
    c.save(); c.globalAlpha *= 0.25; for (let k = 1; k <= 3; k++) { ell(c, -sw * k * 0.6, -40 + k * 3, 16 - k * 2, 34 - k * 4, '#9fb4ff'); } c.restore();
  }
  // jambes
  bone(c, -6, -38, -7 + sw * 0.6, -19); bone(c, -7 + sw * 0.6, -19, -8 + sw, -3);
  bone(c, 6, -38, 7 - sw * 0.6, -19); bone(c, 7 - sw * 0.6, -19, 8 - sw, -3);
  for (const s of [-1, 1]) { const fx = s * 8 - s * sw * (s > 0 ? 1 : -1) * 1; c.fillStyle = BONE; c.strokeStyle = BONE_D; c.lineWidth = 1.2; c.beginPath(); c.roundRect((s < 0 ? -8 + sw : 8 - sw) - 5, -4, 10, 5, 2.5); c.fill(); c.stroke(); void fx; }
  // bassin
  ell(c, -5, -39, 6, 4.5, BONE, BONE_D); ell(c, 5, -39, 6, 4.5, BONE, BONE_D); ell(c, 0, -38, 2.2, 2.6, '#2a241c');
  // colonne
  for (let y = -42; y > -62; y -= 3.4) { c.fillStyle = BONE; c.strokeStyle = BONE_D; c.lineWidth = 1; c.beginPath(); c.roundRect(-2.6, y - 2.6, 5.2, 3, 1.4); c.fill(); c.stroke(); }
  // cage thoracique
  c.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    const y = -59 + k * 4.4, wd = 12 - k * 1.2;
    for (const s of [-1, 1]) {
      c.strokeStyle = BONE_D; c.lineWidth = 3.6; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(s * (wd + 3), y - 1, s * wd * 0.85, y + 4.5); c.stroke();
      c.strokeStyle = BONE; c.lineWidth = 2.2; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(s * (wd + 3), y - 1, s * wd * 0.85, y + 4.5); c.stroke();
    }
  }
  bone(c, 0, -61, 0, -45, 2.6);
  // vêtements des skins (sous les bras)
  if (sk === 'witch') { poly(c, [[-12, -62], [12, -62], [17, -14], [-17, -14]], '#5b2a86', '#2d1245'); poly(c, [[-17, -14], [17, -14], [14, -10], [9, -15], [4, -10], [-1, -15], [-6, -10], [-11, -15], [-15, -10]], '#5b2a86'); c.fillStyle = '#9b59d0'; c.fillRect(-12, -40, 24, 3); }
  if (sk === 'knight') { poly(c, [[-13, -63], [13, -63], [11, -40], [-11, -40]], '#9aa4b1', '#3d4652'); c.strokeStyle = '#c9d1db'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -62); c.lineTo(0, -42); c.stroke(); poly(c, [[-11, -40], [11, -40], [12, -32], [-12, -32]], '#7d8794', '#3d4652'); }
  if (sk === 'pirate') { for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#f2f2f2' : '#c2312d'; c.fillRect(-12, -62 + k * 5.5, 24, 5.5); } c.strokeStyle = '#4a1310'; c.lineWidth = 1.2; c.strokeRect(-12, -62, 24, 22); c.fillStyle = '#3b2a1a'; c.fillRect(-12, -41, 24, 3); c.fillStyle = '#e1b54a'; c.fillRect(-2, -41.5, 4, 4); }
  if (sk === 'spectre') { poly(c, [[-14, -66], [14, -66], [19, -8], [10, -12], [4, -6], [-3, -12], [-10, -6], [-19, -10]], 'rgba(20,18,32,0.92)', '#6a6aa8'); }
  // épaules et bras qui tiennent l'arc au-dessus de la tête (on tire vers le haut) ; o.aim === 'side' : arc tendu vers la gauche
  bone(c, -12, -62, 12, -62, 2.6);
  c.save(); if (o.aim === 'side') { c.translate(0, -66); c.rotate(-Math.PI / 2); c.translate(0, 66); }
  const hl = [-13, -98], hr = [0, -90 + dr * 6];
  bone(c, -12, -62, -21, -80, 3.4); bone(c, -21, -80, hl[0], hl[1], 3);
  bone(c, 12, -62, 17, -78, 3.4); bone(c, 17, -78, hr[0] + 3, hr[1], 3);
  // arc
  const bowC = sk === 'witch' ? '#7a4a2a' : sk === 'knight' ? '#5a6878' : sk === 'pirate' ? '#6b3f1d' : sk === 'spectre' ? '#3b3b5e' : '#7a4f28';
  c.strokeStyle = '#2a1a0c'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(-17, -94); c.quadraticCurveTo(0, -116, 17, -94); c.stroke();
  c.strokeStyle = bowC; c.lineWidth = 2.8; c.beginPath(); c.moveTo(-17, -94); c.quadraticCurveTo(0, -116, 17, -94); c.stroke();
  c.strokeStyle = 'rgba(240,240,240,0.8)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-17, -94); c.lineTo(0, -91 + dr * 6); c.lineTo(17, -94); c.stroke();
  if (o.arrow !== false) drawProjectile(c, { kind: SKINS.find((s) => s.id === sk)?.proj || 'arrow', x: 0, y: -100 + dr * 6, ang: -Math.PI / 2, t, scale: 0.85 });
  c.restore();
  // cou + crâne (ou tête du skin)
  bone(c, 0, -62, 0, -68, 3);
  drawSkull(c, 0, -77, sk, t);
  if (o.shield > 0) { c.save(); c.globalAlpha *= 0.35 + 0.15 * Math.sin(t * 8); ell(c, 0, -50, 30, 58, null, '#7fd6ff', 3); c.globalAlpha *= 0.4; ell(c, 0, -50, 30, 58, '#7fd6ff'); c.restore(); }
  c.restore();
}

function drawSkull(c, x, y, sk, t) {
  c.save(); c.translate(x, y);
  if (sk === 'witch') { // visage verdâtre + grand chapeau pointu
    ell(c, 0, 1, 9, 10.5, '#9fd27a', '#3d5a26'); ell(c, -3.5, -1, 1.8, 2.2, '#1a1a1a'); ell(c, 3.5, -1, 1.8, 2.2, '#1a1a1a'); poly(c, [[0, 0], [5, 5], [0, 6]], '#7fb35a', '#3d5a26', 1);
    c.strokeStyle = '#3d2a18'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, 6, 3.2, 0.2, Math.PI - 0.2); c.stroke();
    ell(c, 0, -8, 17, 3.6, '#2d1245'); poly(c, [[-9, -9], [9, -9], [4, -26], [12, -33], [1, -27]], '#3b1a5c', '#1b0a2c'); c.fillStyle = '#e1b54a'; c.fillRect(-9, -12, 18, 2.6);
    c.restore(); return;
  }
  // crâne
  ell(c, 0, -1, 10, 9.5, BONE, BONE_D);
  c.fillStyle = BONE; c.strokeStyle = BONE_D; c.lineWidth = 1.2; c.beginPath(); c.roundRect(-6.5, 5, 13, 6, 2.5); c.fill(); c.stroke();
  c.strokeStyle = BONE_D; c.lineWidth = 0.8; for (let k = -4; k <= 4; k += 2) { c.beginPath(); c.moveTo(k, 6.5); c.lineTo(k, 10.5); c.stroke(); }
  c.beginPath(); c.moveTo(-6, 8.2); c.lineTo(6, 8.2); c.stroke();
  const eye = sk === 'spectre' ? '#ffffff' : sk === 'pirate' ? '#ffcf4a' : '#ff5a3c', glow = 0.6 + 0.4 * Math.sin(t * 6);
  for (const s of [-1, 1]) {
    ell(c, s * 3.8, -0.5, 3, 3.4, '#1d1813');
    if (sk === 'pirate' && s < 0) continue;
    c.save(); c.shadowColor = eye; c.shadowBlur = sk === 'spectre' ? 10 : 5; ell(c, s * 3.8, -0.2, sk === 'spectre' ? 2 : 1.2, sk === 'spectre' ? 2.2 : 1.2, eye); c.restore();
    void glow;
  }
  poly(c, [[0, 2.5], [-1.6, 5], [1.6, 5]], '#1d1813');
  c.strokeStyle = 'rgba(91,82,67,0.6)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(4, -9); c.lineTo(2, -6); c.lineTo(3.5, -4); c.stroke();
  if (sk === 'knight') { // heaume
    c.fillStyle = '#9aa4b1'; c.strokeStyle = '#3d4652'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-11, 4); c.lineTo(-11, -5); c.quadraticCurveTo(-11, -13, 0, -13); c.quadraticCurveTo(11, -13, 11, -5); c.lineTo(11, 4); c.lineTo(5, 4); c.lineTo(5, -2); c.lineTo(-5, -2); c.lineTo(-5, 4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#1d232b'; c.fillRect(-8, -4, 16, 2.4); poly(c, [[-2, -13], [2, -13], [1, -21], [-1, -21]], '#c23a3a'); ell(c, 0, -21, 3, 2.2, '#e14d4d');
  }
  if (sk === 'pirate') { // tricorne + bandeau
    c.fillStyle = '#b8282a'; c.fillRect(-10, -7, 20, 3.6); poly(c, [[10, -6], [15, -3], [13, 1]], '#b8282a');
    poly(c, [[-16, -8], [16, -8], [10, -12], [6, -19], [0, -14], [-6, -19], [-10, -12]], '#1f1a16', '#000'); c.fillStyle = '#e1b54a'; c.fillRect(-14, -9.5, 28, 1.6);
    c.strokeStyle = '#111'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-10, -6); c.lineTo(6, 3); c.stroke(); ell(c, -3.8, -0.4, 3.4, 3.4, '#111');
  }
  if (sk === 'spectre') { // capuche
    c.fillStyle = 'rgba(20,18,32,0.95)'; c.strokeStyle = '#6a6aa8'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-14, 12); c.quadraticCurveTo(-16, -16, 0, -17); c.quadraticCurveTo(16, -16, 14, 12); c.lineTo(9, 10); c.quadraticCurveTo(10, -9, 0, -10); c.quadraticCurveTo(-10, -9, -9, 10); c.closePath(); c.fill(); c.stroke();
  }
  c.restore();
}

// ---------- les zombies ----------
export const ZTYPES = {
  basic: { name: 'Zombie', hp: 1, skin: '#79b54a', dark: '#4e7f2b', shirt: '#2f9aa8', pants: '#3a3f8a', scale: 1 },
  helmet: { name: 'Zombie casqué', hp: 3, skin: '#76ad4a', dark: '#4b7a2b', shirt: '#7d8794', pants: '#3a3f8a', scale: 1 },
  fast: { name: 'Zombie sprinteur', hp: 2, skin: '#9ccc62', dark: '#5f8f36', shirt: '#e0782e', pants: '#2b2f5e', scale: 0.92 },
  brute: { name: 'Zombie brute', hp: 6, skin: '#5e9440', dark: '#3a6526', shirt: '#7a3b2a', pants: '#4b3324', scale: 1.22 },
  necro: { name: 'Nécromancien', hp: 12, skin: '#8fa585', dark: '#566a4f', shirt: '#4a1f6e', pants: '#2a1240', scale: 1.3 },
};
export function drawZombie(c, o = {}) {
  const T = ZTYPES[o.type || 'basic'], t = o.t || 0, sw = Math.sin(t * 8) * Math.min(1, Math.abs(o.walk || 0)) * 6, th = o.throw || 0;
  c.save(); c.scale(T.scale, T.scale);
  if (o.hurt > 0) { c.globalAlpha *= 1; }
  ell(c, 0, 1, 22, 5.5, 'rgba(0,0,0,0.35)');
  const sway = Math.sin(t * 2.6) * 2;
  c.translate(0, -Math.abs(Math.sin(t * 8)) * Math.min(1, Math.abs(o.walk || 0)) * 1.5);
  // jambes + chaussures
  for (const s of [-1, 1]) {
    const k = s * sw;
    poly(c, [[s * 2, -36], [s * 11, -36], [s * 10 + k, -4], [s * 3 + k, -4]], T.pants, '#15172e');
    poly(c, [[s * 3 + k, -10], [s * 10 + k, -10], [s * 9.5 + k, -5], [s * 3.5 + k, -5]], '#4ea0c6'); // peau visible (pantalon déchiré)
    c.fillStyle = T.skin; c.fillRect(Math.min(s * 3, s * 10) + k + 0.5, -10, 6, 5);
    c.fillStyle = '#2b2b2b'; c.beginPath(); c.roundRect(s * 2 + k - (s < 0 ? 9 : 0), -5, 10, 5.5, 2); c.fill();
  }
  // torse + chemise déchirée
  if (o.type === 'necro') {
    poly(c, [[-15, -66], [15, -66], [22, -2], [-22, -2]], T.shirt, '#1b0a2c'); c.fillStyle = '#9b59d0'; c.fillRect(-2, -66, 4, 64);
  } else {
    poly(c, [[-14, -66], [14, -66], [15, -34], [9, -31], [4, -35], [-2, -30], [-8, -35], [-15, -33]], T.shirt, '#123');
    ell(c, 5, -50, 2.5, 3.5, T.skin); ell(c, -7, -58, 2, 2.4, T.skin);
    if (o.type === 'helmet') { poly(c, [[-13, -65], [13, -65], [12, -42], [-12, -42]], '#9aa4b1', '#3d4652'); }
    if (o.type === 'brute') { c.fillStyle = '#2b1a10'; c.fillRect(-15, -38, 30, 4); c.fillStyle = '#c9a046'; c.fillRect(-3, -38.5, 6, 5); }
  }
  // bras tendus vers le joueur (l'un lève l'épée quand il lance)
  const arm = (s, raise) => {
    const sx = s * 14, sy = -62, hx = s * (17 + raise * -4), hy = -48 - raise * 40 + sway * 0.5;
    c.lineCap = 'round'; c.strokeStyle = '#123'; c.lineWidth = 8.5; c.beginPath(); c.moveTo(sx, sy); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = o.type === 'necro' ? T.shirt : T.shirt; c.lineWidth = 6.5; c.beginPath(); c.moveTo(sx, sy); c.lineTo((sx + hx) / 2, (sy + hy) / 2); c.stroke();
    c.strokeStyle = T.skin; c.lineWidth = 6; c.beginPath(); c.moveTo((sx + hx) / 2, (sy + hy) / 2); c.lineTo(hx, hy); c.stroke();
    ell(c, hx, hy, 4, 4, T.skin, T.dark, 1);
    return [hx, hy];
  };
  arm(-1, 0); const hand = arm(1, th);
  if (o.type === 'necro') { c.strokeStyle = '#4a2f1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, -10); c.lineTo(-17, -78); c.stroke(); c.save(); c.shadowColor = '#c78bff'; c.shadowBlur = 14; ell(c, -17, -82, 5 + Math.sin(t * 5), 5 + Math.sin(t * 5), '#c78bff'); c.restore(); }
  if (th > 0.05 && o.weapon !== false) { c.save(); c.translate(hand[0], hand[1]); c.rotate(-0.5); drawSword(c, 0.8); c.restore(); }
  // tête
  c.save(); c.translate(sway * 0.4, 0);
  c.fillStyle = T.skin; c.strokeStyle = T.dark; c.lineWidth = 1.6; c.beginPath(); c.roundRect(-11, -88, 22, 22, 5); c.fill(); c.stroke();
  c.fillStyle = T.dark; for (const [x, y, r] of [[-6, -84, 2.4], [6, -72, 1.8], [7, -85, 1.5]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  for (const s of [-1, 1]) { c.fillStyle = '#0d0d0d'; c.fillRect(s * 5 - 3, -81, 6, 5); c.save(); c.shadowColor = '#ff3030'; c.shadowBlur = 6; c.fillStyle = '#ff3b3b'; c.fillRect(s * 5 - 0.8, -79.5, 1.8, 1.8); c.restore(); }
  c.fillStyle = '#2b0f0f'; c.beginPath(); c.roundRect(-5, -73, 10, 4 + Math.abs(Math.sin(t * 3)) * 2, 1.5); c.fill(); c.fillStyle = '#e9e2c6'; c.fillRect(-3.5, -73, 2, 1.6); c.fillRect(1.5, -73, 2, 1.6);
  c.fillStyle = '#2f3a1f'; c.fillRect(-11, -88, 22, 3); c.fillRect(-9, -90, 4, 3); c.fillRect(2, -90, 5, 3);
  if (o.type === 'helmet') { c.fillStyle = '#9aa4b1'; c.strokeStyle = '#3d4652'; c.beginPath(); c.moveTo(-13, -80); c.quadraticCurveTo(-13, -96, 0, -96); c.quadraticCurveTo(13, -96, 13, -80); c.closePath(); c.fill(); c.stroke(); c.fillRect(-14, -81, 28, 3); }
  if (o.type === 'necro') { c.fillStyle = '#2a1240'; c.beginPath(); c.moveTo(-15, -64); c.quadraticCurveTo(-17, -100, 0, -101); c.quadraticCurveTo(17, -100, 15, -64); c.lineTo(11, -66); c.quadraticCurveTo(12, -91, 0, -91); c.quadraticCurveTo(-12, -91, -11, -66); c.closePath(); c.fill(); poly(c, [[-8, -100], [-5, -110], [-2, -102], [0, -112], [2, -102], [5, -110], [8, -100]], '#e1b54a', '#8a6a1a'); }
  if (o.type === 'fast') { c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-18 - k * 5 * Math.sign(o.walk || 1), -70 + k * 10); c.lineTo(-28 - k * 5 * Math.sign(o.walk || 1), -70 + k * 10); c.stroke(); } }
  c.restore();
  if (o.hurt > 0) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(255,60,60,${o.hurt * 0.7})`; c.fillRect(-30, -120, 60, 125); c.globalCompositeOperation = 'source-over'; }
  c.restore();
}

export function drawSword(c, s = 1) {
  c.save(); c.scale(s, s);
  poly(c, [[-2.4, 0], [2.4, 0], [2.4, -26], [0, -31], [-2.4, -26]], '#d9dee6', '#4b5563', 1.1);
  c.strokeStyle = '#ffffff'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -27); c.stroke();
  c.fillStyle = '#6b4b1f'; c.fillRect(-7, 0, 14, 3); c.fillStyle = '#3b2a14'; c.fillRect(-1.6, 3, 3.2, 8); ell(c, 0, 12, 2.6, 2.6, '#e1b54a');
  c.restore();
}

// projectiles : arrow | magic | gold | ghost | bolt (arbalète) | fire | sword (lancée)
export function drawProjectile(c, p) {
  c.save(); c.translate(p.x, p.y); c.rotate((p.ang ?? -Math.PI / 2) + Math.PI / 2); if (p.scale) c.scale(p.scale, p.scale);
  const k = p.kind;
  if (k === 'sword' || k === 'zsword') { c.rotate(Math.PI); if (k === 'sword' && p.spin) c.rotate(p.t * 14); drawSword(c, 0.95); c.restore(); return; }
  if (k === 'magic') { c.shadowColor = '#d17bff'; c.shadowBlur = 12; for (let i = 0; i < 5; i++) { const a = i * 1.2566 + (p.t || 0) * 6; poly(c, [[0, -9], [Math.cos(a) * 3, -4], [0, 1]], '#e7b5ff'); } ell(c, 0, -5, 4.5, 4.5, '#b45cff'); ell(c, 0, -5, 2, 2, '#fff'); c.restore(); return; }
  if (k === 'fire') { c.shadowColor = '#ff7a1a'; c.shadowBlur = 14; }
  if (k === 'ghost') { c.shadowColor = '#cfe0ff'; c.shadowBlur = 12; c.globalAlpha *= 0.85; }
  const shaft = k === 'bolt' ? '#4a3a2a' : k === 'gold' ? '#b98a2a' : k === 'ghost' ? '#dfe8ff' : '#8a5a2b';
  c.strokeStyle = shaft; c.lineWidth = k === 'bolt' ? 2.6 : 2; c.beginPath(); c.moveTo(0, 12); c.lineTo(0, -12); c.stroke();
  poly(c, [[0, -19], [-3.6, -11], [3.6, -11]], k === 'gold' ? '#ffd34a' : k === 'fire' ? '#ff9a2a' : k === 'ghost' ? '#ffffff' : '#c9ced6', '#333', 0.8);
  const fl = k === 'ghost' ? '#a9c2ff' : k === 'gold' ? '#e1b54a' : p.blue ? '#4a8bff' : k === 'bolt' ? '#555' : '#e14d4d';
  poly(c, [[0, 7], [-4, 13], [-4, 16], [0, 12]], fl); poly(c, [[0, 7], [4, 13], [4, 16], [0, 12]], fl);
  if (k === 'fire') { const f = 4 + Math.sin((p.t || 0) * 40) * 1.5; ell(c, 0, -17, 3.5, f, 'rgba(255,190,60,0.9)'); ell(c, 0, -16, 2, f * 0.6, '#fff4c0'); }
  c.restore();
}

export const PICKUPS = {
  triple: { name: 'Triple tir', icon: '🔱', color: '#4a8bff', desc: '3 flèches qui se rejoignent au milieu : jusqu’à 3 points par tir' },
  bolt: { name: 'Arbalète', icon: '🎯', color: '#8a8f98', desc: 'Carreaux ultra-rapides qui traversent les épées du zombie' },
  sword: { name: 'Épées lancées', icon: '🗡️', color: '#d9dee6', desc: '2 points par touche, le zombie est assommé 1,5 s' },
  fire: { name: 'Flèches de feu', icon: '🔥', color: '#ff7a1a', desc: '2 points par touche, le zombie brûle (+1 point par seconde) et toutes les 3 touches tu regagnes 1 vie' },
  shield: { name: 'Bouclier', icon: '🛡️', color: '#7fd6ff', desc: 'Arrête le prochain coup' },
  heart: { name: 'Vie en plus', icon: '❤️', color: '#ff4d6d', desc: '+1 vie' },
};
export function drawPickup(c, p, t) {
  const P = PICKUPS[p.kind], bob = Math.sin(t * 4 + p.x) * 3;
  c.save(); c.translate(p.x, p.y + bob);
  c.shadowColor = P.color; c.shadowBlur = 16; ell(c, 0, 0, 17, 17, 'rgba(10,10,20,0.75)', P.color, 2.5); c.shadowBlur = 0;
  c.font = '18px system-ui, "Apple Color Emoji", "Segoe UI Emoji"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(P.icon, 0, 1);
  c.restore();
}

// ---------- plateaux ----------
// décor fixe (pré-rendu une fois) : ciel, fond, sol du joueur, mur derrière les zombies
export function drawBoard(c, theme, duel = false) {
  const R = rng(7 + theme.length * 13);
  const grad = (stops, y0 = 0, y1 = H) => { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const T = theme;
  if (T === 'cimetiere') {
    c.fillStyle = grad([[0, '#0b1030'], [0.45, '#1d2550'], [1, '#141a2c']]); c.fillRect(0, 0, W, H);
    c.save(); c.shadowColor = '#fff6d0'; c.shadowBlur = 40; ell(c, 278, 210, 34, 34, '#f8f1d2'); c.restore(); ell(c, 268, 202, 6, 5, 'rgba(200,190,160,0.5)'); ell(c, 288, 222, 4, 4, 'rgba(200,190,160,0.5)');
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + R() * 0.6})`; c.fillRect(R() * W, R() * 300, 1.2, 1.2); }
    // collines et silhouettes
    c.fillStyle = '#121a33'; c.beginPath(); c.moveTo(0, 340); for (let x = 0; x <= W; x += 30) c.lineTo(x, 320 + Math.sin(x * 0.03) * 18); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.fillStyle = '#0d1426'; poly(c, [[30, 330], [30, 270], [42, 250], [54, 270], [54, 330]], '#0d1426'); poly(c, [[60, 330], [60, 290], [72, 280], [84, 290], [84, 330]], '#0d1426');
    deadTree(c, 320, 360, 1.1, '#0a0f1e'); deadTree(c, 20, 380, 0.8, '#0a0f1e');
    c.fillStyle = grad([[0, '#1f3a2a'], [1, '#10241a']], 330, H); c.fillRect(0, 330, W, H);
    for (let i = 0; i < 9; i++) { const x = (i % 2 ? 22 : W - 26) + (R() - 0.5) * 20, y = 360 + i * 26; tomb(c, x, y, 0.6 + R() * 0.4, R()); }
    for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(${40 + R() * 30},${80 + R() * 50},${50 + R() * 30},0.5)`; c.fillRect(R() * W, 340 + R() * 300, 1.5, 3 + R() * 3); }
  } else if (T === 'crypte') {
    c.fillStyle = grad([[0, '#1a1414'], [1, '#2a211c']]); c.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 22) for (let x = -((y / 22) % 2) * 20; x < W; x += 40) { c.fillStyle = `rgb(${48 + R() * 18},${40 + R() * 14},${36 + R() * 12})`; c.fillRect(x + 1, y + 1, 38, 20); }
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(40, 0, W - 80, H); // allée centrale sombre
    const g = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 360); g.addColorStop(0, 'rgba(60,45,35,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let y = 120; y < H; y += 46) { c.fillStyle = 'rgba(70,58,48,0.35)'; c.fillRect(40, y, W - 80, 2); }
    for (const [x, y] of [[8, 260], [W - 8, 260], [8, 430], [W - 8, 430]]) { c.fillStyle = '#3b2a1a'; c.fillRect(x - 3, y, 6, 18); }
    web(c, 40, 0, 1); web(c, W - 40, 0, -1); for (let i = 0; i < 5; i++) skullDeco(c, 20 + R() * 10, 200 + i * 80, 0.6); for (let i = 0; i < 5; i++) skullDeco(c, W - 26 + R() * 6, 240 + i * 80, 0.6);
  } else if (T === 'foret') {
    c.fillStyle = grad([[0, '#0c1f1c'], [0.5, '#163028'], [1, '#0e1d14']]); c.fillRect(0, 0, W, H);
    for (let l = 0; l < 3; l++) for (let i = 0; i < 8; i++) { const x = R() * W, h = 200 + R() * 200; c.fillStyle = ['#0f2620', '#0b1d17', '#081510'][l]; c.fillRect(x, 120 + l * 40, 10 + l * 6, h); ell(c, x + 5 + l * 3, 120 + l * 40, 30 + l * 8, 40 + l * 6, ['#12302a', '#0f271f', '#0b1d17'][l]); }
    c.fillStyle = 'rgba(14,32,24,0.85)'; c.fillRect(30, 0, W - 60, H);
    c.fillStyle = grad([[0, 'rgba(40,70,40,0.6)'], [1, 'rgba(20,40,20,0.9)']], 0, H); c.fillRect(30, 0, W - 60, H);
    for (let i = 0; i < 20; i++) { const x = R() < 0.5 ? 8 + R() * 22 : W - 30 + R() * 22, y = 160 + R() * 440; mushroom(c, x, y, 0.5 + R() * 0.5, R()); }
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${50 + R() * 40},${90 + R() * 60},${40 + R() * 30},0.45)`; c.fillRect(30 + R() * (W - 60), R() * H, 1.5, 4); }
  } else if (T === 'volcan') {
    c.fillStyle = grad([[0, '#2a0b06'], [0.5, '#3b1409'], [1, '#1a0805']]); c.fillRect(0, 0, W, H);
    poly(c, [[-20, 330], [90, 140], [120, 150], [160, 120], [210, 160], [260, 130], [380, 340]], '#1a0806');
    c.save(); c.shadowColor = '#ff6a1a'; c.shadowBlur = 20; poly(c, [[150, 122], [170, 122], [176, 200], [162, 260], [158, 200]], '#ff6a1a'); c.restore();
    c.fillStyle = grad([[0, '#2b1310'], [1, '#160907']], 300, H); c.fillRect(0, 300, W, H);
    for (const s of [0, 1]) { const x = s ? W - 22 : 22; c.save(); c.shadowColor = '#ff5a00'; c.shadowBlur = 18; c.strokeStyle = '#ff7a1a'; c.lineWidth = 10; c.beginPath(); c.moveTo(x, 300); for (let y = 300; y < H; y += 30) c.lineTo(x + Math.sin(y * 0.05) * 6, y); c.stroke(); c.restore(); }
    for (let i = 0; i < 40; i++) { const x = 40 + R() * (W - 80), y = 320 + R() * 300; c.strokeStyle = `rgba(255,${80 + R() * 80},20,${0.15 + R() * 0.3})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 30, y + (R() - 0.5) * 12); c.stroke(); }
  } else if (T === 'glace') {
    c.fillStyle = grad([[0, '#06142e'], [0.5, '#123a6a'], [1, '#c9e2f5']]); c.fillRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) { c.save(); c.globalAlpha = 0.25; c.strokeStyle = ['#5dffb0', '#7ad7ff', '#c58bff'][k]; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 90 + k * 26); for (let x = 0; x <= W; x += 20) c.lineTo(x, 90 + k * 26 + Math.sin(x * 0.02 + k) * 22); c.stroke(); c.restore(); }
    for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + R() * 0.6})`; c.fillRect(R() * W, R() * 200, 1.3, 1.3); }
    for (const [x, w, h] of [[20, 40, 140], [70, 26, 100], [W - 60, 40, 150], [W - 100, 26, 90]]) { c.fillStyle = '#9cc4e4'; c.fillRect(x, 330 - h, w, h); for (let k = 0; k < w; k += 8) c.fillRect(x + k, 324 - h, 5, 6); c.fillStyle = '#2a4a6a'; c.fillRect(x + w / 2 - 3, 330 - h + 20, 6, 10); }
    c.fillStyle = grad([[0, '#dceefa'], [1, '#a9cbe6']], 320, H); c.fillRect(0, 320, W, H);
    for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(120,170,210,0.35)'; c.lineWidth = 1; const x = R() * W, y = 330 + R() * 300; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 18, y + 6); c.stroke(); }
  }
  // mur derrière les zombies (ou le 2ᵉ joueur)
  if (!duel) wall(c, T);
  ground(c, T, H - 60, false);
  if (duel) ground(c, T, 60, true);
}

function wall(c, T) {
  const cols = { cimetiere: ['#4a4f5c', '#3a3e49', '#2c6b3a'], crypte: ['#3a2e27', '#2a211c', '#55402e'], foret: ['#6b4a2a', '#4e351d', '#2c5a2a'], volcan: ['#2b2422', '#1c1715', '#ff6a1a'], glace: ['#bcdcf2', '#8fb9db', '#ffffff'] }[T];
  c.fillStyle = cols[1]; c.fillRect(0, 0, W, 64);
  if (T === 'foret') { for (let x = 0; x < W; x += 18) { poly(c, [[x + 1, 64], [x + 1, 6], [x + 9, -2], [x + 17, 6], [x + 17, 64]], cols[0], '#2a1a0c'); } c.fillStyle = '#2a1a0c'; c.fillRect(0, 18, W, 5); c.fillRect(0, 46, W, 5); }
  else for (let y = 0; y < 64; y += 16) for (let x = -((y / 16) % 2) * 15; x < W; x += 30) { c.fillStyle = cols[0]; c.fillRect(x + 1, y + 1, 28, 14); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x + 1, y + 1, 28, 3); }
  if (T === 'cimetiere') for (let x = 0; x < W; x += 13) { c.fillStyle = cols[2]; c.fillRect(x, 60 + (x % 3), 7, 4 + (x % 5)); }
  if (T === 'volcan') { c.save(); c.shadowColor = '#ff5a00'; c.shadowBlur = 10; c.strokeStyle = '#ff7a1a'; c.lineWidth = 1.6; c.beginPath(); for (let x = 10; x < W; x += 47) { c.moveTo(x, 4); c.lineTo(x + 8, 22); c.lineTo(x + 2, 40); c.lineTo(x + 12, 60); } c.stroke(); c.restore(); }
  if (T === 'glace') for (let x = 6; x < W; x += 23) poly(c, [[x, 64], [x + 6, 64], [x + 3, 76 + (x % 4) * 2]], '#e8f6ff');
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 64, W, 6);
  // plateforme des zombies
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 150, W, 22);
}
function ground(c, T, y, top) {
  const col = { cimetiere: ['#3b2e22', '#2c6b3a'], crypte: ['#4a3b30', '#6b5646'], foret: ['#3b2a1a', '#3e7a2e'], volcan: ['#231716', '#ff6a1a'], glace: ['#eaf6ff', '#9cc4e4'] }[T];
  c.save(); if (top) { c.translate(0, y * 2); c.scale(1, -1); }
  c.fillStyle = col[0]; c.fillRect(0, y, W, 60);
  c.fillStyle = col[1]; c.fillRect(0, y, W, 5);
  for (let x = 0; x < W; x += 9) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x, y + 12 + ((x * 7) % 30), 5, 3); }
  c.restore();
}
function tomb(c, x, y, s, r) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (r < 0.5) { c.fillStyle = '#5b6070'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-10, -18); c.arc(0, -18, 10, Math.PI, 0); c.lineTo(10, 0); c.fill(); c.fillStyle = '#3a3e49'; c.fillRect(-5, -18, 10, 2); c.fillRect(-1, -22, 2, 10); }
  else { c.fillStyle = '#5b6070'; c.fillRect(-2.5, -26, 5, 26); c.fillRect(-9, -20, 18, 5); }
  c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-12, 0, 24, 3); c.restore();
}
function deadTree(c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineCap = 'round';
  const br = (len, ang, w, d) => { if (d > 5) return; c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -len); c.stroke(); c.save(); c.translate(0, -len); for (const a of [-0.5, 0.45]) { c.save(); c.rotate(a + ang * 0.2); br(len * 0.7, a, w * 0.65, d + 1); c.restore(); } c.restore(); };
  br(60, 0, 9, 0); c.restore();
}
function web(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, 1); c.strokeStyle = 'rgba(220,220,220,0.25)'; c.lineWidth = 0.8; for (let a = 0; a < 5; a++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a * 0.35) * 60, Math.sin(a * 0.35) * 60); c.stroke(); } for (let r = 12; r < 60; r += 12) { c.beginPath(); for (let a = 0; a < 5; a++) c.lineTo(Math.cos(a * 0.35) * r, Math.sin(a * 0.35) * r); c.stroke(); } c.restore(); }
function skullDeco(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 8, 7, '#bdb59c', '#4a4336'); ell(c, -3, 0, 2, 2.2, '#1d1813'); ell(c, 3, 0, 2, 2.2, '#1d1813'); c.fillStyle = '#bdb59c'; c.fillRect(-4, 5, 8, 3); c.restore(); }
function mushroom(c, x, y, s, r) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8dcc0'; c.fillRect(-2, -8, 4, 8); c.shadowColor = r < 0.5 ? '#5dffb0' : '#c58bff'; c.shadowBlur = 10; c.fillStyle = r < 0.5 ? '#3ee08f' : '#a66bff'; c.beginPath(); c.arc(0, -8, 7, Math.PI, 0); c.fill(); c.restore(); }

// particules animées propres à chaque plateau (brume, braises, neige, lucioles, torches)
export function makeAmbient(theme) {
  const R = rng(99), parts = [];
  const n = { cimetiere: 14, crypte: 4, foret: 26, volcan: 40, glace: 60 }[theme];
  for (let i = 0; i < n; i++) parts.push({ x: R() * W, y: R() * H, s: 0.5 + R(), p: R() * 7 });
  return (c, t) => {
    if (theme === 'cimetiere') for (const q of parts) { c.fillStyle = 'rgba(200,210,230,0.06)'; ell(c, ((q.x + t * 8 * q.s) % (W + 160)) - 80, 360 + q.y * 0.4, 70 * q.s, 14, 'rgba(200,210,230,0.07)'); }
    if (theme === 'crypte') for (const [x, y] of [[8, 252], [W - 8, 252], [8, 422], [W - 8, 422]]) { const f = 1 + Math.sin(t * 13 + x) * 0.18 + Math.sin(t * 7 + y) * 0.1; c.save(); c.shadowColor = '#ffb03a'; c.shadowBlur = 24; ell(c, x, y - 4, 5 * f, 9 * f, '#ff9a2a'); ell(c, x, y - 2, 2.5 * f, 5 * f, '#fff1b0'); c.restore(); const g = c.createRadialGradient(x, y, 4, x, y, 90); g.addColorStop(0, 'rgba(255,160,60,0.16)'); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(x - 90, y - 90, 180, 180); }
    if (theme === 'foret') for (const q of parts) { const a = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2 * q.s + q.p)); c.save(); c.shadowColor = '#d8ff6a'; c.shadowBlur = 8; c.fillStyle = `rgba(220,255,120,${a})`; c.fillRect(q.x + Math.sin(t * q.s + q.p) * 14, q.y + Math.cos(t * 0.7 * q.s + q.p) * 10, 2.2, 2.2); c.restore(); }
    if (theme === 'volcan') for (const q of parts) { const y = H - ((q.y + t * 40 * q.s) % H); c.fillStyle = `rgba(255,${120 + q.p * 15},40,${0.3 + 0.5 * (y / H)})`; c.fillRect(q.x + Math.sin(t * 2 + q.p) * 8, y, 2, 2); }
    if (theme === 'glace') for (const q of parts) { const y = (q.y + t * 30 * q.s) % H; c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(q.x + Math.sin(t + q.p) * 10, y, 1.2 * q.s, 0, 7); c.fill(); }
  };
}

// ---------- plateaux horizontaux (zombie à gauche, squelette à droite, vue de dessus) ----------
// BW × BH : largeur variable selon l'écran, hauteur 360. duel : pas de mur, une base de chaque côté.
export function drawBoardH(c, T, duel, BW, BH) {
  const R = rng(11 + T.length * 17);
  const lin = (x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const P = {
    cimetiere: { g: ['#16301f', '#1f3a2a', '#122417'], spk: [50, 100, 60], path: 'rgba(70,55,40,0.55)', base: '#2b4a32', edge: '#4f7a3a' },
    crypte: { g: ['#2a211c', '#3a2e27', '#241b16'], spk: [90, 75, 65], path: 'rgba(0,0,0,0.35)', base: '#4a3b30', edge: '#6b5646' },
    foret: { g: ['#13261b', '#1d3a26', '#0f1f15'], spk: [70, 110, 50], path: 'rgba(60,45,25,0.5)', base: '#3b2a1a', edge: '#3e7a2e' },
    volcan: { g: ['#2b1310', '#3b1a12', '#1a0907'], spk: [110, 50, 30], path: 'rgba(0,0,0,0.3)', base: '#231716', edge: '#ff6a1a' },
    glace: { g: ['#b9d8ef', '#dceefa', '#a9cbe6'], spk: [150, 190, 220], path: 'rgba(255,255,255,0.35)', base: '#eaf6ff', edge: '#9cc4e4' },
  }[T];
  c.fillStyle = lin(0, 0, 0, BH, [[0, P.g[0]], [0.5, P.g[1]], [1, P.g[2]]]); c.fillRect(0, 0, BW, BH);
  // texture du sol
  if (T === 'crypte') for (let y = 0; y < BH; y += 30) for (let x = -((y / 30) % 2) * 25; x < BW; x += 50) { c.fillStyle = `rgb(${48 + R() * 20},${40 + R() * 15},${35 + R() * 12})`; c.fillRect(x + 1, y + 1, 48, 28); c.fillStyle = 'rgba(255,255,255,0.04)'; c.fillRect(x + 1, y + 1, 48, 3); }
  for (let i = 0; i < BW * 0.5; i++) { const [r, g, b] = P.spk; c.fillStyle = `rgba(${r + R() * 30},${g + R() * 40},${b + R() * 30},${T === 'glace' ? 0.35 : 0.4})`; c.fillRect(R() * BW, R() * BH, 1.6, T === 'crypte' || T === 'glace' ? 1.6 : 3 + R() * 3); }
  // allée centrale (là où volent les flèches)
  c.fillStyle = lin(0, 0, 0, BH, [[0, 'rgba(0,0,0,0)'], [0.15, P.path], [0.85, P.path], [1, 'rgba(0,0,0,0)']]); c.fillRect(110, 0, BW - 220, BH);
  // décors propres au thème
  if (T === 'cimetiere') {
    const g = c.createRadialGradient(BW * 0.55, -40, 10, BW * 0.55, -40, 320); g.addColorStop(0, 'rgba(248,241,210,0.22)'); g.addColorStop(1, 'rgba(248,241,210,0)'); c.fillStyle = g; c.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 14; i++) { const x = 130 + R() * (BW - 260), y = i % 2 ? 26 + R() * 30 : BH - 10 - R() * 24; tomb(c, x, y, 0.7 + R() * 0.5, R()); }
    for (let i = 0; i < 4; i++) deadTree(c, 140 + R() * (BW - 280), i % 2 ? 40 : BH - 6, 0.45, '#0a1510');
  } else if (T === 'crypte') {
    for (let i = 0; i < 10; i++) skullDeco(c, 130 + R() * (BW - 260), i % 2 ? 14 + R() * 10 : BH - 14 - R() * 10, 0.8);
    for (const x of [BW * 0.3, BW * 0.5, BW * 0.7]) for (const y of [8, BH - 8]) { c.fillStyle = '#3b2a1a'; c.fillRect(x - 4, y - 4, 8, 8); }
  } else if (T === 'foret') {
    for (let i = 0; i < 9; i++) { const x = 130 + R() * (BW - 260), y = i % 2 ? 10 + R() * 20 : BH - 10 - R() * 20, r = 14 + R() * 12; ell(c, x, y, r, r * 0.9, '#2b1c10', '#1a1008', 2); for (let k = 3; k < r; k += 4) ell(c, x, y, k, k * 0.9, null, 'rgba(120,80,40,0.35)', 1); }
    for (let i = 0; i < 22; i++) mushroom(c, 120 + R() * (BW - 240), R() < 0.5 ? 20 + R() * 60 : BH - 20 - R() * 50, 0.6 + R() * 0.5, R());
  } else if (T === 'volcan') {
    for (const fx of [0.38, 0.62]) { const x0 = BW * fx; c.save(); c.shadowColor = '#ff5a00'; c.shadowBlur = 18; c.strokeStyle = '#ff7a1a'; c.lineWidth = 9; c.beginPath(); c.moveTo(x0, 0); for (let y = 0; y <= BH; y += 20) c.lineTo(x0 + Math.sin(y * 0.04 + fx * 9) * 14, y); c.stroke(); c.strokeStyle = '#ffd36a'; c.lineWidth = 2.5; c.stroke(); c.restore(); }
    for (let i = 0; i < 50; i++) { const x = 110 + R() * (BW - 220), y = R() * BH; c.strokeStyle = `rgba(255,${80 + R() * 80},20,${0.12 + R() * 0.25})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 30, y + (R() - 0.5) * 30); c.stroke(); }
  } else if (T === 'glace') {
    for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(90,140,190,0.35)'; c.lineWidth = 1; const x = R() * BW, y = R() * BH; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 22 * (R() - 0.5), y + 22 * (R() - 0.5)); c.lineTo(x + 30 * (R() - 0.5), y + 30 * (R() - 0.5)); c.stroke(); }
    for (let i = 0; i < 10; i++) { const x = 130 + R() * (BW - 260), y = i % 2 ? 16 : BH - 16; poly(c, [[x - 8, y + 6], [x, y - 14], [x + 8, y + 6]], '#e8f6ff', '#7fa9cc'); }
  }
  // bases des deux camps
  const base = (x0, w, right) => {
    c.fillStyle = P.base; c.globalAlpha = 0.55; c.fillRect(x0, 0, w, BH); c.globalAlpha = 1;
    c.fillStyle = P.edge; c.fillRect(right ? x0 : x0 + w - 4, 0, 4, BH);
    for (let y = 6; y < BH; y += 14) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x0 + ((y * 7) % (w - 10)) + 3, y, 6, 3); }
  };
  base(BW - 150, 150, true);
  if (duel) base(0, 150, false);
  else {
    // mur derrière les zombies, à gauche
    const cols = { cimetiere: ['#4a4f5c', '#3a3e49', '#2c6b3a'], crypte: ['#3a2e27', '#2a211c', '#55402e'], foret: ['#6b4a2a', '#4e351d', '#2c5a2a'], volcan: ['#2b2422', '#1c1715', '#ff6a1a'], glace: ['#bcdcf2', '#8fb9db', '#ffffff'] }[T];
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(56, 0, 50, BH); // plateforme des zombies
    c.fillStyle = cols[1]; c.fillRect(0, 0, 44, BH);
    if (T === 'foret') { for (let y = 0; y < BH; y += 18) poly(c, [[0, y + 1], [38, y + 1], [46, y + 9], [38, y + 17], [0, y + 17]], cols[0], '#2a1a0c'); }
    else for (let x = 0; x < 44; x += 15) for (let y = -((x / 15) % 2) * 15; y < BH; y += 30) { c.fillStyle = cols[0]; c.fillRect(x + 1, y + 1, 13, 28); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x + 1, y + 1, 3, 28); }
    if (T === 'cimetiere') for (let y = 0; y < BH; y += 13) { c.fillStyle = cols[2]; c.fillRect(40 + (y % 3), y, 4 + (y % 5), 7); }
    if (T === 'volcan') { c.save(); c.shadowColor = '#ff5a00'; c.shadowBlur = 10; c.strokeStyle = '#ff7a1a'; c.lineWidth = 1.6; c.beginPath(); for (let y = 10; y < BH; y += 47) { c.moveTo(4, y); c.lineTo(22, y + 8); c.lineTo(40, y + 2); } c.stroke(); c.restore(); }
    if (T === 'glace') for (let y = 6; y < BH; y += 23) poly(c, [[44, y], [44, y + 6], [56 + (y % 4) * 2, y + 3]], '#e8f6ff');
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(44, 0, 6, BH);
  }
}
export function makeAmbientH(T, BW, BH) {
  const R = rng(99), parts = [];
  const n = { cimetiere: 12, crypte: 6, foret: 28, volcan: 46, glace: 70 }[T];
  for (let i = 0; i < n; i++) parts.push({ x: R() * BW, y: R() * BH, s: 0.5 + R(), p: R() * 7 });
  return (c, t) => {
    if (T === 'cimetiere') for (const q of parts) ell(c, ((q.x + t * 10 * q.s) % (BW + 200)) - 100, q.y, 80 * q.s, 16, 'rgba(200,210,230,0.06)');
    if (T === 'crypte') for (const x of [BW * 0.3, BW * 0.5, BW * 0.7]) for (const y of [8, BH - 8]) { const f = 1 + Math.sin(t * 13 + x + y) * 0.18; c.save(); c.shadowColor = '#ffb03a'; c.shadowBlur = 22; ell(c, x, y, 5 * f, 5 * f, '#ff9a2a'); ell(c, x, y, 2.4 * f, 2.4 * f, '#fff1b0'); c.restore(); const g = c.createRadialGradient(x, y, 4, x, y, 80); g.addColorStop(0, 'rgba(255,160,60,0.15)'); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(x - 80, y - 80, 160, 160); }
    if (T === 'foret') for (const q of parts) { const a = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2 * q.s + q.p)); c.save(); c.shadowColor = '#d8ff6a'; c.shadowBlur = 8; c.fillStyle = `rgba(220,255,120,${a})`; c.fillRect(q.x + Math.sin(t * q.s + q.p) * 14, q.y + Math.cos(t * 0.7 * q.s + q.p) * 10, 2.2, 2.2); c.restore(); }
    if (T === 'volcan') for (const q of parts) { const y = BH - ((q.y + t * 40 * q.s) % BH); c.fillStyle = `rgba(255,${120 + q.p * 15},40,${0.3 + 0.5 * (y / BH)})`; c.fillRect(q.x + Math.sin(t * 2 + q.p) * 8, y, 2, 2); }
    if (T === 'glace') for (const q of parts) { const x = (q.x + t * 25 * q.s) % BW, y = (q.y + t * 18 * q.s) % BH; c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(x, y, 1.3 * q.s, 0, 7); c.fill(); }
  };
}
