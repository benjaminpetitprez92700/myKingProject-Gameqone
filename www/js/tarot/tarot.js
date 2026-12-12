// Compteur de points pour le tarot à 5 joueurs (méthode de la maison ; anciennes manches au barème FFT).

export const CONTRACTS = [
  { id: 'petite', name: 'Petite', mult: 1 },
  { id: 'pousse', name: 'Pousse', mult: 2 },
  { id: 'garde', name: 'Garde', mult: 2 },
  { id: 'sans', name: 'Garde sans', mult: 4 },
  { id: 'contre', name: 'Garde contre', mult: 6 },
];
export const REQUIRED = [56, 51, 41, 36];               // points à faire selon le nombre de bouts
export const POIGNEES = { none: 0, simple: 20, double: 30, triple: 40 };
export const CHELEMS = { none: 0, annonceReussi: 400, nonAnnonceReussi: 200, annonceChute: -200 };

// Méthode de la maison (manches enregistrées avec v: 2) :
// contrat (Petite 10, Pousse 20, Garde 40, Garde sans 80, Garde contre 160) + écart arrondi à la dizaine
// (4,5 → 0 ; 5 → 10). Le preneur marque double, son partenaire simple, chaque défenseur paie.
// Annonces (poignée, petit au bout, chelem) : seul celui qui l'a marque la prime, payée par chacun des autres.
export const HOUSE = { petite: 10, pousse: 20, garde: 40, sans: 80, contre: 160 };
export const PETIT_AU_BOUT = 10;
// misère (pas d'atout ou pas d'honneur) : chacun des autres paie 10 (+40 / −10 à 5 joueurs) ; un joueur peut en avoir deux
export const MISERE = 10;
// poignées de la maison : chacun des autres paie 10 / 20 / 30 (soit +40 / +80 / +120 pour celui qui la montre)
export const HOUSE_POIGNEES = { none: 0, simple: 10, double: 20, triple: 30 };
export const roundTen = (x) => Math.round(Math.abs(x) / 10 + 1e-9) * 10;

// prime d'annonce : le joueur la gagne de chacun des autres
function bonus(scores, who, value) {
  if (who == null || !value) return;
  scores.forEach((_, i) => { scores[i] += i === who ? value * (scores.length - 1) : -value; });
}

// Calcule les points de chaque joueur pour une manche.
// r = { v, taker, partner (index ou null = seul), contract, bouts, points, petit (index du joueur ou 'none'),
//       poignees ({ index: 'simple'|'double'|'triple' }, plusieurs joueurs possibles),
//       miseres ({ index: nombre }), chelem } — anciennes manches : poignee + poigneeBy
export function scoreRound(r, n = 5) {
  if (r.v !== 2) return scoreLegacy(r, n);
  // saisie simple : gagné / perdu + écart ; sinon (anciennes saisies) à partir des points et des bouts
  const need = r.gap != null ? null : REQUIRED[r.bouts];
  const diff = r.gap != null ? (r.won ? 1 : -1) * Math.abs(r.gap) : r.points - need;
  const made = r.gap != null ? !!r.won : diff >= 0;
  const sign = made ? 1 : -1;
  const ecart = roundTen(diff);
  const att = sign * (HOUSE[r.contract] + ecart);
  const scores = new Array(n).fill(-att);
  const alone = r.partner == null || r.partner === r.taker;
  if (alone) scores[r.taker] = att * (n - 1);
  else { scores[r.taker] = att * 2; scores[r.partner] = att; }
  if (r.petit != null && r.petit !== 'none') bonus(scores, +r.petit, PETIT_AU_BOUT);
  if (r.poignees) Object.entries(r.poignees).forEach(([i, k]) => bonus(scores, +i, HOUSE_POIGNEES[k] || 0));
  else if (r.poignee && r.poignee !== 'none') bonus(scores, r.poigneeBy ?? r.taker, HOUSE_POIGNEES[r.poignee]);
  if (r.miseres) Object.entries(r.miseres).forEach(([i, c]) => bonus(scores, +i, MISERE * (+c || 0)));
  if (r.chelem && r.chelem !== 'none') bonus(scores, r.taker, CHELEMS[r.chelem]);
  return { scores, made, diff, need, att, ecart, value: HOUSE[r.contract] };
}

// anciennes manches (avant la méthode de la maison) : calcul FFT d'origine, inchangé
function scoreLegacy(r, n = 5) {
  const c = CONTRACTS.find((x) => x.id === r.contract) || CONTRACTS[1];
  // saisie simple : gagné / perdu + écart ; sinon (anciennes saisies) à partir des points et des bouts
  const need = r.gap != null ? null : REQUIRED[r.bouts];
  const diff = r.gap != null ? (r.won ? 1 : -1) * Math.abs(r.gap) : r.points - need;
  const made = r.gap != null ? !!r.won : diff >= 0;
  const sign = made ? 1 : -1;
  const base = (25 + Math.round(Math.abs(diff))) * c.mult;
  const petit = r.petit === 'att' ? 10 * c.mult : r.petit === 'def' ? -10 * c.mult : 0;
  const poignee = POIGNEES[r.poignee || 'none'] * sign;      // la prime va au camp gagnant
  const chelem = CHELEMS[r.chelem || 'none'];
  const att = sign * base + petit + poignee + chelem;     // ce que gagne (ou perd) chaque « part » de l'attaque
  const scores = new Array(n).fill(-att);
  const alone = r.partner == null || r.partner === r.taker;
  if (alone) scores[r.taker] = att * (n - 1);
  else { scores[r.taker] = att * 2; scores[r.partner] = att; }
  return { scores, made, diff, need, att, ecart: Math.round(Math.abs(diff)), value: (25) * c.mult };
}

export function totals(game) {
  const t = new Array(game.players.length).fill(0);
  for (const r of game.rounds) scoreRound(r, game.players.length).scores.forEach((s, i) => (t[i] += s));
  return t;
}
