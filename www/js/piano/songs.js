// Morceaux du domaine public, arrangements simplifiés écrits pour l'appli.
// Notation : une suite de jetons séparés par des espaces.
//   « E5 »        note (Do = C, ♯ = #, ♭ = b) jouée sur la durée par défaut
//   « E5*2 »      note de 2 temps          « C4+E4+G4*2 »  accord
//   « - » / « -*2 » silence                  « @.5 »        durée par défaut = 0,5 temps
//   « | »         barre de mesure (ignorée, pour la lisibilité)
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const toMidi = (s) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); if (!m) throw new Error('note ' + s); return 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };

function parse(str, hand) {
  const out = []; let t = 0, def = 1;
  for (const tok of str.trim().split(/\s+/)) {
    if (tok === '|') continue;
    if (tok[0] === '@') { def = +tok.slice(1); continue; }
    const [body, d] = tok.split('*'), dur = d ? +d : def;
    if (body !== '-') for (const n of body.split('+')) out.push({ m: toMidi(n), t, d: dur, hand });
    t += dur;
  }
  return { notes: out, len: t };
}

const RAW = [
  {
    id: 'lune', title: 'Au clair de la lune', by: 'Chanson française', level: 1, bpm: 100, beats: 4,
    rh: `C5 C5 C5 D5 | E5*2 D5*2 | C5 E5 D5 D5 | C5*4 | C5 C5 C5 D5 | E5*2 D5*2 | C5 E5 D5 D5 | C5*4 |
         D5 D5 D5 D5 | A4*2 A4*2 | D5 C5 B4 A4 | G4*4 | C5 C5 C5 D5 | E5*2 D5*2 | C5 E5 D5 D5 | C5*4`,
    lh: `C3+G3*4 | C3*2 G2*2 | C3*2 G2*2 | C3+G3*4 | C3+G3*4 | C3*2 G2*2 | C3*2 G2*2 | C3+G3*4 |
         D3+A3*4 | F3*4 | D3*2 D3*2 | G2+D3*4 | C3+G3*4 | C3*2 G2*2 | C3*2 G2*2 | C3+G3*4`,
  },
  {
    id: 'jacques', title: 'Frère Jacques (en canon)', by: 'Chanson traditionnelle', level: 1, bpm: 108, beats: 4,
    rh: `C5 D5 E5 C5 | C5 D5 E5 C5 | E5 F5 G5*2 | E5 F5 G5*2 | G5*.5 A5*.5 G5*.5 F5*.5 E5 C5 | G5*.5 A5*.5 G5*.5 F5*.5 E5 C5 | C5 G4 C5*2 | C5 G4 C5*2 | -*8`,
    lh: `-*8 | C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4*2 | E4 F4 G4*2 | G4*.5 A4*.5 G4*.5 F4*.5 E4 C4 | G4*.5 A4*.5 G4*.5 F4*.5 E4 C4 | C4 G3 C4*2 | C4 G3 C4*2`,
  },
  {
    id: 'maman', title: 'Ah ! vous dirai-je, maman', by: 'Chanson française', level: 1, bpm: 100, beats: 4,
    rh: `C5 C5 G5 G5 | A5 A5 G5*2 | F5 F5 E5 E5 | D5 D5 C5*2 | G5 G5 F5 F5 | E5 E5 D5*2 | G5 G5 F5 F5 | E5 E5 D5*2 |
         C5 C5 G5 G5 | A5 A5 G5*2 | F5 F5 E5 E5 | D5 D5 C5*2`,
    lh: `C3+G3*2 C3+G3*2 | F3+A3*2 C3+G3*2 | F3+A3*2 C3+G3*2 | G2+D3*2 C3*2 | C3+G3*2 F3+A3*2 | C3+G3*2 G2+D3*2 | C3+G3*2 F3+A3*2 | C3+G3*2 G2+D3*2 |
         C3+G3*2 C3+G3*2 | F3+A3*2 C3+G3*2 | F3+A3*2 C3+G3*2 | G2+D3*2 C3*2`,
  },
  {
    id: 'avignon', title: "Sur le pont d'Avignon", by: 'Chanson française', level: 1, bpm: 96, beats: 2,
    rh: `@.5 C5 C5 C5*1 | D5 D5 D5*1 | E5 F5 G5 C5 | B4 C5 D5 G4 | C5 C5 C5*1 | D5 D5 D5*1 | E5 F5 G5 C5 | D5 G4 C5*1 |
         C5 C5 C5*1 | D5 D5 D5*1 | E5 F5 G5 C5 | B4 C5 D5 G4 | C5 C5 C5*1 | D5 D5 D5*1 | E5 F5 G5 C5 | D5 G4 C5*1`,
    lh: `C3+G3*2 | G2+D3*2 | C3+G3*2 | G2+D3*2 | C3+G3*2 | G2+D3*2 | C3+G3*2 | G2 C3 |
         C3+G3*2 | G2+D3*2 | C3+G3*2 | G2+D3*2 | C3+G3*2 | G2+D3*2 | C3+G3*2 | G2 C3`,
  },
  {
    id: 'anniv', title: 'Joyeux anniversaire', by: 'Mildred & Patty Hill', level: 1, bpm: 96, beats: 3,
    rh: `G4*.75 G4*.25 | A4 G4 C5 | B4*2 G4*.75 G4*.25 | A4 G4 D5 | C5*2 G4*.75 G4*.25 |
         G5 E5 C5 | B4 A4 F5*.75 F5*.25 | E5 C5 D5 | C5*2`,
    lh: `-*1 | C3+G3*3 | G2+F3*3 | G2+F3*3 | C3+G3*3 |
         C3+G3*3 | F3+A3*3 | C3+G3*2 G2+F3 | C3+G3*2`,
  },
  {
    id: 'vent', title: 'Vive le vent', by: 'James Lord Pierpont', level: 1, bpm: 120, beats: 4,
    rh: `E5 E5 E5*2 | E5 E5 E5*2 | E5 G5 C5*1.5 D5*.5 | E5*4 | F5 F5 F5*1.5 F5*.5 | F5 E5 E5 E5*.5 E5*.5 | E5 D5 D5 E5 | D5*2 G5*2 |
         E5 E5 E5*2 | E5 E5 E5*2 | E5 G5 C5*1.5 D5*.5 | E5*4 | F5 F5 F5*1.5 F5*.5 | F5 E5 E5 E5*.5 E5*.5 | G5 G5 F5 D5 | C5*4`,
    lh: `C3+G3*4 | C3+G3*4 | C3+G3*4 | C3+G3*4 | F3+A3*4 | C3+G3*4 | D3+A3*4 | G2+D3*4 |
         C3+G3*4 | C3+G3*4 | C3+G3*4 | C3+G3*4 | F3+A3*4 | C3+G3*4 | G2+D3*2 G2+F3*2 | C3+G3*4`,
  },
  {
    id: 'alouette', title: 'Alouette', by: 'Chanson traditionnelle', level: 1, bpm: 104, beats: 4,
    rh: `C5*1.5 D5*.5 E5 E5 | D5*.5 C5*.5 D5*.5 E5*.5 C5 G4 | C5*1.5 D5*.5 E5 E5 | D5*.5 C5*.5 D5*.5 E5*.5 C5*2 |
         C5*1.5 D5*.5 E5 E5 | D5*.5 C5*.5 D5*.5 E5*.5 C5 G4 | C5*1.5 D5*.5 E5 E5 | D5*.5 C5*.5 D5*.5 E5*.5 C5*2`,
    lh: `C3+G3*4 | G2+D3*2 C3+G3*2 | C3+G3*4 | G2+D3*2 C3+G3*2 |
         C3+G3*4 | G2+D3*2 C3+G3*2 | C3+G3*4 | G2+D3*2 C3+G3*2`,
  },
  {
    id: 'nuit', title: 'Douce nuit', by: 'Franz Xaver Gruber', level: 1, bpm: 92, beats: 3,
    rh: `G4*1.5 A4*.5 G4 | E4*3 | G4*1.5 A4*.5 G4 | E4*3 | D5*2 D5 | B4*3 | C5*2 C5 | G4*3 |
         A4*2 A4 | C5*1.5 B4*.5 A4 | G4*1.5 A4*.5 G4 | E4*3 | A4*2 A4 | C5*1.5 B4*.5 A4 | G4*1.5 A4*.5 G4 | E4*3 |
         D5*2 D5 | F5*1.5 D5*.5 B4 | C5*3 | E5*3 | C5*1.5 G4*.5 E4 | G4*1.5 F4*.5 D4 | C4*3`,
    lh: `C3+G3*3 | C3+G3*3 | C3+G3*3 | C3+G3*3 | G2+D3*3 | G2+D3*3 | C3+G3*3 | C3+G3*3 |
         F2+C3*3 | F2+C3*3 | C3+G3*3 | C3+G3*3 | F2+C3*3 | F2+C3*3 | C3+G3*3 | C3+G3*3 |
         G2+D3*3 | G2+F3*3 | C3+G3*3 | C3+G3*3 | C3+G3*3 | G2+F3*3 | C3+G3*3`,
  },
  {
    id: 'sapin', title: 'Mon beau sapin', by: 'Chant de Noël allemand', level: 1, bpm: 92, beats: 3,
    rh: `D4 | G4*.75 G4*.25 G4*1.5 A4*.5 | B4*.75 B4*.25 B4*1.5 B4*.5 | A4 B4 C5 | F#4*2 A4 | G4*2 D5 |
         D5*.5 B4*.5 E5*1.5 D5*.5 | D5*.5 C5*.5 C5*1.5 C5*.5 | C5*.5 A4*.5 D5*1.5 C5*.5 | C5 B4 D4 |
         G4*.75 G4*.25 G4*1.5 A4*.5 | B4*.75 B4*.25 B4*1.5 B4*.5 | A4 B4 C5 | F#4*2 A4 | G4*2`,
    lh: `-*1 | G2+D3*3 | G2+D3*3 | D3+A3*3 | D3+A3*3 | G2+D3*3 |
         G2+D3*3 | A2+E3*3 | D3+A3*3 | G2+D3*3 |
         G2+D3*3 | G2+D3*3 | D3+A3*3 | D3+A3*3 | G2+D3*2`,
  },
  {
    id: 'revoir', title: "Ce n'est qu'un au revoir", by: 'Air traditionnel écossais', level: 1, bpm: 84, beats: 4,
    rh: `C4 | F4*1.5 F4*.5 F4 A4 | G4*1.5 F4*.5 G4 A4*.5 G4*.5 | F4*1.5 F4*.5 A4 C5 | D5*3 D5 |
         C5*1.5 A4*.5 A4 F4 | G4*1.5 F4*.5 G4 A4*.5 G4*.5 | F4*1.5 D4*.5 D4 C4 | F4*3 D5 |
         C5*1.5 A4*.5 A4 F4 | G4*1.5 F4*.5 G4 D5 | C5*1.5 A4*.5 A4 C5 | D5*3 F5 |
         C5*1.5 A4*.5 A4 F4 | G4*1.5 F4*.5 G4 A4*.5 G4*.5 | F4*1.5 D4*.5 D4 C4 | F4*3`,
    lh: `-*1 | F2+C3*4 | C3+G3*4 | F2+C3*4 | Bb2+F3*4 |
         F2+C3*4 | C3+G3*4 | D3+A3*2 C3+G3*2 | F2+C3*4 |
         F2+C3*4 | C3+G3*4 | F2+C3*4 | Bb2+F3*4 |
         F2+C3*4 | C3+G3*4 | D3+A3*2 C3+G3*2 | F2+C3*3`,
  },
  {
    id: 'grace', title: 'Amazing Grace', by: 'Hymne traditionnel', level: 1, bpm: 80, beats: 3,
    rh: `D4 | G4*2 B4*.5 G4*.5 | B4*2 A4 | G4*2 E4 | D4*2 D4 | G4*2 B4*.5 G4*.5 | B4*2 A4 | D5*3 |
         D5*2 B4 | D5*2 B4*.5 D5*.5 | B4*2 G4 | D4*2 E4 | G4*2 D4 | G4*2 B4*.5 G4*.5 | B4*2 A4 | G4*2`,
    lh: `-*1 | G2+D3*3 | G2+D3*3 | C3+G3*3 | G2+D3*3 | G2+D3*3 | G2+D3*3 | D3+A3*3 |
         G2+D3*3 | G2+D3*3 | G2+D3*3 | C3+G3*3 | G2+D3*3 | G2+D3*3 | D3+A3*3 | G2+D3*2`,
  },
  {
    id: 'largo', title: 'Symphonie du Nouveau Monde (Largo)', by: 'Antonín Dvořák', level: 1, bpm: 60, beats: 4,
    rh: `E5*1.5 G5*.5 G5*2 | E5*1.5 D5*.5 C5*2 | D5*1.5 E5*.5 G5*1.5 E5*.5 | D5*4 |
         E5*1.5 G5*.5 G5*2 | E5*1.5 D5*.5 C5*2 | D5*1.5 E5*.5 D5*1.5 C5*.5 | C5*4`,
    lh: `C3+G3*4 | C3+G3*2 A2+E3*2 | G2+D3*4 | G2+D3*4 |
         C3+G3*4 | C3+G3*2 A2+E3*2 | G2+D3*2 G2+F3*2 | C3+G3*4`,
  },
  {
    id: 'joie', title: 'Ode à la joie', by: 'Ludwig van Beethoven', level: 2, bpm: 104, beats: 4,
    rh: `E5 E5 F5 G5 | G5 F5 E5 D5 | C5 C5 D5 E5 | E5*1.5 D5*.5 D5*2 | E5 E5 F5 G5 | G5 F5 E5 D5 | C5 C5 D5 E5 | D5*1.5 C5*.5 C5*2 |
         D5 D5 E5 C5 | D5 E5*.5 F5*.5 E5 C5 | D5 E5*.5 F5*.5 E5 D5 | C5 D5 G4*2 | E5 E5 F5 G5 | G5 F5 E5 D5 | C5 C5 D5 E5 | D5*1.5 C5*.5 C5*2`,
    lh: `C3+G3*4 | G2+D3*4 | C3+G3*4 | G2+D3*4 | C3+G3*4 | G2+D3*4 | C3+G3*4 | G2*2 C3*2 |
         G2+D3*4 | C3+G3*4 | G2+D3*4 | C3*2 G2*2 | C3+G3*4 | G2+D3*4 | C3+G3*4 | G2*2 C3*2`,
  },
  {
    id: 'canon', title: 'Canon en ré', by: 'Johann Pachelbel', level: 2, bpm: 76, beats: 4,
    rh: `-*16 | F#5*2 E5*2 D5*2 C#5*2 | B4*2 A4*2 B4*2 C#5*2 | D5*2 C#5*2 B4*2 A4*2 | G4*2 F#4*2 G4*2 E4*2 |
         D5 F#5 A5 G5 | F#5 D5 F#5 E5 | D5 B4 D5 A5 | G5 B5 A5 G5 | F#5*4 | -*4`,
    lh: `D3*2 A2*2 B2*2 F#2*2 | G2*2 D2*2 G2*2 A2*2 | D3*2 A2*2 B2*2 F#2*2 | G2*2 D2*2 G2*2 A2*2 | D3*2 A2*2 B2*2 F#2*2 | G2*2 D2*2 G2*2 A2*2 |
         D3*2 A2*2 B2*2 F#2*2 | G2*2 D2*2 G2*2 A2*2 | D3+A3*4 | -*4`,
  },
  {
    id: 'brahms', title: 'Berceuse', by: 'Johannes Brahms', level: 2, bpm: 84, beats: 3,
    rh: `E4*.5 E4*.5 | G4*2 E4*.5 E4*.5 | G4*2 E4*.5 G4*.5 | C5 B4*1.5 A4*.5 | A4 G4 D4*.5 E4*.5 |
         F4 D4 D4*.5 E4*.5 | F4*2 D4*.5 F4*.5 | B4*.5 A4*.5 G4 B4 | C5*2 C4*.5 C4*.5 |
         C5*2 A4*.5 F4*.5 | G4*2 E4*.5 C4*.5 | F4 G4 A4 | G4*2 C4*.5 C4*.5 |
         C5*2 A4*.5 F4*.5 | G4*2 E4*.5 C4*.5 | F4 E4 D4 | C4*2`,
    lh: `-*1 | C3 E3+G3 E3+G3 | C3 E3+G3 E3+G3 | C3 E3+G3 E3+G3 | G2 D3+F3 D3+F3 |
         G2 D3+F3 D3+F3 | G2 D3+F3 D3+F3 | G2 D3+F3 D3+F3 | C3 E3+G3 E3+G3 |
         F2 A2+C3 A2+C3 | C3 E3+G3 E3+G3 | G2 D3+F3 D3+F3 | C3 E3+G3 E3+G3 |
         F2 A2+C3 A2+C3 | C3 E3+G3 E3+G3 | G2 D3+F3 D3+F3 | C3+G3*2`,
  },
  {
    id: 'green', title: 'Greensleeves', by: 'Air anglais traditionnel', level: 2, bpm: 104, beats: 3,
    rh: `A4 | C5*2 D5 | E5*1.5 F5*.5 E5 | D5*2 B4 | G4*1.5 A4*.5 B4 | C5*2 A4 | A4*1.5 G#4*.5 A4 | B4*2 G#4 | E4*2 A4 |
         C5*2 D5 | E5*1.5 F5*.5 E5 | D5*2 B4 | G4*1.5 A4*.5 B4 | C5*1.5 B4*.5 A4 | G#4*1.5 F#4*.5 G#4 | A4*3 |
         G5*3 | G5*1.5 F#5*.5 E5 | D5*2 B4 | G4*1.5 A4*.5 B4 | C5*2 A4 | A4*1.5 G#4*.5 A4 | B4*2 G#4 | E4*3 |
         G5*3 | G5*1.5 F#5*.5 E5 | D5*2 B4 | G4*1.5 A4*.5 B4 | C5*1.5 B4*.5 A4 | G#4*1.5 F#4*.5 G#4 | A4*2`,
    lh: `-*1 | A2 E3+A3 E3+A3 | C3 E3+G3 E3+G3 | G2 B2+D3 B2+D3 | E2 G3+B3 G3+B3 | A2 E3+A3 E3+A3 | E2 G#3+B3 G#3+B3 | E2 G#3+B3 G#3+B3 | E2 G#3+B3 G#3+B3 |
         A2 E3+A3 E3+A3 | C3 E3+G3 E3+G3 | G2 B2+D3 B2+D3 | E2 G3+B3 G3+B3 | A2 E3+A3 E3+A3 | E2 G#3+B3 G#3+B3 | A2 E3+A3 E3+A3 |
         C3 E3+G3 E3+G3 | E2 G3+B3 G3+B3 | G2 B2+D3 B2+D3 | E2 G3+B3 G3+B3 | A2 E3+A3 E3+A3 | E2 G#3+B3 G#3+B3 | E2 G#3+B3 G#3+B3 | E2 G#3+B3 G#3+B3 |
         C3 E3+G3 E3+G3 | E2 G3+B3 G3+B3 | G2 B2+D3 B2+D3 | E2 G3+B3 G3+B3 | A2 E3+A3 E3+A3 | E2 G#3+B3 G#3+B3 | A2+E3*2`,
  },
  {
    id: 'menuet', title: 'Menuet en sol', by: 'Christian Petzold', level: 2, bpm: 112, beats: 3,
    rh: `D5 G4*.5 A4*.5 B4*.5 C5*.5 | D5 G4 G4 | E5 C5*.5 D5*.5 E5*.5 F#5*.5 | G5 G4 G4 |
         C5 D5*.5 C5*.5 B4*.5 A4*.5 | B4 C5*.5 B4*.5 A4*.5 G4*.5 | F#4 G4*.5 A4*.5 B4*.5 G4*.5 | A4*3 |
         D5 G4*.5 A4*.5 B4*.5 C5*.5 | D5 G4 G4 | E5 C5*.5 D5*.5 E5*.5 F#5*.5 | G5 G4 G4 |
         C5 D5*.5 C5*.5 B4*.5 A4*.5 | B4 C5*.5 B4*.5 A4*.5 G4*.5 | A4 B4*.5 A4*.5 G4*.5 F#4*.5 | G4*3`,
    lh: `G2+D3*2 A2 | B2*3 | C3*3 | B2*3 |
         A2*3 | G2*3 | D3 B2 G2 | D3+F#3*3 |
         G2+D3*2 A2 | B2*3 | C3*3 | B2*3 |
         A2*3 | G2*3 | D3+F#3*3 | G2+D3*3`,
  },
  {
    id: 'gymno', title: 'Gymnopédie n° 1', by: 'Erik Satie', level: 2, bpm: 76, beats: 3,
    rh: `-*3 | -*3 | -*3 | -*3 | -*1 F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | A4*3 | F#4*3 | -*3 |
         -*1 F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | A4*3 | F#4*3 | F#4+A4+D5*3`,
    lh: `G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2 A3+C#4*2 |
         G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2 A3+C#4*2 | G2 B3+D4*2 | D2+A3+D4*3`,
  },
  {
    id: 'scarbo', title: 'Scarborough Fair', by: 'Ballade anglaise traditionnelle', level: 2, bpm: 100, beats: 3,
    rh: `D4*2 D4 | A4*2 A4 | E4*1.5 F4*.5 E4 | D4*3 | -*1 A4 C5 | D5*2 C5 | A4 B4 G4 | A4*3 |
         -*2 D5 | D5*2 D5 | C5*2 A4 | A4 G4 F4 | E4 C4*2 | D4*2 A4 | G4*2 F4 | E4 D4 C4 | D4*3`,
    lh: `D3+A3*3 | D3+A3*3 | C3+G3*3 | D3+A3*3 | F2+C3*3 | C3+G3*3 | G2+D3*3 | A2+E3*3 |
         D3+A3*3 | D3+A3*3 | F2+C3*3 | D3+A3*3 | C3+G3*3 | D3+A3*3 | G2+D3*3 | C3+G3*3 | D3+A3*3`,
  },
  {
    id: 'prelude', title: 'Prélude en do (BWV 846)', by: 'Jean-Sébastien Bach', level: 2, bpm: 66, beats: 4,
    // début du 1er prélude du Clavier bien tempéré : chaque mesure = un accord arpégé deux fois
    rh: `@.25 -*.5 G4 C5 E5 G4 C5 E5 -*.5 G4 C5 E5 G4 C5 E5 | -*.5 A4 D5 F5 A4 D5 F5 -*.5 A4 D5 F5 A4 D5 F5 |
         -*.5 G4 D5 F5 G4 D5 F5 -*.5 G4 D5 F5 G4 D5 F5 | -*.5 G4 C5 E5 G4 C5 E5 -*.5 G4 C5 E5 G4 C5 E5 |
         -*.5 A4 E5 A5 A4 E5 A5 -*.5 A4 E5 A5 A4 E5 A5 | -*.5 F#4 A4 D5 F#4 A4 D5 -*.5 F#4 A4 D5 F#4 A4 D5 |
         -*.5 G4 D5 G5 G4 D5 G5 -*.5 G4 D5 G5 G4 D5 G5 | -*.5 E4 G4 C5 E4 G4 C5 -*.5 E4 G4 C5 E4 G4 C5 |
         -*.5 E4 G4 C5 E4 G4 C5 -*.5 E4 G4 C5 E4 G4 C5 | -*.5 D4 F#4 C5 D4 F#4 C5 -*.5 D4 F#4 C5 D4 F#4 C5 |
         -*.5 D4 G4 B4 D4 G4 B4 -*.5 D4 G4 B4 D4 G4 B4 | C4+E4+G4+C5*4`,
    lh: `@.25 C3 E3*1.75 C3 E3*1.75 | C3 D3*1.75 C3 D3*1.75 | B2 D3*1.75 B2 D3*1.75 | C3 E3*1.75 C3 E3*1.75 |
         C3 E3*1.75 C3 E3*1.75 | C3 D3*1.75 C3 D3*1.75 | B2 D3*1.75 B2 D3*1.75 | B2 C3*1.75 B2 C3*1.75 |
         A2 C3*1.75 A2 C3*1.75 | D2 A2*1.75 D2 A2*1.75 | G2 B2*1.75 G2 B2*1.75 | C2+C3*4`,
  },
  {
    id: 'korob', title: 'Korobeïniki', by: 'Chanson populaire russe', level: 2, bpm: 112, beats: 4,
    rh: `E5 B4*.5 C5*.5 D5 C5*.5 B4*.5 | A4 A4*.5 C5*.5 E5 D5*.5 C5*.5 | B4*1.5 C5*.5 D5 E5 | C5 A4 A4*2 |
         -*.5 D5 F5*.5 A5 G5*.5 F5*.5 | E5*1.5 C5*.5 E5 D5*.5 C5*.5 | B4 B4*.5 C5*.5 D5 E5 | C5 A4 A4 -*1 |
         E5 B4*.5 C5*.5 D5 C5*.5 B4*.5 | A4 A4*.5 C5*.5 E5 D5*.5 C5*.5 | B4*1.5 C5*.5 D5 E5 | C5 A4 A4*2 |
         -*.5 D5 F5*.5 A5 G5*.5 F5*.5 | E5*1.5 C5*.5 E5 D5*.5 C5*.5 | B4 B4*.5 C5*.5 D5 E5 | C5 A4 A4*2`,
    lh: `E2 E3 E2 E3 | A2 A3 A2 A3 | G#2 G#3 G#2 G#3 | A2 A3 A2 A3 |
         D2 D3 D2 D3 | C2 C3 C2 C3 | E2 E3 E2 E3 | A2 A3 A2*2 |
         E2 E3 E2 E3 | A2 A3 A2 A3 | G#2 G#3 G#2 G#3 | A2 A3 A2 A3 |
         D2 D3 D2 D3 | C2 C3 C2 C3 | E2 E3 E2 E3 | A2+E3*4`,
  },
  {
    id: 'cinq', title: 'Symphonie n° 5 (début)', by: 'Ludwig van Beethoven', level: 2, bpm: 120, beats: 2,
    rh: `@.5 -*.5 G4 G4 G4 | Eb4*2 | -*2 | -*.5 F4 F4 F4 | D4*2 | -*2 |
         -*.5 G4 G4 G4 | Ab4 Ab4 Ab4 G4 | Eb5 Eb5 Eb5 C5 | -*.5 G4 G4 G4 | Ab4 Ab4 Ab4 G4 | F5 F5 F5 D5 |
         -*.5 G4 G4 G4 | Eb4*2 | -*.5 F4 F4 F4 | D4*2 | C4+Eb4+G4*2`,
    lh: `@.5 -*.5 G3 G3 G3 | Eb3*2 | -*2 | -*.5 F3 F3 F3 | D3*2 | -*2 |
         C3*2 | F2+C3*2 | C3+G3*2 | G2+D3*2 | G2+F3*2 | G2+F3*2 |
         -*.5 G3 G3 G3 | Eb3*2 | -*.5 F3 F3 F3 | D3*2 | C2+C3*2`,
  },
  {
    id: 'nacht', title: 'Petite musique de nuit (début)', by: 'Wolfgang Amadeus Mozart', level: 2, bpm: 112, beats: 4,
    rh: `G5*1 -*.5 D5*.5 G5*1 -*.5 D5*.5 | G5*.5 D5*.5 G5*.5 B5*.5 D6*2 | C6*1 -*.5 A5*.5 C6*1 -*.5 A5*.5 | C6*.5 A5*.5 F#5*.5 A5*.5 D5*2 |
         G4+B4+D5+G5*2 -*2`,
    lh: `G3*1 -*.5 D3*.5 G3*1 -*.5 D3*.5 | G3*.5 D3*.5 G3*.5 B3*.5 D4*2 | C4*1 -*.5 A3*.5 C4*1 -*.5 A3*.5 | C4*.5 A3*.5 F#3*.5 A3*.5 D3*2 |
         G2+D3+G3*2 -*2`,
  },
  {
    id: 'elise', title: 'La Lettre à Élise', by: 'Ludwig van Beethoven', level: 3, bpm: 150, beats: 3,
    // une croche = 1 temps (mesure à 3/8)
    rh: `@.5 E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4*1 - C4 E4 A4 | B4*1 - E4 G#4 B4 | C5*1 - E4 E5 D#5 |
         E5 D#5 E5 B4 D5 C5 | A4*1 - C4 E4 A4 | B4*1 - E4 C5 B4 | A4*1 - B4 C5 D5 |
         E5*1.5 G4 F5 E5 | D5*1.5 F4 E5 D5 | C5*1.5 E4 D5 C5 | B4*1 - E4 E5 D#5 |
         E5 D#5 E5 B4 D5 C5 | A4*1 - C4 E4 A4 | B4*1 - E4 C5 B4 | A4*3`,
    lh: `@.5 -*1 | -*3 | A2 E3 A3 -*1.5 | E2 E3 G#3 -*1.5 | A2 E3 A3 -*1.5 |
         -*3 | A2 E3 A3 -*1.5 | E2 E3 G#3 -*1.5 | A2 E3 A3 -*1.5 |
         C3 G3 C4 -*1.5 | G2 G3 B3 -*1.5 | A2 E3 A3 -*1.5 | E2 E3 E4 -*1.5 |
         -*3 | A2 E3 A3 -*1.5 | E2 E3 G#3 -*1.5 | A2+E3+A3*3`,
  },
  {
    id: 'turque', title: 'Marche turque', by: 'Wolfgang Amadeus Mozart', level: 3, bpm: 112, beats: 2,
    // thème du Rondo alla turca, version simplifiée
    rh: `@.25 B4 A4 G#4 A4 | C5*.5 -*.5 D5 C5 B4 C5 | E5*.5 -*.5 F5 E5 D#5 E5 | B5 A5 G#5 A5 B5 A5 G#5 A5 | C6*1 A5*.5 C6*.5 |
         @.5 B5 A5 G#5 A5 | B5 A5 G#5 A5 | B5 A5 G#5 F#5 | E5*1 @.25 B4 A4 G#4 A4 |
         C5*.5 -*.5 D5 C5 B4 C5 | E5*.5 -*.5 F5 E5 D#5 E5 | B5 A5 G#5 A5 B5 A5 G#5 A5 | C6*1 A5*.5 C6*.5 |
         @.5 B5 A5 G#5 A5 | E5 F5 D5 C5 | B4*.25 C5*.25 B4*.25 A4*.25 G#4 B4 | A4*2`,
    lh: `@.5 -*1 | A3 C4+E4 C4+E4 C4+E4 | A3 C4+E4 C4+E4 C4+E4 | A3 C4+E4 A3 C4+E4 | A3 C4+E4 A3 C4+E4 |
         E3 G#3+B3 E3 G#3+B3 | E3 G#3+B3 E3 G#3+B3 | E3 G#3+B3 E3 G#3+B3 | E3*1 -*1 |
         A3 C4+E4 C4+E4 C4+E4 | A3 C4+E4 C4+E4 C4+E4 | A3 C4+E4 A3 C4+E4 | A3 C4+E4 A3 C4+E4 |
         E3 G#3+B3 E3 G#3+B3 | A3 D4+F4 F3 A3 | E3 G#3+B3 E3 E3 | A2+A3*2`,
  },
  {
    id: 'troll', title: 'Dans l’antre du roi de la montagne', by: 'Edvard Grieg', level: 3, bpm: 120, beats: 4,
    rh: `@.5 B4 C#5 D5 E5 F#5 D5 F#5*1 | F5 C#5 F5*1 E5 C5 E5*1 | B4 C#5 D5 E5 F#5 D5 F#5 B5 | A5 F#5 D5 F#5 A5*2 |
         B4 C#5 D5 E5 F#5 D5 F#5*1 | F5 C#5 F5*1 E5 C5 E5*1 | B4 C#5 D5 E5 F#5 D5 F#5 B5 | A5 F#5 D5 F#5 A5*2 |
         F#4 G#4 A#4 B4 C#5 A#4 C#5*1 | D5 A#4 D5*1 C#5 A4 C#5*1 | F#4 G#4 A#4 B4 C#5 A#4 C#5 F#5 | E5 C#5 A#4 C#5 E5*2 |
         B4 C#5 D5 E5 F#5 D5 F#5*1 | F5 C#5 F5*1 E5 C5 E5*1 | B4 C#5 D5 E5 F#5 D5 F#5 B5 | F#5 D5 F#5 D5 B4*2`,
    lh: `B2 F#3 B2 F#3 | C#3 G#3 C3 G3 | B2 F#3 B2 F#3 | D3 A3 D3 A3 |
         B2 F#3 B2 F#3 | C#3 G#3 C3 G3 | B2 F#3 B2 F#3 | D3 A3 D3 A3 |
         F#2 C#3 F#2 C#3 | F#2 C#3 F#2 C#3 | F#2 C#3 F#2 C#3 | F#2 C#3 F#2 C#3 |
         B2 F#3 B2 F#3 | C#3 G#3 C3 G3 | B2 F#3 B2 F#3 | F#2 C#3 B2+F#3*2`,
  },
  {
    id: 'cancan', title: 'French cancan', by: 'Jacques Offenbach', level: 3, bpm: 100, beats: 2,
    // « Galop infernal » d'Orphée aux Enfers
    rh: `@.25 C5*1 D5 F5 E5 D5 | G5*.5 G5*.5 G5 A5 E5 F5 | D5*.5 D5*.5 D5 F5 E5 D5 | C5 C6 B5 A5 G5 F5 E5 D5 |
         C5*1 D5 F5 E5 D5 | G5*.5 G5*.5 G5 A5 E5 F5 | D5*.5 D5*.5 D5 F5 E5 D5 | C5 G5 D5 E5 C5*1 |
         C5*1 D5 F5 E5 D5 | G5*.5 G5*.5 G5 A5 E5 F5 | D5*.5 D5*.5 D5 F5 E5 D5 | C5 C6 B5 A5 G5 F5 E5 D5 |
         C5*1 D5 F5 E5 D5 | G5*.5 G5*.5 G5 A5 E5 F5 | D5*.5 D5*.5 D5 F5 E5 D5 | C5 G5 D5 E5 C5*1`,
    lh: `@.5 C3 E3+G3 C3 E3+G3 | C3 E3+G3 C3 E3+G3 | G2 F3+B3 G2 F3+B3 | G2 F3+B3 G2 F3+B3 |
         C3 E3+G3 C3 E3+G3 | C3 E3+G3 C3 E3+G3 | G2 F3+B3 G2 F3+B3 | G2 F3+B3 C3*1 |
         C3 E3+G3 C3 E3+G3 | C3 E3+G3 C3 E3+G3 | G2 F3+B3 G2 F3+B3 | G2 F3+B3 G2 F3+B3 |
         C3 E3+G3 C3 E3+G3 | C3 E3+G3 C3 E3+G3 | G2 F3+B3 G2 F3+B3 | G2 F3+B3 C3*1`,
  },
];

export const SONGS = RAW.map((s) => {
  const r = parse(s.rh, 'R'), l = parse(s.lh, 'L');
  const notes = [...r.notes, ...l.notes].sort((a, b) => a.t - b.t || a.m - b.m);
  const spb = 60 / s.bpm;
  notes.forEach((n) => { n.time = n.t * spb; n.dur = n.d * spb; });
  return { ...s, notes, length: Math.max(r.len, l.len) * spb, spb };
});
