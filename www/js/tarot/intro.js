// Animation d'ouverture du compteur de tarot : la donne sur un tapis vert, les trois bouts se retournent.
// Environ 3,5 secondes ; un toucher la passe.
import { fx } from '../fx.js';

const card = (cls, face) => `<div class="tci ${cls}"><div class="tci-in"><div class="tci-back"></div><div class="tci-face">${face}</div></div></div>`;
const FACES = [
  ['b1', '<b>1</b><span>Petit</span><em>✦</em>'],
  ['b21', '<b>21</b><span>Le Monde</span><em>★</em>'],
  ['bex', '<b>🃏</b><span>Excuse</span><em>♪</em>'],
  ['bk', '<b class="red">R</b><span class="red">♥</span><em class="red">♛</em>'],
];

export function playTarotIntro(onDone) {
  const el = document.createElement('div');
  el.className = 'tci-wrap';
  // 15 cartes distribuées vers 5 places autour de la table, puis 4 cartes au centre qui se retournent
  const seats = [[0, -38], [36, -12], [22, 32], [-22, 32], [-36, -12]];
  const dealt = Array.from({ length: 15 }, (_, k) => {
    const [x, y] = seats[k % 5];
    return `<div class="tci-deal" style="--x:${x}vmin;--y:${y}vmin;--r:${(k % 5) * 72 + (k % 3) * 6 - 6}deg;animation-delay:${0.15 + k * 0.07}s"></div>`;
  }).join('');
  el.innerHTML = `<div class="tci-felt"></div>${dealt}
    <div class="tci-fan">${FACES.map(([c, f], i) => card(c, f).replace('class="tci ', `style="--i:${i}" class="tci `)).join('')}</div>
    <div class="tci-title"><h1>Tarot <span>à 5</span></h1><p>Compteur de points · règles de la maison</p></div>
    <button class="tci-skip">Passer ›</button>`;
  document.body.appendChild(el);
  for (let k = 0; k < 15; k++) setTimeout(() => fx.flip?.(k % 5), 150 + k * 70);
  setTimeout(() => fx.star?.(2), 2100);
  let done = false;
  const end = () => {
    if (done) return; done = true;
    el.classList.add('out');
    setTimeout(() => { el.remove(); onDone?.(); }, 380);
  };
  el.onclick = end;
  setTimeout(end, 3800);
}
