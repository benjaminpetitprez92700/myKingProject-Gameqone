// Animation d'ouverture de « Piano Royal » (≈ 16 s), en 3D : un piano à queue noir laqué
// sur une scène de concert ; ses touches jouent le thème de la Marche turque de Mozart,
// des notes dorées s'envolent, puis le titre apparaît. Un toucher sur « Passer » l'interrompt.
import * as THREE from '../../vendor/three.module.js';
import { fx, isSoundOn } from '../fx.js';
import { stopMusic, isMusicOn } from '../music.js';
import { noteOn } from './sound.js';
import { SONGS } from './songs.js';

const V3 = THREE.Vector3;
const sfx = (name, ...a) => { try { fx[name]?.(...a); } catch (e) {} };
const DUR = 16.4, FLASH = 13.3, START = 1.5;
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const BLACK = [1, 3, 6, 8, 10];
const isBlack = (m) => BLACK.includes(m % 12);

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function playPianoIntro(onDone) {
  const host = document.createElement('div');
  host.className = 'chi-wrap';
  host.innerHTML = `<canvas></canvas><div class="chi-vig"></div>
    <div class="chi-flash"></div>
    <div class="chi-title pni-title"><div class="chi-crown">♪</div><h1>PIANO<br><span>ROYAL</span></h1><p>Joue · Apprends · Vise les 3 étoiles</p></div>
    <div class="chi-sub"></div>
    <button class="chi-skip">Passer ›</button>`;
  document.body.appendChild(host);
  requestAnimationFrame(() => host.classList.add('show'));
  const cv = host.querySelector('canvas');
  let renderer, done = false, raf = 0;
  const voices = [];
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
    voices.forEach((v) => v.stop());
    host.classList.add('out');
    setTimeout(() => { renderer?.dispose(); host.remove(); onDone?.(); }, 480);
  };
  host.querySelector('.chi-skip').onclick = (e) => { e.stopPropagation(); sfx('tap'); finish(); };
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { finish(); return; }
  const mobile = matchMedia('(pointer: coarse)').matches;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  let seed = 5; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  // ---------- la scène de concert ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#050308');
  scene.fog = new THREE.Fog('#050308', 7, 18);
  const envT = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#0a0608'; g.fillRect(0, 0, w, h);
    for (const [x, y, s, c] of [[120, 60, 70, '#fff2d8'], [330, 50, 50, '#ffd9a0'], [440, 110, 40, '#8fa8ff'], [60, 140, 30, '#ff8a6a']]) { const q = g.createRadialGradient(x, y, 1, x, y, s); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2); }
  });
  envT.mapping = THREE.EquirectangularReflectionMapping; scene.environment = envT;
  const hemi = new THREE.HemisphereLight('#ffe8d0', '#140a10', 0.0); scene.add(hemi);
  const spot = new THREE.SpotLight('#fff1dc', 0, 16, 0.42, 0.45, 1.3); spot.position.set(0.6, 6.5, 1.8); spot.target.position.set(0, 0.7, -0.8);
  spot.castShadow = true; const sm = mobile ? 1024 : 2048; spot.shadow.mapSize.set(sm, sm); spot.shadow.bias = -0.0003; spot.shadow.normalBias = 0.02;
  scene.add(spot, spot.target);
  const rim = new THREE.SpotLight('#7f9cff', 0, 14, 0.5, 0.6, 1.2); rim.position.set(-4, 3.5, -4); rim.target.position.set(0, 0.8, -0.8); scene.add(rim, rim.target);
  const warm = new THREE.PointLight('#ffb36b', 0, 4, 1.6); warm.position.set(0.2, 1.3, 0.5); scene.add(warm);
  const inner = new THREE.PointLight('#ffd9a0', 0, 3, 1.5); inner.position.set(0.0, 1.35, -1.0); scene.add(inner);
  // plancher de scène verni
  const floorT = canvasTex(1024, 1024, (g, w, h) => {
    for (let k = 0; k < 16; k++) { const v = 40 + Math.floor(rnd() * 16); g.fillStyle = `rgb(${v + 18},${v},${v - 10})`; g.fillRect(0, k * h / 16, w, h / 16); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, k * h / 16, w, 2);
      for (let j = 0; j < 30; j++) { g.strokeStyle = 'rgba(0,0,0,.12)'; g.beginPath(); const y = k * h / 16 + rnd() * h / 16; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 3, w * 0.6, y - 3, w, y); g.stroke(); } }
  });
  floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.25, metalness: 0.1 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  // rideau de velours rouge au fond
  const curtT = canvasTex(1024, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); for (let k = 0; k <= 40; k++) gr.addColorStop(k / 40, k % 2 ? '#5a0610' : '#a3121c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(0,0,0,.6)'); v.addColorStop(0.3, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = v; g.fillRect(0, 0, w, h); });
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(16, 7, 60, 1), new THREE.MeshStandardMaterial({ map: curtT, roughness: 0.9 }));
  const cp = curtain.geometry.attributes.position; for (let k = 0; k < cp.count; k++) cp.setZ(k, Math.sin(cp.getX(k) * 7) * 0.12);
  curtain.geometry.computeVertexNormals(); curtain.position.set(0, 3.5, -4.5); scene.add(curtain);

  // ---------- le piano à queue ----------
  const lacquer = new THREE.MeshPhysicalMaterial({ color: '#08080a', roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05 });
  const goldM = new THREE.MeshStandardMaterial({ color: '#c9a14a', metalness: 0.9, roughness: 0.3 });
  const ivory = new THREE.MeshPhysicalMaterial({ color: '#f6f1e6', roughness: 0.25, clearcoat: 0.6 });
  const ebony = new THREE.MeshPhysicalMaterial({ color: '#0b0b0b', roughness: 0.3, clearcoat: 0.8 });
  const feltM = new THREE.MeshStandardMaterial({ color: '#7a0e18', roughness: 1 });
  const woodM = new THREE.MeshStandardMaterial({ color: '#b98a52', roughness: 0.6 });
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const outline = (s = 1) => {
    const sh = new THREE.Shape(), P = (x, y) => [x * s, y * s];
    sh.moveTo(...P(-0.75, 0)); sh.lineTo(...P(-0.75, 1.65)); sh.quadraticCurveTo(...P(-0.75, 2.05), ...P(-0.32, 2.05)); sh.quadraticCurveTo(...P(0.12, 2.05), ...P(0.28, 1.7));
    sh.bezierCurveTo(...P(0.42, 1.38), ...P(0.24, 1.0), ...P(0.46, 0.62)); sh.quadraticCurveTo(...P(0.75, 0.38), ...P(0.75, 0)); sh.lineTo(...P(-0.75, 0));
    return sh;
  };
  const extr = (sh, depth) => { const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 40 }); g.rotateX(-Math.PI / 2); return g; };
  const piano = new THREE.Group(); piano.position.set(0, 0, 0); scene.add(piano);
  // caisse : ceinture laquée + fond
  const rimGeo = extr(outline(), 0.3); const body = add(rimGeo, lacquer, 0, 0.6, 0, piano);
  // intérieur : table d'harmonie, cadre doré, cordes
  const sb = new THREE.Mesh(new THREE.ShapeGeometry(outline(0.95), 40), woodM); sb.rotation.x = -Math.PI / 2; sb.position.set(0.0, 0.905, -0.04); piano.add(sb); sb.receiveShadow = true;
  const plate = new THREE.Mesh(new THREE.ShapeGeometry(outline(0.9), 40), goldM); plate.rotation.x = -Math.PI / 2; plate.position.set(0.0, 0.915, -0.08); piano.add(plate);
  const holeM = new THREE.MeshStandardMaterial({ color: '#b98a52', roughness: 0.6 });
  for (const [x, z, r] of [[-0.35, -1.0, 0.11], [0.0, -0.95, 0.1], [-0.15, -1.45, 0.09], [-0.5, -1.55, 0.08]]) { const h = new THREE.Mesh(new THREE.CircleGeometry(r, 24), holeM); h.rotation.x = -Math.PI / 2; h.position.set(x, 0.917, z); piano.add(h); }
  const strM = new THREE.MeshStandardMaterial({ color: '#e8e2d2', metalness: 1, roughness: 0.25 });
  const strings = new THREE.InstancedMesh(new THREE.BoxGeometry(0.004, 0.004, 1), strM, 70), dm = new THREE.Object3D();
  for (let k = 0; k < 70; k++) { const x = -0.66 + k * 0.0175, len = 1.75 - k * 0.019; dm.position.set(x, 0.93, -0.25 - len / 2); dm.scale.set(k < 20 ? 1.8 : 1, 1, len); dm.updateMatrix(); strings.setMatrixAt(k, dm.matrix); }
  piano.add(strings);
  // couvercle ouvert (charnière côté basses) et béquille
  const lidPivot = new THREE.Group(); lidPivot.position.set(-0.75, 0.915, 0); piano.add(lidPivot);
  const lidGeo = extr(outline(), 0.02); lidGeo.translate(0.75, 0, 0);
  const lid = add(lidGeo, lacquer, 0, 0, 0, lidPivot);
  lidPivot.rotation.z = 0.02;
  const prop = add(new THREE.CylinderGeometry(0.01, 0.01, 0.78, 8), lacquer, 0.18, 1.25, -0.95, piano);
  // clavier : 88 touches de La0 à Do8
  const keyBed = add(new THREE.BoxGeometry(1.36, 0.06, 0.2), lacquer, 0, 0.66, 0.1, piano);
  for (const sx of [-0.665, 0.665]) add(new THREE.BoxGeometry(0.06, 0.16, 0.24), lacquer, sx, 0.72, 0.1, piano);
  add(new THREE.BoxGeometry(1.36, 0.14, 0.035), lacquer, 0, 0.79, -0.005, piano); // pupitre de touches (cylindre)
  const felt = add(new THREE.BoxGeometry(1.25, 0.008, 0.012), feltM, 0, 0.73, 0.012, piano);
  const keys = new Map(); const WW = 1.26 / 52;
  let wi = 0;
  for (let m = 21; m <= 108; m++) {
    if (isBlack(m)) continue;
    const x = -0.63 + (wi + 0.5) * WW; wi++;
    const k = new THREE.Group(); k.position.set(x, 0.71, -0.0); piano.add(k);
    add(new THREE.BoxGeometry(WW * 0.94, 0.022, 0.15), ivory, 0, 0.011, 0.075, k);
    keys.set(m, { g: k, x, black: false, down: 0 });
  }
  for (let m = 21; m <= 108; m++) {
    if (!isBlack(m)) continue;
    const L = keys.get(m - 1); const x = L.x + WW / 2;
    const k = new THREE.Group(); k.position.set(x, 0.722, 0); piano.add(k);
    add(new THREE.BoxGeometry(WW * 0.56, 0.026, 0.095), ebony, 0, 0.013, 0.048, k);
    keys.set(m, { g: k, x, black: true, down: 0 });
  }
  // pupitre et partition
  const sheetT = canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#333'; g.lineWidth = 1.2;
    for (const y0 of [40, 140]) { for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(20, y0 + k * 10); g.lineTo(w - 20, y0 + k * 10); g.stroke(); }
      g.fillStyle = '#222'; for (let k = 0; k < 22; k++) { const x = 60 + k * 20, y = y0 + 40 - ((k * 7) % 9) * 5; g.beginPath(); g.ellipse(x, y, 5, 3.6, -0.4, 0, Math.PI * 2); g.fill(); g.fillRect(x + 4, y - 26, 1.4, 26); } }
    g.fillStyle = '#222'; g.font = 'italic 700 20px Georgia'; g.fillText('Rondo alla turca — W. A. Mozart', 120, 24);
  });
  const desk = add(new THREE.BoxGeometry(0.75, 0.3, 0.012), lacquer, 0, 1.08, -0.16, piano); desk.rotation.x = -0.32;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.26), new THREE.MeshStandardMaterial({ map: sheetT, roughness: 0.9 })); sheet.position.set(0, 1.085, -0.151); sheet.rotation.x = -0.32; piano.add(sheet);
  // pieds, lyre et pédales, banc
  for (const [x, z] of [[-0.66, -0.12], [0.62, -0.12], [-0.45, -1.75]]) {
    add(new THREE.CylinderGeometry(0.06, 0.045, 0.6, 16), lacquer, x, 0.3, z, piano);
    add(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12), goldM, x, 0.02, z, piano);
  }
  add(new THREE.BoxGeometry(0.2, 0.5, 0.05), lacquer, 0, 0.33, -0.28, piano);
  for (const x of [-0.06, 0, 0.06]) add(new THREE.BoxGeometry(0.03, 0.012, 0.09), goldM, x, 0.09, -0.22, piano);
  add(new THREE.BoxGeometry(0.8, 0.08, 0.36), new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.7 }), 0, 0.5, 0.7, piano);
  for (const x of [-0.35, 0.35]) for (const z of [0.56, 0.84]) add(new THREE.BoxGeometry(0.04, 0.46, 0.04), lacquer, x, 0.23, z, piano);
  // nom doré sur le cylindre
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.04), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(256, 48, (g, w, h) => { g.fillStyle = '#d8b46a'; g.font = 'italic 700 34px Georgia'; g.textAlign = 'center'; g.fillText('King & Söhne', w / 2, 36); }) }));
  logo.position.set(0, 0.81, 0.0135); piano.add(logo);

  // ---------- notes dorées ----------
  const glyphs = ['♪', '♫', '♩', '♬'].map((c) => canvasTex(128, 128, (g) => { g.shadowColor = '#ffcf5a'; g.shadowBlur = 18; g.fillStyle = '#ffe08a'; g.font = '100px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 64, 64); }));
  const glowT = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, 'rgba(255,230,170,1)'); r.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const flyers = [];
  const spawnNote = (x, y, z, big = 1) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glyphs[Math.floor(rnd() * 4)], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.position.set(x, y, z); s.scale.setScalar(0.09 * big); scene.add(s);
    flyers.push({ s, v: new V3((rnd() - 0.5) * 0.25, 0.45 + rnd() * 0.35, -0.2 - rnd() * 0.3), t: 0, life: 2.2 + rnd(), sp: (rnd() - 0.5) * 2, big });
  };
  // poussière dans le faisceau
  const dustN = mobile ? 200 : 400, dP = new Float32Array(dustN * 3);
  for (let k = 0; k < dustN; k++) { dP[k * 3] = (rnd() - 0.5) * 4; dP[k * 3 + 1] = rnd() * 4; dP[k * 3 + 2] = (rnd() - 0.5) * 4 - 0.5; }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dP, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: '#fff0d0', size: 0.012, transparent: true, opacity: 0, depthWrite: false })); scene.add(dust);
  // halo du projecteur (cône)
  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.4, 6.5, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#fff1dc', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  cone.position.set(0.45, 3.25, 0.5); cone.rotation.z = 0.06; cone.rotation.x = -0.18; scene.add(cone);

  // ---------- la musique : thème de la Marche turque ----------
  const song = SONGS.find((s) => s.id === 'turque');
  const cutoff = song.spb * (1 + 16); // levée + 8 mesures de 2 temps
  const NOTES = song.notes.filter((n) => n.time < cutoff - 0.01).map((n) => ({ ...n, at: START + n.time, played: false }));
  const endAt = START + cutoff;
  // accord final en La majeur, au moment du titre
  for (const m of [45, 57, 61, 64, 69, 73, 76, 81]) NOTES.push({ m, at: FLASH - 0.05, dur: 2.4, hand: m < 60 ? 'L' : 'R', played: false, final: true });
  const audible = isSoundOn() || isMusicOn();
  stopMusic(0.4);

  // ---------- caméra ----------
  const kx = (m) => keys.get(m)?.x ?? 0;
  const keysCam = [
    [0, [-3.2, 2.6, 4.4], [0, 0.8, -0.6]],
    [START, [-2.4, 1.9, 3.0], [0, 0.85, -0.5]],
    [3.6, [0.9, 1.25, 0.75], [0.15, 0.74, 0.0]],
    [5.6, [0.55, 1.15, 0.6], [-0.05, 0.74, 0.0]],
    [6.2, [1.35, 1.55, -0.45], [-0.25, 0.9, -1.05]],
    [8.0, [1.2, 1.5, -1.0], [-0.3, 0.9, -1.2]],
    [8.6, [-1.35, 0.98, 0.5], [0.3, 0.76, 0.0]],
    [10.4, [-0.8, 0.95, 0.45], [0.5, 0.76, 0.0]],
    [11.0, [0, 1.6, 2.6], [0, 0.95, -0.4]],
    [FLASH, [0, 1.35, 1.9], [0, 0.95, -0.4]],
    [DUR, [0, 3.0, 3.8], [0, 0.7, -0.6]],
  ];
  const cam = new THREE.PerspectiveCamera(45, 1, 0.02, 60);
  const camAt = (t) => {
    let i = 0; while (i < keysCam.length - 2 && t > keysCam[i + 1][0]) i++;
    const [t0, p0, a0] = keysCam[i], [t1, p1, a1] = keysCam[i + 1], k = smooth(t0, t1, t);
    return [new V3(...p0).lerp(new V3(...p1), k), new V3(...a0).lerp(new V3(...a1), k)];
  };
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 66 : 44; cam.updateProjectionMatrix();
  }
  resize(); window.addEventListener('resize', resize);

  const SUBS = [[0.3, 'Une salle de concert plongée dans le silence…'], [START + 0.2, 'Mozart · la Marche turque'], [endAt - 0.4, 'À toi de jouer !'], [FLASH - 0.2, '']];
  const sub = host.querySelector('.chi-sub'), title = host.querySelector('.chi-title'), flash = host.querySelector('.chi-flash');
  let t = 0, last = performance.now();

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
    // lumières qui s'allument
    const up = smooth(0.2, 1.6, t);
    spot.intensity = 70 * up; rim.intensity = 18 * up; hemi.intensity = 0.12 * up; warm.intensity = 2.5 * up;
    cone.material.opacity = 0.05 * up; dust.material.opacity = 0.55 * up;
    lidPivot.rotation.z = 0.02 + 0.6 * smooth(0.3, 2.2, t);
    prop.rotation.z = -0.35 * smooth(0.3, 2.2, t);
    // notes jouées : son + touche enfoncée + note dorée
    for (const n of NOTES) {
      if (n.played || t < n.at) continue;
      n.played = true;
      if (audible) { const v = noteOn('piano', n.m, n.final ? 0.95 : n.hand === 'L' ? 0.5 : 0.75); voices.push(v); setTimeout(() => v.stop(), Math.max(80, (n.final ? 2.6 : song.spb * 0.25 + (n.dur || 0.2)) * 1000)); }
      const k = keys.get(n.m); if (k) { k.until = n.at + Math.max(0.12, n.dur * 0.9); }
      if (k && (n.hand === 'R' || n.final) && rnd() < (n.final ? 1 : 0.55)) spawnNote(k.x, 0.95, 0.05, n.final ? 1.6 : 1);
    }
    for (const k of keys.values()) {
      const want = k.until && t < k.until ? 1 : 0;
      k.down += (want - k.down) * Math.min(1, dt * 30);
      k.g.rotation.x = k.down * 0.07; k.g.position.y = (k.black ? 0.722 : 0.71) - k.down * 0.006;
    }
    if (t >= FLASH && !title.classList.contains('on')) {
      title.classList.add('on'); flash.classList.add('on'); sfx('star', 3);
      for (let k = 0; k < 30; k++) spawnNote((rnd() - 0.5) * 1.2, 0.95 + rnd() * 0.3, (rnd() - 0.5) * 0.6, 1.2 + rnd());
    }
    inner.intensity = 5 * smooth(5.8, 6.4, t) * (1 - smooth(8.3, 8.8, t));
    warm.intensity = (2.5 + (t > FLASH && t < FLASH + 1.5 ? 12 * (1 - (t - FLASH) / 1.5) : 0)) * up;
    // notes dorées qui s'envolent
    for (let i = flyers.length - 1; i >= 0; i--) {
      const f = flyers[i]; f.t += dt; const u = f.t / f.life;
      if (u >= 1) { scene.remove(f.s); f.s.material.dispose(); flyers.splice(i, 1); continue; }
      f.s.position.addScaledVector(f.v, dt); f.s.position.x += Math.sin(f.t * 3 + f.sp) * dt * 0.12;
      f.s.material.opacity = Math.min(1, f.t * 4) * (1 - u); f.s.scale.setScalar(0.09 * f.big * (1 + u * 0.6));
      f.s.material.rotation = Math.sin(f.t * 2 + f.sp) * 0.4;
    }
    const dpos = dustGeo.attributes.position;
    for (let k = 0; k < dustN; k++) { let y = dpos.getY(k) + dt * 0.04; if (y > 4) y = 0; dpos.setY(k, y); }
    dpos.needsUpdate = true;
    const [p, a] = camAt(t);
    // caméra qui suit les mains sur le clavier
    if (t > 3.4 && t < 6.2) { const act = NOTES.filter((n) => n.played && t - n.at < 0.6); if (act.length) { const mx = act.reduce((s, n) => s + kx(n.m), 0) / act.length; a.x += (mx - a.x) * 0.5; p.x += (mx - a.x) * 0.3; } }
    cam.position.copy(p); cam.lookAt(a);
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);
}
