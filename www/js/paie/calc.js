// Fiche de paye — moteur de calcul des bulletins d'intermittents du spectacle (artistes annexe 10, techniciens annexe 8).
// Sources (barèmes 2026) : Audiens « Paramètres 2026 » et « Nouveautés réglementaires 2026 » (exemples de bulletins),
// fiche Audiens « Déduction forfaitaire spécifique », Unédic « Taux de contribution », Afdas « Employeurs d'intermittents ».
// Chaque taux reste modifiable dans les réglages (S.over) : vérifier les barèmes chaque 1er janvier.

export const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
export const eur = (x) => (x ?? 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
export const pct = (x) => (x ?? 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 3 }) + ' %';

// ---------- barèmes par année ----------
const B2026 = {
  year: 2026, provisoire: false,
  pssAn: 48060, pssMois: 4005, pssJour: 220, pssHeure: 30, smicH: 12.02,
  // DFS : professions listées au CGI (ann. IV art. 5) — taux dégressifs, suppression en 2032
  dfs: { musicien: 16, dramatique: 18 }, dfsPlafond: 7600,
  csAvril: 15.5, // Congés Spectacles (1er janv. 2026 → 31 mars 2027)
};
export const BAREMES = {
  2026: B2026,
  // 2027 : seuls les taux d'abattement sont publiés (Audiens) ; PSS, SMIC et autres taux repris de 2026 en attendant les barèmes officiels
  2027: { ...B2026, year: 2027, provisoire: true, dfs: { musicien: 14, dramatique: 15 } },
};
// Prélèvement à la source : grille des taux par défaut (métropole et hors de France, à compter du 1er mai 2026, BOI-BAREME-000037)
// et abattement « contrats courts » (CDD ≤ 2 mois) = moitié du SMIC mensuel net imposable : 748 € au 1er janvier 2026, 766 € au 1er juin 2026
export const PAS_GRILLE = [[1635, 0], [1698, 0.5], [1807, 1.3], [1928, 2.1], [2060, 2.9], [2170, 3.5], [2315, 4.1], [2738, 5.3], [3135, 7.5], [3571, 9.9], [4019, 11.9], [4690, 13.8], [5624, 15.8], [7037, 17.9], [8789, 20], [12200, 24], [16523, 28], [25937, 33], [55558, 38], [Infinity, 43]];
export const pasAbattement = (iso) => (iso >= '2026-06-01' ? 766 : 748);
export const tauxDefaut = (base) => PAS_GRILLE.find(([lim]) => base < lim)[1];
export const DFS_TABLE = { 2023: [20, 25], 2024: [19, 23], 2025: [18, 21], 2026: [16, 18], 2027: [14, 15], 2028: [12, 12], 2029: [9, 9], 2030: [6, 6], 2031: [3, 3], 2032: [0, 0] };
export function bareme(year) {
  const y = +year; const known = Object.keys(BAREMES).map(Number).sort();
  const b = BAREMES[y] || { ...BAREMES[known.filter((k) => k <= y).pop() || known[0]], year: y, provisoire: true };
  const d = DFS_TABLE[y] || (y > 2031 ? [0, 0] : null);
  return d ? { ...b, dfs: { musicien: d[0], dramatique: d[1] } } : b;
}

// métiers ouvrant droit à la DFS
export const METIERS_DFS = {
  aucun: { label: 'Aucun abattement', k: null },
  musicien: { label: 'Artiste musicien, choriste, chef d’orchestre', k: 'musicien' },
  regisseur: { label: 'Régisseur de théâtre', k: 'musicien' },
  dramatique: { label: 'Artiste lyrique, dramatique, chorégraphique, cinématographique', k: 'dramatique' },
};
export const CONVENTIONS = {
  3090: { label: 'Spectacle vivant privé (IDCC 3090)' },
  1285: { label: 'Entreprises artistiques et culturelles (IDCC 1285)' },
  autre: { label: 'Autre convention (sans cotisations de branche)' },
};

// ---------- définition des cotisations (taux de droit commun, en %) ----------
// red : soumis au taux réduit artistes (70 %, arrêté du 24 janvier 1975)
export const COTIS = {
  maladie: { g: 'Santé', org: 'URSSAF', label: 'Sécurité sociale maladie, maternité, invalidité, décès', s: 0, p: 13, red: true },
  vieilD: { g: 'Retraite', org: 'URSSAF', label: 'Sécurité sociale vieillesse déplafonnée', s: 0.4, p: 2.11, red: true },
  vieilP: { g: 'Retraite', org: 'URSSAF', label: 'Sécurité sociale vieillesse plafonnée', s: 6.9, p: 8.55, red: true },
  af: { g: 'Famille', org: 'URSSAF', label: 'Allocations familiales', s: 0, p: 5.25, red: true },
  atmp: { g: 'Accidents du travail', org: 'URSSAF', label: 'Accidents du travail et maladies professionnelles', s: 0, p: 1.3, red: true },
  fnal: { g: 'Autres contributions employeur', org: 'URSSAF', label: 'FNAL (aide au logement)', s: 0, p: 0.1, red: true },
  csa: { g: 'Autres contributions employeur', org: 'URSSAF', label: 'Contribution solidarité autonomie', s: 0, p: 0.3 },
  dialogue: { g: 'Autres contributions employeur', org: 'URSSAF', label: 'Contribution au dialogue social', s: 0, p: 0.016 },
  apprent: { g: 'Autres contributions employeur', org: 'URSSAF', label: 'Taxe d’apprentissage (base majorée de 10 %)', s: 0, p: 0.59 },
  chom: { g: 'Assurance chômage', org: 'France Travail Spectacle', label: 'Assurance chômage (annexes 8 et 10)', s: 2.4, p: 9 },
  majchom: { g: 'Assurance chômage', org: 'France Travail Spectacle', label: 'Majoration CDD d’usage ≤ 3 mois', s: 0, p: 0.5 },
  ags: { g: 'Assurance chômage', org: 'France Travail Spectacle', label: 'AGS (garantie des salaires)', s: 0, p: 0.25 },
  rcT1: { g: 'Retraite', org: 'Audiens', label: 'Retraite complémentaire Agirc-Arrco T1', s: 0, p: 0 },
  rcT2: { g: 'Retraite', org: 'Audiens', label: 'Retraite complémentaire Agirc-Arrco T2', s: 0, p: 0 },
  cegT1: { g: 'Retraite', org: 'Audiens', label: 'Contribution d’équilibre général T1', s: 0.86, p: 1.29 },
  cegT2: { g: 'Retraite', org: 'Audiens', label: 'Contribution d’équilibre général T2', s: 1.08, p: 1.62 },
  cet: { g: 'Retraite', org: 'Audiens', label: 'Contribution d’équilibre technique', s: 0.14, p: 0.21 },
  apec: { g: 'Retraite', org: 'Audiens', label: 'APEC (cadres)', s: 0.024, p: 0.036 },
  prev: { g: 'Prévoyance et santé', org: 'Audiens', label: 'Prévoyance des intermittents', s: 0.12, p: 0 },
  prevTB: { g: 'Prévoyance et santé', org: 'Audiens', label: 'Prévoyance des intermittents TB', s: 0, p: 0.95 },
  sante: { g: 'Prévoyance et santé', org: 'Audiens', label: 'Fonds collectif du spectacle pour la santé', s: 0, p: 0 },
  cs: { g: 'Congés Spectacles', org: 'Congés Spectacles (Audiens)', label: 'Caisse des Congés Spectacles', s: 0, p: 15.5 },
  thalie: { g: 'Médecine du travail', org: 'Thalie Santé', label: 'Thalie Santé (0,35 % HT + TVA)', s: 0, p: 0.42 },
  cfp: { g: 'Formation professionnelle', org: 'URSSAF', label: 'Formation professionnelle intermittents (part légale)', s: 0, p: 2 },
  cfpAf: { g: 'Formation professionnelle', org: 'AFDAS (annuel)', label: 'Formation professionnelle (part conventionnelle Afdas)', s: 0, p: 0.1 },
  casc: { g: 'Branche', org: 'Audiens', label: 'CASC-SVP (activités sociales et culturelles)', s: 0, p: 0.5 },
  fcapsvp: { g: 'Branche', org: 'Audiens (annuel)', label: 'FCAP-SVP (paritarisme)', s: 0, p: 0.1 },
  fnas: { g: 'Branche', org: 'Audiens', label: 'FNAS (activités sociales)', s: 0, p: 1.45 },
  fcap: { g: 'Branche', org: 'Audiens', label: 'FCAP (paritarisme)', s: 0, p: 0.25 },
  csgd: { g: 'CSG / CRDS', org: 'URSSAF', label: 'CSG déductible de l’impôt sur le revenu', s: 6.8, p: 0 },
  maladieNR: { g: 'Santé', org: 'URSSAF', label: 'Maladie part salariale des non-résidents (sans CSG/CRDS)', s: 5.5, p: 0, red: true },
  csgn: { g: 'CSG / CRDS', org: 'URSSAF', label: 'CSG et CRDS non déductibles', s: 2.9, p: 0, nd: true },
};
// taux de retraite / prévoyance / santé selon le profil (Audiens 2026)
const RC = { artiste: { t1: [4.44, 4.45], t2: [10.79, 10.80] }, technicien: { t1: [3.93, 3.94], t2: [10.79, 10.80] }, cadre: { t1: [3.93, 3.94], t2: [8.64, 12.95] } };
const PREV = { nc: { s: 0.12, p: 0.34, sante: 0.77 }, cadre: { s: 0.12, p: 0.88, sante: 0.81 }, cadre1285: { s: 0.12, p: 1.33, sante: 0.81, tb: 0.95 } };

// ---------- contexte annuel (cumuls du même salarié chez le même employeur) ----------
function annual(f, S) {
  const y = f.date.slice(0, 4);
  const prev = (S.fiches || []).filter((x) => x.salarie === f.salarie && x.id !== f.id && x.date.slice(0, 4) === y && (x.date < f.date || (x.date === f.date && x.id < f.id)));
  let base = 0, abatt = 0, moisNI = 0;
  for (const x of prev) { const c = calc(x, S, null, true); base += c.baseAb; abatt += c.abattement; if (x.date.slice(0, 7) === f.date.slice(0, 7)) moisNI += c.netImposable; }
  return { base, abatt, moisNI };
}

// formulaire A1 : maintien au régime de sécurité sociale du pays d'origine (règlement UE 883/2004) — pas de cotisations
// URSSAF, chômage, retraite complémentaire ni CSG/CRDS en France ; restent dues : Congés Spectacles, Afdas, médecine du travail (Audiens)
const A1_SKIP = new Set(['maladie', 'maladieNR', 'vieilD', 'vieilP', 'af', 'atmp', 'fnal', 'csa', 'dialogue', 'apprent', 'chom', 'majchom', 'ags', 'rcT1', 'rcT2', 'cegT1', 'cegT2', 'cet', 'apec', 'prev', 'prevTB', 'sante', 'csgd', 'csgn']);
const salOf = (S, id) => (S.salaries || []).find((x) => x.id === id) || {};
const rate = (S, id, k) => { const o = S.over?.[id]; return o && o[k] !== undefined && o[k] !== '' ? +o[k] : COTIS[id][k]; };

// calcule le bulletin d'une fiche pour un brut donné
function calc(f, S, brutOverride, light = false) {
  const s = salOf(S, f.salarie), E = S.emp || {}, bar = bareme(f.date.slice(0, 4));
  const artiste = (s.type || 'artiste') === 'artiste', cadre = !!s.cadre;
  const jours = Math.max(1, +f.jours || +f.cachets || 1);
  const heures = artiste ? Math.max(1, +f.cachets || 1) * 12 : Math.max(1, +f.heures || jours * 8);
  const B = r2(brutOverride ?? (+f.montant || 0));
  const ctx = light ? { base: 0, abatt: 0, moisNI: 0 } : annual(f, S);
  // salarié étranger : formulaire A1 (sécurité sociale du pays d'origine) et/ou non-résident fiscal
  const a1 = !!s.a1, nonRes = !!s.nonResident;
  // --- DFS (abattement forfaitaire pour frais professionnels)
  const met = METIERS_DFS[s.metier || (artiste ? 'musicien' : 'aucun')] || METIERS_DFS.aucun;
  let tDfs = !s.a1 && met.k && s.accordDFS !== false && E.dfs !== false ? bar.dfs[met.k] || 0 : 0;
  let abattement = 0;
  if (tDfs) {
    abattement = Math.min(r2((B * tDfs) / 100), Math.max(0, bar.dfsPlafond - ctx.abatt));
    const plancher = r2(bar.smicH * heures); // la DFS ne peut ramener l'assiette sous le SMIC calculé
    if (B - abattement < plancher) abattement = Math.max(0, r2(B - plancher));
  }
  const Ba = r2(B - abattement); // base abattue (sécurité sociale, retraite complémentaire, FNAL, CSA)
  // --- plafonds
  const courte = jours < 5; // engagement continu de moins de 5 jours
  const plafSS = artiste && courte ? 12 * bar.pssHeure * jours : Math.min(bar.pssMois, artiste ? bar.pssJour * jours : heures * bar.pssHeure);
  const P = Math.min(Ba, plafSS);
  // retraite : non-cadres = plafonds annuels ; cadres = plafonds journaliers dans la limite mensuelle
  let T1, T2;
  if (cadre) { const p1 = Math.min(bar.pssJour * jours, bar.pssMois); T1 = Math.min(Ba, p1); T2 = Math.min(Math.max(0, Ba - T1), 7 * p1); }
  else { const rest = Math.max(0, bar.pssAn - ctx.base); T1 = Math.min(Ba, rest); T2 = Math.min(Math.max(0, Ba - T1), 7 * bar.pssAn); }
  const prevBase = Math.min(B, Math.min(bar.pssJour * jours, bar.pssMois)); // prévoyance / santé : tranche A journalière
  const k = artiste && E.tauxReduit !== false ? 0.7 : 1;
  // réductions maladie / AF de droit commun (techniciens uniquement : non cumulables avec le taux réduit artistes)
  const tauxH = B / heures;
  const L = [];
  const add = (id, base, opts = {}) => {
    if (S.over?.[id]?.off) return;
    if (a1 && A1_SKIP.has(id)) return;
    if (nonRes && !a1 && (id === 'csgd' || id === 'csgn')) return;
    const c = COTIS[id];
    let sal = opts.s ?? rate(S, id, 's'), pat = opts.p ?? rate(S, id, 'p');
    if (c.red && k !== 1) { sal = r2(sal * k); pat = r2(pat * k); } // taux réduits arrondis à 2 décimales (comme Audiens)
    if (id === 'atmp' && E.atmp != null && E.atmp !== '') pat = k !== 1 ? r2(+E.atmp * k) : +E.atmp;
    base = r2(base);
    L.push({ id, group: c.g, org: c.org, label: opts.label || c.label, baseAmt: base, sal: r2(sal * 1000) / 1000, pat: r2(pat * 1000) / 1000, mS: r2((base * sal) / 100), mP: r2((base * pat) / 100), nd: !!c.nd });
  };
  // URSSAF
  if (nonRes && !a1) add('maladieNR', Ba);
  add('maladie', Ba, !artiste && E.reducMaladie !== false && tauxH < 2.25 * bar.smicH ? { p: rate(S, 'maladie', 'p') - 6 } : {});
  add('vieilD', Ba); add('vieilP', P);
  add('af', Ba, !artiste && E.reducMaladie !== false && tauxH < 3.3 * bar.smicH ? { p: rate(S, 'af', 'p') - 1.8 } : {});
  add('atmp', Ba);
  if ((+E.effectif || 1) >= 50) add('fnal', Ba, { p: 0.5, label: 'FNAL (50 salariés et plus)' }); else add('fnal', P);
  add('csa', Ba); add('dialogue', Ba);
  if (E.apprentissage) add('apprent', r2(B * 1.1));
  // chômage (pas de DFS pour les intermittents, plafond 4 PMSS)
  const Bc = Math.min(B, 4 * bar.pssMois);
  add('chom', Bc); if (f.cddCourt !== false) add('majchom', Bc); add('ags', Bc);
  // Audiens retraite
  const rc = cadre ? RC.cadre : artiste ? RC.artiste : RC.technicien;
  add('rcT1', T1, { s: rc.t1[0], p: rc.t1[1] }); if (T2 > 0) add('rcT2', T2, { s: rc.t2[0], p: rc.t2[1] });
  add('cegT1', T1); if (T2 > 0) { add('cegT2', T2); add('cet', T1 + T2); }
  if (cadre) add('apec', Math.min(Ba, 4 * Math.min(bar.pssJour * jours, bar.pssMois)));
  // prévoyance / santé (accord interbranches intermittents)
  const pv = cadre ? (E.idcc === '1285' ? PREV.cadre1285 : PREV.cadre) : PREV.nc;
  add('prev', prevBase, { s: S.over?.prev?.s ?? pv.s, p: S.over?.prev?.p ?? pv.p });
  if (pv.tb && B > prevBase) add('prevTB', Math.min(B - prevBase, 3 * prevBase));
  add('sante', prevBase, { p: S.over?.sante?.p ?? pv.sante });
  // congés, médecine du travail, formation
  add('cs', B, { p: S.over?.cs?.p ?? bar.csAvril });
  add('thalie', B); add('cfp', B); add('cfpAf', B);
  // branche
  if (E.idcc === '1285') { add('fnas', B); add('fcap', B); }
  else if ((E.idcc || '3090') === '3090') { add('casc', T1); add('fcapsvp', T1); }
  // CSG / CRDS : 98,25 % du brut + prévoyance et santé patronales
  const patPrev = L.filter((l) => ['prev', 'prevTB', 'sante'].includes(l.id)).reduce((a, l) => a + l.mP, 0);
  const baseCSG = r2(B * 0.9825 + patPrev);
  add('csgd', baseCSG); add('csgn', baseCSG);
  const totS = r2(L.reduce((a, l) => a + l.mS, 0)), totP = r2(L.reduce((a, l) => a + l.mP, 0));
  const netAI = r2(B - totS);
  const nd = r2(L.filter((l) => l.nd).reduce((a, l) => a + l.mS, 0));
  const netImposable = r2(netAI + nd);
  // impôt : retenue à la source des artistes non-résidents (art. 182 A bis CGI : 15 % du brut après abattement de 10 %)
  // sinon prélèvement à la source : taux transmis par la DGFiP, ou grille des taux par défaut (abattement contrats courts ≤ 2 mois)
  const has = (v) => v !== undefined && v !== null && v !== '';
  let tauxPAS = 0, pas = 0, pasMode, pasBase = netImposable;
  if (nonRes && artiste && !s.conventionExo) { pasMode = 'rs182'; tauxPAS = 15; pasBase = r2(B * 0.9); pas = r2(pasBase * 0.15); }
  else if (nonRes && s.conventionExo) { pasMode = 'exo'; }
  else if (has(f.tauxPAS) || has(s.tauxPAS)) { pasMode = 'perso'; tauxPAS = +(has(f.tauxPAS) ? f.tauxPAS : s.tauxPAS) || 0; pas = r2((netImposable * tauxPAS) / 100); }
  else {
    const debut = f.debut || f.date, fin = f.fin || f.date, court = (new Date(fin) - new Date(debut)) / 864e5 < 62;
    const abatPAS = court ? pasAbattement(f.date) : 0, baseMois = r2(ctx.moisNI + netImposable);
    pasMode = 'defaut'; tauxPAS = tauxDefaut(Math.max(0, baseMois - abatPAS)); pas = r2((netImposable * tauxPAS) / 100);
    var pasInfo = { baseMois, abatPAS };
  }
  const netPaye = r2(netAI - pas);
  return {
    brut: B, abattement, tDfs, baseAb: Ba, plafSS: r2(plafSS), T1: r2(T1), T2: r2(T2), prevBase: r2(prevBase), baseCSG, jours, heures, courte,
    artiste, cadre, a1, nonRes, pasMode, pasBase, pasInfo: typeof pasInfo === 'undefined' ? null : pasInfo, k, lines: L, totS, totP, netAI, netImposable, tauxPAS, pas, netPaye, cout: r2(B + totP), bar, metier: met.label,
  };
}

export function fromBrut(f, S, brut) { return calc(f, S, brut); }
// calcul inverse : retrouve le brut qui donne le net à payer voulu (ajusté au centime)
export function fromNet(f, S, net) {
  let brut = r2(net * 1.3);
  for (let i = 0; i < 40; i++) {
    const c = calc(f, S, brut), d = net - c.netPaye;
    if (Math.abs(d) < 0.005) return c;
    const c2 = calc(f, S, brut + 1), slope = c2.netPaye - c.netPaye || 0.75;
    brut = r2(brut + d / slope);
  }
  for (let i = 0; i < 20; i++) { const c = calc(f, S, brut); if (c.netPaye >= net - 0.004) return c; brut = r2(brut + 0.01); }
  return calc(f, S, brut);
}
export function computeFiche(f, S) { return f.mode === 'brut' ? calc(f, S) : fromNet(f, S, +f.montant || 0); }

// ---------- dates ----------
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const dFR = (iso) => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
export const monthKey = (iso) => iso.slice(0, 7);
export const monthName = (key) => { const [y, m] = key.split('-'); return `${MOIS[+m - 1]} ${y}`; };
export function weekKey(iso) {
  const d = new Date(iso + 'T12:00:00'); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day + 3);
  const y = d.getFullYear(), w1 = new Date(y, 0, 4); const w = 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  return `${y}-S${String(w).padStart(2, '0')}`;
}
