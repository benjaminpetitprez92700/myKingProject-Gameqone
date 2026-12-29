// Vérifie le moteur de paie contre les bulletins exemples d'Audiens (« Nouveautés réglementaires 2026 », artiste, 1 cachet de 400 € brut).
import { computeFiche } from '../www/js/paie/calc.js';
let bad = 0;
const ok = (name, got, exp, tol = 0.005) => { const g = Math.abs(got - exp) <= tol; if (!g) bad++; console.log(`${g ? '✔' : '✘'} ${name} : ${got} (attendu ${exp})`); };
const fiche = { id: 'x', date: '2026-01-10', salarie: 'a', mode: 'brut', montant: 400, cachets: 1, jours: 1 };
for (const [idcc, at, pat] of [['1285', 1.3, 227.07], ['3090', 1.7, 223.99 - 0.2]]) {
  const S = { emp: { idcc, atmp: at }, salaries: [{ id: 'a', type: 'artiste', metier: 'aucun' }], fiches: [] };
  const c = computeFiche(fiche, S), L = (id) => c.lines.find((l) => l.id === id);
  ok(`[${idcc}] cotisations salarié hors CSG/CRDS non déductible`, +(c.totS - L('csgn').mS).toFixed(2), 76.46);
  ok(`[${idcc}] CSG/CRDS non déductible`, L('csgn').mS, 11.47);
  ok(`[${idcc}] base CSG`, c.baseCSG, 395.44);
  ok(`[${idcc}] base vieillesse plafonnée (12 × 30 €)`, L('vieilP').baseAmt, 360);
  ok(`[${idcc}] net imposable`, c.netImposable, 323.54);
  ok(`[${idcc}] cotisations employeur (écart FNAL Audiens ≤ 0,05 €)`, c.totP, pat, 0.05);
}
// net → brut au centime
const S = { emp: { idcc: '3090' }, salaries: [{ id: 'm', type: 'artiste', metier: 'musicien' }, { id: 't', type: 'technicien', metier: 'aucun' }], fiches: [] };
ok('musicien 300 € net (calcul inverse)', computeFiche({ id: 'y', date: '2027-01-06', salarie: 'm', mode: 'net', montant: 300, cachets: 1 }, S).netPaye, 300);
ok('abattement musicien 2027 = 14 %', computeFiche({ id: 'y', date: '2027-01-06', salarie: 'm', mode: 'brut', montant: 400, cachets: 1 }, S).tDfs, 14);
ok('technicien 300 € net (calcul inverse)', computeFiche({ id: 'z', date: '2026-06-06', salarie: 't', mode: 'net', montant: 300, heures: 10, jours: 1 }, S).netPaye, 300);
if (bad) { console.error(`${bad} écart(s) avec les exemples Audiens`); process.exit(1); }
console.log('Paie : moteur conforme aux exemples Audiens 2026.');
