// Animation d'ouverture de « Foot Royal » (≈ 15,5 s) : un stade plongé dans la nuit dont les
// pylônes s'allument un à un, la foule qui chante et agite ses drapeaux, les figurines qui
// sortent de la pelouse, le ballon qui tombe du ciel, une frappe… BUT ! Feu d'artifice et titre.
import * as THREE from '../../vendor/three.module.js';
import { fx } from '../fx.js';
import { stopMusic } from '../music.js';
import { buildStadium, makeFigure, makeBall, TEAMS, PITCH } from './stadium.js';
import * as SND from './sound.js';

const DUR = 15.6, FLASH = 12.4;
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const sfx = (n, ...a) => { try { fx[n]?.(...a); } catch (e) {} };

export function playFootIntro(onDone) {
  const host = document.createElement('div');
  host.className = 'chi-wrap';
  host.innerHTML = `<canvas></canvas><div class="chi-vig"></div><div class="chi-flash"></div>
    <div class="chi-title fti-title"><div class="chi-crown">⚽</div><h1>FOOT<br><span>ROYAL</span></h1><p>Vise · Tire · Marque !</p></div>
    <div class="chi-sub"></div><button class="chi-skip">Passer ›</button>`;
  document.body.appendChild(host);
  requestAnimationFrame(() => host.classList.add('show'));
  try { stopMusic(); } catch (e) {}
  let R, done = false, raf = 0;
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
    SND.crowdStop();
    host.classList.add('out');
    setTimeout(() => { try { R?.dispose(); } catch (e) {} host.remove(); onDone?.(); }, 480);
  };
  host.querySelector('.chi-skip').onclick = (e) => { e.stopPropagation(); sfx('tap'); finish(); };
  try { R = new THREE.WebGLRenderer({ canvas: host.querySelector('canvas'), antialias: true }); } catch (e) { finish(); return; }
  const mobile = matchMedia('(pointer: coarse)').matches;
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;

  const ids = [['fra', 'bra'], ['fra', 'arg'], ['fra', 'esp'], ['kga', 'ger'], ['fra', 'por']];
  const [hi, ai] = ids[Math.floor(Math.random() * ids.length)];
  const home = TEAMS.find((T) => T.id === hi), away = TEAMS.find((T) => T.id === ai);
  const scene = new THREE.Scene();
  const S = buildStadium(scene, { mobile, home, away, seed: 21 });
  S.setLights(0); S.towers.forEach((_, i) => S.towerOn(i, 0));
  S.led(`♛ FOOT ROYAL   ${home.name.toUpperCase()} - ${away.name.toUpperCase()}   CE SOIR AU STADE ROYAL`);
  S.score(0, 0, 'CE SOIR');
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 300);

  // figurines (5 contre 5) et ballon
  const F = [[0, 9.1], [-3, 6.6], [3, 6.6], [-2.4, 3.4], [0, 1.25]], N = [1, 4, 5, 10, 9];
  const figs = [];
  for (let t = 0; t < 2; t++) F.forEach(([x, z], i) => {
    const f = makeFigure(t ? away : home, N[i], t * 10 + i + 3);
    const zz = t ? -z : z; f.position.set(t ? -x : x, 0, t && i === 4 ? -3.4 : zz); f.rotation.y = t ? 0 : Math.PI; f.scale.set(1, 0.001, 1); f.visible = false;
    f.userData.rise = 5.2 + (t * 5 + i) * 0.16; scene.add(f); figs.push(f);
  });
  const striker = figs[4], keeper = figs[5];
  const ball = makeBall(); ball.position.set(0, 30, 0); scene.add(ball);

  // trajet de la caméra
  const keys = [
    [0, [0, 24, 42], [0, 2, 0]],
    [2.6, [5, 8.5, 22], [0, 1.5, 0]],
    [4.4, [7.4, 1.5, 9.5], [12, 3.4, 3]],
    [5.2, [7.2, 1.9, 4], [12, 3.2, -3]],
    [6.3, [6, 3.2, 9], [0, 0.8, 0]],
    [7.4, [4, 2.2, 7.5], [0, 1.6, 0]],
    [8.4, [2.2, 1.6, 4.6], [0, 0.5, 0]],
  ];
  const lerpV = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  function camKey(t) {
    let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)], k = b === a ? 1 : smooth(a[0], b[0], t);
    return [lerpV(a[1], b[1], k), lerpV(a[2], b[2], k)];
  }

  function resize() { const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 64 : 44; cam.updateProjectionMatrix(); }
  resize(); window.addEventListener('resize', resize);

  const SUBS = [[0.4, 'Ce soir, le stade est plein à craquer…'], [3.0, 'Les supporters chantent !'], [5.2, 'Les joueurs entrent sur le terrain'], [7.6, 'Coup d\'envoi !'], [9.4, ''], [FLASH - 0.1, '']];
  const sub = host.querySelector('.chi-sub'), title = host.querySelector('.chi-title'), flash = host.querySelector('.chi-flash');
  const ev = new Set(), once = (k, t0, fn) => { if (t >= t0 && !ev.has(k)) { ev.add(k); fn(); } };
  let t = 0, last = performance.now();
  const KICK = 8.75, GOALT = 9.75, BX = 0.9;
  const loop = (now) => {
    if (done) return;
    try { frame(now); } catch (e) { console.error(e); }
    if (t >= DUR) return finish();
    raf = requestAnimationFrame(loop);
  };
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    let cur = SUBS[0]; for (const s of SUBS) if (t >= s[0]) cur = s;
    if (sub.dataset.k !== cur[1]) { sub.dataset.k = cur[1]; sub.textContent = cur[1]; sub.classList.toggle('on', !!cur[1]); }
    // les pylônes s'allument un à un
    [0.9, 1.4, 1.9, 2.4].forEach((t0, i) => once('tw' + i, t0, () => { S.towerOn(i, 1); SND.board(1); sfx('thud', 0.5); }));
    S.setLights(smooth(0.8, 2.8, t));
    once('crowd', 1.2, () => SND.crowdStart());
    once('chant', 3.0, () => { const d = SND.chant(0) || 6; S.chant(0, t, Math.min(d, 5.5)); });
    once('chant2', 5.6, () => S.chant(1, t, 2.4));
    once('flags', 3.0, () => S.ola(t - 1.5));
    // les figurines sortent de la pelouse
    for (const f of figs) {
      const k = smooth(f.userData.rise, f.userData.rise + 0.5, t);
      if (k > 0 && !f.visible) { f.visible = true; SND.bump(0.4); }
      f.scale.set(1, Math.max(0.001, k * (1 + 0.15 * Math.sin(k * Math.PI))), 1);
    }
    // le ballon tombe du ciel et rebondit au centre
    if (t < KICK) {
      const t0 = 6.6;
      if (t < t0) ball.position.set(0, 30, 0);
      else {
        let u = t - t0, y; const g = 22;
        const t1 = Math.sqrt((2 * 14) / g); // chute de 14 m
        if (u < t1) y = 14 - 0.5 * g * u * u; else { u -= t1; let v = g * t1 * 0.5, h = 0; while (u > (2 * v) / g && v > 0.6) { u -= (2 * v) / g; v *= 0.5; } h = v * u - 0.5 * g * u * u; y = Math.max(0, h); }
        ball.position.set(0, 0.3 + y, 0);
        once('land', t0 + t1, () => { SND.kick(0.8); });
      }
    }
    once('whistle', 8.1, () => SND.whistle(1));
    // la frappe : l'attaquant fonce, le ballon file au fond des filets
    if (t >= 8.3 && t < KICK) { const k = smooth(8.3, KICK, t); striker.position.set(0, 0, 1.25 + (0.75 - 1.25) * k); striker.userData.body.rotation.x = -0.4 * k; }
    once('kick', KICK, () => { SND.kick(1); sfx('thud', 0.6); });
    if (t >= KICK) {
      const k = Math.min(1, (t - KICK) / (GOALT - KICK)), e = 1 - (1 - k) * (1 - k);
      if (t < GOALT + 0.6) {
        const z = -(PITCH.L + 0.9) * e, x = BX * e, y = 0.3 + Math.sin(e * Math.PI) * 0.9 + (k >= 1 ? 0 : 0);
        ball.position.set(x, y, z);
        ball.rotation.x -= dt * 25;
      }
      striker.position.z = 0.75 - 1.2 * smooth(KICK, KICK + 0.6, t);
      striker.userData.body.rotation.x = -0.4 * (1 - smooth(KICK, KICK + 0.5, t));
      // le gardien plonge… trop tard
      const dv = smooth(9.25, 9.7, t); keeper.position.x = -1.3 * dv; keeper.rotation.z = 0.9 * dv; keeper.position.y = 0.3 * Math.sin(dv * Math.PI);
    }
    once('goal', GOALT, () => {
      S.bulge(-1, BX, 0.6); S.cheer(0, t, 8); S.confetti(0);
      S.led(`BUT ! BUT ! BUT !   ${home.name.toUpperCase()}   `, home.c1, '#ffd36b'); S.score(1, 0, 'BUT !!!', 0);
      SND.roar(1.1); setTimeout(() => !done && SND.horn(), 400);
      const cols = [home.c1, home.c2, '#ffd36b', '#ffffff'];
      for (let k = 0; k < 10; k++) setTimeout(() => { if (done) return; const a = Math.random() * 6.28; S.firework(Math.cos(a) * 14, 9 + Math.random() * 6, Math.sin(a) * 17, cols); SND.firework(); }, k * 380);
    });
    // joie des vainqueurs
    if (t > GOALT) figs.forEach((f, i) => { const mine = i < 5; f.userData.body.position.y = 0.14 + (mine ? Math.abs(Math.sin(t * 7 + i)) * 0.35 : 0); f.userData.arms[0].rotation.z = mine ? -2.6 : -0.05; f.userData.arms[1].rotation.z = mine ? 2.6 : 0.05; if (!mine && i !== 5) f.userData.body.rotation.x = 0.3; });
    if (t >= FLASH && !title.classList.contains('on')) { title.classList.add('on'); flash.classList.add('on'); sfx('star', 3); }
    S.update(t, dt);
    // caméra
    let p, a;
    if (t < 8.4) [p, a] = camKey(t);
    else if (t < GOALT + 0.3) { const b = ball.position; p = [b.x + 1.8, 1.4 + b.y * 0.3, b.z + 3.6]; a = [b.x, b.y * 0.6, b.z - 2]; const k = smooth(8.4, 8.9, t), [p0, a0] = camKey(8.4); p = lerpV(p0, p, k); a = lerpV(a0, a, k); }
    else if (t < FLASH) { const k = smooth(GOALT + 0.3, GOALT + 1.4, t); p = lerpV([1.8 + BX, 1.6, -7.8], [4.4, 2.5, -12.3], k); a = lerpV([BX, 0.4, -11], [0, 0.7, -9], k); }
    else { const k = smooth(FLASH, DUR, t); p = lerpV([4.4, 2.5, -12.3], [0, 20, 26], k); a = lerpV([0, 0.7, -9], [0, 2, -2], k); }
    cam.position.set(...p); cam.lookAt(...a);
    R.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
}
