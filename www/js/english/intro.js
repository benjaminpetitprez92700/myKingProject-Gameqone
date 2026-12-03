// Animation d'arrivée de The King's English : Londres au crépuscule, bulles de dialogue, titre couronné.
// Environ 4 secondes ; un toucher la passe.
import { fx } from '../fx.js';

const BUBBLES = ['Hello!', 'Cheers!', 'Brilliant!', 'Fancy a cuppa?', 'Spot on!', 'Let\'s go!', 'No worries', 'Well done!', 'Indeed.', 'How are you?'];

export function playEnglishIntro(onDone) {
  const el = document.createElement('div');
  el.className = 'eni';
  const stars = Array.from({ length: 40 }, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 55}%;animation-delay:${Math.random() * 2}s"></i>`).join('');
  const bub = BUBBLES.map((t, i) => `<span class="eni-b" style="left:${8 + ((i * 37) % 84)}%;animation-delay:${0.6 + i * 0.22}s;--r:${(i % 2 ? 1 : -1) * (4 + (i % 3) * 3)}deg">${t}</span>`).join('');
  el.innerHTML = `<div class="eni-sky">${stars}</div><div class="eni-sun"></div>
    <svg class="eni-city" viewBox="0 0 800 260" preserveAspectRatio="xMidYMax meet">
      <g class="eni-draw" fill="none" stroke="#ffd34d" stroke-width="3" stroke-linejoin="round">
        <!-- Big Ben -->
        <path d="M150 260 V110 L165 90 L180 110 V260 M150 110 H180 M156 130 H174 M165 90 V60 L172 75 H158 L165 60"/>
        <circle cx="165" cy="128" r="9"/>
        <!-- Parlement -->
        <path d="M180 260 V170 H330 V260 M195 170 V155 H205 V170 M225 170 V150 H235 V170 M255 170 V155 H265 V170 M285 170 V150 H295 V170 M315 170 V155 H325 V170"/>
        <!-- Tower Bridge -->
        <path d="M430 260 V120 L445 100 L460 120 V260 M560 260 V120 L575 100 L590 120 V260 M460 150 H560 M460 162 H560 M460 205 Q510 185 560 205 M380 230 Q405 205 430 205 M590 205 Q615 205 640 230"/>
        <!-- London Eye -->
        <circle cx="710" cy="150" r="70"/><circle cx="710" cy="150" r="6"/>
        <path d="M710 80 V220 M640 150 H780 M660 100 L760 200 M760 100 L660 200 M690 260 L710 150 L730 260"/>
      </g>
      <rect y="250" width="800" height="10" fill="#0b1a4d"/>
    </svg>
    <div class="eni-river"></div>
    <div class="eni-bubbles">${bub}</div>
    <div class="eni-title"><div class="eni-crown">👑</div><h1>The King's<br><span>English</span></h1><p>B2 → C2 · TOEIC · Écoute · Lecture · Écriture</p></div>
    <button class="eni-skip">Passer ›</button>`;
  document.body.appendChild(el);
  // petit carillon façon Big Ben
  const notes = [659, 523, 587, 392, 392, 587, 659, 523];
  notes.forEach((f, i) => setTimeout(() => fx.flip?.(Math.round((f - 380) / 90)), 250 + i * 260));
  setTimeout(() => fx.win?.(), 2700);
  let done = false;
  const end = () => {
    if (done) return; done = true;
    el.classList.add('out');
    setTimeout(() => { el.remove(); onDone?.(); }, 400);
  };
  el.onclick = end;
  setTimeout(end, 4300);
}
