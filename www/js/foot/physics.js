// Physique de « Foot Royal » : palets (figurines) et ballon qui glissent sur le terrain,
// rebonds sur les planches du baby-foot, poteaux, buts. Utilisée par le jeu et par l'ordinateur
// (qui simule ses tirs à l'avance).
import { PITCH } from './stadium.js';

const { W, L, GOAL, DEPTH } = PITCH;
export const PR = 0.5, BR = 0.3, MAXV = 13;
const C = 0.85; // biseau des coins

// planches : segments [x1, z1, x2, z2]
export const WALLS = [];
for (const s of [-1, 1]) {
  WALLS.push([s * W, -L + C, s * W, L - C]);
  for (const sx of [-1, 1]) {
    WALLS.push([sx * GOAL, s * L, sx * (W - C), s * L]);
    WALLS.push([sx * W, s * (L - C), sx * (W - C), s * L]);
    WALLS.push([sx * GOAL, s * L, sx * GOAL, s * (L + DEPTH)]);
  }
  WALLS.push([-GOAL, s * (L + DEPTH), GOAL, s * (L + DEPTH)]);
}
export const POSTS = [];
for (const s of [-1, 1]) for (const sx of [-1, 1]) POSTS.push([sx * GOAL, s * L]);

export function makeBody(x, z, team, idx) {
  const ball = team < 0;
  return { x, z, vx: 0, vz: 0, r: ball ? BR : PR, m: ball ? 0.45 : 1, team, idx, ball, last: -1 };
}
export const clone = (bs) => bs.map((b) => ({ ...b }));

// un pas de simulation ; ev reçoit les chocs (pour les sons) si fourni
export function step(bs, h, ev) {
  for (const b of bs) {
    const sp = Math.hypot(b.vx, b.vz);
    if (sp < 1e-4) { b.vx = b.vz = 0; continue; }
    const k = b.ball ? 0.42 : 1.15, c = b.ball ? 1.1 : 3.0;
    const ns = Math.max(0, sp * (1 - k * h) - c * h), f = ns / sp;
    b.vx *= f; b.vz *= f;
    b.x += b.vx * h; b.z += b.vz * h;
  }
  // planches
  for (const b of bs) {
    for (const [x1, z1, x2, z2] of WALLS) {
      const dx = x2 - x1, dz = z2 - z1, l2 = dx * dx + dz * dz;
      let t = ((b.x - x1) * dx + (b.z - z1) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = x1 + dx * t, pz = z1 + dz * t, ox = b.x - px, oz = b.z - pz, d = Math.hypot(ox, oz);
      if (d < b.r && d > 1e-6) {
        const nx = ox / d, nz = oz / d, vn = b.vx * nx + b.vz * nz;
        b.x = px + nx * b.r; b.z = pz + nz * b.r;
        if (vn < 0) { const e = b.ball ? 0.78 : 0.55; b.vx -= (1 + e) * vn * nx; b.vz -= (1 + e) * vn * nz; if (ev && -vn > 0.6) ev.push({ k: 'board', v: -vn, b }); }
      }
    }
    for (const [x, z] of POSTS) {
      const ox = b.x - x, oz = b.z - z, d = Math.hypot(ox, oz), rr = b.r + 0.07;
      if (d < rr && d > 1e-6) {
        const nx = ox / d, nz = oz / d, vn = b.vx * nx + b.vz * nz;
        b.x = x + nx * rr; b.z = z + nz * rr;
        if (vn < 0) { b.vx -= 1.75 * vn * nx; b.vz -= 1.75 * vn * nz; if (ev && -vn > 0.5) ev.push({ k: b.ball ? 'post' : 'board', v: -vn, b }); }
      }
    }
  }
  // chocs entre palets et ballon
  for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
    const a = bs[i], b = bs[j], dx = b.x - a.x, dz = b.z - a.z, rr = a.r + b.r, d2 = dx * dx + dz * dz;
    if (d2 >= rr * rr || d2 < 1e-10) continue;
    const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, ov = rr - d, im = 1 / a.m + 1 / b.m;
    a.x -= nx * ov * (1 / a.m) / im; a.z -= nz * ov * (1 / a.m) / im; b.x += nx * ov * (1 / b.m) / im; b.z += nz * ov * (1 / b.m) / im;
    const vr = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
    if (vr < 0) {
      const e = a.ball || b.ball ? 0.86 : 0.6, j2 = (-(1 + e) * vr) / im;
      a.vx -= (j2 / a.m) * nx; a.vz -= (j2 / a.m) * nz; b.vx += (j2 / b.m) * nx; b.vz += (j2 / b.m) * nz;
      if (a.ball) a.last = b.idx + b.team * 100; if (b.ball) b.last = a.idx + a.team * 100;
      if (ev && -vr > 0.4) ev.push({ k: a.ball || b.ball ? 'ball' : 'bump', v: -vr, a, b });
    }
  }
}
// but ? 0 = but pour l'équipe 0 (dans le but du haut, z < -L), 1 = pour l'équipe 1, -1 sinon
export function goalOf(ball) {
  if (Math.abs(ball.x) < GOAL && ball.z < -L - ball.r * 0.8) return 0;
  if (Math.abs(ball.x) < GOAL && ball.z > L + ball.r * 0.8) return 1;
  return -1;
}
export const moving = (bs) => bs.some((b) => b.vx * b.vx + b.vz * b.vz > 0.0025);
export function settle(bs) { for (const b of bs) if (b.vx * b.vx + b.vz * b.vz <= 0.0025) b.vx = b.vz = 0; }

// ---------- l'ordinateur ----------
// équipe t : 0 attaque vers z < 0, 1 vers z > 0
function evaluate(bs, t, shooter) {
  const ball = bs.find((b) => b.ball), dir = t === 0 ? -1 : 1;
  const g = goalOf(ball);
  if (g === t) return 10000;
  if (g === 1 - t) return -10000;
  const prog = ball.z * dir; // vers le but adverse = positif
  let s = prog * 14 - (prog > 4 ? Math.abs(ball.x) * 3 : 0);
  if (prog < -5) s -= (-5 - prog) * 25;
  // menace : un adversaire derrière le ballon, près de lui, ballon dans notre moitié
  for (const o of bs) {
    if (o.ball || o.team === t) continue;
    const d = Math.hypot(o.x - ball.x, o.z - ball.z), behind = (o.z - ball.z) * dir > 0;
    if (behind && d < 3.2) s -= (3.2 - d) * (prog < 2 ? 22 : 8);
  }
  // notre gardien doit rester devant son but
  const gk = bs.find((b) => b.team === t && b.idx === 0);
  if (gk) { const gz = -dir * L; s -= Math.hypot(gk.x, gk.z - gz * 0.88) * 4; }
  // nos joueurs entre le ballon et notre but : bien
  for (const p of bs) if (p.team === t && !p.ball && (ball.z - p.z) * dir > 0 && Math.abs(p.x - ball.x) < 1.6) s += 6;
  return s;
}
function simulate(bs, idx, vx, vz, T = 3.5) {
  const w = clone(bs); const p = w[idx]; p.vx = vx; p.vz = vz;
  const big = bs.length > 12, h = big ? 1 / 70 : 1 / 100; if (big) T = Math.min(T, 3);
  for (let k = 0; k < T / h; k++) { step(w, h); if (goalOf(w.find((b) => b.ball)) >= 0) break; if (k % 20 === 0 && !moving(w)) break; }
  return w;
}
export function aiShot(bs, t, level = 1, superK = 1) {
  const ball = bs.find((b) => b.ball), dir = t === 0 ? -1 : 1, goalZ = dir * (L + 0.5);
  const mine = bs.map((b, i) => [b, i]).filter(([b]) => b.team === t && !b.ball);
  mine.sort((a, b) => Math.hypot(a[0].x - ball.x, a[0].z - ball.z) - Math.hypot(b[0].x - ball.x, b[0].z - ball.z));
  const pool = mine.slice(0, level === 0 ? 3 : bs.length > 12 ? 3 : 4);
  const cands = [];
  for (const [p, i] of pool) {
    for (const tx of [-1.2, 0, 1.2, -4.5, 4.5]) {
      const tz = Math.abs(tx) > 3 ? ball.z + dir * 3 : goalZ;
      let ux = tx - ball.x, uz = tz - ball.z; const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
      const cx = ball.x - ux * (BR + PR - 0.06), cz = ball.z - uz * (BR + PR - 0.06);
      let sx = cx - p.x, sz = cz - p.z; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
      for (const pw of [0.45, 0.65, 0.85, 1]) cands.push([i, sx, sz, pw]);
    }
    for (let k = 0; k < 3; k++) { const a = Math.random() * 6.28; cands.push([i, Math.cos(a), Math.sin(a), 0.4 + Math.random() * 0.6]); }
  }
  const noise = [0.16, 0.06, 0.018][level], pnoise = [0.3, 0.14, 0.05][level];
  const res = cands.map(([i, sx, sz, pw]) => {
    const w = simulate(bs, i, sx * pw * MAXV * superK, sz * pw * MAXV * superK);
    return { i, sx, sz, pw, s: evaluate(w, t, i) };
  }).sort((a, b) => b.s - a.s);
  const pick = level === 0 ? res[Math.floor(Math.random() * Math.min(4, res.length))] : level === 1 ? res[Math.floor(Math.random() * Math.min(2, res.length))] : res[0];
  const a = Math.atan2(pick.sz, pick.sx) + (Math.random() - 0.5) * 2 * noise;
  const pw = Math.max(0.2, Math.min(1, pick.pw * (1 + (Math.random() - 0.5) * 2 * pnoise)));
  return { i: pick.i, dx: Math.cos(a), dz: Math.sin(a), pw, score: pick.s };
}
