// Défense du Royaume : tower defense. Les ennemis suivent la route jusqu'au château ;
// on construit et améliore des tours sur les cases libres.
import { fx } from '../fx.js';

export const COLS = 9, ROWS = 13;

// ---------- Niveaux (routes en coordonnées de cases, le château est au bout) ----------
export const TD_LEVELS = [
  { world: 0, name: 'La plaine', theme: 'prairie', waves: 8, gold: 140, paths: [[[1, -1], [1, 3], [7, 3], [7, 7], [1, 7], [1, 10], [4, 10], [4, 12]]] },
  { world: 0, name: 'Le gué', theme: 'prairie', waves: 10, gold: 150, paths: [[[7, -1], [7, 2], [2, 2], [2, 5], [6, 5], [6, 8], [2, 8], [2, 10], [6, 10], [6, 12]]] },
  { world: 0, name: 'Les deux routes', theme: 'prairie', waves: 12, gold: 180, paths: [[[1, -1], [1, 6], [4, 6], [4, 12]], [[7, -1], [7, 3], [5, 3], [5, 6], [4, 6], [4, 12]]] },
  { world: 0, name: 'Le col d\'automne', theme: 'automne', waves: 12, gold: 170, paths: [[[4, -1], [4, 1], [1, 1], [1, 11], [7, 11], [7, 4], [4, 4], [4, 8], [5, 8], [5, 12]]] },
  { world: 0, name: 'La forteresse', theme: 'prairie', waves: 15, gold: 220, paths: [[[0, 2], [6, 2], [6, 5], [2, 5], [2, 8], [7, 8], [7, 10], [4, 10], [4, 12]], [[8, 0], [8, 10], [7, 10]]] },
  // nouveaux mondes : routes plus longues, plus d'entrées, ennemis plus résistants (golems, dragons)
  { world: 1, name: 'Les dunes', theme: 'desert', tier: 1, waves: 15, gold: 230, paths: [[[9, 1], [1, 1], [1, 4], [7, 4], [7, 7], [1, 7], [1, 10], [7, 10], [7, 12]]] },
  { world: 1, name: 'Le col enneigé', theme: 'neige', tier: 2, waves: 16, gold: 280, paths: [[[1, -1], [1, 2], [4, 2], [4, 5], [1, 5], [1, 9], [4, 9], [4, 12]], [[7, -1], [7, 5], [4, 5]]] },
  { world: 1, name: 'Le marais maudit', theme: 'marais', tier: 3, waves: 17, gold: 220, paths: [[[-1, 0], [7, 0], [7, 3], [2, 3], [2, 6], [6, 6], [6, 9], [1, 9], [1, 11], [5, 11], [5, 12]], [[9, 5], [8, 5], [8, 9], [6, 9]]] },
  { world: 1, name: 'La forge volcanique', theme: 'volcan', tier: 4, waves: 18, gold: 340, paths: [[[4, -1], [4, 2], [1, 2], [1, 6], [4, 6], [4, 9], [7, 9], [7, 12]], [[8, -1], [8, 4], [6, 4], [6, 6], [4, 6]], [[-1, 0], [1, 0], [1, 2]]] },
  { world: 1, name: 'La citadelle des ombres', theme: 'ombres', tier: 5, waves: 20, gold: 380, paths: [[[0, -1], [0, 3], [3, 3], [3, 1], [6, 1], [6, 5], [2, 5], [2, 8], [5, 8], [5, 10], [8, 10], [8, 12]], [[9, 3], [8, 3], [8, 5], [6, 5]], [[-1, 7], [1, 7], [1, 5], [2, 5]]] },
  // ---- Monde 3 : la Forêt profonde (baliste, loups, ents) ----
  { world: 2, name: 'L\'orée du bois', theme: 'foret', tier: 6, waves: 14, gold: 230, foes: ['loup'], paths: [[[4, -1], [4, 3], [1, 3], [1, 7], [6, 7], [6, 10], [3, 10], [3, 12]]] },
  { world: 2, name: 'Le sentier des loups', theme: 'foret', tier: 7, waves: 15, gold: 240, foes: ['loup'], paths: [[[0, -1], [0, 2], [7, 2], [7, 5], [2, 5], [2, 9], [7, 9], [7, 12]]] },
  { world: 2, name: 'La clairière aux champignons', theme: 'foret', tier: 8, waves: 16, gold: 260, foes: ['loup', 'ent'], paths: [[[2, -1], [2, 4], [6, 4], [6, 8], [2, 8], [2, 11], [5, 11], [5, 12]], [[9, 2], [8, 2], [8, 8], [6, 8]]] },
  { world: 2, name: 'Les racines anciennes', theme: 'foret', tier: 9, waves: 17, gold: 270, foes: ['loup', 'ent'], paths: [[[-1, 1], [7, 1], [7, 10], [1, 10], [1, 4], [5, 4], [5, 7], [3, 7], [3, 12]]] },
  { world: 2, name: 'Le cœur de la forêt', theme: 'foret', tier: 10, waves: 18, gold: 300, foes: ['loup', 'ent'], paths: [[[4, -1], [4, 2], [1, 2], [1, 6], [7, 6], [7, 10], [4, 10], [4, 12]], [[9, 2], [7, 2], [7, 6]]] },
  // ---- Monde 4 : la Cité marchande (mortier, voleurs, béliers) ----
  { world: 3, name: 'Les faubourgs', theme: 'ville', tier: 11, waves: 16, gold: 280, foes: ['voleur'], paths: [[[-1, 2], [4, 2], [4, 5], [1, 5], [1, 9], [6, 9], [6, 12]]] },
  { world: 3, name: 'Le marché', theme: 'ville', tier: 12, waves: 17, gold: 300, foes: ['voleur'], paths: [[[8, -1], [8, 3], [2, 3], [2, 7], [6, 7], [6, 10], [2, 10], [2, 12]], [[0, -1], [0, 7], [2, 7]]] },
  { world: 3, name: 'Les remparts', theme: 'ville', tier: 13, waves: 18, gold: 310, foes: ['voleur', 'belier'], paths: [[[4, -1], [4, 1], [0, 1], [0, 5], [8, 5], [8, 9], [1, 9], [1, 12]], [[9, 2], [8, 2], [8, 5]]] },
  { world: 3, name: 'La grand-place', theme: 'ville', tier: 14, waves: 19, gold: 370, foes: ['voleur', 'belier'], paths: [[[4, -1], [4, 2], [1, 2], [1, 6], [4, 6], [4, 9], [1, 9], [1, 12]], [[9, 2], [7, 2], [7, 6], [4, 6]], [[-1, 0], [1, 0], [1, 2]]] },
  { world: 3, name: 'Le palais', theme: 'ville', tier: 15, waves: 20, gold: 400, foes: ['voleur', 'belier'], paths: [[[0, -1], [0, 2], [7, 2], [7, 5], [1, 5], [1, 8], [7, 8], [7, 11], [4, 11], [4, 12]], [[9, 0], [7, 0], [7, 2]], [[-1, 10], [1, 10], [1, 8]]] },
  // ---- Monde 5 : la Côte des pirates (alchimiste, pirates, perroquets) ----
  { world: 4, name: 'La plage', theme: 'plage', tier: 16, waves: 17, gold: 320, foes: ['pirate'], paths: [[[9, 1], [2, 1], [2, 5], [6, 5], [6, 9], [2, 9], [2, 12]]] },
  { world: 4, name: 'Le port', theme: 'plage', tier: 17, waves: 18, gold: 340, foes: ['pirate', 'perroquet'], paths: [[[4, -1], [4, 2], [7, 2], [7, 6], [1, 6], [1, 10], [5, 10], [5, 12]], [[-1, 2], [1, 2], [1, 6]]] },
  { world: 4, name: 'Les falaises', theme: 'plage', tier: 18, waves: 19, gold: 350, foes: ['pirate', 'perroquet'], paths: [[[-1, 0], [7, 0], [7, 4], [1, 4], [1, 8], [7, 8], [7, 12]], [[9, 1], [8, 1], [8, 4], [7, 4]]] },
  { world: 4, name: 'L\'île au trésor', theme: 'plage', tier: 19, waves: 20, gold: 410, foes: ['pirate', 'perroquet'], paths: [[[4, -1], [4, 2], [1, 2], [1, 5], [4, 5], [4, 8], [1, 8], [1, 11], [6, 11], [6, 12]], [[9, 3], [7, 3], [7, 5], [4, 5]], [[9, 9], [7, 9], [7, 8], [4, 8]]] },
  { world: 4, name: 'Le repaire du capitaine', theme: 'plage', tier: 20, waves: 22, gold: 440, foes: ['pirate', 'perroquet'], paths: [[[0, -1], [0, 4], [3, 4], [3, 1], [7, 1], [7, 4], [7, 7], [2, 7], [2, 10], [6, 10], [6, 12]], [[9, 4], [7, 4]], [[-1, 6], [1, 6], [1, 7], [2, 7]]] },
  // ---- Monde 6 : les Mines de cristal (tour de cristal, araignées, trolls) ----
  { world: 5, name: 'L\'entrée de la mine', theme: 'mine', tier: 21, waves: 18, gold: 380, foes: ['araignee'], paths: [[[4, -1], [4, 2], [7, 2], [7, 6], [1, 6], [1, 10], [7, 10], [7, 12]]] },
  { world: 5, name: 'Les galeries', theme: 'mine', tier: 22, waves: 19, gold: 400, foes: ['araignee', 'troll'], paths: [[[0, -1], [0, 3], [4, 3], [4, 0], [7, 0], [7, 8], [3, 8], [3, 12]], [[-1, 6], [1, 6], [1, 8], [3, 8]]] },
  { world: 5, name: 'Le lac souterrain', theme: 'mine', tier: 23, waves: 20, gold: 420, foes: ['araignee', 'troll'], paths: [[[8, -1], [8, 2], [1, 2], [1, 5], [7, 5], [7, 8], [1, 8], [1, 11], [6, 11], [6, 12]], [[-1, 5], [1, 5]]] },
  { world: 5, name: 'Les forges naines', theme: 'mine', tier: 24, waves: 21, gold: 480, foes: ['araignee', 'troll'], paths: [[[4, -1], [4, 3], [1, 3], [1, 6], [7, 6], [7, 9], [4, 9], [4, 12]], [[9, 1], [7, 1], [7, 6]], [[-1, 8], [1, 8], [1, 6]]] },
  { world: 5, name: 'Le cœur de cristal', theme: 'mine', tier: 25, waves: 25, gold: 520, foes: ['araignee', 'troll'], paths: [[[0, -1], [0, 2], [4, 2], [4, 0], [8, 0], [8, 5], [2, 5], [2, 8], [6, 8], [6, 11], [3, 11], [3, 12]], [[9, 7], [8, 7], [8, 8], [6, 8]], [[-1, 4], [0, 4], [0, 5], [2, 5]]] },
];

// les mondes (blocs de 5 niveaux)
export const TD_WORLDS = [
  { icon: '🏰', name: 'Le Royaume', desc: 'Prairies et collines : apprends les bases' },
  { icon: '🧭', name: 'Les Terres lointaines', desc: 'Désert, neige, marais, volcan… golems et dragons' },
  { icon: '🌲', name: 'La Forêt profonde', desc: 'Arbres serrés, meutes de loups et ents qui se régénèrent', weapon: 'baliste' },
  { icon: '🏙️', name: 'La Cité marchande', desc: 'Maisons et ruelles, voleurs rapides et béliers blindés', weapon: 'mortier' },
  { icon: '🏴‍☠️', name: 'La Côte des pirates', desc: 'Plages et lagons, pirates et nuées de perroquets', weapon: 'poison' },
  { icon: '💎', name: 'Les Mines de cristal', desc: 'Galeries obscures, araignées et trolls de pierre', weapon: 'cristal' },
];

// ---------- Mondes : teinte du sol, chemin, décor ----------
const THEMES = {
  prairie: { flowers: ['#ffe08a', '#ffb3c6', '#f5f5f5', '#c7a6ff'], tufts: ['rgba(40,80,20,0.8)', 'rgba(120,170,60,0.8)'], tree: 'leafy', leaf: ['#9ccc5a', '#4f8f35', '#1f4a1a'], bg: ['#2a4a24', '#0b140a'] },
  automne: { overlay: ['color', 'rgba(190,110,40,0.55)'], flowers: ['#e8792b', '#c9401c', '#f2b33d', '#8a4a20'], tufts: ['rgba(110,70,20,0.8)', 'rgba(190,140,60,0.8)'], tree: 'leafy', leaf: ['#ffb347', '#d0611f', '#6a2410'], bg: ['#4a3420', '#150c06'] },
  desert: { real: 1, overlay: ['color', 'rgba(214,176,104,0.92)'], light: 'rgba(255,225,160,0.32)', flowers: ['#c9a56a', '#a88752', '#e8d4a8'], tufts: ['rgba(150,120,60,0.8)', 'rgba(190,160,90,0.8)'], tree: 'cactus', path: 'rgba(240,210,160,0.55)', bg: ['#6a5230', '#1e1408'] },
  neige: { real: 1, overlay: ['source-over', 'rgba(236,243,252,0.82)'], flowers: ['#ffffff', '#dfeaff'], tufts: ['rgba(150,170,190,0.7)', 'rgba(220,230,240,0.8)'], tree: 'pine', path: 'rgba(235,240,250,0.45)', bg: ['#3a4a5e', '#0c121a'] },
  marais: { real: 1, overlay: ['multiply', 'rgba(110,120,70,0.95)'], flowers: ['#c6d36a', '#8fae4a'], tufts: ['rgba(40,60,20,0.85)', 'rgba(120,130,50,0.8)'], tree: 'willow', leaf: ['#7f9a48', '#3f5a25', '#142410'], path: 'rgba(80,60,30,0.45)', puddles: true, bg: ['#28331c', '#080c05'] },
  volcan: { real: 1, overlay: ['source-over', 'rgba(38,30,28,0.86)'], flowers: null, tufts: null, tree: 'obsidian', path: 'rgba(110,100,95,0.5)', lava: true, bg: ['#4a1a0c', '#0e0402'] },
  foret: { overlay: ['multiply', 'rgba(120,150,100,0.95)'], flowers: ['#e74c3c', '#f5f5f5', '#e74c3c'], mushrooms: true, tufts: ['rgba(20,50,15,0.85)', 'rgba(90,140,50,0.8)'], tree: 'leafy', leaf: ['#6fae4a', '#2f6b2a', '#0f2a10'], decorN: 22, path: 'rgba(120,90,50,0.4)', bg: ['#1c3418', '#050c04'] },
  ville: { ground: 'cobble', overlay: ['multiply', 'rgba(205,195,180,0.85)'], light: 'rgba(255,240,215,0.12)', flowers: null, tufts: null, tree: 'house', decorN: 16, path: 'rgba(210,200,180,0.5)', bg: ['#3a3530', '#0e0c0a'] },
  plage: { overlay: ['color', 'rgba(226,200,140,0.9)'], light: 'rgba(255,240,200,0.3)', flowers: ['#f7e6c4', '#e8b4a0', '#ffffff'], tufts: ['rgba(120,140,60,0.7)', 'rgba(170,170,90,0.7)'], tree: 'palm', lagoons: true, decorN: 12, path: 'rgba(250,235,200,0.5)', bg: ['#1f5a72', '#062030'] },
  mine: { overlay: ['source-over', 'rgba(42,38,46,0.88)'], flowers: ['#7ff7ff', '#ff7fe0', '#9fff8a'], glow: true, tufts: null, tree: 'crystal', decorN: 14, path: 'rgba(90,80,70,0.55)', rails: true, bg: ['#1c1830', '#04030a'] },
  ombres: { real: 1, overlay: ['multiply', 'rgba(90,70,140,0.95)'], flowers: ['#7fe7ff', '#b48cff', '#5ad1ff'], glow: true, tufts: ['rgba(40,30,70,0.8)', 'rgba(110,90,170,0.7)'], tree: 'leafy', leaf: ['#7a5cc0', '#3b2a6e', '#140c2a'], path: 'rgba(120,110,150,0.4)', mist: true, bg: ['#241a3a', '#06040c'] },
};

const TOWERS = {
  archer: { name: 'Archers', cost: 50, up: [40, 70], dmg: [8, 13, 20], rate: [1.4, 1.7, 2.1], range: [2.6, 2.9, 3.2], color: '#8b5a2b', desc: 'Rapide, touche aussi les volants' },
  canon: { name: 'Canon', cost: 80, up: [60, 100], dmg: [22, 36, 55], rate: [0.6, 0.7, 0.8], range: [2.3, 2.5, 2.7], splash: [0.9, 1.0, 1.2], ground: true, color: '#555c66', desc: 'Dégâts de zone (pas les volants)' },
  givre: { name: 'Givre', cost: 70, up: [50, 80], dmg: [4, 6, 9], rate: [1, 1.1, 1.2], range: [2.4, 2.6, 2.9], slow: [0.35, 0.45, 0.55], color: '#4fb3e8', desc: 'Ralentit les ennemis' },
  eclair: { name: 'Éclair', cost: 120, up: [90, 140], dmg: [30, 48, 75], rate: [0.5, 0.6, 0.7], range: [3, 3.3, 3.6], chain: [2, 3, 4], color: '#a35cff', desc: 'Foudroie plusieurs ennemis' },
  // armes débloquées monde après monde
  baliste: { world: 2, name: 'Baliste', cost: 100, up: [80, 130], dmg: [38, 60, 95], rate: [0.45, 0.52, 0.6], range: [3.8, 4.2, 4.6], pierce: true, color: '#b07a3a', desc: 'Très longue portée, transperce toute une ligne' },
  mortier: { world: 3, name: 'Mortier', cost: 110, up: [90, 140], dmg: [34, 55, 85], rate: [0.32, 0.36, 0.42], range: [4.6, 5.1, 5.6], minRange: 1, splash: [1.2, 1.4, 1.6], ground: true, color: '#6b6b5a', desc: 'Bombarde de très loin, grosse zone (pas les volants)' },
  poison: { world: 4, name: 'Alchimiste', cost: 90, up: [70, 110], dmg: [6, 9, 14], dot: [12, 20, 32], rate: [0.8, 0.9, 1.0], range: [2.6, 2.9, 3.2], cloud: 0.8, color: '#5fbf3a', desc: 'Poison qui ignore l\'armure, en nuage' },
  cristal: { world: 5, name: 'Cristal', cost: 140, up: [110, 170], dps: [26, 44, 70], range: [2.8, 3.1, 3.4], beam: true, color: '#5ad1ff', desc: 'Rayon continu qui chauffe (×3) sur la même cible' },
};
const ENEMIES = {
  soldat: { hp: 30, speed: 1.0, reward: 5, armor: 0, size: 0.3, color: '#c0392b' },
  coureur: { hp: 18, speed: 1.9, reward: 4, armor: 0, size: 0.25, color: '#f39c12' },
  chevalier: { hp: 95, speed: 0.7, reward: 11, armor: 3, size: 0.36, color: '#7f8c8d' },
  chauvesouris: { hp: 24, speed: 1.4, reward: 6, armor: 0, size: 0.27, color: '#5b2c6f', fly: true },
  golem: { hp: 240, speed: 0.55, reward: 20, armor: 7, size: 0.42, color: '#7d7a72', lives: 2 },
  dragon: { hp: 120, speed: 1.15, reward: 16, armor: 2, size: 0.38, color: '#c0392b', fly: true, lives: 2 },
  loup: { hp: 34, speed: 1.9, reward: 6, armor: 0, size: 0.28, color: '#6d6a66' },
  ent: { hp: 300, speed: 0.45, reward: 24, armor: 4, size: 0.46, color: '#5a4024', regen: 6, lives: 2 },
  voleur: { hp: 38, speed: 1.9, reward: 8, armor: 0, size: 0.26, color: '#3a2a4a', steal: 10 },
  belier: { hp: 420, speed: 0.4, reward: 30, armor: 10, size: 0.48, color: '#6a4a2a', lives: 3 },
  pirate: { hp: 85, speed: 0.95, reward: 9, armor: 3, size: 0.32, color: '#a3121c' },
  perroquet: { hp: 30, speed: 1.7, reward: 5, armor: 0, size: 0.24, color: '#2ecc71', fly: true },
  araignee: { hp: 50, speed: 1.8, reward: 6, armor: 1, size: 0.3, color: '#2a2230' },
  troll: { hp: 420, speed: 0.5, reward: 36, armor: 5, size: 0.5, color: '#5d7a5a', regen: 8, lives: 2 },
  boss: { hp: 650, speed: 0.5, reward: 90, armor: 5, size: 0.5, color: '#2c3e50' },
};

function waveList(n, lvl) {
  const out = [], count = 6 + n * 2;
  for (let i = 0; i < count; i++) {
    let t = 'soldat';
    const r = (i * 7 + n * 3) % 10;
    if (n >= 2 && r < 3) t = 'coureur';
    if (n >= 4 && r >= 8) t = 'chevalier';
    if (n >= 5 && (r === 5 || r === 6)) t = 'chauvesouris';
    // mondes supplémentaires : golems de pierre puis dragons, de plus en plus tôt
    const tier = Math.min(lvl.tier || 0, 5);
    const late = (lvl.world || 0) >= 2 ? 3 : 0; // les mondes 3+ ont leurs propres monstres d'abord
    if (tier >= 1 && n >= Math.max(5, 9 - tier) + late && r === 4) t = 'golem';
    if (tier >= 3 && n >= Math.max(7, 12 - tier) + late && r === 2) t = 'dragon';
    if (tier >= 5 && n >= 10 && r === 7) t = 'golem';
    // ennemis propres au monde : le 1er dès la 2e vague, le 2e à mi-parcours
    const foes = lvl.foes || [];
    if (foes[0] && n >= 2 && (r === 1 || r === 3 || (n >= 8 && r === 0))) t = foes[0];
    if (foes[1] && n >= Math.ceil(lvl.waves * 0.4) && (r === 9 || (n >= lvl.waves * 0.7 && r === 6))) t = foes[1];
    out.push(t);
  }
  for (let k = 0; k < Math.min(lvl.tier || 0, 6) && n > 5; k++) out.push(k % 2 ? 'coureur' : 'soldat');
  if (n === lvl.waves) out.push('boss');
  else if (n % 5 === 0) out.push('chevalier', 'chevalier');
  return out;
}

// textures photo (Poly Haven, CC0) chargées une seule fois
const TEX = {};
let texLoading = null;
function loadTex() {
  if (!texLoading) texLoading = Promise.all(Object.entries({ grass: 'textures/td_grass.webp', path: 'textures/td_path.webp', stone: 'textures/td_stone.webp', cobble: 'textures/td_cobble.webp', wood: 'textures/wood.jpg' })
    .map(([k, src]) => new Promise((res) => { const im = new Image(); im.onload = () => { TEX[k] = im; res(); }; im.onerror = res; im.src = src; })));
  return texLoading;
}

// Monde 2 « ultra réaliste » : sols photographiés (photogrammétrie) et modèles 3D scannés de vrais rochers,
// arbres et plantes (Poly Haven, CC0 : désert du Namaqualand, forêt de pins…). Rendus vus du dessus et
// éclairés hors ligne (cartes de normales, soleil en haut à gauche) puis embarqués en WebP.
const REAL = {
  desert: { tree: ['desert_tree1', 'desert_tree2'], rock: ['desert_rock1', 'desert_rock2'], plant: ['desert_plant', 'desert_rock2'], tile: 4.4, ptile: 2.2, ptint: 'rgba(80,45,15,0.38)', grade: 'rgba(255,170,80,0.10)', weather: 'sand' },
  neige: { tree: ['neige_tree1', 'neige_tree2', 'neige_plant'], rock: ['neige_rock1'], plant: ['neige_rock1'], tile: 4.6, ptile: 1.8, ptint: 'rgba(255,255,255,0.12)', grade: 'rgba(140,180,255,0.12)', weather: 'snow' },
  marais: { tree: ['marais_tree1'], rock: ['marais_rock1', 'marais_log'], plant: ['marais_plant', 'marais_log'], tile: 3.6, ptile: 2.4, ptint: 'rgba(90,60,30,0.10)', grade: 'rgba(40,70,30,0.10)', weather: 'fog', water: 1 },
  volcan: { tree: ['volcan_rock1', 'volcan_rock2'], rock: ['volcan_rock1', 'volcan_rock2'], plant: ['volcan_rock1', 'volcan_rock2'], tile: 4.0, ptile: 2.2, ptint: 'rgba(60,50,45,0.15)', grade: 'rgba(255,70,10,0.10)', weather: 'embers' },
  ombres: { tree: ['ombres_tree1'], rock: ['ombres_rock1', 'ombres_log'], plant: ['ombres_rock1', 'ombres_log'], tile: 3.8, ptile: 2.2, ptint: 'rgba(200,190,230,0.10)', grade: 'rgba(70,30,150,0.16)', weather: 'mist' },
};
const RTEX = {};
const rtLoads = {};
function loadReal(theme) {
  const R = REAL[theme]; if (!R) return Promise.resolve();
  if (rtLoads[theme]) return rtLoads[theme];
  const T = (RTEX[theme] = { s: {} });
  const img = (src, put) => new Promise((res) => { const im = new Image(); im.onload = () => { put(im); res(); }; im.onerror = res; im.src = src; });
  const names = [...new Set([...R.tree, ...R.rock, ...R.plant])];
  return (rtLoads[theme] = Promise.all([
    img(`textures/td2/td2_${theme}_ground.webp`, (im) => (T.ground = im)),
    img(`textures/td2/td2_${theme}_path.webp`, (im) => (T.path = im)),
    R.water ? img('textures/waternormals.jpg', (im) => (T.water = im)) : null,
    ...names.map((n) => img(`textures/td2/td2s_${n}.webp`, (im) => (T.s[n] = im))),
  ]));
}
// silhouette noire d'un sprite, pour son ombre portée (mise en cache)
function silhouette(im) {
  if (im._sil) return im._sil;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  return (im._sil = c);
}

const FAST = new Set(['coureur', 'loup', 'voleur', 'araignee', 'perroquet']);

export class TowerDefense {
  constructor(canvas, hud) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.hud = hud;
    this.running = false; this.paused = false;
    this._loop = this._loop.bind(this);
    this._onResize = () => this.resize();
    canvas.addEventListener('pointerdown', (e) => this._tap(e));
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    this.dpr = dpr; this.vw = this.canvas.clientWidth; this.vh = this.canvas.clientHeight;
    if (this.vw < 50) { requestAnimationFrame(() => this.running && this.resize()); return; }
    this.canvas.width = Math.round(this.vw * dpr); this.canvas.height = Math.round(this.vh * dpr);
    const top = 128, bottom = 150;
    this.cell = Math.floor(Math.min((this.vw - 12) / COLS, (this.vh - top - bottom) / ROWS));
    this.ox = Math.round((this.vw - this.cell * COLS) / 2);
    this.oy = Math.round(top + (this.vh - top - bottom - this.cell * ROWS) / 2);
    this.bg = null;
  }

  start(opts) {
    this.opts = opts;
    this.lv = TD_LEVELS[opts.level];
    this.gold = this.lv.gold; this.lives = 20; this.wave = 0; this.speed = 1;
    this.towers = []; this.enemies = []; this.shots = []; this.fxs = []; this.spawnQ = [];
    this.sel = null; this.waveRunning = false; this.over = false; this.t = 0; this.paused = false;
    // cases de route
    this.road = new Set();
    this.routes = this.lv.paths.map((p) => {
      const pts = p.map(([x, y]) => ({ x: x + 0.5, y: y + 0.5 }));
      for (let k = 1; k < p.length; k++) {
        const [ax, ay] = p[k - 1], [bx, by] = p[k];
        const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
        for (let s = 0; s <= n; s++) this.road.add(`${ax + Math.sign(bx - ax) * s},${ay + Math.sign(by - ay) * s}`);
      }
      return pts;
    });
    const end = this.lv.paths[0][this.lv.paths[0].length - 1];
    this.castle = { x: end[0] + 0.5, y: end[1] + 0.5 };
    // décor (arbres, rochers) sur quelques cases libres
    let seed = opts.level * 31 + 7; const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    this.decor = new Map();
    const TH0 = THEMES[this.lv.theme] || THEMES.prairie;
    for (let k = 0; k < (TH0.decorN || 9); k++) {
      const x = Math.floor(r() * COLS), y = Math.floor(r() * (ROWS - 1));
      if (!this.road.has(`${x},${y}`) && !this._nearCastle(x, y)) this.decor.set(`${x},${y}`, r() < 0.65 ? 'tree' : 'rock');
    }
    window.addEventListener('resize', this._onResize);
    this.wx = null;
    (TH0.real ? Promise.all([loadTex(), loadReal(this.lv.theme)]) : loadTex()).then(() => { this.bg = null; this._baseCache = null; });
    this.resize();
    this._hud(); this._ui();
    if (!this.running) { this.running = true; this.last = performance.now(); requestAnimationFrame(this._loop); }
    // nouvelle arme au début d'un monde
    const W = TD_WORLDS[this.lv.world || 0];
    if (W?.weapon && TD_LEVELS.findIndex((l) => l.world === this.lv.world) === opts.level) setTimeout(() => this.running && this.hud.toast(`🆕 Nouvelle arme : ${TOWERS[W.weapon].name} !`, 2600), 600);
  }
  stop() { this.running = false; window.removeEventListener('resize', this._onResize); this.hud.controls(null); }
  setPaused(p) { this.paused = p; if (!p) this.last = performance.now(); }

  _nearCastle(x, y) { return Math.abs(x + 0.5 - this.castle.x) < 1 && Math.abs(y + 0.5 - this.castle.y) < 1; }
  _free(x, y) { return x >= 0 && y >= 0 && x < COLS && y < ROWS && !this.road.has(`${x},${y}`) && !this.decor.has(`${x},${y}`) && !this._nearCastle(x, y) && !this.towers.some((t) => t.x === x && t.y === y); }

  _hud() {
    this.hud.setScore(`<div class="sp on"><b>💰 Or</b><div class="balls"><span class="pts">${this.gold}</span></div></div>
      <div class="sp"><b>❤️ Château</b><div class="balls"><span class="pts ${this.lives <= 5 ? 'neg' : ''}">${this.lives}</span></div></div>
      <div class="sp"><b>🌊 Vague</b><div class="balls"><span class="pts">${this.wave} / ${this.lv.waves}</span></div></div>`);
    this.hud.setChip(this.lv.name);
  }

  // ---------- Panneau du bas : construire / améliorer / lancer la vague ----------
  _ui() {
    if (this.over) { this.hud.controls(null); return; }
    let html;
    if (this.sel?.kind === 'build') {
      html = `<div class="td-panel"><div class="td-title">Construire une tour</div><div class="td-build">${this._avail().map(([k, T]) =>
        `<button class="td-t" data-b="${k}" ${this.gold < T.cost ? 'disabled' : ''}>${(T.world || 0) === (this.lv.world || 0) && T.world ? '<i class="td-new">NEW</i>' : ''}<canvas data-icon="${k}" width="88" height="88"></canvas><b>${T.name}</b><span>💰 ${T.cost}</span></button>`).join('')}</div>
        <div class="td-desc">${this._avail().map(([, T]) => T).map((T) => `<span><b>${T.name}</b> : ${T.desc}</span>`).join('')}</div>
        <button class="td-close" data-a="close">Annuler</button></div>`;
    } else if (this.sel?.kind === 'tower') {
      const tw = this.sel.t, T = TOWERS[tw.type], max = tw.lvl >= 3, upCost = max ? 0 : T.up[tw.lvl - 1], D = T.dmg || T.dps;
      html = `<div class="td-panel"><div class="td-title">${T.name} · niveau ${tw.lvl}</div>
        <div class="td-stats">⚔️ ${D[tw.lvl - 1]} ${T.dps ? 'dégâts/s' : 'dégâts'} · 🎯 portée ${T.range[tw.lvl - 1]} ${max ? '' : `→ <b>${D[tw.lvl]} · ${T.range[tw.lvl]}</b>`}</div>
        <div class="setup-btns"><button class="sbtn ready" data-a="up" ${max || this.gold < upCost ? 'disabled' : ''}><span>⬆️</span>${max ? 'Niveau max' : `Améliorer 💰${upCost}`}</button>
        <button class="sbtn sell" data-a="sell"><span>💲</span>Vendre +${Math.round(tw.spent * 0.7)}</button></div>
        <button class="td-close" data-a="close">Fermer</button></div>`;
    } else {
      html = `<div class="setup-ctl"><div class="setup-tip">${this.waveRunning ? 'Vague en cours… touche une case pour construire' : 'Touche une case d\'herbe pour construire une tour'}</div>
        <div class="setup-btns"><button class="sbtn shuffle" data-a="speed"><span>⏩</span>Vitesse ×${this.speed}</button>
        <button class="sbtn ready" data-a="wave" ${this.waveRunning ? 'disabled' : ''}><span>⚔️</span>${this.wave === 0 ? 'Lancer la 1re vague' : 'Vague suivante'}</button></div></div>`;
    }
    const el = this.hud.controls(html);
    el.querySelectorAll('canvas[data-icon]').forEach((c) => { const g = c.getContext('2d'); g.translate(44, 50); this._drawTower(g, { type: c.dataset.icon, lvl: 1, angle: -Math.PI / 4 }, 64); });
    el.onclick = (e) => {
      const b = e.target.closest('[data-b],[data-a]'); if (!b || b.disabled) return;
      fx.tap();
      if (b.dataset.b) return this._build(b.dataset.b);
      const a = b.dataset.a;
      if (a === 'close') { this.sel = null; this._ui(); }
      else if (a === 'wave') this._startWave();
      else if (a === 'speed') { this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 3 : 1; this._ui(); }
      else if (a === 'up') this._upgrade();
      else if (a === 'sell') this._sell();
    };
  }

  _avail() { return Object.entries(TOWERS).filter(([, T]) => (T.world || 0) <= (this.lv.world || 0)); }

  _build(type) {
    const T = TOWERS[type], { x, y } = this.sel;
    if (this.gold < T.cost || !this._free(x, y)) return;
    this.gold -= T.cost;
    this.towers.push({ type, x, y, lvl: 1, cd: 0, angle: -Math.PI / 2, spent: T.cost, born: this.t });
    fx.thud(0.6); this._puff(x + 0.5, y + 0.5, '#d9c9a0', 12);
    this.sel = null; this._hud(); this._ui();
  }
  _upgrade() {
    const tw = this.sel.t, T = TOWERS[tw.type]; if (tw.lvl >= 3) return;
    const c = T.up[tw.lvl - 1]; if (this.gold < c) return;
    this.gold -= c; tw.spent += c; tw.lvl++;
    fx.star(tw.lvl); this._puff(tw.x + 0.5, tw.y + 0.5, '#ffd34d', 16);
    this._hud(); this._ui();
  }
  _sell() {
    const tw = this.sel.t;
    this.gold += Math.round(tw.spent * 0.7);
    this.towers = this.towers.filter((t) => t !== tw);
    fx.ballClick(0.8); this.sel = null; this._hud(); this._ui();
  }

  _startWave() {
    if (this.waveRunning || this.wave >= this.lv.waves) return;
    this.wave++; this.waveRunning = true;
    const list = waveList(this.wave, this.lv);
    this.spawnQ = list.map((type, i) => ({ type, at: this.t + i * (FAST.has(type) ? 0.55 : 0.85), route: i % this.routes.length }));
    this.hud.toast(this.wave === this.lv.waves ? '⚠️ Dernière vague : le boss arrive !' : `Vague ${this.wave}`, 1200);
    fx.whoosh(0.4);
    this._hud(); this._ui();
  }

  // ---------- Entrées ----------
  _tap(e) {
    if (!this.running || this.paused || this.over) return;
    const r = this.canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left - this.ox) / this.cell), y = Math.floor((e.clientY - r.top - this.oy) / this.cell);
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) { this.sel = null; this._ui(); return; }
    const tw = this.towers.find((t) => t.x === x && t.y === y);
    if (tw) { this.sel = { kind: 'tower', t: tw, x, y }; fx.tick(); }
    else if (this._free(x, y)) { this.sel = { kind: 'build', x, y }; fx.tick(); }
    else { this.sel = null; }
    this._ui();
  }

  // ---------- Simulation ----------
  _loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    if (!this.paused && !this.over) for (let k = 0; k < this.speed; k++) this._tick(dt);
    this._render();
    requestAnimationFrame(this._loop);
  }

  _spawn(s) {
    const E = ENEMIES[s.type], L = this.opts.level, mult = 1 + 0.17 * (this.wave - 1) + 0.25 * Math.min(L, 5) + (L < 10 ? 0.12 * Math.max(0, L - 5) : -0.35 + 0.05 * (L - 10));
    const route = this.routes[s.route];
    this.enemies.push({ type: s.type, route, seg: 0, x: route[0].x, y: route[0].y, hp: E.hp * mult, max: E.hp * mult, mult, poisonT: 0, poison: 0, slowT: 0, slow: 0, wob: Math.random() * 6, dist: 0 });
  }

  _tick(dt) {
    this.t += dt;
    while (this.spawnQ.length && this.spawnQ[0].at <= this.t) this._spawn(this.spawnQ.shift());
    // déplacement des ennemis
    for (const e of this.enemies) {
      const E = ENEMIES[e.type];
      if (e.slowT > 0) e.slowT -= dt; else e.slow = 0;
      if (e.poisonT > 0) { e.poisonT -= dt; this._damage(e, e.poison * dt, true); }
      else if (E.regen && e.hp < e.max) e.hp = Math.min(e.max, e.hp + E.regen * e.mult * dt);
      let move = E.speed * (1 - e.slow) * dt;
      while (move > 0 && e.seg < e.route.length - 1) {
        const b = e.route[e.seg + 1], dx = b.x - e.x, dy = b.y - e.y, d = Math.hypot(dx, dy);
        if (d <= move) { e.x = b.x; e.y = b.y; e.seg++; move -= d; e.dist += d; }
        else { e.x += (dx / d) * move; e.y += (dy / d) * move; e.dist += move; move = 0; }
        e.dir = Math.atan2(dy, dx);
      }
      if (e.seg >= e.route.length - 1) {
        // le chemin secondaire rejoint le principal : on continue sur la route principale
        const main = this.routes[0];
        if (e.route !== main) { const j = main.findIndex((p) => Math.abs(p.x - e.x) < 0.01 && Math.abs(p.y - e.y) < 0.01); if (j >= 0) { e.route = main; e.seg = j; continue; } }
        e.done = true; this.lives -= e.type === 'boss' ? 5 : E.lives || 1;
        if (E.steal && this.gold > 0) { const st = Math.min(this.gold, E.steal); this.gold -= st; this.fxs.push({ kind: 'coin', x: e.x, y: e.y, t: 0, life: 0.9, v: -st }); }
        fx.thud(0.9); this._puff(e.x, e.y, '#ff6b6b', 10); this.shake = 0.3;
        this._hud();
      }
    }
    this.enemies = this.enemies.filter((e) => !e.done && e.hp > 0);
    if (this.lives <= 0) return this._end(false);
    // tirs des tours
    for (const tw of this.towers) {
      const T = TOWERS[tw.type], L = tw.lvl - 1;
      tw.cd -= dt;
      const cx = tw.x + 0.5, cy = tw.y + 0.5, range = T.range[L];
      // cible : l'ennemi le plus avancé à portée
      let tgt = null;
      for (const e of this.enemies) {
        if (T.ground && ENEMIES[e.type].fly) continue;
        const d = Math.hypot(e.x - cx, e.y - cy);
        if (d <= range && !(T.minRange && d < T.minRange) && (!tgt || e.dist > tgt.dist)) tgt = e;
      }
      if (!tgt) { tw.beam = null; continue; }
      const want = Math.atan2(tgt.y - cy, tgt.x - cx);
      let da = want - tw.angle; da = Math.atan2(Math.sin(da), Math.cos(da)); tw.angle += da * Math.min(1, dt * 12);
      if (T.beam) {
        // rayon continu : chauffe sur la même cible (jusqu'à ×3)
        if (tw.beam !== tgt) { tw.beam = tgt; tw.heat = 0; }
        tw.heat = Math.min(2, tw.heat + dt * 0.8);
        this._damage(tgt, T.dps[L] * (1 + tw.heat) * dt * Math.max(0.3, 1 - ENEMIES[tgt.type].armor / 20), true);
        continue;
      }
      if (tw.cd > 0) continue;
      tw.cd = 1 / T.rate[L];
      tw.recoil = 1;
      if (tw.type === 'eclair') this._lightning(tw, tgt, T, L);
      else if (T.pierce) { const a = Math.atan2(tgt.y - cy, tgt.x - cx); this.shots.push({ type: tw.type, x: cx, y: cy, vx: Math.cos(a), vy: Math.sin(a), a, sp: 13, left: range + 0.6, dmg: T.dmg[L], L, hits: new Set() }); fx.tick(); }
      else if (tw.type === 'mortier') {
        const E = ENEMIES[tgt.type], dur = 1.1, v = E.speed * (1 - tgt.slow) * dur * 0.8, dd = tgt.dir ?? 0;
        this.shots.push({ type: 'mortier', x: cx, y: cy, sx: cx, sy: cy, tx: tgt.x + Math.cos(dd) * v, ty: tgt.y + Math.sin(dd) * v, t: 0, dur, dmg: T.dmg[L], L }); fx.thud(0.5);
      }
      else this.shots.push({ type: tw.type, x: cx, y: cy, tgt, sp: tw.type === 'canon' ? 6 : 11, dmg: T.dmg[L], L, sx: cx, sy: cy });
      if (tw.type === 'archer') fx.tick(); else if (tw.type === 'canon') fx.thud(0.35);
    }
    // projectiles
    for (const s of this.shots) {
      if (s.hits) {
        const st = s.sp * dt; s.x += s.vx * st; s.y += s.vy * st; s.left -= st;
        for (const e of this.enemies) if (!s.hits.has(e) && Math.hypot(e.x - s.x, e.y - s.y) < 0.42) { s.hits.add(e); this._damage(e, s.dmg); }
        if (s.left <= 0) s.hit = true;
        continue;
      }
      if (s.type === 'mortier') {
        s.t += dt; const k = Math.min(1, s.t / s.dur); s.x = s.sx + (s.tx - s.sx) * k; s.y = s.sy + (s.ty - s.sy) * k; s.h = Math.sin(Math.PI * k);
        if (k >= 1) { s.hit = true; this._impact(s, s.tx, s.ty); }
        continue;
      }
      const tx = s.tgt.x, ty = s.tgt.y, d = Math.hypot(tx - s.x, ty - s.y), step = s.sp * dt;
      if (d <= step || s.tgt.hp <= 0) { s.hit = true; this._impact(s, tx, ty); }
      else { s.x += ((tx - s.x) / d) * step; s.y += ((ty - s.y) / d) * step; s.a = Math.atan2(ty - s.y, tx - s.x); }
    }
    this.shots = this.shots.filter((s) => !s.hit);
    for (const f of this.fxs) f.t += dt;
    this.fxs = this.fxs.filter((f) => f.t < f.life);
    if (this.shake > 0) this.shake -= dt;
    // fin de vague
    if (this.waveRunning && !this.spawnQ.length && !this.enemies.length) {
      this.waveRunning = false;
      const bonus = 15 + this.wave * 3; this.gold += bonus;
      if (this.wave >= this.lv.waves) return this._end(true);
      this.hud.toast(`Vague ${this.wave} repoussée ! +${bonus} or`, 1400); fx.star(1);
      this._hud(); this._ui();
    }
  }

  _damage(e, dmg, pure) {
    const E = ENEMIES[e.type];
    const real = pure ? dmg : Math.max(1, dmg - E.armor);
    e.hp -= real; if (!pure) e.hitT = 0.12;
    if (e.hp <= 0 && !e.dead) {
      e.dead = true; this.gold += E.reward;
      this._puff(e.x, e.y, E.color, e.type === 'boss' ? 40 : 10);
      this.fxs.push({ kind: 'coin', x: e.x, y: e.y, t: 0, life: 0.8, v: E.reward });
      if (e.type === 'boss') fx.slam(); else fx.ballClick(0.5);
      this._hud();
      if (this.sel) this._ui();
    }
  }

  _impact(s, x, y) {
    const T = TOWERS[s.type];
    if (T.splash) {
      const R = T.splash[s.L];
      for (const e of this.enemies) if (!ENEMIES[e.type].fly && Math.hypot(e.x - x, e.y - y) <= R) this._damage(e, s.dmg);
      this.fxs.push({ kind: 'boom', x, y, t: 0, life: 0.45, r: R });
      if (s.type === 'mortier') { fx.thud(0.7); this.shake = Math.max(this.shake || 0, 0.08); }
    } else if (T.cloud) {
      for (const e of this.enemies) if (Math.hypot(e.x - x, e.y - y) <= T.cloud) { this._damage(e, s.dmg); e.poison = Math.max(e.poison, T.dot[s.L]); e.poisonT = 3; }
      this.fxs.push({ kind: 'cloud', x, y, t: 0, life: 0.9, r: T.cloud });
    } else {
      this._damage(s.tgt, s.dmg);
      if (s.type === 'givre') { s.tgt.slow = Math.max(s.tgt.slow, T.slow[s.L]); s.tgt.slowT = 1.6; this.fxs.push({ kind: 'frost', x, y, t: 0, life: 0.35 }); }
    }
  }

  _lightning(tw, first, T, L) {
    const hits = [first]; let cur = first;
    for (let k = 1; k < T.chain[L]; k++) {
      let nxt = null, best = 1.8;
      for (const e of this.enemies) { if (hits.includes(e)) continue; const d = Math.hypot(e.x - cur.x, e.y - cur.y); if (d < best) { best = d; nxt = e; } }
      if (!nxt) break; hits.push(nxt); cur = nxt;
    }
    const pts = [{ x: tw.x + 0.5, y: tw.y + 0.3 }, ...hits.map((e) => ({ x: e.x, y: e.y }))];
    hits.forEach((e, k) => this._damage(e, T.dmg[L] * (k ? 0.7 : 1)));
    this.fxs.push({ kind: 'bolt', pts, t: 0, life: 0.25 });
    fx.metal(0.4);
  }

  _puff(x, y, color, n) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, v = 0.6 + Math.random() * 1.6;
      this.fxs.push({ kind: 'p', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, color, t: 0, life: 0.4 + Math.random() * 0.3 });
    }
  }

  _end(won) {
    this.over = true; this.hud.controls(null);
    const stars = won ? (this.lives >= 18 ? 3 : this.lives >= 10 ? 2 : 1) : 0;
    won ? fx.win() : fx.lose();
    setTimeout(() => this.running && this.hud.end({ won, stars, title: won ? (stars === 3 ? 'Royaume intact !' : 'Victoire !') : 'Le château est tombé…',
      text: won ? `Les ${this.lv.waves} vagues sont repoussées, il reste ${this.lives} vie${this.lives > 1 ? 's' : ''} au château.` : `Tu as tenu ${this.wave - 1} vague${this.wave > 2 ? 's' : ''} sur ${this.lv.waves}. Construis plus de tours et améliore-les !` }), 1200);
  }

  // ---------- Rendu ----------
  _bgCanvas() {
    const cs = this.cell, d = this.dpr, W = cs * COLS, H = cs * ROWS;
    const c = document.createElement('canvas'); c.width = Math.round((W + 20) * d); c.height = Math.round((H + 20) * d);
    const g = c.getContext('2d'); g.scale(d, d); g.translate(10, 10);
    let seed = 99; const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const pat = (ctx, k, size) => { const im = TEX[k]; if (!im) return null; const p = ctx.createPattern(im, 'repeat'); p.setTransform(new DOMMatrix().scale(size / im.width)); return p; };
    const strokeRoutes = (ctx) => { for (const route of this.routes) { ctx.beginPath(); route.forEach((p, k) => (k ? ctx.lineTo(p.x * cs, p.y * cs) : ctx.moveTo(p.x * cs, p.y * cs))); ctx.stroke(); } };
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.roundRect(-6, -4, W + 12, H + 12, 14); g.fill();
    g.save(); g.beginPath(); g.roundRect(-4, -4, W + 8, H + 8, 12); g.clip();
    // herbe (photo) + variations de teinte
    const TH = THEMES[this.lv.theme] || THEMES.prairie;
    const RT = TH.real && RTEX[this.lv.theme]?.ground ? RTEX[this.lv.theme] : null, RD = REAL[this.lv.theme];
    const realPat = (ctx, im, size, rot = 0) => { const p = ctx.createPattern(im, 'repeat'); p.setTransform(new DOMMatrix().rotate(rot).scale(size / im.width)); return p; };
    // dessine un sprite scanné avec son ombre portée douce (soleil en haut à gauche)
    const sprite = (name, cx, cy, size, rot = 0, sh = 0.16) => {
      const im = RT?.s[name]; if (!im) return;
      const k = size / Math.max(im.width, im.height), w = im.width * k, h = im.height * k;
      g.save(); g.translate(cx + size * sh * 0.8, cy + size * sh); g.rotate(rot); g.globalAlpha = 0.55; g.filter = `blur(${Math.max(1.5, size * 0.05)}px)`;
      g.drawImage(silhouette(im), -w / 2, -h / 2, w, h); g.restore();
      g.save(); g.translate(cx, cy); g.rotate(rot); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
    };
    const onRoad = (x, y) => this.road.has(`${Math.floor(x / cs)},${Math.floor(y / cs)}`);
    if (RT) {
      // sol photo + une 2e couche tournée et agrandie pour casser la répétition des tuiles
      g.fillStyle = realPat(g, RT.ground, cs * RD.tile); g.fillRect(-4, -4, W + 8, H + 8);
      g.save(); g.globalAlpha = 0.38; g.fillStyle = realPat(g, RT.ground, cs * RD.tile * 1.7, 90); g.fillRect(-4, -4, W + 8, H + 8); g.restore();
      // grandes variations de terrain (zones plus sombres / plus claires)
      for (let k = 0; k < 14; k++) {
        const x = r() * W, y = r() * H, rr = cs * (1.5 + r() * 2.5), dark = r() < 0.6;
        const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, dark ? 'rgba(0,0,0,0.22)' : 'rgba(255,250,235,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
      // végétation et cailloux épars (décor seulement, ne bloque rien)
      for (let k = 0; k < 26; k++) {
        const x = r() * W, y = r() * H, n = RD.plant[Math.floor(r() * RD.plant.length)];
        if (!onRoad(x, y)) sprite(n, x, y, cs * (n.includes('plant') ? 0.38 + r() * 0.3 : 0.16 + r() * 0.18), r() * 6.28, 0.1);
      }
    }
    if (RT) { /* sol réaliste déjà posé */ } else {
    g.fillStyle = (TH.ground === 'cobble' ? pat(g, 'cobble', cs * 2.2) : pat(g, 'grass', cs * 3.2)) || '#5f9a3c'; g.fillRect(-4, -4, W + 8, H + 8);
    if (TH.ground !== 'cobble') { g.fillStyle = 'rgba(70,120,30,0.18)'; g.fillRect(-4, -4, W + 8, H + 8); }
    if (TH.overlay) { g.save(); g.globalCompositeOperation = TH.overlay[0]; g.fillStyle = TH.overlay[1]; g.fillRect(-4, -4, W + 8, H + 8); g.restore(); }
    if (TH.light) { g.fillStyle = TH.light; g.fillRect(-4, -4, W + 8, H + 8); }
    for (let k = 0; k < 16; k++) {
      const x = r() * W, y = r() * H, rr = cs * (1.2 + r() * 2.2), dark = r() < 0.55;
      const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, dark ? 'rgba(20,45,10,0.28)' : 'rgba(190,210,110,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    }
    if (TH.flowers && !RT) for (let k = 0; k < 22; k++) {
      const x = r() * W, y = r() * H; g.fillStyle = TH.flowers[k % TH.flowers.length];
      if (TH.glow) { g.save(); g.shadowColor = g.fillStyle; g.shadowBlur = 8; }
      for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x + (r() - 0.5) * 8, y + (r() - 0.5) * 8, 1.3, 0, Math.PI * 2); g.fill(); }
      if (TH.glow) g.restore();
    }
    // flaques du marais
    if (TH.puddles && RT) for (let k = 0; k < 7; k++) {
      // eau stagnante : vase sombre, rides (vraie carte de normales d'eau), reflet du ciel, berge boueuse
      const x = r() * W, y = r() * H, rx = cs * (0.55 + r() * 0.7), ry = rx * (0.5 + r() * 0.3), a = r() * 3;
      if (onRoad(x, y)) continue;
      g.save(); g.filter = `blur(${cs * 0.08}px)`; g.fillStyle = 'rgba(40,30,15,0.7)'; g.beginPath(); g.ellipse(x, y, rx * 1.15, ry * 1.2, a, 0, Math.PI * 2); g.fill(); g.restore();
      g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); g.clip();
      const gr = g.createLinearGradient(x - rx, y - ry, x + rx, y + ry); gr.addColorStop(0, '#5d6f6a'); gr.addColorStop(0.45, '#26352d'); gr.addColorStop(1, '#141c16');
      g.fillStyle = gr; g.fillRect(x - rx, y - ry * 2, rx * 2, ry * 4);
      if (RT.water) { g.globalAlpha = 0.22; g.globalCompositeOperation = 'overlay'; g.fillStyle = realPat(g, RT.water, cs * 2.2); g.fillRect(x - rx, y - ry * 2, rx * 2, ry * 4); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      g.fillStyle = 'rgba(70,90,40,0.55)'; for (let j = 0; j < 10; j++) { g.beginPath(); g.arc(x + (r() - 0.5) * rx * 1.6, y + (r() - 0.5) * ry * 1.6, 1 + r() * 2.2, 0, Math.PI * 2); g.fill(); }
      g.restore();
      g.strokeStyle = 'rgba(220,235,230,0.25)'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, rx * 0.97, ry * 0.95, a, 3.6, 5.2); g.stroke();
    }
    if (TH.puddles && !RT) for (let k = 0; k < 7; k++) {
      const x = r() * W, y = r() * H, rx = cs * (0.5 + r() * 0.7), ry = rx * (0.5 + r() * 0.3);
      const gr = g.createRadialGradient(x - rx * 0.3, y - ry * 0.3, 1, x, y, rx); gr.addColorStop(0, '#5f7f74'); gr.addColorStop(0.7, '#2c4a42'); gr.addColorStop(1, 'rgba(30,45,30,0.9)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, r() * 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(220,240,230,0.25)'; g.beginPath(); g.ellipse(x - rx * 0.3, y - ry * 0.35, rx * 0.35, ry * 0.15, -0.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5a8a3a'; for (let j = 0; j < 3; j++) { g.beginPath(); g.ellipse(x + (r() - 0.5) * rx, y + (r() - 0.5) * ry, 3, 2.2, r() * 3, 0, Math.PI * 2); g.fill(); }
    }
    // lagons turquoise de la côte
    if (TH.lagoons) for (let k = 0; k < 5; k++) {
      const x = r() * W, y = r() * H, rx = cs * (0.7 + r() * 0.9), ry = rx * (0.55 + r() * 0.3), a = r() * 3;
      g.fillStyle = 'rgba(250,240,210,0.7)'; g.beginPath(); g.ellipse(x, y, rx * 1.15, ry * 1.2, a, 0, Math.PI * 2); g.fill();
      const gr = g.createRadialGradient(x, y, 1, x, y, rx); gr.addColorStop(0, '#1d8fb0'); gr.addColorStop(0.7, '#3fc1c9'); gr.addColorStop(1, '#8fe3d8');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, rx * 0.92, ry * 0.9, a, 0.4, 2.2); g.stroke();
    }
    // champignons de la forêt
    if (TH.mushrooms && !RT) for (let k = 0; k < 18; k++) {
      const x = r() * W, y = r() * H, rr = 2 + r() * 2.5;
      g.fillStyle = '#c0392b'; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x - rr * 0.3, y - rr * 0.3, rr * 0.25, 0, Math.PI * 2); g.arc(x + rr * 0.35, y + rr * 0.1, rr * 0.2, 0, Math.PI * 2); g.fill();
    }
    // coulées de lave en fusion (croûte sombre sur les bords)
    if (TH.lava && RT) { this.lavaPools = []; for (let k = 0; k < 4; k++) {
      const x = r() * W, y = r() * H, rx = cs * (0.45 + r() * 0.5), ry = rx * (0.55 + r() * 0.35), a = r() * 3;
      if (onRoad(x, y) || this.decor.has(`${Math.floor(x / cs)},${Math.floor(y / cs)}`)) continue;
      this.lavaPools.push({ x: x / cs, y: y / cs, r: rx / cs });
      const lobes = Array.from({ length: 5 }, () => [(r() - 0.5) * rx * 0.9, (r() - 0.5) * ry * 0.9, 0.45 + r() * 0.35]);
      const blob = (k) => { g.beginPath(); for (const [ox, oy, f] of lobes) { g.moveTo(x + ox + rx * f * k, y + oy); g.ellipse(x + ox, y + oy, rx * f * k, ry * f * k, a, 0, Math.PI * 2); } };
      g.save(); g.shadowColor = '#ff5a00'; g.shadowBlur = cs * 0.5; g.fillStyle = '#1e0a04'; blob(1.25); g.fill(); g.restore();
      const gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, '#fff1a0'); gr.addColorStop(0.3, '#ffae1a'); gr.addColorStop(0.75, '#e0400a'); gr.addColorStop(1, '#6a1604');
      g.fillStyle = gr; blob(1); g.fill();
      g.save(); blob(1); g.clip(); g.fillStyle = 'rgba(35,12,6,0.8)'; for (let j = 0; j < 14; j++) { const aa = r() * 6.28, rr = 0.3 + r() * 0.9; g.beginPath(); g.ellipse(x + Math.cos(aa) * rx * rr, y + Math.sin(aa) * ry * rr, rx * (0.06 + r() * 0.12), ry * (0.05 + r() * 0.1), r() * 3, 0, Math.PI * 2); g.fill(); } g.restore();
    } }
    // fissures de lave
    if (TH.lava && !RT) for (let k = 0; k < 14; k++) {
      let x = r() * W, y = r() * H; g.save(); g.shadowColor = '#ff6a00'; g.shadowBlur = 10; g.strokeStyle = k % 3 ? '#ff7a1a' : '#ffcf4a'; g.lineWidth = 1.4 + r() * 1.6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (r() - 0.5) * cs * 0.9; y += (r() - 0.5) * cs * 0.9; g.lineTo(x, y); } g.stroke(); g.restore();
    }
    // chemin : ombre des bords, puis terre caillouteuse (photo) découpée sur le tracé
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (RT) { g.save(); g.filter = `blur(${cs * 0.12}px)`; g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = cs * 0.95; strokeRoutes(g); g.restore(); }
    else { g.save(); g.shadowColor = 'rgba(20,12,4,0.7)'; g.shadowBlur = cs * 0.35; g.strokeStyle = 'rgba(60,42,22,0.85)'; g.lineWidth = cs * 0.9; strokeRoutes(g); g.restore(); }
    const m = document.createElement('canvas'); m.width = c.width; m.height = c.height;
    const mg = m.getContext('2d'); mg.scale(d, d); mg.translate(10, 10); mg.lineCap = 'round'; mg.lineJoin = 'round';
    if (RT) mg.filter = `blur(${Math.max(1, cs * 0.07)}px)`;
    mg.strokeStyle = '#000'; mg.lineWidth = cs * (RT ? 0.86 : 0.8); strokeRoutes(mg); mg.filter = 'none';
    mg.globalCompositeOperation = 'source-in';
    if (RT) {
      mg.fillStyle = realPat(mg, RT.path, cs * RD.ptile); mg.fillRect(-10, -10, W + 20, H + 20);
      if (RD.ptint) { mg.globalCompositeOperation = 'source-atop'; mg.fillStyle = RD.ptint; mg.fillRect(-10, -10, W + 20, H + 20); }
    }
    else {
    mg.fillStyle = pat(mg, 'path', cs * 2.6) || '#c9a46a'; mg.fillRect(-10, -10, W + 20, H + 20);
    mg.fillStyle = TH.path || 'rgba(225,190,140,0.38)'; mg.fillRect(-10, -10, W + 20, H + 20);
    }
    mg.globalCompositeOperation = 'source-over';
    if (!RT) {
    mg.strokeStyle = 'rgba(255,240,210,0.10)'; mg.lineWidth = cs * 0.4; strokeRoutes(mg);
    mg.strokeStyle = 'rgba(70,50,25,0.22)'; mg.lineWidth = cs * 0.05;
    mg.setLineDash([cs * 0.4, cs * 0.25]);
    for (const off of [-0.18, 0.18]) { mg.save(); mg.translate(off * cs, off * cs * 0.3); strokeRoutes(mg); mg.restore(); }
    mg.setLineDash([]);
    }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(m, 0, 0); g.restore();
    // rails de wagonnets dans la mine
    if (TH.rails) {
      // traverses en bois puis deux rails d'acier (découpés dans un trait large)
      g.save(); g.strokeStyle = '#4a3020'; g.setLineDash([cs * 0.08, cs * 0.17]); g.lineWidth = cs * 0.52; strokeRoutes(g); g.setLineDash([]); g.restore();
      const rc = document.createElement('canvas'); rc.width = c.width; rc.height = c.height;
      const rg = rc.getContext('2d'); rg.scale(d, d); rg.translate(10, 10); rg.lineCap = 'round'; rg.lineJoin = 'round';
      rg.strokeStyle = '#b8c0c8'; rg.lineWidth = cs * 0.4; strokeRoutes(rg);
      rg.globalCompositeOperation = 'destination-out'; rg.lineWidth = cs * 0.31; strokeRoutes(rg);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 2 * d; g.drawImage(rc, 0, 0); g.restore();
    }
    // touffes d'herbe au bord du chemin
    if (TH.tufts && !RT) for (let k = 0; k < 340; k++) {
      const route = this.routes[k % this.routes.length], i = Math.floor(r() * (route.length - 1)), a = route[i], b = route[i + 1], t = r();
      const side = r() < 0.5 ? -1 : 1, nx = -(b.y - a.y), ny = b.x - a.x, nl = Math.hypot(nx, ny) || 1;
      const x = (a.x + (b.x - a.x) * t) * cs + (nx / nl) * side * cs * (0.38 + r() * 0.1), y = (a.y + (b.y - a.y) * t) * cs + (ny / nl) * side * cs * (0.38 + r() * 0.1);
      g.strokeStyle = r() < 0.5 ? TH.tufts[0] : TH.tufts[1]; g.lineWidth = 1.2;
      for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 5, y - 3 - r() * 4); g.stroke(); }
    }
    // décor : arbres vus du dessus et rochers
    for (const [k, kind] of this.decor) {
      const [x, y] = k.split(',').map(Number), cx = (x + 0.5) * cs, cy = (y + 0.5) * cs;
      if (RT) {
        const list = kind === 'tree' ? RD.tree : RD.rock, n = list[Math.floor(r() * list.length)];
        const big = kind === 'tree' && !n.includes('rock') && !n.includes('log');
        if (!big && kind === 'tree' && n.includes('rock')) { sprite(n, cx, cy, cs * (1.0 + r() * 0.2), (r() - 0.5) * 0.8); continue; }
        sprite(n, cx + (r() - 0.5) * cs * 0.15, cy + (r() - 0.5) * cs * 0.15, cs * (big ? 1.25 + r() * 0.3 : n.includes('log') ? 1.05 : 0.92 + r() * 0.15), big ? 0 : (r() - 0.5) * (n.includes('log') ? 3 : 0.6), big ? 0.22 : 0.14);
      } else if (kind === 'tree' && TH.tree !== 'leafy' && TH.tree !== 'willow') {
        this._themedTree(g, TH.tree, cx, cy, cs, r);
      } else if (kind === 'tree') {
        g.save(); g.filter = `blur(${Math.max(2, cs * 0.08)}px)`; g.fillStyle = 'rgba(0,0,0,0.42)';
        g.beginPath(); g.ellipse(cx + cs * 0.2, cy + cs * 0.24, cs * 0.44, cs * 0.36, 0.3, 0, Math.PI * 2); g.fill(); g.restore();
        const blobs = [[0, 0, 0.42], [-0.2, -0.12, 0.26], [0.18, -0.16, 0.24], [0.2, 0.14, 0.26], [-0.18, 0.18, 0.24], [0, -0.26, 0.2], [0.02, 0.04, 0.28]];
        for (const [ox, oy, rr] of blobs) {
          const bx = cx + ox * cs, by = cy + oy * cs, R = rr * cs;
          const gr = g.createRadialGradient(bx - R * 0.4, by - R * 0.45, R * 0.1, bx, by, R);
          const L = TH.leaf || THEMES.prairie.leaf; gr.addColorStop(0, L[0]); gr.addColorStop(0.55, L[1]); gr.addColorStop(1, L[2]);
          g.fillStyle = gr; g.beginPath(); g.arc(bx, by, R, 0, Math.PI * 2); g.fill();
        }
        for (let j = 0; j < 40; j++) { const a = r() * Math.PI * 2, rr = r() * cs * 0.4; g.fillStyle = r() < 0.6 ? 'rgba(20,50,15,0.35)' : 'rgba(190,230,120,0.3)'; g.beginPath(); g.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1 + r() * 1.5, 0, Math.PI * 2); g.fill(); }
      } else {
        const pts = []; for (let j = 0; j < 9; j++) { const a = (j / 9) * Math.PI * 2, rr = cs * (0.24 + r() * 0.1); pts.push([cx + Math.cos(a) * rr * 1.2, cy + Math.sin(a) * rr * 0.9]); }
        const poly = () => { g.beginPath(); pts.forEach(([px, py], j) => (j ? g.lineTo(px, py) : g.moveTo(px, py))); g.closePath(); };
        g.save(); g.filter = `blur(${Math.max(2, cs * 0.06)}px)`; g.translate(cs * 0.12, cs * 0.14); g.fillStyle = 'rgba(0,0,0,0.45)'; poly(); g.fill(); g.restore();
        poly(); g.fillStyle = pat(g, 'stone', cs * 1.5) || '#8a857a'; g.fill();
        const gr = g.createRadialGradient(cx - cs * 0.15, cy - cs * 0.15, 1, cx, cy, cs * 0.4); gr.addColorStop(0, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0.45)');
        g.fillStyle = gr; poly(); g.fill();
      }
    }
    // château en pierre
    const kx = this.castle.x * cs, ky = this.castle.y * cs, s = cs * 1.15;
    const stone = pat(g, 'stone', cs * 1.3) || '#9aa0a8';
    g.save(); g.filter = `blur(${Math.max(2, cs * 0.1)}px)`; g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(kx - s * 0.62 + cs * 0.15, ky - s * 0.3 + cs * 0.18, s * 1.3, s * 0.85); g.restore();
    const lit = (x, y, w, h) => { const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, 'rgba(255,240,210,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = gr; g.fillRect(x, y, w, h); };
    g.fillStyle = stone; g.fillRect(kx - s * 0.6, ky - s * 0.35, s * 1.2, s * 0.8); lit(kx - s * 0.6, ky - s * 0.35, s * 1.2, s * 0.8);
    for (let k = 0; k < 5; k++) { g.fillStyle = stone; g.fillRect(kx - s * 0.6 + k * s * 0.26, ky - s * 0.45, s * 0.14, s * 0.12); lit(kx - s * 0.6 + k * s * 0.26, ky - s * 0.45, s * 0.14, s * 0.12); }
    for (const ox of [-0.68, 0.43]) {
      const tx = kx + ox * s, tw = s * 0.25;
      g.fillStyle = stone; g.fillRect(tx, ky - s * 0.72, tw, s * 1.17); lit(tx, ky - s * 0.72, tw, s * 1.17);
      const rg = g.createLinearGradient(tx, 0, tx + tw, 0); rg.addColorStop(0, '#5a6b94'); rg.addColorStop(0.5, '#34405f'); rg.addColorStop(1, '#1c2438');
      g.fillStyle = rg; g.beginPath(); g.moveTo(tx - s * 0.04, ky - s * 0.72); g.lineTo(tx + tw / 2, ky - s * 1.08); g.lineTo(tx + tw + s * 0.04, ky - s * 0.72); g.closePath(); g.fill();
      g.fillStyle = '#1a1208'; g.fillRect(tx + tw * 0.38, ky - s * 0.5, tw * 0.24, s * 0.12);
    }
    g.fillStyle = pat(g, 'wood', cs * 0.8) || '#4a3020'; g.beginPath(); g.roundRect(kx - s * 0.15, ky + s * 0.05, s * 0.3, s * 0.4, [s * 0.15, s * 0.15, 0, 0]); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.roundRect(kx - s * 0.15, ky + s * 0.05, s * 0.3, s * 0.4, [s * 0.15, s * 0.15, 0, 0]); g.fill();
    g.fillStyle = '#5a4030'; g.fillRect(kx - 1, ky - s * 0.75, 2, s * 0.32);
    g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(kx + 1, ky - s * 0.75); g.lineTo(kx + s * 0.28, ky - s * 0.69); g.lineTo(kx + 1, ky - s * 0.62); g.fill();
    if (RT) { g.fillStyle = RD.grade; g.fillRect(-4, -4, W + 8, H + 8); }
    if (TH.mist) for (let k = 0; k < 8; k++) { const x = r() * W, y = r() * H, rr = cs * (1.5 + r() * 2); const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(200,190,255,0.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    // lumière chaude d'en haut à gauche et vignettage
    const sun = g.createLinearGradient(0, 0, W, H); sun.addColorStop(0, 'rgba(255,230,170,0.12)'); sun.addColorStop(1, 'rgba(0,0,30,0.12)');
    g.fillStyle = sun; g.fillRect(-4, -4, W + 8, H + 8);
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.35)');
    g.fillStyle = vg; g.fillRect(-4, -4, W + 8, H + 8);
    g.restore();
    return c;
  }

  // décor propre à chaque monde : cactus, sapin enneigé, rocher d'obsidienne
  _themedTree(g, kind, cx, cy, cs, r) {
    g.save(); g.filter = `blur(${Math.max(2, cs * 0.07)}px)`; g.fillStyle = 'rgba(0,0,0,0.4)';
    g.beginPath(); g.ellipse(cx + cs * 0.18, cy + cs * 0.22, cs * 0.36, cs * 0.3, 0.3, 0, Math.PI * 2); g.fill(); g.restore();
    if (kind === 'cactus') {
      const arm = (x, y, w, h) => { const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, '#7fbf5a'); gr.addColorStop(0.5, '#3f8a3a'); gr.addColorStop(1, '#1f4a22'); g.fillStyle = gr; g.beginPath(); g.roundRect(x, y, w, h, w / 2); g.fill(); };
      arm(cx - cs * 0.11, cy - cs * 0.38, cs * 0.22, cs * 0.76); arm(cx - cs * 0.36, cy - cs * 0.18, cs * 0.16, cs * 0.34); arm(cx + cs * 0.2, cy - cs * 0.3, cs * 0.16, cs * 0.3);
      g.fillStyle = '#3f8a3a'; g.fillRect(cx - cs * 0.3, cy + cs * 0.04, cs * 0.22, cs * 0.08); g.fillRect(cx + cs * 0.08, cy - cs * 0.06, cs * 0.18, cs * 0.08);
      g.fillStyle = 'rgba(255,240,200,0.7)'; for (let j = 0; j < 14; j++) g.fillRect(cx + (r() - 0.5) * cs * 0.6, cy + (r() - 0.5) * cs * 0.7, 1.2, 1.2);
      g.fillStyle = '#ff7fb0'; g.beginPath(); g.arc(cx, cy - cs * 0.38, cs * 0.06, 0, Math.PI * 2); g.fill();
    } else if (kind === 'pine') {
      for (const [k, rr] of [[0, 0.44], [1, 0.33], [2, 0.21]]) {
        const pts = 9, y0 = cy - k * cs * 0.06;
        g.fillStyle = ['#1f4a32', '#2a5e40', '#3a7450'][k]; g.beginPath();
        for (let j = 0; j < pts * 2; j++) { const a = (j / (pts * 2)) * Math.PI * 2, R = (j % 2 ? 0.62 : 1) * rr * cs; g.lineTo(cx + Math.cos(a) * R, y0 + Math.sin(a) * R); }
        g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.85)'; for (let j = 0; j < 6; j++) { const a = r() * Math.PI * 2, R = r() * rr * cs * 0.8; g.beginPath(); g.arc(cx + Math.cos(a) * R - 2, y0 + Math.sin(a) * R - 2, 1.5 + r() * 2.5, 0, Math.PI * 2); g.fill(); }
      }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy - cs * 0.12, cs * 0.06, 0, Math.PI * 2); g.fill();
    } else if (kind === 'house') {
      // maison vue du dessus : toit de tuiles à deux pans, cheminée
      const w = cs * 0.86, h = cs * 0.7, hue = [['#b5502e', '#7a2e18'], ['#8a4a3a', '#55281c'], ['#4a5a7a', '#2a3448'], ['#9a7a3a', '#5e4618']][Math.floor(r() * 4)];
      g.fillStyle = '#d8cbb0'; g.fillRect(cx - w / 2 - 2, cy - h / 2 - 2, w + 4, h + 4);
      let gr = g.createLinearGradient(0, cy - h / 2, 0, cy); gr.addColorStop(0, hue[0]); gr.addColorStop(1, shade(hue[0], 0.08));
      g.fillStyle = gr; g.fillRect(cx - w / 2, cy - h / 2, w, h / 2);
      gr = g.createLinearGradient(0, cy, 0, cy + h / 2); gr.addColorStop(0, hue[1]); gr.addColorStop(1, shade(hue[1], -0.08));
      g.fillStyle = gr; g.fillRect(cx - w / 2, cy, w, h / 2);
      g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1;
      for (let j = 1; j < 6; j++) { const yy = cy - h / 2 + (h * j) / 6; g.beginPath(); g.moveTo(cx - w / 2, yy); g.lineTo(cx + w / 2, yy); g.stroke(); }
      g.strokeStyle = 'rgba(255,240,220,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - w / 2, cy); g.lineTo(cx + w / 2, cy); g.stroke();
      g.fillStyle = '#6a5a50'; g.fillRect(cx + w * 0.18, cy - h * 0.38, cs * 0.12, cs * 0.12); g.fillStyle = '#222'; g.fillRect(cx + w * 0.2, cy - h * 0.36, cs * 0.08, cs * 0.08);
    } else if (kind === 'palm') {
      g.strokeStyle = '#8a6a3a'; g.lineWidth = cs * 0.08; g.beginPath(); g.moveTo(cx - cs * 0.1, cy + cs * 0.3); g.quadraticCurveTo(cx - cs * 0.15, cy, cx, cy - cs * 0.05); g.stroke();
      for (let j = 0; j < 7; j++) {
        const a = (j / 7) * Math.PI * 2 + r() * 0.3, L = cs * (0.38 + r() * 0.1);
        g.strokeStyle = j % 2 ? '#2f7a2f' : '#4fae3a'; g.lineWidth = cs * 0.1; g.lineCap = 'round';
        g.beginPath(); g.moveTo(cx, cy - cs * 0.05); g.quadraticCurveTo(cx + Math.cos(a) * L * 0.6, cy - cs * 0.05 + Math.sin(a) * L * 0.6 - cs * 0.08, cx + Math.cos(a) * L, cy - cs * 0.05 + Math.sin(a) * L); g.stroke();
      }
      g.fillStyle = '#6a4a20'; for (const [ox, oy] of [[-0.05, 0], [0.05, -0.02], [0, 0.05]]) { g.beginPath(); g.arc(cx + ox * cs, cy - cs * 0.05 + oy * cs, cs * 0.05, 0, Math.PI * 2); g.fill(); }
    } else if (kind === 'crystal') {
      const cols = [['#bff8ff', '#3fb8e8', '#145a8a'], ['#ffd0f5', '#e05fd0', '#6a1a6a'], ['#d8ffc0', '#6fe05a', '#1f6a2a']][Math.floor(r() * 3)];
      g.save(); g.shadowColor = cols[1]; g.shadowBlur = 12;
      for (let j = 0; j < 5; j++) {
        const a = -Math.PI / 2 + (j - 2) * 0.42 + (r() - 0.5) * 0.3, L = cs * (0.36 + r() * 0.22) * (j === 2 ? 1.25 : 1), wd = cs * 0.11;
        const bx = cx + (j - 2) * cs * 0.07, by = cy + cs * 0.3, tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L, nx = -Math.sin(a) * wd, ny = Math.cos(a) * wd;
        const gr = g.createLinearGradient(bx + nx, by + ny, bx - nx, by - ny); gr.addColorStop(0, cols[0]); gr.addColorStop(0.5, cols[1]); gr.addColorStop(1, cols[2]);
        g.fillStyle = gr; g.beginPath(); g.moveTo(bx + nx, by + ny); g.lineTo(tx + nx * 0.7, ty + ny * 0.7); g.lineTo(tx + Math.cos(a) * wd * 1.4, ty + Math.sin(a) * wd * 1.4); g.lineTo(tx - nx * 0.7, ty - ny * 0.7); g.lineTo(bx - nx, by - ny); g.closePath(); g.fill();
      }
      g.restore();
    } else {
      // obsidienne fendue de lave
      const pts = []; for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2, rr = cs * (0.26 + r() * 0.14); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.85]); }
      g.beginPath(); pts.forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
      const gr = g.createLinearGradient(cx - cs * 0.3, cy - cs * 0.3, cx + cs * 0.3, cy + cs * 0.3); gr.addColorStop(0, '#5a5560'); gr.addColorStop(0.5, '#25222a'); gr.addColorStop(1, '#0c0a0e'); g.fillStyle = gr; g.fill();
      g.save(); g.shadowColor = '#ff6a00'; g.shadowBlur = 8; g.strokeStyle = '#ff8a2a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - cs * 0.15, cy - cs * 0.1); g.lineTo(cx, cy + cs * 0.02); g.lineTo(cx + cs * 0.12, cy - cs * 0.05); g.lineTo(cx + cs * 0.2, cy + cs * 0.12); g.stroke(); g.restore();
    }
  }

  // socle en pavés (mis en cache par taille)
  _base(s) {
    const k = Math.round(s);
    this._baseCache ||= new Map();
    if (this._baseCache.has(k)) return this._baseCache.get(k);
    const d = this.dpr || 1, c = document.createElement('canvas'); c.width = c.height = Math.ceil(k * d);
    const g = c.getContext('2d'); g.scale(d, d); g.translate(k / 2, k / 2);
    const poly = () => { g.beginPath(); for (let j = 0; j < 8; j++) { const a = (j / 8) * Math.PI * 2 + Math.PI / 8; g.lineTo(Math.cos(a) * k * 0.4, Math.sin(a) * k * 0.4); } g.closePath(); };
    poly();
    if (TEX.cobble) { const p = g.createPattern(TEX.cobble, 'repeat'); p.setTransform(new DOMMatrix().scale(k * 0.7 / TEX.cobble.width)); g.fillStyle = p; } else g.fillStyle = '#a8a296';
    g.fill();
    const gr = g.createRadialGradient(-k * 0.14, -k * 0.16, 1, 0, 0, k * 0.44); gr.addColorStop(0, 'rgba(255,245,225,0.35)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)');
    g.fillStyle = gr; poly(); g.fill();
    g.strokeStyle = 'rgba(30,25,20,0.6)'; g.lineWidth = 1.2; poly(); g.stroke();
    this._baseCache.set(k, c);
    return c;
  }

  _drawTower(g, tw, s) {
    const T = TOWERS[tw.type], lvl = tw.lvl;
    // socle en pierre
    const sg = g.createRadialGradient(s * 0.12, s * 0.14, s * 0.1, s * 0.12, s * 0.14, s * 0.5); sg.addColorStop(0, 'rgba(0,0,0,0.45)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sg; g.beginPath(); g.arc(s * 0.12, s * 0.14, s * 0.5, 0, Math.PI * 2); g.fill();
    g.drawImage(this._base(s), -s / 2, -s / 2, s, s);
    // anneau de couleur et étoiles de niveau
    g.strokeStyle = T.color; g.lineWidth = s * 0.07; g.beginPath(); g.arc(0, 0, s * 0.3, 0, Math.PI * 2); g.stroke();
    for (let k = 0; k < lvl; k++) { g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(-s * 0.18 + k * s * 0.18, s * 0.36, s * 0.06, 0, Math.PI * 2); g.fill(); }
    g.save(); g.rotate(tw.angle || 0);
    const rc = (tw.recoil || 0) * s * 0.06;
    if (tw.type === 'archer') {
      g.fillStyle = '#6b4423'; g.beginPath(); g.arc(0, 0, s * 0.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#3b2412'; g.lineWidth = s * 0.06; g.beginPath(); g.arc(s * 0.05 - rc, 0, s * 0.22, -1.2, 1.2); g.stroke();
      g.strokeStyle = '#eee'; g.lineWidth = 1; g.beginPath(); g.moveTo(s * 0.13 - rc, -s * 0.2); g.lineTo(-s * 0.05 - rc, 0); g.lineTo(s * 0.13 - rc, s * 0.2); g.stroke();
      g.strokeStyle = '#c9a46a'; g.lineWidth = s * 0.03; g.beginPath(); g.moveTo(-s * 0.05 - rc, 0); g.lineTo(s * 0.3 - rc, 0); g.stroke();
    } else if (tw.type === 'canon') {
      g.fillStyle = '#2b2f36'; g.beginPath(); g.roundRect(-s * 0.1 - rc, -s * 0.09 - lvl, s * 0.42, s * 0.18 + lvl * 2, s * 0.05); g.fill();
      g.fillStyle = '#444b55'; g.beginPath(); g.arc(-rc * 0.5, 0, s * 0.18, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#111'; g.beginPath(); g.arc(s * 0.32 - rc, 0, s * 0.06, 0, Math.PI * 2); g.fill();
    } else if (tw.type === 'givre') {
      g.fillStyle = '#d6f1ff';
      for (let k = 0; k < 6; k++) { g.save(); g.rotate((k * Math.PI) / 3 + this.t * 0.8); g.beginPath(); g.moveTo(0, -s * 0.05); g.lineTo(s * 0.06, -s * 0.24); g.lineTo(0, -s * 0.32); g.lineTo(-s * 0.06, -s * 0.24); g.fill(); g.restore(); }
      g.fillStyle = '#4fb3e8'; g.beginPath(); g.arc(0, 0, s * 0.11, 0, Math.PI * 2); g.fill();
    } else if (tw.type === 'baliste') {
      g.fillStyle = '#6b4423'; g.beginPath(); g.roundRect(-s * 0.22 - rc, -s * 0.07, s * 0.44, s * 0.14, s * 0.03); g.fill();
      g.strokeStyle = '#3b2412'; g.lineWidth = s * 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(s * 0.08, -s * 0.3); g.quadraticCurveTo(s * 0.2, 0, s * 0.08, s * 0.3); g.stroke();
      g.strokeStyle = '#ddd'; g.lineWidth = 1; g.beginPath(); g.moveTo(s * 0.08, -s * 0.3); g.lineTo(-s * 0.12 + rc * 2, 0); g.lineTo(s * 0.08, s * 0.3); g.stroke();
      if ((tw.recoil || 0) < 0.3) { g.strokeStyle = '#c9a46a'; g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(-s * 0.12, 0); g.lineTo(s * 0.36, 0); g.stroke(); g.fillStyle = '#cfd6dd'; g.beginPath(); g.moveTo(s * 0.36, -s * 0.05); g.lineTo(s * 0.45, 0); g.lineTo(s * 0.36, s * 0.05); g.fill(); }
      g.fillStyle = '#a0a8b0'; g.beginPath(); g.arc(-s * 0.05, 0, s * 0.06, 0, Math.PI * 2); g.fill();
    } else if (tw.type === 'mortier') {
      g.fillStyle = '#3a3a30'; g.beginPath(); g.arc(0, 0, s * 0.22, 0, Math.PI * 2); g.fill();
      const gr = g.createRadialGradient(-s * 0.06, -s * 0.06, 1, 0, 0, s * 0.2); gr.addColorStop(0, '#8a8a70'); gr.addColorStop(1, '#2a2a22');
      g.fillStyle = gr; g.beginPath(); g.arc(s * 0.05 - rc, 0, s * (0.17 + lvl * 0.01), 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0a0a08'; g.beginPath(); g.arc(s * 0.08 - rc, 0, s * 0.1, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#c9a46a'; g.lineWidth = s * 0.03; g.beginPath(); g.arc(s * 0.05 - rc, 0, s * 0.17, 0, Math.PI * 2); g.stroke();
    } else if (tw.type === 'poison') {
      g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(0, 0, s * 0.22, 0, Math.PI * 2); g.fill();
      const gr = g.createRadialGradient(0, 0, 1, 0, 0, s * 0.17); gr.addColorStop(0, '#c8ff7a'); gr.addColorStop(1, '#3f8a1a');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, s * 0.17, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(230,255,190,0.8)'; for (let k = 0; k < 4; k++) { const a = this.t * 1.5 + k * 1.7, rr = s * 0.09 * ((this.t * 0.8 + k * 0.3) % 1); g.beginPath(); g.arc(Math.cos(a) * s * 0.08, Math.sin(a) * s * 0.08, 1 + rr * 0.3, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#8a5a2a'; g.fillRect(s * 0.12, -s * 0.03, s * 0.2, s * 0.06);
    } else if (tw.type === 'cristal') {
      g.rotate(-(tw.angle || 0) + this.t * 0.4);
      g.save(); g.shadowColor = '#5ad1ff'; g.shadowBlur = 10 + (tw.heat || 0) * 6;
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; const gr = g.createLinearGradient(0, 0, Math.cos(a) * s * 0.26, Math.sin(a) * s * 0.26); gr.addColorStop(0, '#e8fdff'); gr.addColorStop(1, k % 2 ? '#2a8ac0' : '#5ad1ff'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - 0.5) * s * 0.18, Math.sin(a - 0.5) * s * 0.18); g.lineTo(Math.cos(a) * s * 0.28, Math.sin(a) * s * 0.28); g.lineTo(Math.cos(a + 0.5) * s * 0.18, Math.sin(a + 0.5) * s * 0.18); g.closePath(); g.fill(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, s * 0.06, 0, Math.PI * 2); g.fill(); g.restore();
    } else {
      const p = 0.6 + 0.4 * Math.sin(this.t * 6 + (tw.x || 0));
      g.fillStyle = '#3b1d66'; g.beginPath(); g.arc(0, 0, s * 0.2, 0, Math.PI * 2); g.fill();
      const og = g.createRadialGradient(0, 0, 1, 0, 0, s * 0.2 * (0.8 + p * 0.4)); og.addColorStop(0, '#fff'); og.addColorStop(0.4, '#c99bff'); og.addColorStop(1, 'rgba(163,92,255,0)');
      g.fillStyle = og; g.beginPath(); g.arc(0, 0, s * 0.24, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  _drawEnemy(g, e, cs) {
    const E = ENEMIES[e.type], x = this.ox + e.x * cs, bob = Math.sin(this.t * 10 + e.wob) * cs * 0.03;
    const r = E.size * cs, yy = this.oy + e.y * cs + (E.fly ? -cs * 0.25 + bob : 0);
    const dir = e.dir ?? Math.PI / 2, hit = e.hitT > 0, T = this.t + e.wob;
    const ink = 'rgba(20,12,6,0.55)';
    const blob = (cx, cy, rx, ry, fill, line = true) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = hit ? '#fff' : fill; g.fill(); if (line) { g.strokeStyle = ink; g.lineWidth = 1; g.stroke(); } };
    const lit = (cx, cy, rr, c1, c2) => { const gr = g.createRadialGradient(cx - rr * 0.35, cy - rr * 0.35, 1, cx, cy, rr); gr.addColorStop(0, c1); gr.addColorStop(1, c2); return gr; };
    // ombre portée (lumière en haut à gauche)
    const long = e.type === 'chevalier' || e.type === 'boss';
    g.save(); g.translate(x + cs * 0.06, this.oy + e.y * cs + cs * 0.08 + (E.fly ? cs * 0.1 : 0)); g.rotate(dir);
    g.fillStyle = E.fly ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.32)'; g.beginPath(); g.ellipse(long ? -r * 0.4 : 0, 0, r * (long ? 2.1 : 0.95), r * (long ? 1.05 : 0.85), 0, 0, Math.PI * 2); g.fill();
    g.restore();
    g.save(); g.translate(x, yy); g.rotate(dir);
    const walk = Math.sin(T * 12);
    if (e.type === 'chauvesouris') {
      // corbeau
      const flap = Math.sin(T * 16);
      g.fillStyle = hit ? '#fff' : '#1b1b22';
      for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.2, 0); g.quadraticCurveTo(-r * 0.1, sd * r * (1.2 + flap * 0.5), -r * 0.7, sd * r * (1.6 + flap * 0.6)); g.lineTo(-r * 0.5, sd * r * 0.3); g.closePath(); g.fill(); }
      blob(0, 0, r * 0.62, r * 0.32, '#23232b', false);
      g.fillStyle = '#23232b'; g.beginPath(); g.moveTo(-r * 0.5, 0); g.lineTo(-r * 1.0, -r * 0.25); g.lineTo(-r * 1.0, r * 0.25); g.fill();
      blob(r * 0.62, 0, r * 0.24, r * 0.22, '#2b2b35', false);
      g.fillStyle = '#e0a526'; g.beginPath(); g.moveTo(r * 0.8, -r * 0.08); g.lineTo(r * 1.12, 0); g.lineTo(r * 0.8, r * 0.08); g.fill();
      g.fillStyle = '#fff'; g.fillRect(r * 0.66, -r * 0.14, r * 0.06, r * 0.06); g.fillRect(r * 0.66, r * 0.08, r * 0.06, r * 0.06);
    } else if (e.type === 'dragon') {
      // dragon rouge : grandes ailes membraneuses, cou et queue
      const flap = Math.sin(T * 9);
      for (const sd of [-1, 1]) {
        g.fillStyle = hit ? '#fff' : sd < 0 ? '#9b2a1e' : '#b8342a';
        g.beginPath(); g.moveTo(r * 0.25, sd * r * 0.2); g.quadraticCurveTo(r * 0.2, sd * r * (1.6 + flap * 0.4), -r * 0.4, sd * r * (1.9 + flap * 0.5));
        g.lineTo(-r * 0.35, sd * r * 1.2); g.lineTo(-r * 0.7, sd * r * 1.3); g.lineTo(-r * 0.45, sd * r * 0.25); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(60,10,5,0.7)'; g.lineWidth = 1; for (const k of [0.6, 1.1]) { g.beginPath(); g.moveTo(r * 0.2, sd * r * 0.2); g.lineTo(-r * 0.4 * k, sd * r * 1.7 * k); g.stroke(); }
      }
      g.strokeStyle = hit ? '#fff' : '#8a2418'; g.lineWidth = r * 0.22; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-r * 0.5, 0); g.quadraticCurveTo(-r * 1.1, Math.sin(T * 5) * r * 0.4, -r * 1.6, Math.sin(T * 5 + 1) * r * 0.3); g.stroke();
      g.fillStyle = '#e8c24a'; g.beginPath(); g.moveTo(-r * 1.6, Math.sin(T * 5 + 1) * r * 0.3 - r * 0.15); g.lineTo(-r * 1.9, Math.sin(T * 5 + 1) * r * 0.3); g.lineTo(-r * 1.6, Math.sin(T * 5 + 1) * r * 0.3 + r * 0.15); g.fill();
      g.fillStyle = hit ? '#fff' : lit(0, 0, r * 0.6, '#e2513f', '#7a1c12'); g.beginPath(); g.ellipse(0, 0, r * 0.7, r * 0.36, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e8c24a'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * r * 0.2 - r * 0.07, 0); g.lineTo(k * r * 0.2, -r * 0.14); g.lineTo(k * r * 0.2 + r * 0.07, 0); g.fill(); }
      blob(r * 0.85, 0, r * 0.3, r * 0.22, '#c23a2c', false);
      g.fillStyle = '#ffd34d'; g.fillRect(r * 0.92, -r * 0.13, r * 0.08, r * 0.06); g.fillRect(r * 0.92, r * 0.07, r * 0.08, r * 0.06);
      g.strokeStyle = '#f0e0c0'; g.lineWidth = 1.5; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.72, sd * r * 0.15); g.lineTo(r * 0.55, sd * r * 0.38); g.stroke(); }
      if (Math.sin(T * 3) > 0.7) { g.fillStyle = 'rgba(255,170,40,0.8)'; g.beginPath(); g.moveTo(r * 1.1, 0); g.lineTo(r * 1.7, -r * 0.2); g.lineTo(r * 1.8, r * 0.05); g.lineTo(r * 1.65, r * 0.22); g.closePath(); g.fill(); }
    } else if (e.type === 'golem') {
      // golem de pierre : blocs massifs, mousse, yeux qui luisent
      const stomp = Math.sin(T * 6);
      for (const sd of [-1, 1]) { blob(stomp * sd * r * 0.3, sd * r * 0.42, r * 0.3, r * 0.22, '#5a5750'); }
      for (const sd of [-1, 1]) { blob(-stomp * sd * r * 0.2 + r * 0.15, sd * r * 0.95, r * 0.3, r * 0.28, '#7d7a72'); }
      g.fillStyle = hit ? '#fff' : lit(-r * 0.1, -r * 0.2, r * 0.9, '#a9a59a', '#45423c'); g.beginPath(); g.roundRect(-r * 0.6, -r * 0.75, r * 1.1, r * 1.5, r * 0.3); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = 'rgba(30,28,24,0.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-r * 0.4, -r * 0.6); g.lineTo(-r * 0.1, -r * 0.1); g.lineTo(-r * 0.35, r * 0.4); g.moveTo(r * 0.2, -r * 0.5); g.lineTo(r * 0.05, r * 0.1); g.stroke();
      g.fillStyle = 'rgba(90,140,60,0.85)'; for (const [mx, my] of [[-0.45, -0.5], [-0.2, 0.55], [0.3, -0.62]]) { g.beginPath(); g.arc(mx * r, my * r, r * 0.12, 0, Math.PI * 2); g.fill(); }
      blob(r * 0.55, 0, r * 0.3, r * 0.34, '#8f8b80');
      g.save(); g.shadowColor = '#7ff7ff'; g.shadowBlur = 8; g.fillStyle = '#9ffcff'; g.fillRect(r * 0.68, -r * 0.16, r * 0.1, r * 0.08); g.fillRect(r * 0.68, r * 0.08, r * 0.1, r * 0.08); g.restore();
    } else if (e.type === 'loup' || e.type === 'araignee') {
      if (e.type === 'loup') {
        g.fillStyle = '#3a3836'; for (const [lx, ly] of [[0.35, -0.3], [0.35, 0.3], [-0.4, -0.3], [-0.4, 0.3]]) { g.beginPath(); g.ellipse((lx + (ly > 0 ? walk : -walk) * 0.15) * r, ly * r, r * 0.16, r * 0.09, 0, 0, Math.PI * 2); g.fill(); }
        g.strokeStyle = hit ? '#fff' : '#5a5754'; g.lineWidth = r * 0.22; g.lineCap = 'round'; g.beginPath(); g.moveTo(-r * 0.6, 0); g.quadraticCurveTo(-r * 0.95, walk * r * 0.2, -r * 1.2, walk * r * 0.3); g.stroke();
        g.fillStyle = hit ? '#fff' : lit(0, 0, r * 0.7, '#a8a39d', '#4a4744'); g.beginPath(); g.ellipse(0, 0, r * 0.7, r * 0.34, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke();
        blob(r * 0.72, 0, r * 0.26, r * 0.22, '#7d7974'); blob(r * 0.98, 0, r * 0.14, r * 0.1, '#9d9893', false);
        g.fillStyle = '#2a2826'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.62, sd * r * 0.1); g.lineTo(r * 0.5, sd * r * 0.3); g.lineTo(r * 0.72, sd * r * 0.18); g.fill(); }
        g.fillStyle = '#ffd34d'; g.fillRect(r * 0.82, -r * 0.12, r * 0.06, r * 0.05); g.fillRect(r * 0.82, r * 0.07, r * 0.06, r * 0.05);
      } else {
        g.strokeStyle = '#1a141e'; g.lineWidth = r * 0.1; g.lineCap = 'round';
        for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const a = (k - 1.5) * 0.45, w2 = Math.sin(T * 16 + k * 1.3 + sd) * 0.18; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a + w2) * r * 0.7, sd * r * 0.6); g.lineTo(Math.cos(a + w2) * r * 1.0 + a * r * 0.3, sd * r * 1.05); g.stroke(); }
        g.fillStyle = hit ? '#fff' : lit(-r * 0.3, 0, r * 0.5, '#5a4a66', '#120c16'); g.beginPath(); g.ellipse(-r * 0.3, 0, r * 0.5, r * 0.42, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(-r * 0.5, 0); g.lineTo(-r * 0.3, -r * 0.15); g.lineTo(-r * 0.1, 0); g.lineTo(-r * 0.3, r * 0.15); g.fill();
        blob(r * 0.25, 0, r * 0.26, r * 0.24, '#2a2230', false);
        g.fillStyle = '#ff4a4a'; for (const [ex, ey] of [[0.38, -0.1], [0.38, 0.1], [0.3, -0.16], [0.3, 0.16]]) { g.beginPath(); g.arc(ex * r, ey * r, r * 0.045, 0, Math.PI * 2); g.fill(); }
      }
    } else if (e.type === 'perroquet') {
      const flap = Math.sin(T * 18);
      for (const sd of [-1, 1]) { g.fillStyle = hit ? '#fff' : sd < 0 ? '#1f8acb' : '#2ecc71'; g.beginPath(); g.moveTo(r * 0.2, 0); g.quadraticCurveTo(0, sd * r * (1.1 + flap * 0.5), -r * 0.6, sd * r * (1.4 + flap * 0.5)); g.lineTo(-r * 0.4, sd * r * 0.2); g.closePath(); g.fill(); }
      g.fillStyle = '#e74c3c'; g.beginPath(); g.moveTo(-r * 0.4, 0); g.lineTo(-r * 1.2, -r * 0.15); g.lineTo(-r * 1.2, r * 0.15); g.fill();
      blob(0, 0, r * 0.6, r * 0.3, '#2ecc71', false); blob(r * 0.6, 0, r * 0.25, r * 0.22, '#e74c3c', false);
      g.fillStyle = '#f1c40f'; g.beginPath(); g.moveTo(r * 0.78, -r * 0.1); g.quadraticCurveTo(r * 1.1, 0, r * 0.82, r * 0.12); g.fill();
      g.fillStyle = '#fff'; g.fillRect(r * 0.62, -r * 0.15, r * 0.07, r * 0.07); g.fillRect(r * 0.62, r * 0.08, r * 0.07, r * 0.07);
    } else if (e.type === 'ent' || e.type === 'troll') {
      const stomp = Math.sin(T * 5), ent = e.type === 'ent';
      for (const sd of [-1, 1]) blob(stomp * sd * r * 0.3, sd * r * 0.4, r * 0.28, r * 0.2, ent ? '#4a3018' : '#4a6a48');
      if (ent) {
        g.strokeStyle = hit ? '#fff' : '#5a3a1e'; g.lineWidth = r * 0.16; g.lineCap = 'round';
        for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, sd * r * 0.5); g.lineTo(r * 0.3 - stomp * sd * r * 0.2, sd * r * 1.0); g.lineTo(r * 0.55, sd * r * 1.15); g.moveTo(r * 0.3 - stomp * sd * r * 0.2, sd * r * 1.0); g.lineTo(r * 0.2, sd * r * 1.3); g.stroke(); }
        g.fillStyle = hit ? '#fff' : lit(0, 0, r * 0.6, '#8a6a42', '#3a2412'); g.beginPath(); g.arc(0, 0, r * 0.55, 0, Math.PI * 2); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke();
        for (const [ox, oy, rr] of [[-0.3, -0.35, 0.4], [-0.35, 0.3, 0.38], [-0.05, 0, 0.42], [0.15, -0.3, 0.3], [0.15, 0.3, 0.3]]) { g.fillStyle = hit ? '#fff' : lit(ox * r, oy * r, rr * r, '#8fcf5a', '#2f6a22'); g.beginPath(); g.arc(ox * r, oy * r, rr * r, 0, Math.PI * 2); g.fill(); }
        g.save(); g.shadowColor = '#c8ff7a'; g.shadowBlur = 6; g.fillStyle = '#e8ff9a'; g.fillRect(r * 0.38, -r * 0.14, r * 0.08, r * 0.06); g.fillRect(r * 0.38, r * 0.08, r * 0.08, r * 0.06); g.restore();
      } else {
        g.fillStyle = hit ? '#fff' : lit(0, 0, r * 0.8, '#8fb08a', '#3a5238'); g.beginPath(); g.ellipse(0, 0, r * 0.62, r * 0.72, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = '#6a4a2a'; g.fillRect(-r * 0.55, -r * 0.6, r * 0.5, r * 1.2);
        blob(-stomp * r * 0.15 + r * 0.1, r * 0.85, r * 0.2, r * 0.2, '#7da078');
        g.strokeStyle = '#5a3a1e'; g.lineWidth = r * 0.18; g.lineCap = 'round'; g.beginPath(); g.moveTo(r * 0.1, -r * 0.85); g.lineTo(r * 0.95, -r * 0.7); g.stroke();
        g.fillStyle = '#4a2a12'; g.beginPath(); g.arc(r * 0.95, -r * 0.7, r * 0.18, 0, Math.PI * 2); g.fill();
        blob(-stomp * r * 0.1 + r * 0.1, -r * 0.85, r * 0.2, r * 0.2, '#7da078');
        blob(r * 0.5, 0, r * 0.3, r * 0.3, '#93b48e');
        g.fillStyle = '#f2f0e0'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.72, sd * r * 0.08); g.lineTo(r * 0.86, sd * r * 0.12); g.lineTo(r * 0.74, sd * r * 0.16); g.fill(); }
        g.fillStyle = '#ffdf5a'; g.fillRect(r * 0.6, -r * 0.14, r * 0.08, r * 0.06); g.fillRect(r * 0.6, r * 0.08, r * 0.08, r * 0.06);
      }
      if (e.poisonT <= 0 && e.hp < e.max) { g.fillStyle = 'rgba(140,255,140,0.8)'; g.font = `900 ${r * 0.5}px system-ui`; g.fillText('+', -r * 0.2, -r * 0.6 - ((T * 2) % 1) * r * 0.4); }
    } else if (e.type === 'belier') {
      for (const sd of [-1, 1]) for (const ox of [-0.5, 0.4]) { g.fillStyle = '#2a1a0e'; g.fillRect((ox - 0.15) * r, sd * r * 0.62 - r * 0.08, r * 0.3, r * 0.16); }
      g.fillStyle = hit ? '#fff' : '#4a4f55'; g.beginPath(); g.moveTo(r * 0.9, -r * 0.16); g.lineTo(r * 1.25, -r * 0.22); g.lineTo(r * 1.35, 0); g.lineTo(r * 1.25, r * 0.22); g.lineTo(r * 0.9, r * 0.16); g.fill();
      g.fillStyle = '#7a5230'; g.fillRect(-r * 0.6, -r * 0.1, r * 1.55, r * 0.2);
      const rf = g.createLinearGradient(0, -r * 0.55, 0, r * 0.55); rf.addColorStop(0, '#9a6a3a'); rf.addColorStop(0.5, '#6a4220'); rf.addColorStop(1, '#3a2410');
      g.fillStyle = hit ? '#fff' : rf; g.beginPath(); g.roundRect(-r * 0.85, -r * 0.55, r * 1.5, r * 1.1, r * 0.08); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = 'rgba(30,20,10,0.6)'; g.lineWidth = 1; for (let k = 1; k < 6; k++) { const lx = -r * 0.85 + (r * 1.5 * k) / 6; g.beginPath(); g.moveTo(lx, -r * 0.55); g.lineTo(lx, r * 0.55); g.stroke(); }
      g.fillStyle = '#8a9098'; for (const ox of [-0.7, 0.5]) for (const sd of [-1, 1]) { g.beginPath(); g.arc(ox * r, sd * r * 0.45, r * 0.05, 0, Math.PI * 2); g.fill(); }
    } else if (e.type === 'chevalier' || e.type === 'boss') {
      const boss = e.type === 'boss', wheelR = r * (boss ? 0.5 : 0.42), spin = T * 6;
      // attelage : bœuf (charrette) ou deux chevaux (char de guerre)
      const beasts = boss ? [-0.45, 0.45] : [0];
      for (const off of beasts) {
        const bx = r * 1.25, by = off * r * 1.1, step = Math.sin(T * (boss ? 14 : 7) + off * 3);
        g.fillStyle = '#2a1a0e';
        for (const [lx, ly] of [[0.45, -0.22], [0.45, 0.22], [-0.35, -0.22], [-0.35, 0.22]]) { g.beginPath(); g.ellipse(bx + (lx + (ly > 0 ? step : -step) * 0.12) * r, by + ly * r, r * 0.14, r * 0.1, 0, 0, Math.PI * 2); g.fill(); }
        const col = boss ? (off < 0 ? '#e9e4d8' : '#7a5a3a') : '#8a5a32';
        g.fillStyle = hit ? '#fff' : lit(bx, by, r * 0.7, boss ? '#fff8ea' : '#b07a48', col); g.beginPath(); g.ellipse(bx, by, r * 0.62, r * (boss ? 0.26 : 0.36), 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke();
        blob(bx + r * 0.72, by, r * 0.24, r * (boss ? 0.14 : 0.2), col);
        if (!boss) { g.strokeStyle = '#efe6cf'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(bx + r * 0.7, by - r * 0.12); g.quadraticCurveTo(bx + r * 0.75, by - r * 0.45, bx + r * 0.95, by - r * 0.42); g.moveTo(bx + r * 0.7, by + r * 0.12); g.quadraticCurveTo(bx + r * 0.75, by + r * 0.45, bx + r * 0.95, by + r * 0.42); g.stroke(); }
        else { g.strokeStyle = '#3a2a1a'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(bx - r * 0.1, by); g.lineTo(bx + r * 0.55, by); g.stroke(); }
      }
      // timon et caisse
      g.strokeStyle = '#5a3a1e'; g.lineWidth = r * 0.12; g.beginPath(); g.moveTo(r * 0.3, 0); g.lineTo(r * 0.75, 0); g.stroke();
      for (const sd of [-1, 1]) {
        g.save(); g.translate(-r * 0.25, sd * r * (boss ? 0.78 : 0.7));
        g.fillStyle = '#3a2614'; g.fillRect(-wheelR, -r * 0.1, wheelR * 2, r * 0.2);
        g.strokeStyle = '#c9a46a'; g.lineWidth = 1; for (let k = 0; k < 4; k++) { const ax = Math.cos(spin + k * Math.PI / 2) * wheelR; g.beginPath(); g.moveTo(ax, -r * 0.1); g.lineTo(ax, r * 0.1); g.stroke(); }
        if (boss) { g.fillStyle = '#b8bec6'; g.beginPath(); g.moveTo(-r * 0.1, sd * r * 0.1); g.lineTo(0, sd * r * 0.45); g.lineTo(r * 0.1, sd * r * 0.1); g.fill(); }
        g.restore();
      }
      const cw = r * (boss ? 1.1 : 1.3), ch = r * (boss ? 1.2 : 1.15);
      g.fillStyle = hit ? '#fff' : '#8a5a2e'; g.beginPath(); g.roundRect(-r * 0.25 - cw / 2, -ch / 2, cw, ch, r * 0.12); g.fill(); g.strokeStyle = ink; g.stroke();
      g.strokeStyle = 'rgba(40,20,5,0.5)'; g.lineWidth = 1; for (let k = 1; k < 4; k++) { const lx = -r * 0.25 - cw / 2 + (cw * k) / 4; g.beginPath(); g.moveTo(lx, -ch / 2); g.lineTo(lx, ch / 2); g.stroke(); }
      if (!boss) {
        // chargement : foin et tonneaux
        blob(-r * 0.55, 0, r * 0.32, r * 0.42, '#e4c766'); g.strokeStyle = 'rgba(150,110,20,0.6)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-r * 0.8, -r * 0.3 + k * r * 0.15); g.lineTo(-r * 0.3, -r * 0.28 + k * r * 0.15); g.stroke(); }
        for (const by of [-0.28, 0.28]) { g.fillStyle = hit ? '#fff' : lit(r * 0.05, by * r, r * 0.24, '#b07a48', '#5a3a1e'); g.beginPath(); g.arc(r * 0.05, by * r, r * 0.22, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 1.2; g.beginPath(); g.arc(r * 0.05, by * r, r * 0.15, 0, Math.PI * 2); g.stroke(); }
        blob(r * 0.25, -r * 0.75, r * 0.16, r * 0.16, '#e9b98a'); // conducteur
      } else {
        // le chef : cape rouge, casque ailé, grosse moustache
        g.fillStyle = hit ? '#fff' : '#a3121c'; g.beginPath(); g.moveTo(-r * 0.2, -r * 0.45); g.quadraticCurveTo(-r * 1.2, -r * 0.2 + Math.sin(T * 8) * r * 0.1, -r * 1.1, 0); g.quadraticCurveTo(-r * 1.2, r * 0.2, -r * 0.2, r * 0.45); g.fill();
        blob(-r * 0.15, 0, r * 0.32, r * 0.48, '#6b4a2a');
        g.fillStyle = hit ? '#fff' : lit(-r * 0.1, 0, r * 0.3, '#f2f5f8', '#7d8792'); g.beginPath(); g.arc(-r * 0.1, 0, r * 0.26, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-r * 0.15, sd * r * 0.2); g.quadraticCurveTo(-r * 0.25, sd * r * 0.6, -r * 0.55, sd * r * 0.62); g.lineTo(-r * 0.3, sd * r * 0.22); g.fill(); }
        g.fillStyle = '#e8c24a'; g.beginPath(); g.ellipse(r * 0.18, 0, r * 0.07, r * 0.3, 0, 0, Math.PI * 2); g.fill();
      }
    } else {
      // guerrier gaulois (soldat) ou éclaireur (coureur), vu du dessus
      const scout = e.type === 'coureur' || e.type === 'voleur', thief = e.type === 'voleur', pirate = e.type === 'pirate';
      g.fillStyle = '#4a2e18';
      for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(walk * sd * r * 0.38, sd * r * 0.3, r * 0.26, r * 0.15, 0, 0, Math.PI * 2); g.fill(); }
      if (scout) { g.fillStyle = hit ? '#fff' : thief ? '#2a1a3a' : '#2f6b2c'; g.beginPath(); g.moveTo(r * 0.1, -r * 0.8); g.quadraticCurveTo(-r * 1.1, -r * 0.3 + walk * r * 0.1, -r * 1.0, 0); g.quadraticCurveTo(-r * 1.1, r * 0.3, r * 0.1, r * 0.8); g.fill(); }
      // bras
      g.fillStyle = '#e9b98a';
      for (const sd of [-1, 1]) { g.beginPath(); g.arc(-walk * sd * r * 0.22 + r * 0.05, sd * r * 0.86, r * 0.18, 0, Math.PI * 2); g.fill(); }
      // torse : tunique à carreaux
      g.save(); g.beginPath(); g.ellipse(0, 0, r * 0.48, r * 0.8, 0, 0, Math.PI * 2); g.clip();
      g.fillStyle = hit ? '#fff' : thief ? '#4a3a5a' : scout ? '#6b7f3a' : pirate ? '#f2f2f2' : '#2f5fb0'; g.fillRect(-r, -r, r * 2, r * 2);
      if (!hit && pirate) { g.fillStyle = '#a3121c'; for (let k = -3; k <= 3; k++) g.fillRect(k * r * 0.3, -r, r * 0.12, r * 2); }
      else if (!hit && !scout) { g.fillStyle = 'rgba(255,255,255,0.35)'; for (let k = -3; k <= 3; k++) { g.fillRect(-r, k * r * 0.28, r * 2, r * 0.09); g.fillRect(k * r * 0.28, -r, r * 0.09, r * 2); } }
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(r * 0.2, r * 0.2, r * 0.6, r * 0.9, 0, 0, Math.PI * 2); g.fill();
      g.restore();
      g.strokeStyle = ink; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 0, r * 0.48, r * 0.8, 0, 0, Math.PI * 2); g.stroke();
      if (thief) { blob(-r * 0.55, -r * 0.5, r * 0.3, r * 0.28, '#c9a46a'); g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(-r * 0.55, -r * 0.5, r * 0.08, 0, Math.PI * 2); g.fill(); g.fillStyle = '#cfd6dd'; g.fillRect(r * 0.15, r * 0.8, r * 0.5, r * 0.08); }
      else if (scout) { g.strokeStyle = '#7a5230'; g.lineWidth = r * 0.1; g.beginPath(); g.moveTo(-r * 0.7, r * 0.86); g.lineTo(r * 1.5, r * 0.86); g.stroke(); g.fillStyle = '#cfd6dd'; g.beginPath(); g.moveTo(r * 1.5, r * 0.74); g.lineTo(r * 1.85, r * 0.86); g.lineTo(r * 1.5, r * 0.98); g.fill(); }
      else {
        // épée et bouclier rond en bois cerclé
        g.fillStyle = '#d5dbe1'; g.fillRect(r * 0.15, r * 0.8, r * 0.95, r * 0.12); g.fillStyle = '#7a5230'; g.fillRect(r * 0.05, r * 0.72, r * 0.1, r * 0.28);
        g.fillStyle = hit ? '#fff' : lit(r * 0.2, -r * 0.95, r * 0.45, '#c08a52', '#6a4220'); g.beginPath(); g.arc(r * 0.2, -r * 0.95, r * 0.42, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#4a4f55'; g.lineWidth = r * 0.07; g.stroke(); g.fillStyle = '#c9ccd0'; g.beginPath(); g.arc(r * 0.2, -r * 0.95, r * 0.12, 0, Math.PI * 2); g.fill();
      }
      // tête : tresses blondes, casque ailé (guerrier) ou capuche (éclaireur)
      if (pirate) { g.strokeStyle = '#d5dbe1'; g.lineWidth = r * 0.1; g.beginPath(); g.moveTo(r * 0.1, -r * 0.86); g.quadraticCurveTo(r * 0.9, -r * 1.1, r * 1.3, -r * 0.7); g.stroke(); }
      if (!scout && !pirate) { g.strokeStyle = '#e8c24a'; g.lineWidth = r * 0.12; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-r * 0.05, sd * r * 0.25); g.quadraticCurveTo(-r * 0.4, sd * r * 0.35, -r * 0.55, sd * r * 0.3 + walk * r * 0.05); g.stroke(); } }
      g.fillStyle = hit ? '#fff' : thief ? lit(r * 0.1, 0, r * 0.4, '#5a4a6a', '#1a1024') : scout ? lit(r * 0.1, 0, r * 0.4, '#4f8f3a', '#1f4a1a') : pirate ? lit(r * 0.1, 0, r * 0.4, '#e74c3c', '#7a1010') : lit(r * 0.1, 0, r * 0.4, '#f2f5f8', '#6d7782'); g.beginPath(); g.arc(r * 0.08, 0, r * 0.36, 0, Math.PI * 2); g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke();
      if (pirate) { g.fillStyle = '#7a1010'; g.beginPath(); g.moveTo(-r * 0.25, 0); g.lineTo(-r * 0.6, -r * 0.15); g.lineTo(-r * 0.55, r * 0.12); g.fill(); g.fillStyle = '#111'; g.fillRect(r * 0.25, -r * 0.2, r * 0.1, r * 0.12); }
      else if (!scout) {
        g.fillStyle = '#fff';
        for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(r * 0.1, sd * r * 0.28); g.quadraticCurveTo(r * 0.05, sd * r * 0.75, -r * 0.35, sd * r * 0.72); g.lineTo(-r * 0.05, sd * r * 0.3); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.stroke(); }
        g.fillStyle = '#e8c24a'; g.beginPath(); g.ellipse(r * 0.42, 0, r * 0.06, r * 0.26, 0, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();
    if (e.poisonT > 0) { g.fillStyle = 'rgba(120,230,60,0.28)'; g.beginPath(); g.arc(x, yy, r + 3, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(170,255,110,0.8)'; for (let k = 0; k < 3; k++) { const kk = (T * 1.2 + k / 3) % 1; g.beginPath(); g.arc(x + (k - 1) * r * 0.5, yy - kk * r * 1.4, 1.5, 0, Math.PI * 2); g.fill(); } }
    if (e.slow > 0) { g.strokeStyle = 'rgba(160,220,255,0.9)'; g.lineWidth = 2; g.beginPath(); g.arc(x, yy, r + 2, 0, Math.PI * 2); g.stroke(); }
    // barre de vie
    const w = Math.max(r * 2, cs * 0.5), pct = Math.max(0, e.hp / e.max);
    g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(x - w / 2, yy - r - 8, w, 4);
    g.fillStyle = pct > 0.5 ? '#2ecc71' : pct > 0.25 ? '#f1c40f' : '#e74c3c'; g.fillRect(x - w / 2, yy - r - 8, w * pct, 4);
    if (e.hitT > 0) e.hitT -= 0.016;
  }

  _render() {
    const g = this.ctx, d = this.dpr, cs = this.cell;
    g.setTransform(d, 0, 0, d, 0, 0);
    const bg = g.createRadialGradient(this.vw / 2, this.vh / 2, 40, this.vw / 2, this.vh / 2, this.vh * 0.8);
    const TB = (THEMES[this.lv?.theme] || THEMES.prairie).bg; bg.addColorStop(0, TB[0]); bg.addColorStop(1, TB[1]);
    g.fillStyle = bg; g.fillRect(0, 0, this.vw, this.vh);
    if (!cs) return;
    if (this.shake > 0) g.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    if (!this.bg) this.bg = this._bgCanvas();
    g.drawImage(this.bg, this.ox - 10, this.oy - 10, cs * COLS + 20, cs * ROWS + 20);
    // case sélectionnée et portée
    if (this.sel) {
      const { x, y } = this.sel;
      g.strokeStyle = '#ffd34d'; g.lineWidth = 2; g.strokeRect(this.ox + x * cs + 1, this.oy + y * cs + 1, cs - 2, cs - 2);
      const type = this.sel.kind === 'tower' ? this.sel.t.type : null;
      if (type) {
        const R = TOWERS[type].range[this.sel.t.lvl - 1] * cs;
        g.fillStyle = 'rgba(255,255,255,0.12)'; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.setLineDash([5, 5]);
        g.beginPath(); g.arc(this.ox + (x + 0.5) * cs, this.oy + (y + 0.5) * cs, R, 0, Math.PI * 2); g.fill(); g.stroke(); g.setLineDash([]);
      }
    }
    for (const tw of this.towers) {
      g.save(); g.translate(this.ox + (tw.x + 0.5) * cs, this.oy + (tw.y + 0.5) * cs);
      const pop = Math.min(1, (this.t - tw.born) * 5); g.scale(pop, pop);
      this._drawTower(g, tw, cs);
      g.restore();
      if (tw.recoil) tw.recoil = Math.max(0, tw.recoil - 0.1);
    }
    for (const e of [...this.enemies].sort((a, b) => a.y - b.y)) this._drawEnemy(g, e, cs);
    // rayons de cristal
    for (const tw of this.towers) if (tw.beam && tw.beam.hp > 0) {
      const ax = this.ox + (tw.x + 0.5) * cs, ay = this.oy + (tw.y + 0.5) * cs, bx = this.ox + tw.beam.x * cs, by = this.oy + tw.beam.y * cs - (ENEMIES[tw.beam.type].fly ? cs * 0.25 : 0), h = tw.heat || 0;
      g.save(); g.lineCap = 'round'; g.shadowColor = h > 1.3 ? '#ff7fe0' : '#5ad1ff'; g.shadowBlur = 14;
      g.strokeStyle = h > 1.3 ? 'rgba(255,140,230,0.55)' : 'rgba(90,209,255,0.55)'; g.lineWidth = 4 + h * 3 + Math.sin(this.t * 40) * 1.5; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
      g.strokeStyle = '#fff'; g.lineWidth = 1.5 + h * 0.6; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.restore();
    }
    // projectiles
    for (const s of this.shots) {
      const x = this.ox + s.x * cs, y = this.oy + s.y * cs;
      if (s.type === 'archer') { g.strokeStyle = '#5a3a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - Math.cos(s.a || 0) * cs * 0.25, y - Math.sin(s.a || 0) * cs * 0.25); g.lineTo(x, y); g.stroke(); }
      else if (s.type === 'canon') { g.fillStyle = '#111'; g.beginPath(); g.arc(x, y, cs * 0.09, 0, Math.PI * 2); g.fill(); }
      else if (s.type === 'baliste') { g.strokeStyle = '#6b4423'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - s.vx * cs * 0.45, y - s.vy * cs * 0.45); g.lineTo(x, y); g.stroke(); g.fillStyle = '#cfd6dd'; g.beginPath(); g.arc(x, y, 2.5, 0, Math.PI * 2); g.fill(); }
      else if (s.type === 'mortier') {
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(x, y, cs * 0.1, cs * 0.06, 0, 0, Math.PI * 2); g.fill();
        const hy = y - s.h * cs * 1.4, rr = cs * (0.09 + s.h * 0.06); g.fillStyle = '#1a1a14'; g.beginPath(); g.arc(x, hy, rr, 0, Math.PI * 2); g.fill(); g.fillStyle = '#ff9f1c'; g.beginPath(); g.arc(x + rr * 0.5, hy - rr * 0.6, rr * 0.3, 0, Math.PI * 2); g.fill();
      }
      else if (s.type === 'poison') { g.fillStyle = '#7fdc3a'; g.beginPath(); g.arc(x, y, cs * 0.08, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#2a4a1a'; g.lineWidth = 1; g.stroke(); }
      else { g.fillStyle = '#bfefff'; g.beginPath(); g.arc(x, y, cs * 0.08, 0, Math.PI * 2); g.fill(); }
    }
    // effets
    for (const f of this.fxs) {
      const k = f.t / f.life;
      if (f.kind === 'p') { g.globalAlpha = 1 - k; g.fillStyle = f.color; g.beginPath(); g.arc(this.ox + (f.x + f.vx * f.t) * cs, this.oy + (f.y + f.vy * f.t) * cs, 2.5, 0, Math.PI * 2); g.fill(); }
      else if (f.kind === 'boom') { g.globalAlpha = 1 - k; const gr = g.createRadialGradient(this.ox + f.x * cs, this.oy + f.y * cs, 0, this.ox + f.x * cs, this.oy + f.y * cs, f.r * cs * (0.5 + k)); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(0.4, '#ff9f1c'); gr.addColorStop(1, 'rgba(120,40,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(this.ox + f.x * cs, this.oy + f.y * cs, f.r * cs * (0.5 + k), 0, Math.PI * 2); g.fill(); }
      else if (f.kind === 'cloud') { g.globalAlpha = 0.55 * (1 - k); const R = f.r * cs * (0.6 + k * 0.6), X = this.ox + f.x * cs, Y = this.oy + f.y * cs; const gr = g.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, '#c8ff7a'); gr.addColorStop(0.6, '#5fbf3a'); gr.addColorStop(1, 'rgba(40,90,20,0)'); g.fillStyle = gr; g.beginPath(); g.arc(X, Y, R, 0, Math.PI * 2); g.fill(); }
      else if (f.kind === 'frost') { g.globalAlpha = 1 - k; g.strokeStyle = '#d6f1ff'; g.lineWidth = 2; g.beginPath(); g.arc(this.ox + f.x * cs, this.oy + f.y * cs, cs * 0.3 * (1 + k), 0, Math.PI * 2); g.stroke(); }
      else if (f.kind === 'bolt') {
        g.globalAlpha = 1 - k; g.strokeStyle = '#e9d5ff'; g.lineWidth = 3; g.shadowColor = '#a35cff'; g.shadowBlur = 12;
        g.beginPath();
        f.pts.forEach((p, i) => { if (!i) return g.moveTo(this.ox + p.x * cs, this.oy + p.y * cs); const q = f.pts[i - 1]; for (let s = 1; s <= 4; s++) { const t = s / 4; g.lineTo(this.ox + (q.x + (p.x - q.x) * t) * cs + (s < 4 ? (Math.random() - 0.5) * cs * 0.3 : 0), this.oy + (q.y + (p.y - q.y) * t) * cs + (s < 4 ? (Math.random() - 0.5) * cs * 0.3 : 0)); } });
        g.stroke(); g.shadowBlur = 0;
      } else if (f.kind === 'coin') { g.globalAlpha = 1 - k; g.fillStyle = '#ffd34d'; g.font = `900 ${cs * 0.32}px system-ui`; g.textAlign = 'center'; if (f.v < 0) g.fillStyle = '#ff6b6b'; g.fillText(f.v < 0 ? `${f.v}` : `+${f.v}`, this.ox + f.x * cs, this.oy + (f.y - k * 0.8) * cs); }
      g.globalAlpha = 1;
    }
    this._weather(g, cs);
  }

  // météo animée du monde réaliste : vent de sable, neige, brume et lucioles, braises, brouillard maudit
  _weather(g, cs) {
    const RD = (THEMES[this.lv.theme] || {}).real && REAL[this.lv.theme]; if (!RD) return;
    const now = performance.now() / 1000, dt = Math.min(0.05, now - (this._wt || now)); this._wt = now;
    const W = COLS, H = ROWS, kind = RD.weather;
    if (!this.wx) {
      const n = { snow: 110, sand: 70, fog: 18, embers: 60, mist: 10 }[kind] || 0;
      this.wx = Array.from({ length: n }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random(), p: Math.random() * 6.28, i }));
      // nappe de brouillard pré-calculée
      const c = document.createElement('canvas'); c.width = c.height = 128; const cg = c.getContext('2d');
      const gr = cg.createRadialGradient(64, 64, 0, 64, 64, 64); const pc = kind === 'mist' ? '170,140,255' : '215,228,205'; gr.addColorStop(0, `rgba(${pc},1)`); gr.addColorStop(1, `rgba(${pc},0)`); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
      this._puffImg = c;
    }
    const X = (x) => this.ox + x * cs, Y = (y) => this.oy + y * cs, run = !this.paused;
    g.save(); g.beginPath(); g.rect(this.ox - 4, this.oy - 4, W * cs + 8, H * cs + 8); g.clip();
    for (const q of this.wx) {
      if (kind === 'snow') {
        if (run) { q.y += dt * (0.5 + q.z * 0.9); q.x += dt * (0.25 + Math.sin(now * 0.8 + q.p) * 0.35); }
        if (q.y > H) { q.y = -0.2; q.x = Math.random() * W; } if (q.x > W) q.x -= W;
        g.fillStyle = `rgba(255,255,255,${0.55 + q.z * 0.4})`; g.beginPath(); g.arc(X(q.x), Y(q.y), 0.8 + q.z * 2, 0, Math.PI * 2); g.fill();
      } else if (kind === 'sand') {
        const gust = 0.6 + 0.4 * Math.sin(now * 0.5);
        if (run) { q.x += dt * (2.5 + q.z * 3.5) * gust; q.y += dt * Math.sin(now * 2 + q.p) * 0.25; }
        if (q.x > W) { q.x = -0.5; q.y = Math.random() * H; }
        g.fillStyle = `rgba(225,190,135,${0.25 + q.z * 0.35})`; g.beginPath(); g.ellipse(X(q.x), Y(q.y), 1.2 + q.z * 4 * gust, 0.6 + q.z * 0.8, -0.05, 0, Math.PI * 2); g.fill();
      } else if (kind === 'fog' || kind === 'mist') {
        const big = q.i < (kind === 'fog' ? 7 : 10);
        if (big) {
          if (run) q.x += dt * (0.12 + q.z * 0.15); if (q.x > W + 2) q.x = -2;
          const R = cs * (2 + q.z * 2); g.globalAlpha = (kind === 'fog' ? 0.07 : 0.10) + 0.03 * Math.sin(now * 0.4 + q.p);
          g.filter = 'none'; g.drawImage(this._puffImg, X(q.x) - R, Y(q.y) - R * 0.6, R * 2, R * 1.2);
          g.globalAlpha = 1;
        } else {
          // lucioles
          if (run) { q.x += dt * Math.cos(now * 0.7 + q.p) * 0.3; q.y += dt * Math.sin(now * 0.9 + q.p * 2) * 0.3; }
          const a = Math.max(0, Math.sin(now * 2.2 + q.p * 3)); if (a < 0.05) continue;
          g.save(); g.shadowColor = '#d8ff6a'; g.shadowBlur = 10; g.fillStyle = `rgba(230,255,140,${a})`; g.beginPath(); g.arc(X(q.x), Y(q.y), 1.8, 0, Math.PI * 2); g.fill(); g.restore();
        }
      } else if (kind === 'embers') {
        if (run) { q.y -= dt * (0.4 + q.z * 0.8); q.x += dt * Math.sin(now * 1.5 + q.p) * 0.3; q.p += dt; }
        if (q.y < -0.3) { const pool = this.lavaPools?.length && Math.random() < 0.6 ? this.lavaPools[Math.floor(Math.random() * this.lavaPools.length)] : null; q.y = pool ? pool.y : H + 0.2; q.x = pool ? pool.x + (Math.random() - 0.5) * pool.r : Math.random() * W; }
        const a = 0.5 + 0.5 * Math.sin(now * 9 + q.p * 5);
        g.fillStyle = q.i % 4 ? `rgba(255,${120 + Math.floor(q.z * 100)},30,${0.5 + a * 0.5})` : `rgba(90,85,80,0.6)`; g.beginPath(); g.arc(X(q.x), Y(q.y), 0.8 + q.z * 1.6, 0, Math.PI * 2); g.fill();
      }
    }
    // lueur pulsée des coulées de lave
    if (kind === 'embers' && this.lavaPools) for (const L of this.lavaPools) {
      const R = L.r * cs * (1.6 + 0.25 * Math.sin(now * 2 + L.x)), x = X(L.x), y = Y(L.y);
      const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(255,140,30,0.30)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2);
    }
    // voile atmosphérique : chaleur du désert, froid bleuté de la neige
    if (kind === 'sand') { g.fillStyle = `rgba(255,200,120,${0.05 + 0.03 * Math.sin(now * 0.5)})`; g.fillRect(this.ox, this.oy, W * cs, H * cs); }
    g.restore();
  }
}

function shade(hex, a) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v + a * 255)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
