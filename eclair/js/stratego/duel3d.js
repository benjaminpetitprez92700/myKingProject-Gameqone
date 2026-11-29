// Fenêtre de combat : les deux figurines face à face en 3D, le choc, le perdant tombe, puis le résultat.
// Pour un bombardement : l'avion survole la cible et lâche sa bombe (ou se fait abattre).
import * as THREE from '../../vendor/three.module.js';
import { buildModel, glowTex } from './game3d.js';
import { ARMY } from './game.js';
import { BY_ID } from './rules.js';
import { fx } from '../fx.js';

const V3 = THREE.Vector3;
const ease = (k) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
let R = null; // moteur 3D réutilisé d'un combat à l'autre

function ui() {
  let md = document.getElementById('mdDuel');
  if (md) return md;
  md = document.createElement('div'); md.className = 'modal duel'; md.id = 'mdDuel';
  md.innerHTML = `<div class="card duel-card">
    <div class="duel-head"><span class="duel-side l"></span><b class="duel-vs">⚔️</b><span class="duel-side r"></span></div>
    <div class="duel-stage"><canvas></canvas></div>
    <div class="duel-res"></div>
    <button class="btn primary duel-go">Continuer ▶</button></div>`;
  document.body.appendChild(md);
  return md;
}

function engine(canvas) {
  if (R && R.canvas === canvas) return R;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.shadowMap.enabled = true; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#fff4e0', '#3a3020', 1.5));
  const sun = new THREE.DirectionalLight('#ffe2b8', 2.4); sun.position.set(-2, 5, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(sun);
  const boom = new THREE.PointLight('#ff9a40', 0, 6); scene.add(boom);
  // petite arène : estrade ronde sur un damier
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.3, 0.3, 48), new THREE.MeshStandardMaterial({ color: '#4a3520', roughness: 0.8 }));
  base.position.y = -0.15; base.receiveShadow = true; scene.add(base);
  const top = new THREE.Group(); scene.add(top);
  for (let x = -3; x < 3; x++) for (let z = -3; z < 3; z++) {
    if (Math.hypot(x + 0.5, z + 0.5) > 2.9) continue;
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.04, 0.98), new THREE.MeshStandardMaterial({ color: (x + z) & 1 ? '#4a5733' : '#d8cfa8', roughness: 0.9 }));
    t.position.set(x + 0.5, 0.0, z + 0.5); t.receiveShadow = true; top.add(t);
  }
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
  R = { canvas, r, scene, cam, boom, actors: [], parts: [] };
  return R;
}

export function playDuel(c, { style = 'france', names = [], mode = 'complet' } = {}, onDone) {
  const md = ui(), cv = md.querySelector('canvas'), E = engine(cv);
  const { scene, cam, r } = E;
  for (const a of E.actors) scene.remove(a); E.actors = [];
  for (const p of E.parts) scene.remove(p.s); E.parts = [];
  const A = BY_ID[c.a.id], D = BY_ID[c.d.id];
  const label = (P, side) => `<i style="background:${ARMY[side].main}"></i>${P.name}${P.kind === 'fight' ? ` <u>${P.r}</u>` : ''}<small>${names[side] || ''}</small>`;
  md.querySelector('.duel-side.l').innerHTML = label(A, c.a.side);
  md.querySelector('.duel-side.r').innerHTML = label(D, c.d.side);
  md.querySelector('.duel-vs').textContent = c.raid ? '✈️' : '⚔️';
  const res = md.querySelector('.duel-res'); res.textContent = c.raid ? 'Bombardement !' : '« J\'attaque ! »'; res.classList.remove('big');
  const go = md.querySelector('.duel-go'); go.style.visibility = 'hidden';
  md.classList.add('show');

  const mk = (id, side, x, ry) => { const m = buildModel(id, side, true, style); m.traverse((o) => { if (o.isSprite) o.visible = false; }); m.scale.setScalar(1.7); m.position.set(x, 0, 0); m.rotation.y = ry; scene.add(m); E.actors.push(m); return m; };
  // l'attaquant à gauche, le défenseur à droite, face à face
  const att = c.raid ? buildModel('bombardier', c.a.side, true, style, true) : mk(c.a.id, c.a.side, -1.25, Math.PI / 2);
  if (c.raid) { att.scale.setScalar(1.8); scene.add(att); E.actors.push(att); }
  const def = mk(c.d.id, c.d.side, 1.25, -Math.PI / 2);
  const bomb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: '#222' })); bomb.visible = false; scene.add(bomb); E.actors.push(bomb);

  const puff = (p, o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.copy(p); scene.add(s); E.parts.push({ s, t: 0, life: o.life || 0.6, s0: o.s0 || 0.3, s1: o.s1 || 2, v: o.v || new V3() }); };
  const explode = (p, k = 1) => { puff(p, { s0: 0.6 * k, s1: 3.5 * k, life: 0.7 }); for (let i = 0; i < 10; i++) puff(p, { s0: 0.2, s1: 0.8 * k, life: 0.5 + Math.random() * 0.3, v: new V3((Math.random() - 0.5) * 4, Math.random() * 3, (Math.random() - 0.5) * 3) }); E.boom.position.copy(p).add(new V3(0, 0.8, 0.8)); E.boomT = 0; };

  const resize = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize();
  const lose = c.res === 'lose', win = c.res === 'win', both = c.res === 'both';
  const fallers = c.raid ? (win ? [def] : lose ? [att] : []) : both ? [att, def] : win ? [def] : lose ? [att] : [];
  const CLASH = c.raid ? 1.25 : 1.05, END = 3.6;
  let t = 0, last = performance.now(), done = false, raf = 0, clashed = false, shown = false;

  const loop = (now) => {
    if (done) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    // caméra : léger travelling, plus proche au moment du choc
    const z = 5.6 - ease((t - 0.3) / 1.2) * 1.2;
    cam.position.set(Math.sin(t * 0.25) * 0.8, 1.8 + (c.raid ? 0.5 : 0), z); cam.lookAt(0, c.raid ? 1.0 : 0.75, 0);
    if (c.raid) {
      // l'avion traverse au-dessus de la cible
      const u = Math.min(1, t / 2.2);
      att.position.set(-3.6 + u * 7.2, 2.3, -0.2); att.rotation.set(0, Math.PI / 2, Math.sin(t * 2) * 0.1);
      for (const pr of att.userData.props || []) pr.rotation.z += dt * 40;
      if (t > 0.85 && t < CLASH) { bomb.visible = true; const k = (t - 0.85) / (CLASH - 0.85); bomb.position.set(att.position.x * 0 + 1.25 * k + (-0.2) * (1 - k), 2.1 * (1 - k * k) + 0.5 * k, 0); }
      if (lose && t > 0.95) { // abattu
        const v = t - 0.95; att.position.y = 2.3 - v * v * 3; att.rotation.z += dt * 6;
        if (Math.random() < 0.8) puff(att.position.clone(), { s0: 0.3, s1: 0.8, life: 0.4 });
      }
    } else {
      // l'attaquant s'élance
      const u = ease((t - 0.45) / 0.55);
      att.position.x = -1.25 + u * 0.8; att.position.y = Math.sin(Math.min(1, Math.max(0, (t - 0.45) / 0.55)) * Math.PI) * 0.25;
    }
    if (!clashed && t > CLASH) {
      clashed = true; bomb.visible = false;
      if (both || (c.raid && win)) { explode(new V3(c.raid ? 1.25 : 0.2, 0.6, 0), 1.3); fx.slam(); }
      else if (c.raid && lose) { explode(new V3(0, 1.5, 0), 0.6); fx.thud?.(0.9); }
      else if (c.raid) { explode(new V3(1.25, 0.4, 0), 0.7); fx.thud?.(0.6); }
      else { puff(new V3(0.0, 1.1, 0.3), { s0: 0.4, s1: 1.8, life: 0.4 }); fx.metal(1); }
    }
    // le perdant tombe (ou saute)
    if (t > CLASH) {
      const k = ease((t - CLASH) / 0.7);
      for (const f of fallers) {
        if (both || (c.raid && win) || (c.raid && f === att)) { f.userData.v ||= new V3((f === att ? -1 : 1) * 1.5, 3.2, 0.5); f.userData.v.y -= 9.8 * dt; f.position.addScaledVector(f.userData.v, dt); if (f.position.y < 0) { f.position.y = 0; f.userData.v.set(0, 0, 0); } f.rotation.z += dt * (f === att ? 4 : -4) * (1 - k); }
        else { f.rotation.z = (f === att ? 1 : -1) * k * Math.PI / 2 * 0.95; f.position.y = -k * 0.05; }
      }
      // le gagnant se redresse fièrement
      const winner = c.raid ? null : win ? att : lose ? def : null;
      if (winner) winner.position.y = Math.abs(Math.sin((t - CLASH) * 6)) * 0.08 * (1 - k);
    }
    if (!shown && t > CLASH + 0.45) { shown = true; res.textContent = c.text; res.classList.add('big'); go.style.visibility = 'visible'; if (win || both) fx.star?.(1); }
    for (let i = E.parts.length - 1; i >= 0; i--) { const p = E.parts[i]; p.t += dt; const u = p.t / p.life; if (u >= 1) { scene.remove(p.s); E.parts.splice(i, 1); continue; } p.s.position.addScaledVector(p.v, dt); p.s.scale.setScalar(p.s0 + (p.s1 - p.s0) * Math.sqrt(u)); p.s.material.opacity = 1 - u; }
    E.boomT = (E.boomT ?? 9) + dt; E.boom.intensity = E.boomT < 0.5 ? 40 * (1 - E.boomT / 0.5) : 0;
    r.render(scene, cam);
    if (t > END) return close();
    raf = requestAnimationFrame(loop);
  };
  const close = () => {
    if (done) return; done = true; cancelAnimationFrame(raf);
    md.classList.remove('show'); window.removeEventListener('resize', resize); onDone?.();
  };
  go.onclick = () => { fx.tap(); close(); };
  md.onclick = (e) => { if (e.target === md && shown) close(); };
  window.addEventListener('resize', resize);
  raf = requestAnimationFrame(loop);
  return { close };
}
