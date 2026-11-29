// Fenêtre de combat : mise en scène 3D différente selon l'affrontement
// (corps à corps, mine ou bombe, désamorçage, capture du drapeau / du plan, matériel détruit, bombardement).
import * as THREE from '../../vendor/three.module.js';
import { buildModel, glowTex } from './game3d.js';
import { ARMY } from './game.js';
import { BY_ID } from './rules.js';
import { fx } from '../fx.js';

const V3 = THREE.Vector3;
const clamp01 = (k) => Math.min(1, Math.max(0, k));
const ease = (k) => 1 - Math.pow(1 - clamp01(k), 3);
const easeIn = (k) => clamp01(k) ** 2;
let R = null; // moteur 3D réutilisé d'un combat à l'autre

function ui() {
  let md = document.getElementById('mdDuel');
  if (md) return md;
  md = document.createElement('div'); md.className = 'modal duel'; md.id = 'mdDuel';
  md.innerHTML = `<div class="card duel-card">
    <div class="duel-head"><span class="duel-side l"></span><b class="duel-vs">⚔️</b><span class="duel-side r"></span></div>
    <div class="duel-stage"><canvas></canvas><div class="duel-flash"></div><div class="duel-stamp"></div></div>
    <div class="duel-res"></div>
    <button class="btn primary duel-go">Continuer ▶</button></div>`;
  document.body.appendChild(md);
  return md;
}

function soft(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
function badge(txt, side) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.fill();
  g.lineWidth = 10; g.strokeStyle = ARMY[side].dark; g.stroke();
  g.fillStyle = ARMY[side].dark; g.font = `900 ${txt.length > 2 ? 44 : 66}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function engine(canvas) {
  if (R && R.canvas === canvas) return R;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#3a3022', 9, 20);
  scene.add(new THREE.HemisphereLight('#fff4e0', '#3a3020', 1.2));
  const sun = new THREE.DirectionalLight('#ffe2b8', 2.2); sun.position.set(-3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); scene.add(sun);
  const spot = new THREE.SpotLight('#fff0c8', 0, 14, 0.38, 0.6); spot.position.set(0, 7, 2); scene.add(spot); scene.add(spot.target);
  const boom = new THREE.PointLight('#ff9a40', 0, 7, 1.5); scene.add(boom);
  // arène : estrade ronde, damier, sacs de sable
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 0.3, 56), new THREE.MeshStandardMaterial({ color: '#4a3520', roughness: 0.8 }));
  base.position.y = -0.15; base.receiveShadow = true; scene.add(base);
  for (let x = -4; x < 4; x++) for (let z = -4; z < 4; z++) {
    if (Math.hypot(x + 0.5, z + 0.5) > 3.4) continue;
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.04, 0.98), new THREE.MeshStandardMaterial({ color: (x + z) & 1 ? '#4a5733' : '#d8cfa8', roughness: 0.9 }));
    t.position.set(x + 0.5, 0, z + 0.5); t.receiveShadow = true; scene.add(t);
  }
  const sand = new THREE.MeshStandardMaterial({ color: '#a89668', roughness: 1 }), sg = new THREE.CapsuleGeometry(0.18, 0.4, 4, 8);
  for (let k = 0; k < 26; k++) {
    const a = Math.PI * 0.95 + (k / 25) * Math.PI * 1.1, s = new THREE.Mesh(sg, sand);
    s.position.set(Math.cos(a) * 3.55, 0.12 + (k % 2) * 0.02, Math.sin(a) * 3.55); s.rotation.set(0, -a, Math.PI / 2); s.castShadow = true; scene.add(s);
  }
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  R = { canvas, r, scene, cam, boom, spot, actors: [], parts: [], debris: [], smoke: soft('rgba(110,104,96,0.9)', 'rgba(110,104,96,0)'), dark: soft('rgba(35,30,26,0.95)', 'rgba(35,30,26,0)') };
  return R;
}

export function playDuel(c, { style = 'france', names = [], viewer = 0 } = {}, onDone) {
  const md = ui(), cv = md.querySelector('canvas'), E = engine(cv);
  const { scene, cam, r } = E;
  for (const a of E.actors) scene.remove(a); E.actors = [];
  for (const p of E.parts) scene.remove(p.s); E.parts = [];
  for (const d of E.debris) scene.remove(d.m); E.debris = [];
  const A = BY_ID[c.a.id], D = BY_ID[c.d.id];
  const label = (P, side) => `<i style="background:${ARMY[side].main}"></i>${P.name}${P.kind === 'fight' ? ` <u>${P.r}</u>` : ''}<small>${names[side] || ''}</small>`;
  md.querySelector('.duel-side.l').innerHTML = label(A, c.a.side);
  md.querySelector('.duel-side.r').innerHTML = label(D, c.d.side);
  md.querySelector('.duel-vs').textContent = c.raid ? '✈️' : '⚔️';
  const res = md.querySelector('.duel-res'); res.textContent = c.raid ? 'Bombardement !' : '« J\'attaque ! »'; res.classList.remove('big');
  const flash = md.querySelector('.duel-flash'), stamp = md.querySelector('.duel-stamp');
  flash.style.opacity = 0; stamp.className = 'duel-stamp'; stamp.textContent = '';
  const go = md.querySelector('.duel-go'); go.style.visibility = 'hidden';
  md.classList.add('show');

  // ---------- type d'affrontement ----------
  const win = c.res === 'win', lose = c.res === 'lose', both = c.res === 'both';
  const kind = c.raid ? 'raid'
    : (D.kind === 'mine' || D.kind === 'tbomb') ? (win ? 'defuse' : 'boom')
      : (D.kind === 'obj' || (c.d.id === 'citerne' && win && c.text?.includes('capturé'))) ? 'capture'
        : (D.kind === 'gear' && win) ? 'wreck' : 'melee';

  // ---------- acteurs ----------
  const mk = (id, side, x, ry, bare = false) => {
    const m = buildModel(id, side, true, style, bare); m.traverse((o) => { if (o.isSprite) o.visible = false; });
    m.scale.setScalar(1.7); m.position.set(x, 0, 0); m.rotation.y = ry; scene.add(m); E.actors.push(m); return m;
  };
  const att = c.raid ? mk('bombardier', c.a.side, -5, Math.PI / 2, true) : mk(c.a.id, c.a.side, -1.6, Math.PI / 2);
  if (c.raid) att.scale.setScalar(1.9);
  const def = mk(c.d.id, c.d.side, 1.6, -Math.PI / 2);
  // voyants (lumière rouge de la mine, mèche…) : ils clignotent avant l'explosion
  const glowMats = new Set(); def.traverse((o) => { if (o.isMesh && o.material.emissive && o.material.emissive.getHex()) { o.material.userData.ei ??= o.material.emissiveIntensity; glowMats.add(o.material); } });
  const tag = (m, P, side, h) => {
    if (P.kind !== 'fight') return null;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: badge(String(P.r), side), depthTest: false, transparent: true }));
    s.scale.set(0.42, 0.42, 1); s.renderOrder = 9; scene.add(s); E.actors.push(s); s.userData = { m, h }; return s;
  };
  const tags = [c.raid ? null : tag(att, A, c.a.side, 1.75), tag(def, D, c.d.side, 1.75)].filter(Boolean);
  const bomb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshStandardMaterial({ color: '#1d1d1d', roughness: 0.4, metalness: 0.4 }));
  bomb.visible = false; bomb.castShadow = true; scene.add(bomb); E.actors.push(bomb);

  // ---------- effets ----------
  const sprite = (tex, add) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); scene.add(s); return s; };
  const puff = (p, o = {}) => { const s = sprite(o.tex || glowTex(), o.add ?? true); s.position.copy(p); E.parts.push({ s, t: 0, life: o.life || 0.6, s0: o.s0 ?? 0.3, s1: o.s1 ?? 2, a0: o.a0 ?? 1, v: o.v || new V3(), g: o.g || 0 }); };
  const smoke = (p, k = 1, n = 8) => { for (let i = 0; i < n; i++) puff(p.clone().add(new V3((Math.random() - 0.5) * 0.6 * k, 0, (Math.random() - 0.5) * 0.6 * k)), { tex: i % 3 ? E.smoke : E.dark, add: false, life: 1.8 + Math.random(), s0: 0.5 * k, s1: (2 + Math.random()) * k, a0: 0.65, v: new V3((Math.random() - 0.5) * 0.6, 0.5 + Math.random() * 0.7, (Math.random() - 0.5) * 0.4) }); };
  const sparks = (p, n = 14, col = 1) => { for (let i = 0; i < n; i++) puff(p, { s0: 0.12 * col, s1: 0.04, life: 0.45 + Math.random() * 0.3, v: new V3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 4), g: 9 }); };
  const debrisG = new THREE.BoxGeometry(0.09, 0.06, 0.11), debrisM = new THREE.MeshStandardMaterial({ color: '#2b241a', roughness: 1 });
  const debris = (p, n = 14) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(debrisG, debrisM); m.position.copy(p); m.castShadow = true; scene.add(m); E.debris.push({ m, v: new V3((Math.random() - 0.5) * 6, 2 + Math.random() * 4, (Math.random() - 0.5) * 4), r: new V3(Math.random() * 10, Math.random() * 10, 0) }); } };
  let shake = 0;
  const flashIt = (o = 0.85) => { flash.style.transition = 'none'; flash.style.opacity = o; requestAnimationFrame(() => { flash.style.transition = 'opacity .5s'; flash.style.opacity = 0; }); };
  const explode = (p, k = 1) => {
    puff(p, { s0: 0.6 * k, s1: 4 * k, life: 0.75 });
    for (let i = 0; i < 10; i++) puff(p, { s0: 0.3, s1: 1.1 * k, life: 0.5 + Math.random() * 0.3, v: new V3((Math.random() - 0.5) * 4, Math.random() * 3, (Math.random() - 0.5) * 3) });
    smoke(p, k, 10); debris(p, 12); sparks(p, 16);
    E.boom.position.copy(p).add(new V3(0, 0.8, 0.8)); E.boomT = 0; shake = 0.35 * k; flashIt(0.9);
    fx.boom?.();
  };
  const fly = (m, dir, up = 3.4) => { m.userData.v = new V3(dir * 2.2, up, (Math.random() - 0.5)); m.userData.spin = (Math.random() * 6 + 4) * -dir; };

  const resize = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize();

  // ---------- chronologie ----------
  const IMPACT = c.raid ? 1.7 : 1.25, SLOW = [IMPACT - 0.05, IMPACT + 0.3], RESULT = IMPACT + 0.95, END = RESULT + 2.2;
  const me = viewer;
  const winnerSide = both ? null : c.raid ? (win ? c.a.side : lose ? c.d.side : null) : (win ? c.a.side : c.d.side);
  let t = 0, wall = 0, last = performance.now(), done = false, raf = 0, hit = false, shown = false;
  const fired = new Set(), once = (k, f) => { if (!fired.has(k)) { fired.add(k); f(); } };
  const spawnY = (m, t0) => { const k = clamp01((t - t0) / 0.45); m.position.y = (1 - easeIn(k)) * 2.2 + (k >= 1 ? 0 : 0); if (k >= 1 && !m.userData.landed) { m.userData.landed = true; smoke(new V3(m.position.x, 0.05, 0), 0.4, 4); fx.cushion?.(0.5); } };

  const loop = (now) => {
    if (done) return;
    const rdt = Math.min(0.05, (now - last) / 1000); last = now; wall += rdt;
    const slow = t > SLOW[0] && t < SLOW[1] ? 0.4 : 1; // ralenti au moment du choc
    const dt = rdt * slow; t += dt;

    // caméra : plan large, rapprochement, ralenti serré sur le choc, puis lent travelling
    const k1 = ease(t / 1.1), kImp = clamp01(1 - Math.abs(t - IMPACT) / 0.55), kEnd = ease((t - RESULT) / 1.6);
    const camX = -3.0 + k1 * 2.4 + Math.sin(wall * 0.4) * 0.3 + kEnd * 0.9, camY = 3.3 - k1 * 1.2 + (c.raid ? 0.9 : 0) - kImp * 0.3, camZ = 8.2 - k1 * 1.6 - kImp * 0.6;
    cam.position.set(camX, camY, camZ);
    if (shake > 0) { shake = Math.max(0, shake - rdt * 0.8); cam.position.x += (Math.random() - 0.5) * shake; cam.position.y += (Math.random() - 0.5) * shake; }
    cam.lookAt(0, c.raid ? 1.0 : 0.85, 0);
    E.spot.intensity = t > RESULT ? Math.min(60, (t - RESULT) * 120) : 0;

    // entrée des combattants
    spawnY(def, 0.05);
    if (!c.raid) spawnY(att, 0.25);

    if (kind === 'raid') {
      // l'avion arrive de loin, lâche sa bombe au-dessus de la cible
      const u = clamp01(t / 2.6);
      if (!att.userData.v) { att.position.set(-5 + u * 10, 2.4 + Math.sin(u * Math.PI) * 0.3, -0.3); att.rotation.set(0, Math.PI / 2, Math.sin(wall * 2) * 0.12); }
      for (const pr of att.userData.props || []) pr.rotation.z += rdt * 45;
      if (t > 1.05 && t < IMPACT) { bomb.visible = true; const k = (t - 1.05) / (IMPACT - 1.05); bomb.position.set(-0.4 + 2.0 * k, 2.25 * (1 - k * k) + 0.45 * k, -0.2); bomb.rotation.z = -k * 1.4; once('whistle', () => fx.fall?.()); }
      if (lose && t > 0.75 && t < 1.6 && Math.random() < 0.5) { // la D.C.A. / le barrage riposte
        const p0 = def.position.clone().add(new V3(-0.1, 1.2, 0)), dir = att.position.clone().sub(p0).normalize();
        puff(p0.clone(), { s0: 0.25, s1: 0.5, life: 0.12 }); puff(p0.clone(), { s0: 0.09, s1: 0.06, life: 0.3, v: dir.multiplyScalar(12) });
        if (Math.random() < 0.3) fx.gauge?.();
      }
      if (lose && t > 1.25) {
        once('hitPlane', () => { fx.metal?.(0.8); sparks(att.position.clone(), 18); att.userData.fall = 0; });
        att.userData.fall += dt; const f = att.userData.fall;
        att.position.y = Math.max(0.15, 2.4 - f * f * 2.2); att.rotation.z += dt * 5; att.rotation.x = 0.4;
        if (Math.random() < 0.9) { puff(att.position.clone(), { tex: E.dark, add: false, life: 1.4, s0: 0.3, s1: 1.2, a0: 0.8, v: new V3(0, 0.4, 0) }); puff(att.position.clone(), { s0: 0.3, s1: 0.5, life: 0.25 }); }
        if (att.position.y <= 0.16) once('crash', () => { explode(att.position.clone().setY(0.3), 0.9); att.visible = false; });
      }
      if (t > IMPACT) once('bombHit', () => {
        bomb.visible = false;
        if (win) { explode(new V3(1.6, 0.5, 0), 1.3); fly(def, 1, 4); }
        else if (!lose) { explode(new V3(1.6, 0.4, 0), 0.6); def.userData.wobble = 0; }
      });
    } else {
      // élan : petit recul, puis course
      const back = ease((t - 0.55) / 0.2) * (1 - ease((t - 0.75) / 0.1));
      const dash = easeIn((t - 0.8) / (IMPACT - 0.8));
      const stopX = kind === 'capture' || kind === 'defuse' ? 0.75 : kind === 'boom' ? 1.0 : 0.35;
      if (!att.userData.v) {
        att.position.x = -1.6 - back * 0.3 + dash * (1.6 + stopX - 0.0) * (kind === 'melee' || kind === 'wreck' ? 1 : 1);
        att.position.x = Math.min(att.position.x, stopX - 0.0);
        if (t > 0.8 && t < IMPACT) { att.position.y = Math.abs(Math.sin((t - 0.8) * 22)) * 0.07; att.rotation.z = -0.12; if (Math.random() < 0.35) smoke(new V3(att.position.x - 0.2, 0.05, 0), 0.25, 1); }
        if (c.a.id === 'espion' && t < IMPACT) att.scale.y = 1.7 * 0.88; // l'espion se faufile
      }
      if (t > 0.8) once('whoosh', () => fx.whoosh?.(0.5));
      if (kind === 'boom' && t > 0.9 && t < IMPACT) { const blink = Math.sin(t * 40) > 0; for (const g of glowMats) g.emissiveIntensity = blink ? 3 : 0.4; if (blink) once('bip' + Math.round(t * 6), () => fx.gauge?.()); }
      if (t > IMPACT) once('impact', () => {
        const p = new V3((att.position.x + def.position.x) / 2, 1.0, 0.15);
        if (kind === 'melee') {
          flashIt(0.55); sparks(p, 22); puff(p, { s0: 0.4, s1: 2.2, life: 0.4 }); shake = 0.18; fx.metal?.(1);
          if (win) fly(def, 1); else if (lose) fly(att, -1); else { fly(att, -1); fly(def, 1); }
        } else if (kind === 'boom') {
          for (const g of glowMats) g.emissiveIntensity = g.userData.ei ?? 0.8;
          explode(new V3(1.2, 0.5, 0), 1.4); fly(att, -1, 4.2); fly(def, 1, 3.6);
        } else if (kind === 'defuse') {
          sparks(new V3(1.4, 0.4, 0), 10, 0.6); fx.metal?.(0.4); def.userData.sink = 0;
        } else if (kind === 'capture') {
          def.userData.sink = 0; for (let i = 0; i < 24; i++) puff(new V3(1.6, 0.6, 0), { s0: 0.14, s1: 0.05, life: 1.1, v: new V3((Math.random() - 0.5) * 3, 2 + Math.random() * 3, (Math.random() - 0.5) * 2), g: 4 }); fx.star?.(2); flashIt(0.35);
        } else if (kind === 'wreck') {
          explode(new V3(1.6, 0.5, 0), 1); fly(def, 1, 3);
        }
      });
      // désamorçage : le sapeur s'agenouille, la mine s'enfonce
      if (kind === 'defuse' && t > 1.0 && t < RESULT) { att.position.y = -0.12 * clamp01((t - 1.0) / 0.2); att.rotation.x = 0; att.rotation.z = -0.25 * clamp01((t - 1.0) / 0.2); }
    }
    // perdants projetés
    for (const m of [att, def]) {
      const u = m.userData;
      if (u.v) {
        u.v.y -= 9.8 * dt; m.position.addScaledVector(u.v, dt); m.rotation.z += u.spin * dt;
        if (m.position.y < 0) { m.position.y = 0; u.v.multiplyScalar(0.35); u.v.y = Math.abs(u.v.y) * 0.4; u.spin *= 0.5; if (!u.dust) { u.dust = true; smoke(m.position.clone().setY(0.05), 0.5, 5); fx.thud?.(0.6); } }
        if (t > RESULT + 0.4) { m.scale.multiplyScalar(0.95); if (m.scale.x < 0.05) m.visible = false; }
      }
      if (u.sink != null) { u.sink += dt; m.position.y = -u.sink * 0.6; m.scale.setScalar(1.7 * Math.max(0.02, 1 - u.sink * 0.9)); if (u.sink > 1.1) m.visible = false; }
      if (u.wobble != null) { u.wobble += dt; m.rotation.z = Math.sin(u.wobble * 20) * 0.08 * Math.max(0, 1 - u.wobble); }
    }
    // le gagnant saute de joie et se tourne vers nous
    if (t > IMPACT + 0.5 && winnerSide != null) {
      const w = c.raid ? (win ? null : def) : (win ? att : def);
      if (w && !w.userData.v && w.visible) {
        const k = t - IMPACT - 0.5; w.position.y = Math.max(w.position.y, Math.abs(Math.sin(k * 7)) * 0.25 * Math.max(0, 1 - k / 1.6));
        if (kind === 'defuse') w.rotation.z *= 0.9;
      }
    }
    // badges de grade au-dessus des têtes
    for (const s of tags) { const m = s.userData.m; s.visible = m.visible && !m.userData.v; s.position.set(m.position.x, m.position.y + s.userData.h, 0); }
    // résultat
    if (!shown && t > RESULT) {
      shown = true; res.textContent = c.text; res.classList.add('big'); go.style.visibility = 'visible';
      const good = winnerSide === me, neutral = winnerSide == null;
      stamp.textContent = neutral ? (both ? 'BOUM !' : 'SANS EFFET') : good ? 'VICTOIRE' : 'DÉFAITE';
      stamp.className = `duel-stamp on ${neutral ? 'n' : good ? 'g' : 'b'}`;
      if (!neutral) (good ? fx.star : fx.flip)?.call(fx, 1);
    }
    // particules et débris
    for (let i = E.parts.length - 1; i >= 0; i--) {
      const p = E.parts[i]; p.t += dt; const u = p.t / p.life;
      if (u >= 1) { scene.remove(p.s); p.s.material.dispose(); E.parts.splice(i, 1); continue; }
      p.v.y -= p.g * dt; p.s.position.addScaledVector(p.v, dt); if (!p.g) p.v.multiplyScalar(1 - dt * 1.5);
      p.s.scale.setScalar(p.s0 + (p.s1 - p.s0) * Math.sqrt(u)); p.s.material.opacity = p.a0 * (1 - u);
    }
    for (const d of E.debris) { d.v.y -= 9.8 * dt; d.m.position.addScaledVector(d.v, dt); d.m.rotation.x += d.r.x * dt; d.m.rotation.y += d.r.y * dt; if (d.m.position.y < 0.03) { d.m.position.y = 0.03; d.v.multiplyScalar(0.4); d.v.y *= -0.35; d.r.multiplyScalar(0.6); } }
    E.boomT = (E.boomT ?? 9) + dt; E.boom.intensity = E.boomT < 0.6 ? 50 * (1 - E.boomT / 0.6) : 0;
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
