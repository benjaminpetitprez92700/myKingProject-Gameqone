// Fiche de paye — contenu des documents : bulletin, AEM, bordereau Congés Spectacles, DSN mensuelle, bordereau AFDAS.
import { computeFiche, eur, pct, dFR, monthKey, monthName, MOIS, r2 } from './calc.js';

const ORG = { maladie: 'URSSAF', atmp: 'URSSAF', vieilP: 'URSSAF', vieilD: 'URSSAF', af: 'URSSAF', fnal: 'URSSAF', csa: 'URSSAF', csgd: 'URSSAF', csgn: 'URSSAF', crds: 'URSSAF', chom: 'France Travail Spectacle', ags: 'France Travail Spectacle', rc: 'Audiens (retraite)', ceg: 'Audiens (retraite)', cs: 'Congés Spectacles', cfp: 'AFDAS', fnas: 'FNAS / FCAP (via Audiens)', fcap: 'FNAS / FCAP (via Audiens)', cmb: 'CMB (médecine du travail)' };
const empLines = (E) => [E.raison || 'Employeur', [E.adresse, [E.cp, E.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '), `SIRET ${E.siret || '—'} · APE ${E.ape || '—'}`, `Licence ${E.licence || '—'}`];
const salName = (s) => [s.prenom, (s.nom || '').toUpperCase()].filter(Boolean).join(' ') || 'Salarié';
const period = (f) => (f.fin && f.fin !== (f.debut || f.date) ? `du ${dFR(f.debut || f.date)} au ${dFR(f.fin)}` : `le ${dFR(f.date)}`);
const note = 'Taux indicatifs à vérifier chaque année (URSSAF, Audiens, France Travail, Congés Spectacles, AFDAS) avant tout usage officiel.';

export function bulletin(f, S) {
  const E = S.emp || {}, s = (S.salaries || []).find((x) => x.id === f.salarie) || {}, c = computeFiche(f, S);
  const n = Math.max(1, +f.cachets || 1);
  const rows = [], group = [];
  let g = null;
  for (const l of c.lines) {
    if (l.group !== g) { g = l.group; group.push(rows.length); rows.push([g, '', '', '', '', '']); }
    rows.push([l.label, eur(l.baseAmt), l.sal ? pct(l.sal) : '', l.mS ? eur(l.mS) : '', l.pat ? pct(l.pat) : '', l.mP ? eur(l.mP) : '']);
  }
  return [
    { t: 'head', title: 'BULLETIN DE PAIE', sub: `Artiste musicien · ${period(f)} · payé le ${dFR(f.paiement || f.date)}`, right: empLines(E) },
    { t: 'kv', cols: [
      [['Salarié', salName(s)], ['N° sécurité sociale', s.nir || '—'], ['Matricule', s.matricule || '—'], ['Emploi', f.emploi || s.emploi || 'Artiste musicien'], ['Statut', 'Artiste non cadre · intermittent (annexe 10)']],
      [['Contrat', "CDD d'usage"], ['Période', period(f)], ['Cachets', String(n)], ['Spectacle', f.spectacle || '—'], ['Lieu', f.lieu || '—']],
    ] },
    { t: 'kv', cols: [[['Convention collective', E.convention || '—'], ['N° Audiens', E.audiens || '—']], [['N° Congés Spectacles', E.cs || '—'], ['N° salarié Congés Spectacles', s.cs || '—']]] },
    { t: 'h', text: 'Rémunération' },
    { t: 'table', head: ['Élément', 'Nombre', 'Taux / base', 'Montant'], w: [50, 14, 18, 18], align: ['', 'r', 'r', 'r'], rows: [[`Cachet${n > 1 ? 's' : ''} artiste musicien`, String(n), eur(c.brut / n), eur(c.brut)]], foot: ['Salaire brut', '', '', eur(c.brut)] },
    ...(c.abatt ? [{ t: 'p', small: true, text: `Abattement forfaitaire pour frais professionnels de ${pct(c.abatt * 100)} appliqué à la base des cotisations de sécurité sociale (base ${eur(r2(c.brut * (1 - c.abatt)))}), avec l’accord du salarié. Non appliqué à la CSG/CRDS, à l’assurance chômage, à la retraite complémentaire, aux Congés Spectacles, à l’AFDAS, au FNAS, au FCAP ni au CMB.` }] : []),
    { t: 'h', text: 'Cotisations et contributions sociales' },
    { t: 'table', head: ['Cotisation', 'Base', 'Taux sal.', 'Part salarié', 'Taux pat.', 'Part employeur'], w: [40, 12, 10, 13, 11, 14], align: ['', 'r', 'r', 'r', 'r', 'r'], rows, group, foot: ['Total des cotisations', '', '', eur(c.totS), '', eur(c.totP)] },
    { t: 'total', rows: [['Salaire brut', eur(c.brut)], ['Net à payer avant impôt', eur(c.netAI)], ['Net imposable', eur(c.netImposable)], [`Prélèvement à la source (${pct(c.tauxPAS)})`, eur(c.pas)], ['NET À PAYER', eur(c.netPaye), true], ['Coût total pour l’employeur', eur(c.cout)]] },
    { t: 'p', small: true, text: "Congés payés : en tant qu'artiste intermittent, vos congés sont versés par la Caisse des Congés Spectacles (l'employeur cotise 15,5 % du brut). Retraite complémentaire et prévoyance : Audiens. Dans votre intérêt et pour vous aider à faire valoir vos droits, conservez ce bulletin de paie sans limitation de durée." },
    { t: 'p', small: true, text: `Taux réduit « artistes du spectacle » ${S.reduit !== false ? 'appliqué (70 % des taux de sécurité sociale)' : 'non appliqué'}. ${note}` },
  ];
}

export function aem(f, S) {
  const E = S.emp || {}, s = (S.salaries || []).find((x) => x.id === f.salarie) || {}, c = computeFiche(f, S);
  const n = Math.max(1, +f.cachets || 1), chom = c.lines.filter((l) => l.id === 'chom' || l.id === 'ags');
  return [
    { t: 'head', title: 'ATTESTATION EMPLOYEUR MENSUELLE', sub: 'AEM · artistes et techniciens du spectacle (annexes 8 et 10) · France Travail', right: empLines(E) },
    { t: 'h', text: 'Employeur' },
    { t: 'kv', cols: [[['Raison sociale', E.raison || '—'], ['SIRET', E.siret || '—'], ['Code APE', E.ape || '—']], [['Licence spectacle', E.licence || '—'], ['Convention collective', E.convention || '—'], ['Affiliation GUSO', 'Non (employeur non éligible)']]] },
    { t: 'h', text: 'Salarié' },
    { t: 'kv', cols: [[['Nom, prénom', salName(s)], ['N° sécurité sociale', s.nir || '—'], ['Date de naissance', dFR(s.naissance) || '—']], [['Adresse', [s.adresse, s.cp, s.ville].filter(Boolean).join(' ') || '—'], ['Emploi', f.emploi || s.emploi || 'Artiste musicien'], ['Annexe', 'Annexe 10 · artiste du spectacle']]] },
    { t: 'h', text: 'Période d’emploi et rémunération' },
    { t: 'table', head: ['Période', 'Cachets', 'Heures (12 h / cachet)', 'Salaire brut', 'Spectacle', 'N° d’objet'], w: [20, 10, 16, 16, 24, 14], align: ['', 'r', 'r', 'r', '', ''], rows: [[period(f), String(n), String(n * 12), eur(c.brut), f.spectacle || '—', f.objet || '—']] },
    { t: 'h', text: 'Contributions d’assurance chômage' },
    { t: 'table', head: ['Contribution', 'Base', 'Part salarié', 'Part employeur'], w: [46, 18, 18, 18], align: ['', 'r', 'r', 'r'], rows: chom.map((l) => [l.label, eur(l.baseAmt), eur(l.mS), eur(l.mP)]), foot: ['Total', '', eur(chom.reduce((a, l) => a + l.mS, 0)), eur(chom.reduce((a, l) => a + l.mP, 0))] },
    { t: 'kv', cols: [[['Nature du contrat', "CDD d'usage"], ['Motif de fin', 'Fin de contrat à durée déterminée']], [['Date de fin', dFR(f.fin || f.date)], ['Congés Spectacles', `${s.cs || 'n° à compléter'}`]]] },
    { t: 'p', text: `Fait à ${E.ville || '…………'}, le ${dFR(f.paiement || f.date)}. Signature et cachet de l’employeur :` },
    { t: 'p', small: true, text: "Depuis la généralisation de la DSN, l'AEM est transmise à France Travail par la DSN (signalement de fin de contrat). Ce document est la copie remise au salarié. " + note },
  ];
}

export function bordereauCS(month, fiches, S) {
  const E = S.emp || {}, list = fiches.filter((f) => monthKey(f.date) === month);
  let tb = 0, tc = 0, tn = 0;
  const rows = list.map((f) => { const s = (S.salaries || []).find((x) => x.id === f.salarie) || {}, c = computeFiche(f, S), cs = c.lines.find((l) => l.id === 'cs'); tb += c.brut; tc += cs?.mP || 0; tn += +f.cachets || 1; return [salName(s), s.cs || '—', period(f), String(+f.cachets || 1), eur(c.brut), eur(cs?.mP || 0)]; });
  return [
    { t: 'head', title: 'BORDEREAU CONGÉS SPECTACLES', sub: `Déclaration des rémunérations · ${monthName(month)}`, right: [...empLines(E).slice(0, 3), `N° adhérent ${E.cs || '—'}`] },
    { t: 'table', head: ['Salarié', 'N° Congés Spectacles', 'Période', 'Cachets', 'Salaire brut', 'Cotisation'], w: [24, 18, 22, 9, 13, 14], align: ['', '', '', 'r', 'r', 'r'], rows: rows.length ? rows : [['Aucune fiche ce mois-ci', '', '', '', '', '']], foot: ['Total', '', '', String(tn), eur(tb), eur(r2(tc))] },
    { t: 'total', rows: [['Masse salariale brute', eur(tb)], ['Taux de cotisation', pct(S.rates?.find((x) => x.id === 'cs')?.pat ?? 15.5)], ['À VERSER AUX CONGÉS SPECTACLES', eur(r2(tc)), true]] },
    { t: 'p', small: true, text: 'Les cotisations Congés Spectacles sont déclarées et payées via la DSN mensuelle ; ce bordereau sert de récapitulatif et de pièce de contrôle. ' + note },
  ];
}

export function afdas(year, fiches, S) {
  const E = S.emp || {}, list = fiches.filter((f) => f.date.startsWith(String(year)));
  const rate = S.rates?.find((x) => x.id === 'cfp')?.pat ?? 2.1;
  let T = { sal: new Set(), n: 0, brut: 0, c: 0 };
  const rows = MOIS.map((m, i) => {
    const key = `${year}-${String(i + 1).padStart(2, '0')}`, L = list.filter((f) => monthKey(f.date) === key);
    const brut = r2(L.reduce((a, f) => a + computeFiche(f, S).brut, 0)), n = L.reduce((a, f) => a + (+f.cachets || 1), 0), sal = new Set(L.map((f) => f.salarie));
    sal.forEach((x) => T.sal.add(x)); T.n += n; T.brut += brut; const c = r2((brut * rate) / 100); T.c += c;
    return [m.charAt(0).toUpperCase() + m.slice(1), String(sal.size), String(n), eur(brut), pct(rate), eur(c)];
  });
  return [
    { t: 'head', title: 'BORDEREAU ANNUEL AFDAS', sub: `Contribution formation professionnelle des intermittents du spectacle · année ${year}`, right: [...empLines(E).slice(0, 3), `N° adhérent AFDAS ${E.afdas || '—'}`] },
    { t: 'table', head: ['Mois', 'Salariés', 'Cachets', 'Masse salariale brute', 'Taux', 'Contribution'], w: [20, 12, 12, 22, 12, 22], align: ['', 'r', 'r', 'r', 'r', 'r'], rows, foot: ['Total', String(T.sal.size), String(T.n), eur(r2(T.brut)), '', eur(r2(T.c))] },
    { t: 'total', rows: [['Masse salariale intermittents', eur(r2(T.brut))], ['CONTRIBUTION AFDAS DE L’ANNÉE', eur(r2(T.c)), true]] },
    { t: 'p', small: true, text: "Récapitulatif annuel à rapprocher des contributions déjà déclarées chaque mois en DSN. " + note },
  ];
}

// ---------- DSN ----------
export function dsnTotals(month, fiches, S) {
  const list = fiches.filter((f) => monthKey(f.date) === month), org = {};
  let brut = 0, net = 0, pas = 0;
  const per = list.map((f) => { const c = computeFiche(f, S); brut += c.brut; net += c.netPaye; pas += c.pas; for (const l of c.lines) { const o = ORG[l.id] || 'Autres'; org[o] = r2((org[o] || 0) + l.mS + l.mP); } return { f, c }; });
  if (pas) org['DGFiP (prélèvement à la source)'] = r2(pas);
  return { list: per, org, brut: r2(brut), net: r2(net), pas: r2(pas) };
}
export function dsnRecap(month, fiches, S) {
  const E = S.emp || {}, T = dsnTotals(month, fiches, S);
  return [
    { t: 'head', title: 'DSN MENSUELLE · RÉCAPITULATIF', sub: `Période d’emploi ${monthName(month)} · à déposer sur net-entreprises.fr avant le 5 ou le 15 du mois suivant`, right: empLines(E) },
    { t: 'h', text: 'Salariés déclarés' },
    { t: 'table', head: ['Salarié', 'Date', 'Cachets', 'Brut', 'Net payé', 'PAS'], w: [30, 14, 10, 16, 16, 14], align: ['', '', 'r', 'r', 'r', 'r'], rows: T.list.length ? T.list.map(({ f, c }) => { const s = (S.salaries || []).find((x) => x.id === f.salarie) || {}; return [salName(s), dFR(f.date), String(+f.cachets || 1), eur(c.brut), eur(c.netPaye), eur(c.pas)]; }) : [['Aucune fiche ce mois-ci', '', '', '', '', '']], foot: ['Total', '', '', eur(T.brut), eur(T.net), eur(T.pas)] },
    { t: 'h', text: 'Montants à payer par organisme (parts salariales + patronales)' },
    { t: 'table', head: ['Organisme', 'Montant'], w: [70, 30], align: ['', 'r'], rows: Object.entries(T.org).map(([k, v]) => [k, eur(v)]), foot: ['Total', eur(r2(Object.values(T.org).reduce((a, v) => a + v, 0)))] },
    { t: 'p', text: 'Comment envoyer : connectez-vous sur net-entreprises.fr → Déclaration Sociale Nominative → Dépôt de fichier. Déposez d’abord le fichier .dsn en mode « test » et corrigez les anomalies signalées, puis en mode « réel ».' },
    { t: 'p', small: true, text: "Le fichier .dsn généré est un brouillon au format de la norme NEODeS : il doit être contrôlé (outil gratuit DSN-Val ou dépôt en mode test) et les identifiants des organismes (URSSAF, Audiens, France Travail, Congés Spectacles, AFDAS) doivent être renseignés dans les réglages. " + note },
  ];
}

// fichier DSN (format texte « rubrique,'valeur' »), brouillon à valider avant dépôt
export function dsnFile(month, fiches, S) {
  const E = S.emp || {}, T = dsnTotals(month, fiches, S), [y, m] = month.split('-');
  const d8 = (iso) => { const [a, b, c] = iso.split('-'); return `${c}${b}${a}`; };
  const siren = (E.siret || '').replace(/\D/g, '').slice(0, 9), nic = (E.siret || '').replace(/\D/g, '').slice(9, 14);
  const L = []; const r = (k, v) => { if (v !== undefined && v !== null && v !== '') L.push(`${k},'${String(v).replace(/'/g, ' ')}'`); };
  const amt = (x) => r2(x).toFixed(2);
  r('S10.G00.00.001', 'King Game Arena Paie'); r('S10.G00.00.002', 'KGA'); r('S10.G00.00.003', '1.0'); r('S10.G00.00.005', S.dsnReel ? '01' : '02'); r('S10.G00.00.006', S.dsnNorme || 'P27V01'); r('S10.G00.00.008', '01');
  r('S10.G00.01.001', siren); r('S10.G00.01.002', nic); r('S10.G00.01.003', E.raison); r('S10.G00.01.004', E.adresse); r('S10.G00.01.005', E.cp); r('S10.G00.01.006', E.ville);
  r('S10.G00.02.001', '01'); r('S10.G00.02.002', E.contact); r('S10.G00.02.004', E.email); r('S10.G00.02.005', (E.tel || '').replace(/\D/g, ''));
  r('S20.G00.05.001', '01'); r('S20.G00.05.002', '01'); r('S20.G00.05.003', '11'); r('S20.G00.05.004', '1'); r('S20.G00.05.005', `01${m}${y}`); r('S20.G00.05.007', `01${m}${y}`); r('S20.G00.05.010', '01');
  r('S21.G00.06.001', siren); r('S21.G00.06.002', nic); r('S21.G00.06.003', E.ape); r('S21.G00.06.004', E.adresse); r('S21.G00.06.005', E.cp); r('S21.G00.06.006', E.ville);
  r('S21.G00.11.001', nic); r('S21.G00.11.002', E.ape); r('S21.G00.11.003', E.adresse); r('S21.G00.11.004', E.cp); r('S21.G00.11.005', E.ville); r('S21.G00.11.008', String(new Set(T.list.map(({ f }) => f.salarie)).size));
  // versement URSSAF (montant global)
  if (T.org.URSSAF) { r('S21.G00.20.001', E.urssaf || 'URSSAF'); r('S21.G00.20.005', amt(T.org.URSSAF)); r('S21.G00.20.006', `01${m}${y}`); r('S21.G00.20.007', `${new Date(+y, +m, 0).getDate()}${m}${y}`); r('S21.G00.20.010', '05'); }
  T.list.forEach(({ f, c }, k) => {
    const s = (S.salaries || []).find((x) => x.id === f.salarie) || {};
    r('S21.G00.30.001', (s.nir || '').replace(/\s/g, '').slice(0, 13)); r('S21.G00.30.002', (s.nom || '').toUpperCase()); r('S21.G00.30.004', s.prenom); r('S21.G00.30.006', s.naissance ? d8(s.naissance) : ''); r('S21.G00.30.008', s.adresse); r('S21.G00.30.009', s.cp); r('S21.G00.30.010', s.ville); r('S21.G00.30.019', s.matricule);
    const deb = f.debut || f.date, fin = f.fin || f.date;
    r('S21.G00.40.001', d8(deb)); r('S21.G00.40.002', '07'); r('S21.G00.40.003', '04'); r('S21.G00.40.004', s.pcs || '354b'); r('S21.G00.40.006', f.emploi || s.emploi || 'Artiste musicien'); r('S21.G00.40.007', '02'); r('S21.G00.40.008', '99'); r('S21.G00.40.009', `C${f.id.slice(-6)}`); r('S21.G00.40.010', d8(fin)); r('S21.G00.40.011', '21'); r('S21.G00.40.013', String(+f.cachets || 1)); r('S21.G00.40.017', E.idcc || '1285'); r('S21.G00.40.018', '200'); r('S21.G00.40.020', '200');
    r('S21.G00.50.001', d8(f.paiement || f.date)); r('S21.G00.50.002', amt(c.netImposable)); r('S21.G00.50.004', String(k + 1)); r('S21.G00.50.006', c.tauxPAS.toFixed(2)); r('S21.G00.50.007', '01'); r('S21.G00.50.009', amt(c.pas)); r('S21.G00.50.013', amt(c.netPaye));
    r('S21.G00.51.001', d8(deb)); r('S21.G00.51.002', d8(fin)); r('S21.G00.51.010', `C${f.id.slice(-6)}`); r('S21.G00.51.011', '001'); r('S21.G00.51.012', String((+f.cachets || 1) * 12)); r('S21.G00.51.013', amt(c.brut));
    for (const [code, base] of [['02', c.brut], ['03', c.brut], ['04', r2(c.brut * 0.9825)], ['07', c.brut]]) { r('S21.G00.78.001', code); r('S21.G00.78.002', d8(deb)); r('S21.G00.78.003', d8(fin)); r('S21.G00.78.004', amt(base)); }
    r('S21.G00.62.001', d8(fin)); r('S21.G00.62.002', '031');
  });
  const n = L.length + 2; r('S90.G00.90.001', String(n)); r('S90.G00.90.002', '1');
  const txt = L.join('\r\n') + '\r\n';
  const bytes = new Uint8Array(txt.length); for (let i = 0; i < txt.length; i++) { const cc = txt.charCodeAt(i); bytes[i] = cc < 256 ? cc : 63; }
  return bytes;
}
