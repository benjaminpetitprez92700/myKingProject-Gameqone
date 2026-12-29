// Os & Flèches — intro animée (≈ 8 s) : le squelette sort de terre, tire sur le zombie, le titre tombe.
import { W, H, setH, drawBoard, drawSkeleton, drawZombie, drawProjectile, makeAmbient } from './art.js';
import { sfx, startMusic, stopMusicLoop } from './sound.js';

export function playSkelIntro({ fx, onDone } = {}) {
  const el = document.createElement('div'); el.className = 'sk-intro';
  el.innerHTML = `<canvas></canvas><div class="sk-ititle">${(() => { let i = 0; return 'OS & FLÈCHES'.split(' ').map((w) => `<b class="w">${[...w].map((ch) => `<span style="animation-delay:${5.2 + i++ * 0.07}s">${ch}</span>`).join('')}</b>`).join('<i> </i>'); })()}</div>
    <div class="sk-isub">Squelette archer contre la horde</div><button class="sk-iskip">Passer ›</button>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  const cv = el.querySelector('canvas'), c = cv.getContext('2d');
  startMusic('intro');
  let bg = null, s = 1, ox = 0, oy = 0, done = false, raf = 0;
  const size = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = cv.clientWidth * dpr, ch = cv.clientHeight * dpr; cv.width = cw; cv.height = ch;
    s = Math.max(cw / W, ch / 760); setH(Math.max(560, Math.min(760, ch / s))); ox = (cw - W * s) / 2; oy = (ch - H * s) / 2;
    const off = document.createElement('canvas'); off.width = W * s; off.height = H * s; const o = off.getContext('2d'); o.scale(s, s); drawBoard(o, 'cimetiere'); bg = off;
  };
  size();
  const amb = makeAmbient('cimetiere'), arrows = [], parts = [];
  const t0 = performance.now(); let last = t0, shots = 0, zHurt = 0, zDown = 0;
  const shotsAt = [2.6, 3.3, 4.0];
  const frame = (now) => {
    if (done) return; raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#05050a'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(bg, ox, oy);
    c.setTransform(s, 0, 0, s, ox, oy);
    amb(c, t);
    // le squelette sort de terre (0 → 1,4 s) puis marche jusqu'au centre
    const px = t < 1.6 ? 80 : Math.min(W / 2, 80 + (t - 1.6) * 110), rise = Math.min(1, t / 1.4), feet = H - 60;
    const zx = W / 2 + Math.sin(t * 1.3) * 70 * (zDown ? 0 : 1);
    // zombie
    if (t > 1.2) {
      c.save(); c.translate(zx, 160 + zDown * 30); c.globalAlpha = Math.min(1, (t - 1.2) * 2) * (1 - zDown); c.rotate(zDown * 1.2);
      drawZombie(c, { t, walk: zDown ? 0 : Math.cos(t * 1.3), throw: t > 1.8 && t < 2.3 ? 1 : 0, hurt: zHurt }); c.restore();
    }
    zHurt = Math.max(0, zHurt - dt * 3);
    // squelette
    c.save(); c.beginPath(); c.rect(0, 0, W, feet + 2); c.clip();
    c.translate(px, feet + (1 - rise) * 110); drawSkeleton(c, { t, walk: t > 1.6 && px < W / 2 ? 1 : 0, draw: shotsAt.some((a) => t > a - 0.25 && t < a) ? 1 : 0, skin: 'skel' }); c.restore();
    if (t < 1.4) for (let k = 0; k < 3; k++) parts.push({ x: px + (Math.random() - 0.5) * 40, y: feet, vx: (Math.random() - 0.5) * 80, vy: -Math.random() * 120, life: 0.6, col: '#4a3a2a' });
    // tirs
    while (shots < shotsAt.length && t >= shotsAt[shots]) { arrows.push({ x: px, y: feet - 100, tx: shots === 2 ? zx : zx + (shots ? -30 : 40) }); shots++; sfx.shoot(); }
    for (const a of arrows) {
      if (a.gone) continue; const ang = Math.atan2(160 - 50 - a.y, a.tx - a.x); a.x += Math.cos(ang) * 600 * dt; a.y += Math.sin(ang) * 600 * dt;
      drawProjectile(c, { kind: 'arrow', x: a.x, y: a.y, ang, t });
      if (a.y < 120) { a.gone = true; zHurt = 1; sfx.hit(); for (let k = 0; k < 14; k++) parts.push({ x: a.x, y: a.y, vx: (Math.random() - 0.5) * 220, vy: (Math.random() - 0.5) * 220, life: 0.7, col: '#6fbf4a' }); if (arrows.length === 3 && arrows.every((q) => q.gone)) zDown = 0.001; }
    }
    if (zDown) zDown = Math.min(1, zDown + dt * 1.5);
    for (const q of parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 300 * dt; q.life -= dt; c.globalAlpha = Math.max(0, q.life); c.fillStyle = q.col; c.fillRect(q.x, q.y, 3, 3); }
    c.globalAlpha = 1;
    // fondu final
    if (t > 7.6) { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(0,0,0,${Math.min(1, (t - 7.6) * 2.5)})`; c.fillRect(0, 0, cv.width, cv.height); }
    if (t > 8.1) close();
  };
  raf = requestAnimationFrame(frame);
  function close() {
    if (done) return; done = true; cancelAnimationFrame(raf);
    el.classList.remove('show'); setTimeout(() => el.remove(), 400);
    stopMusicLoop(0.4); onDone?.();
  }
  el.querySelector('.sk-iskip').onclick = (e) => { e.stopPropagation(); fx?.tap?.(); close(); };
  el.onclick = () => { if (performance.now() - t0 > 1500) close(); };
}
