// Règles complètes + fiche de chaque figurine (avec son portrait 3D), pour l'accueil et le « ? » en partie.
import * as THREE from '../vendor/three.module.js';
import { PIECES } from './stratego/rules.js';
import { buildModel } from './stratego/game3d.js';
import { INFO } from './stratego/pieceinfo.js';

const RULES = [
  ['🎯 Le but', "Prendre le <b>DRAPEAU</b> et le <b>PLAN SECRET</b> de l'adversaire. Tu gagnes aussi si l'ennemi n'a plus aucun combattant, ou s'il ne peut plus jouer."],
  ['🗺️ Le plateau', "12 colonnes et 10 rangées. Chaque armée occupe ses 4 rangées. Au centre, des <b>croix rouges</b> sont infranchissables : il reste 6 couloirs de passage. Les <b>cases noires</b> sont exposées aux bombardiers, les <b>blanches</b> sont à l'abri."],
  ['🧩 Le placement', "Chaque camp place ses 48 figurines en secret (automatiquement ou à la main). L'adversaire ne voit que des soldats sous une cape tant qu'ils ne sont pas découverts."],
  ['▶️ À ton tour', "Une seule action : <b>déplacer</b> une figurine, <b>attaquer</b>, <b>parachuter</b> / poser une bombe, <b>bombarder</b> ou <b>lancer</b> une bombe volante. Touche une figurine pour voir ses cases possibles."],
  ['⚔️ Le combat', "On attaque en avançant sur une case ennemie <b>voisine en ligne droite</b> (pas en diagonale). Les deux figurines sont révélées : le grade le plus fort gagne, <b>l'attaquant gagne en cas d'égalité</b>. Le gagnant prend la place du perdant. Le matériel (D.C.A., citerne, barrage, bombe volante, bombardier) est détruit par n'importe quel combattant."],
  ['💣 Mines et bombes', "Qui attaque une mine ou une bombe à retardement saute avec elle. Seul le <b>sapeur</b> les désamorce."],
  ['✈️ L\'aviation', "Le <b>bombardier</b> frappe à distance une vignette sur case noire. La <b>D.C.A.</b> et le <b>barrage</b> l'abattent. La <b>bombe volante</b> détruit toute une colonne."],
  ['🔁 Règle des deux cases', "Interdit de faire plus de 3 allers-retours de suite entre les deux mêmes cases."],
];

const thumbSets = {};
// portraits 3D des figurines (par camp), calculés une fois
export const pieceThumb = (id, side = 0) => makeThumbs(side)[id];
function makeThumbs(side = 0) {
  if (thumbSets[side]) return thumbSets[side];
  const thumbs = thumbSets[side] = {};
  try {
    const S = 220, r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(S, S); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.3;
    const sc = new THREE.Scene();
    sc.add(new THREE.HemisphereLight('#ffffff', '#55504a', 1.6));
    const d = new THREE.DirectionalLight('#fff2dc', 2.4); d.position.set(2, 4, 3); sc.add(d);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    for (const P of PIECES) {
      if (!P.n) continue;
      const m = buildModel(P.id, side, true, 'france');
      m.rotation.y = 0;
      m.traverse((o) => { if (o.isSprite) o.visible = false; });
      sc.add(m);
      const tall = ['drapeau', 'bombardier'].includes(P.id) ? 1.1 : 1;
      cam.position.set(1.45 * tall, 1.35 * tall, 2.45 * tall); cam.lookAt(0, 0.5, 0);
      r.render(sc, cam); thumbs[P.id] = r.domElement.toDataURL();
      sc.remove(m);
    }
    r.dispose();
  } catch (e) { /* sans 3D : pas d'images */ }
  return thumbs;
}

export function guideHTML() {
  const th = makeThumbs();
  const groups = {};
  for (const P of PIECES) if (P.n) (groups[INFO[P.id].grp] ||= []).push(P);
  const cards = Object.entries(groups).map(([g, list]) => `<h3 class="gd-grp">${g} <small>${list.reduce((a, p) => a + p.n, 0)} figurines</small></h3>
    <div class="gd-cards">${list.map((P) => `<div class="gd-card">
      <div class="gd-img">${th[P.id] ? `<img src="${th[P.id]}" alt="">` : ''}${P.kind === 'fight' ? `<i class="gd-rank">${P.r}</i>` : ''}<i class="gd-n">×${P.n}</i></div>
      <div class="gd-txt"><b>${P.name}</b><p><span>🚶</span>${INFO[P.id].move}</p><p><span>⭐</span>${INFO[P.id].role}</p></div></div>`).join('')}</div>`).join('');
  return `<div class="gd-rules">${RULES.map(([t, x]) => `<div class="gd-rule"><b>${t}</b><p>${x}</p></div>`).join('')}</div>
    <h2 class="gd-title">Les 48 figurines</h2>${cards}`;
}
