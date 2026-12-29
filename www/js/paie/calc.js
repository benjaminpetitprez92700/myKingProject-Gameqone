// Fiche de paye — calcul des bulletins d'artistes musiciens (intermittents, payés au cachet).
// ⚠️ Les taux ci-dessous sont des valeurs indicatives : ils changent chaque année et doivent être vérifiés
// (URSSAF, Audiens, France Travail spectacle, Congés Spectacles, AFDAS). Ils sont tous modifiables dans les réglages.

// r : taux réduit « artistes du spectacle » (70 % du taux normal) quand l'option est activée
// base : 'brut' ou 'csg' (98,25 % du brut)
export const DEFAULT_RATES = [
  { id: 'maladie', group: 'Santé', label: 'Sécurité sociale maladie, maternité, invalidité, décès', sal: 0, pat: 7.0, r: true },
  { id: 'atmp', group: 'Accidents du travail', label: 'Accidents du travail et maladies professionnelles', sal: 0, pat: 1.3, r: true },
  { id: 'vieilP', group: 'Retraite', label: 'Sécurité sociale vieillesse plafonnée', sal: 6.9, pat: 8.55, r: true },
  { id: 'vieilD', group: 'Retraite', label: 'Sécurité sociale vieillesse déplafonnée', sal: 0.4, pat: 2.02, r: true },
  { id: 'rc', group: 'Retraite', label: 'Retraite complémentaire Audiens (tranche 1)', sal: 3.15, pat: 4.72 },
  { id: 'ceg', group: 'Retraite', label: "Contribution d'équilibre général (CEG T1)", sal: 0.86, pat: 1.29 },
  { id: 'af', group: 'Famille', label: 'Allocations familiales', sal: 0, pat: 3.45, r: true },
  { id: 'chom', group: 'Assurance chômage', label: 'Assurance chômage intermittents (annexe 10)', sal: 2.4, pat: 9.05 },
  { id: 'ags', group: 'Assurance chômage', label: 'AGS (garantie des salaires)', sal: 0, pat: 0.25 },
  { id: 'fnal', group: 'Autres contributions', label: 'FNAL', sal: 0, pat: 0.1, r: true },
  { id: 'csa', group: 'Autres contributions', label: 'Contribution solidarité autonomie', sal: 0, pat: 0.3 },
  { id: 'cfp', group: 'Formation', label: 'Formation professionnelle intermittents (AFDAS)', sal: 0, pat: 2.1 },
  { id: 'cs', group: 'Congés Spectacles', label: 'Caisse des Congés Spectacles', sal: 0, pat: 15.5 },
  { id: 'csgd', group: 'CSG / CRDS', label: 'CSG déductible de l’impôt sur le revenu', sal: 6.8, pat: 0, base: 'csg' },
  { id: 'csgn', group: 'CSG / CRDS', label: 'CSG non déductible de l’impôt sur le revenu', sal: 2.4, pat: 0, base: 'csg', nd: true },
  { id: 'crds', group: 'CSG / CRDS', label: 'CRDS non déductible', sal: 0.5, pat: 0, base: 'csg', nd: true },
];
export const CSG_BASE = 0.9825;

export const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
export const eur = (x) => (x ?? 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
export const pct = (x) => (x ?? 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 3 }) + ' %';

function rates(S) {
  const k = S.reduit !== false ? 0.7 : 1;
  return (S.rates || DEFAULT_RATES).filter((x) => x.on !== false).map((x) => ({ ...x, sal: x.r ? x.sal * k : x.sal, pat: x.r ? x.pat * k : x.pat }));
}

// calcule le bulletin à partir du brut
export function fromBrut(brut, S, tauxPAS = 0) {
  brut = r2(brut);
  const lines = rates(S).map((x) => {
    const base = r2(x.base === 'csg' ? brut * CSG_BASE : brut);
    return { ...x, baseAmt: base, mS: r2((base * x.sal) / 100), mP: r2((base * x.pat) / 100) };
  });
  const totS = r2(lines.reduce((a, l) => a + l.mS, 0)), totP = r2(lines.reduce((a, l) => a + l.mP, 0));
  const netAI = r2(brut - totS);
  const nd = r2(lines.filter((l) => l.nd).reduce((a, l) => a + l.mS, 0));
  const netImposable = r2(netAI + nd);
  const pas = r2((netImposable * (tauxPAS || 0)) / 100);
  const netPaye = r2(netAI - pas);
  return { brut, lines, totS, totP, netAI, netImposable, pas, tauxPAS: tauxPAS || 0, netPaye, cout: r2(brut + totP) };
}

// retrouve le brut qui donne le net à payer voulu (calcul inverse, ajusté au centime)
export function fromNet(net, S, tauxPAS = 0) {
  const R = rates(S), t = (tauxPAS || 0) / 100;
  const rs = R.reduce((a, x) => a + (x.sal / 100) * (x.base === 'csg' ? CSG_BASE : 1), 0);
  const k = R.filter((x) => x.nd).reduce((a, x) => a + (x.sal / 100) * CSG_BASE, 0);
  let brut = r2(net / ((1 - rs) - t * ((1 - rs) + k)));
  for (let i = 0; i < 6; i++) { const d = r2(net - fromBrut(brut, S, tauxPAS).netPaye); if (Math.abs(d) < 0.005) break; brut = r2(brut + d / (1 - rs)); }
  // dernier réglage au centime près
  for (const step of [0.01, -0.01]) { let g = 0; while (g++ < 5 && fromBrut(brut, S, tauxPAS).netPaye < net - 0.004 && step > 0) brut = r2(brut + step); }
  return fromBrut(brut, S, tauxPAS);
}

export function computeFiche(f, S) {
  const sal = (S.salaries || []).find((x) => x.id === f.salarie) || {};
  const taux = f.tauxPAS ?? sal.tauxPAS ?? 0;
  return f.mode === 'brut' ? fromBrut(+f.montant || 0, S, taux) : fromNet(+f.montant || 0, S, taux);
}

// ---------- dates ----------
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const dFR = (iso) => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
export const monthKey = (iso) => iso.slice(0, 7);
export const monthName = (key) => { const [y, m] = key.split('-'); return `${MOIS[+m - 1]} ${y}`; };
// semaine ISO (lundi → dimanche)
export function weekKey(iso) {
  const d = new Date(iso + 'T12:00:00'); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day + 3);
  const y = d.getFullYear(), w1 = new Date(y, 0, 4); const w = 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  return `${y}-S${String(w).padStart(2, '0')}`;
}
