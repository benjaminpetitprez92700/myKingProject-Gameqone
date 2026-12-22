// Rendu 3D des briques : géométries, visionneuse (rotation au doigt, zoom), icônes de pièces et vignettes.
import * as THREE from '../../vendor/three.module.js';
import { mergeGeometries } from '../../vendor/BufferGeometryUtils.js';
import { TYPES, COLORS } from './parts.js';

export const P = 0.4; // hauteur d'une plaque (1 = un tenon)
const GAP = 0.03;
const geoCache = {}, edgeCache = {}, matCache = {};

function studs(list, y, r = 0.3, h = 0.18) {
  return list.map(([x, z]) => { const g = new THREE.CylinderGeometry(r, r, h, 16); g.translate(x, y + h / 2, z); return g; });
}
function grid(w, d) { const o = []; for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) o.push([i + 0.5 - w / 2, j + 0.5 - d / 2]); return o; }

// ---------- pièces City : chaque forme rend sa géométrie principale (couleur de la pièce) + des sous-parties de couleur fixe ----------
const box = (w, h, d, x = 0, y = 0, z = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y + h / 2, z); return g; };
const cyl = (r, h, x = 0, y = 0, z = 0, seg = 16) => { const g = new THREE.CylinderGeometry(r, r, h, seg); g.translate(x, y + h / 2, z); return g; };
const ball = (r, x, y, z) => { const g = new THREE.SphereGeometry(r, 14, 10); g.translate(x, y, z); return g; };
// profil (z, y) extrudé sur la largeur w (axe x), centré
function profile(pts, w, d) { const sh = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? sh.lineTo(z, y) : sh.moveTo(z, y))); const g = new THREE.ExtrudeGeometry(sh, { depth: w - GAP, bevelEnabled: false, curveSegments: 12 }); g.rotateY(Math.PI / 2); g.translate(-(w - GAP) / 2, 0, 0); return g; }
const merge = (list) => mergeGeometries(list.map((g) => { const n = g.index ? g.toNonIndexed() : g; if (n.attributes.uv) n.deleteAttribute('uv'); if (n.attributes.normal && !n.attributes.normal.count) n.computeVertexNormals(); return n; }));
const out = (main, subs = [], t) => { const geo = merge(main); return { geo, edge: new THREE.EdgesGeometry(geo, 35), subs: subs.map(([c, list]) => ({ c, geo: merge(list) })), t }; };
const CITY = {
  win(T, H, w) { // cadre + vitre
    const m = [box(w - GAP, 0.3, 1 - GAP, 0, 0, 0), box(w - GAP, 0.3, 1 - GAP, 0, H - 0.3, 0), box(0.25, H, 0.5, -(w / 2 - 0.14), 0, -0.2), box(0.25, H, 0.5, w / 2 - 0.14, 0, -0.2), ...studs(grid(w, 1), H)];
    if (w >= 4) m.push(box(0.15, H - 0.6, 0.3, 0, 0.3, -0.1));
    return out(m, [['trans', [box(w - 0.5, H - 0.6, 0.08, 0, 0.3, -0.05)]]]);
  },
  door(T, H, w) {
    const m = [box(w - GAP, 0.3, 1 - GAP), box(w - GAP, 0.4, 1 - GAP, 0, H - 0.4, 0), box(0.3, H, 0.6, -(w / 2 - 0.16), 0, -0.2), box(0.3, H, 0.6, w / 2 - 0.16, 0, -0.2), ...studs(grid(w, 1), H)];
    const panel = [box(w - 0.7, H - 0.75, 0.15, 0, 0.32, 0.05)];
    return out(m, [['brown', panel], ['trans', [box(w - 1.4, H * 0.3, 0.17, 0, H * 0.55, 0.05)]], ['yellow', [ball(0.12, w / 2 - 0.7, H * 0.45, 0.2)]]]);
  },
  wscr(T, H, w, d) { // pare-brise incliné : bas à l'avant (+z), haut vers l'arrière
    return out([profile([[d / 2 - 0.02, 0], [d / 2 - 0.02, 0.3], [-d / 2 + 0.35, H - 0.02], [-d / 2 + 0.02, H - 0.02], [-d / 2 + 0.02, H - 0.3], [d / 2 - 0.4, 0]], w, d)]);
  },
  mud(T, H, w, d) { // plaque 2×4 avec deux arches de roue sur les côtés
    const m = [box(w - GAP, H - 0.01, d - GAP), ...studs(grid(2, 2), H)];
    for (const sx of [-1, 1]) { const sh = new THREE.Shape(); sh.absarc(0, 0, 0.98, 0, Math.PI, false); sh.lineTo(-0.82, 0); sh.absarc(0, 0, 0.82, Math.PI, 0, true); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: false, curveSegments: 14 }); g.rotateY(Math.PI / 2); g.translate(sx * 1.5 - 0.45, H * 0.5, 0); m.push(g); }
    return out(m);
  },
  curve(T, H, w, d) { // pente courbe : haute à l'arrière (−z), descend en arrondi vers l'avant (+z)
    const pts = [[-d / 2 + 0.01, 0], [d / 2 - 0.01, 0], [d / 2 - 0.01, 0.12]];
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI / 2; pts.push([-d / 2 + 0.01 + (d - 0.02) * Math.cos(a), 0.12 + (H - 0.13) * Math.sin(a)]); }
    return out([profile(pts, w, d)]);
  },
  bar(T, H) { return out([cyl(0.12, H - 0.25, 0, 0, 0), cyl(0.3, 0.25, 0, H - 0.25, 0), cyl(0.35, 0.15, 0, 0, 0)]); },
  fence(T, H, w) { const m = [box(w - GAP, 0.2, 0.25, 0, 0, 0)]; for (const x of [-w / 2 + 0.2, -w / 6, w / 6, w / 2 - 0.2]) m.push(box(0.15, H - 0.1, 0.15, x, 0, 0)); m.push(box(w - GAP, 0.15, 0.15, 0, H * 0.45, 0), box(w - GAP, 0.15, 0.15, 0, H - 0.2, 0)); return out(m); },
  arch(T, H, w) { const sh = new THREE.Shape(); sh.moveTo(-w / 2 + 0.01, 0); sh.lineTo(-w / 2 + 1, 0); sh.absarc(0, 0.2, w / 2 - 1, Math.PI, 0, true); sh.lineTo(w / 2 - 0.01, 0.2); sh.lineTo(w / 2 - 0.01, 0); sh.lineTo(w / 2 - 0.01, H - 0.01); sh.lineTo(-w / 2 + 0.01, H - 0.01); const g = new THREE.ExtrudeGeometry(sh, { depth: 1 - GAP, bevelEnabled: false, curveSegments: 18 }); g.translate(0, 0, -(1 - GAP) / 2); return out([g, ...studs(grid(w, 1), H)]); },
  hl(T, H) { return out([box(1 - GAP, H - 0.01, 1 - GAP), ...studs([[0, 0]], H)], [['black', [box(0.6, 0.6, 0.05, 0, H / 2 - 0.3, 0.49)]]]); },
  jump(T, H, w) { return out([box(w - GAP, H - 0.01, 1 - GAP), ...studs([[0, 0]], H)]); },
  grille(T, H, w) { return out([box(w - GAP, H - 0.01, 1 - GAP)], [['black', [-0.6, -0.2, 0.2, 0.6].map((x) => box(0.12, 0.03, 0.8, x, H - 0.02, 0))]]); },
  rtile(T, H, w) { return out([cyl(w / 2 - 0.03, H - 0.01, 0, 0, 0, 28)]); },
  bush(T, H) { const m = [cyl(0.3, 0.5)]; [[0, 0.9, 0, 0.75], [0.5, 1.4, 0.3, 0.6], [-0.5, 1.5, -0.2, 0.6], [0.1, 2, -0.3, 0.55], [-0.2, 1.3, 0.5, 0.5]].forEach(([x, y, z, r]) => m.push(ball(r, x, y, z))); return out(m); },
  fig(T, H) { // figurine : torse à la couleur de la pièce
    const m = [box(1.4, 1.2, 0.75, 0, 1.75, 0), cyl(0.18, 1, -0.85, 1.85, 0), cyl(0.18, 1, 0.85, 1.85, 0)];
    return out(m, [['dblue', [box(0.65, 1.4, 0.75, -0.35, 0.15, 0), box(0.65, 1.4, 0.75, 0.35, 0.15, 0), box(1.4, 0.22, 0.75, 0, 1.53, 0)]], ['yellow', [cyl(0.42, 0.85, 0, 2.95, 0, 20), cyl(0.2, 0.2, 0, 3.8, 0), ball(0.17, -0.85, 1.75, 0.1), ball(0.17, 0.85, 1.75, 0.1)]], ['brown', [ball(0.5, 0, 3.75, -0.05)]], ['black', [ball(0.06, -0.15, 3.45, 0.4), ball(0.06, 0.15, 3.45, 0.4)]]]);
  },
};

// toutes les géométries sont centrées en x/z sur leur emprise, base à y = 0
function build(t) {
  const T = TYPES[t], H = T.h * P, w = T.w, d = T.d;
  let body, extra = [];
  if (T.kind === 'brick' || T.kind === 'plate' || T.kind === 'tile' || T.kind === 'holder') {
    body = new THREE.BoxGeometry(w - GAP, H - 0.01, d - GAP); body.translate(0, H / 2, 0);
    if (T.kind !== 'tile') extra = studs(grid(w, d), H);
    if (T.kind === 'holder') for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(0.16, 0.16, 0.5, 10); g.rotateZ(Math.PI / 2); g.translate(s * (w / 2 + 0.15), H / 2, 0); extra.push(g); }
  } else if (T.kind === 'slope') {
    const sh = new THREE.Shape();
    if (T.cheese) { sh.moveTo(0, 0); sh.lineTo(1 - GAP, 0); sh.lineTo(0, H - 0.01); sh.lineTo(0, 0); }
    else if (T.inv) { sh.moveTo(0, 0); sh.lineTo(1, 0); sh.lineTo(2 - GAP, H - 0.25 * P); sh.lineTo(2 - GAP, H - 0.01); sh.lineTo(0, H - 0.01); sh.lineTo(0, 0); }
    else { sh.moveTo(0, 0); sh.lineTo(2 - GAP, 0); sh.lineTo(2 - GAP, 0.25 * P); sh.lineTo(1, H - 0.01); sh.lineTo(0, H - 0.01); sh.lineTo(0, 0); }
    body = new THREE.ExtrudeGeometry(sh, { depth: w - GAP, bevelEnabled: false });
    body.rotateY(-Math.PI / 2); body.translate(w - GAP / 2, 0, GAP / 2); body.translate(-w / 2, 0, -d / 2);
    if (!T.cheese) extra = studs(Array.from({ length: w }, (_, i) => [i + 0.5 - w / 2, 0.5 - d / 2]), H);
    body = body.toNonIndexed(); body.computeVertexNormals();
    extra = extra.map((g) => g.toNonIndexed());
    body.deleteAttribute('uv'); extra.forEach((g) => g.deleteAttribute('uv'));
    return finish(body, extra, t);
  } else if (T.kind === 'round') {
    const r = w / 2 - 0.02; body = new THREE.CylinderGeometry(r, r, H - 0.01, 24); body.translate(0, H / 2, 0);
    extra = w === 2 ? studs(grid(2, 2), H) : studs([[0, 0]], H);
  } else if (T.kind === 'cone') {
    body = new THREE.CylinderGeometry(0.2, 0.48, H - 0.01, 24); body.translate(0, H / 2, 0);
    extra = studs([[0, 0]], H, 0.16, 0.12);
  } else if (CITY[T.kind]) {
    return CITY[T.kind](T, H, w, d, t);
  } else if (T.kind === 'wheel') {
    const R0 = T.r || 0.98, W0 = T.r ? 0.6 : 0.8;
    body = new THREE.CylinderGeometry(R0, R0, W0, 28); body.rotateZ(Math.PI / 2); body.translate(0, R0 + 0.02, 0);
    const hub = new THREE.CylinderGeometry(R0 * 0.5, R0 * 0.5, W0 + 0.04, 20); hub.rotateZ(Math.PI / 2); hub.translate(0, R0 + 0.02, 0);
    extra = [hub]; // le moyeu est gris : géré à part
    return { geo: body, hub, t };
  }
  return finish(body, extra, t);
}
function finish(body, extra, t) {
  const parts = [body, ...extra].map((g) => { const n = g.index ? g.toNonIndexed() : g; if (n.attributes.uv) n.deleteAttribute('uv'); return n; });
  return { geo: mergeGeometries(parts), edge: new THREE.EdgesGeometry(body, 30), t };
}
export function geom(t) { return geoCache[t] || (geoCache[t] = build(t)); }

export function mat(c, glow = false) {
  const k = c + (glow ? '*' : '');
  if (matCache[k]) return matCache[k];
  const C = COLORS[c] || COLORS.lgray;
  const m = new THREE.MeshStandardMaterial({ color: C.hex, roughness: 0.32, metalness: 0.02, transparent: !!C.trans, opacity: C.trans ? 0.55 : 1 });
  if (glow) { m.emissive = new THREE.Color(C.hex); m.emissiveIntensity = 0.25; }
  return (matCache[k] = m);
}
const edgeMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 });
const curEdge = new THREE.LineBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 1 });
const oldEdge = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.08 });
const ghostCache = {};
// pièces déjà posées : grisées (couleur pâlie vers le gris) ou transparentes
function ghostMat(c, mode, base) {
  if (mode === 'color') return base || mat(c);
  const k = c + '|' + mode + (base ? '|s' + base.uuid : '');
  if (ghostCache[k]) return ghostCache[k];
  const col = new THREE.Color(base ? base.color : (COLORS[c] || COLORS.lgray).hex);
  let m;
  if (mode === 'clear') m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: 0.18, depthWrite: false });
  else { const hsl = {}; col.getHSL(hsl); col.setHSL(hsl.h, hsl.s * 0.12, 0.55 + hsl.l * 0.25); m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 }); }
  return (ghostCache[k] = m);
}
const hubMat = new THREE.MeshStandardMaterial({ color: '#c9ccd1', roughness: 0.3, metalness: 0.3 });

// crée l'objet 3D d'une pièce placée
export function partMesh(p, glow = false) {
  const T = TYPES[p.t], G = geom(p.t), grp = new THREE.Group();
  const m = new THREE.Mesh(G.geo, mat(p.c, glow)); grp.add(m);
  if (G.edge) grp.add(new THREE.LineSegments(G.edge, edgeMat));
  if (G.hub) grp.add(new THREE.Mesh(G.hub, hubMat));
  for (const sb of G.subs || []) grp.add(new THREE.Mesh(sb.geo, mat(sb.c)));
  let rot = 0;
  if (T.kind === 'slope' || T.free) rot = [0, Math.PI / 2, Math.PI, -Math.PI / 2][(p.r || 0) % 4];
  else if (T.kind !== 'wheel' && T.kind !== 'holder' && p.w !== T.w) rot = Math.PI / 2;
  grp.rotation.y = rot;
  grp.position.set(p.x + p.w / 2, p.y * P, p.z + p.d / 2);
  grp.userData.p = p;
  return grp;
}

function bounds(parts) {
  const b = new THREE.Box3();
  for (const p of parts) { b.expandByPoint(new THREE.Vector3(p.x, p.y * P, p.z)); b.expandByPoint(new THREE.Vector3(p.x + p.w, (p.y + p.h) * P + 0.2, p.z + p.d)); }
  if (b.isEmpty()) b.set(new THREE.Vector3(-1, 0, -1), new THREE.Vector3(1, 1, 1));
  return b;
}
function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x445066, 1.6));
  const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(5, 10, 7); scene.add(d);
  const d2 = new THREE.DirectionalLight(0xbfd4ff, 0.8); d2.position.set(-6, 4, -5); scene.add(d2);
}

// ---------- visionneuse ----------
export class Viewer {
  constructor(canvas, { auto = true } = {}) {
    this.canvas = canvas; this.auto = auto;
    this.R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.R.toneMapping = THREE.ACESFilmicToneMapping; this.R.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene(); lights(this.scene);
    this.cam = new THREE.PerspectiveCamera(38, 1, 0.1, 500);
    this.root = new THREE.Group(); this.scene.add(this.root);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = -0.02; this.disc = disc; this.scene.add(disc);
    this.az = 0.45; this.el = 0.5; this.zoom = 1; this.t = 0; this.meshes = []; this.anim = [];
    this._input(); this._loop = this._loop.bind(this); this.running = true; this.last = performance.now(); requestAnimationFrame(this._loop);
  }
  _input() {
    const c = this.canvas, pts = new Map(); let pinch = 0;
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture?.(e.pointerId); this.touched = performance.now(); });
    c.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      const [px, py] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { this.az -= (e.clientX - px) * 0.01; this.el = Math.max(0.05, Math.min(1.45, this.el + (e.clientY - py) * 0.008)); }
      else if (pts.size === 2) { const [a, b] = [...pts.values()], dd = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoom = Math.max(0.4, Math.min(2.5, this.zoom * pinch / dd)); pinch = dd; }
      this.touched = performance.now();
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom = Math.max(0.4, Math.min(2.5, this.zoom * (1 + Math.sign(e.deltaY) * 0.1))); }, { passive: false });
  }
  setPlan(plan) {
    this.root.clear(); this.meshes = [];
    this.plan = plan;
    const b = bounds(plan.parts), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    this.root.position.set(-c.x, -b.min.y, -c.z);
    this.radius = Math.max(2, s.length() / 2);
    this.target = new THREE.Vector3(0, s.y / 2, 0);
    this.disc.scale.setScalar(Math.max(s.x, s.z) * 0.75 + 1.5);
    for (const p of plan.parts) { const m = partMesh(p); this.root.add(m); this.meshes.push(m); }
  }
  showAll() { this.meshes.forEach((m) => { m.visible = true; this._look(m, 'norm'); m.position.y = m.userData.p.y * P; }); this.step = -1; if (this.arrow) this.arrow.visible = false; this.focus = null; }
  showStep(i, animate = true) {
    this.step = i; this.anim = [];
    this._marker(this.meshes.filter((m) => m.userData.p.step === i).map((m) => m.userData.p));
    let k = 0;
    for (const m of this.meshes) {
      const p = m.userData.p; m.visible = p.step <= i;
      this._look(m, p.step === i ? 'cur' : 'old');
      m.position.y = p.y * P;
      if (p.step === i && animate) { this.anim.push({ m, y0: p.y * P + 2.2, y1: p.y * P, t0: this.t + k * 0.08 }); m.position.y = p.y * P + 2.2; k++; }
    }
  }
  _glow(m, on) { this._look(m, on ? 'cur' : 'norm'); }
  // apparence d'une pièce : 'cur' (posée à cette étape), 'old' (déjà posée), 'norm'
  _look(m, st) {
    const ud = m.userData;
    if (!ud.mats) ud.mats = m.children.map((ch) => ch.material);
    const g = this.ghost || 'gray';
    m.children.forEach((ch, k) => {
      if (ch.isLineSegments) { ch.material = st === 'cur' ? curEdge : st === 'old' && g !== 'color' ? oldEdge : ud.mats[k]; return; }
      if (k === 0) ch.material = st === 'cur' ? mat(ud.p.c, true) : st === 'old' ? ghostMat(ud.p.c, g) : mat(ud.p.c);
      else ch.material = st === 'old' && g !== 'color' ? ghostMat(ud.mats[k].userData?.c || 'lgray', g, ud.mats[k]) : ud.mats[k];
    });
  }
  // flèche qui montre où poser les pièces de l'étape
  _marker(parts) {
    if (!this.arrow) {
      const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffb000, emissiveIntensity: 0.6, roughness: 0.4 });
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 20), m); c.rotation.x = Math.PI; g.add(c);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.8, 12), m); st.position.y = 0.8; g.add(st);
      this.arrow = g; this.root.add(g);
    }
    if (!parts.length) { this.arrow.visible = false; return; }
    const b = new THREE.Box3(); for (const p of parts) { b.expandByPoint(new THREE.Vector3(p.x, p.y * P, p.z)); b.expandByPoint(new THREE.Vector3(p.x + p.w, (p.y + p.h) * P, p.z + p.d)); }
    const c = b.getCenter(new THREE.Vector3());
    this.arrow.visible = this.showArrow !== false; this.arrowY = b.max.y + 1.1; this.arrow.position.set(c.x, this.arrowY, c.z);
    this.focus = c.add(this.root.position); this.focusSize = b.getSize(new THREE.Vector3()).length();
  }
  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return;
    if (w !== this._w || h !== this._h) { this._w = w; this._h = h; this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  }
  _loop(now) {
    if (!this.running) return;
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.resize();
    if (this.auto && (!this.touched || now - this.touched > 2500)) this.az += dt * 0.35;
    for (const a of this.anim) { const k = Math.max(0, Math.min(1, (this.t - a.t0) / 0.45)); const e = 1 - Math.pow(1 - k, 3); a.m.position.y = a.y0 + (a.y1 - a.y0) * e; }
    const g = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(this.t * 5));
    for (const c in matCache) if (c.endsWith('*')) matCache[c].emissiveIntensity = g;
    const fov = this.cam.fov * Math.PI / 180, fit = this.cam.aspect < 1 ? Math.atan(Math.tan(fov / 2) * this.cam.aspect) : fov / 2;
    const dist = (this.radius || 4) / Math.sin(fit) * 1.05 * this.zoom * (this.zf || 1);
    if (this.arrow && this.arrow.visible) this.arrow.position.y = this.arrowY + 0.25 * Math.sin(this.t * 4);
    // la caméra glisse vers la zone de l'étape (si le suivi est activé)
    const want = this.follow && this.focus ? this.focus : this.target || new THREE.Vector3();
    this.tg = this.tg || want.clone(); this.tg.lerp(want, Math.min(1, dt * 4));
    const tg = this.tg;
    if (this.follow && this.focus) { const zf = Math.max(0.55, Math.min(1, (this.focusSize + 6) / (this.radius * 2))); this.zf = (this.zf || 1) + (zf - (this.zf || 1)) * Math.min(1, dt * 3); } else this.zf = (this.zf || 1) + (1 - (this.zf || 1)) * Math.min(1, dt * 3);
    this.cam.position.set(tg.x + Math.cos(this.el) * Math.sin(this.az) * dist, tg.y + Math.sin(this.el) * dist, tg.z + Math.cos(this.el) * Math.cos(this.az) * dist);
    this.cam.lookAt(tg);
    this.R.render(this.scene, this.cam);
  }
  dispose() { this.running = false; try { this.R.dispose(); this.R.forceContextLoss?.(); } catch (e) {} }
}

// ---------- icônes et vignettes (un seul moteur hors écran, partagé) ----------
let off = null;
function offscreen() {
  if (off) return off;
  const canvas = document.createElement('canvas');
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(); lights(scene);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 500);
  off = { R, scene, cam, canvas };
  return off;
}
const iconCache = new Map();
function shoot(obj, w, h, az = 0.7, el = 0.6, pad = 1.08) {
  const o = offscreen(); o.R.setSize(w, h, false); o.cam.aspect = w / h; o.cam.updateProjectionMatrix();
  o.scene.add(obj);
  const b = new THREE.Box3().setFromObject(obj), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
  const fov = o.cam.fov * Math.PI / 180, fit = o.cam.aspect < 1 ? Math.atan(Math.tan(fov / 2) * o.cam.aspect) : fov / 2, dist = r / Math.sin(fit) * pad;
  o.cam.position.set(c.x + Math.cos(el) * Math.sin(az) * dist, c.y + Math.sin(el) * dist, c.z + Math.cos(el) * Math.cos(az) * dist);
  o.cam.lookAt(c);
  o.R.setClearColor(0x000000, 0); o.R.render(o.scene, o.cam);
  o.scene.remove(obj);
  return o.canvas.toDataURL('image/png');
}
export function partIcon(t, c) {
  const k = t + '|' + c; if (iconCache.has(k)) return iconCache.get(k);
  let url = '';
  try { const T = TYPES[t]; url = shoot(partMesh({ t, c, x: 0, y: 0, z: 0, w: T.w, d: T.d, h: T.h, r: 0 }), 96, 96, 0.65, 0.62, 1.0); } catch (e) {}
  iconCache.set(k, url); return url;
}
export function planThumb(plan, w = 240, h = 180) {
  try {
    const g = new THREE.Group(); for (const p of plan.parts) g.add(partMesh(p));
    return shoot(g, w, h, 0.75, 0.5, 1.02);
  } catch (e) { return ''; }
}
