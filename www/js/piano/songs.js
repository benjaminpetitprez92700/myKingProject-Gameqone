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
];

export const SONGS = RAW.map((s) => {
  const r = parse(s.rh, 'R'), l = parse(s.lh, 'L');
  const notes = [...r.notes, ...l.notes].sort((a, b) => a.t - b.t || a.m - b.m);
  const spb = 60 / s.bpm;
  notes.forEach((n) => { n.time = n.t * spb; n.dur = n.d * spb; });
  return { ...s, notes, length: Math.max(r.len, l.len) * spb, spb };
});
