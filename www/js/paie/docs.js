// Fiche de paye — contenu des documents : bulletin, AEM / AE-CS, bordereau Congés Spectacles, DSN mensuelle, bordereau AFDAS.
import { computeFiche, eur, pct, dFR, monthKey, monthName, MOIS, r2, CONVENTIONS, bareme } from './calc.js';

const empLines = (E) => [E.raison || 'Employeur', [E.adresse, [E.cp, E.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '), `SIRET ${E.siret || '—'} · APE ${E.ape || '—'}`, `Licence ${E.licence || '—'}`];
const salName = (s) => [s.prenom, (s.nom || '').toUpperCase()].filter(Boolean).join(' ') || 'Salarié';
const salOf = (S, id) => (S.salaries || []).find((x) => x.id === id) || {};
const period = (f) => (f.fin && f.fin !== (f.debut || f.date) ? `du ${dFR(f.debut || f.date)} au ${dFR(f.fin)}` : `le ${dFR(f.date)}`);
const isArt = (s) => (s.type || 'artiste') === 'artiste';
const statut = (s) => `${isArt(s) ? 'Artiste' : 'Technicien'} ${s.cadre ? 'cadre' : 'non cadre'} · intermittent (annexe ${isArt(s) ? '10' : '8'})`;
const qty = (f, s) => (isArt(s) ? `${Math.max(1, +f.cachets || 1)} cachet${(+f.cachets || 1) > 1 ? 's' : ''}` : `${+f.heures || 0} h`);
const convLabel = (E) => E.convention || CONVENTIONS[E.idcc || '3090']?.label || '—';
const SOURCES = 'Barèmes : Audiens « Paramètres 2026 » et « Nouveautés réglementaires 2026 », fiche Audiens DFS, Unédic, Afdas. Les taux sont à vérifier à chaque changement d’année.';

export function bulletin(f, S) {
  const E = S.emp || {}, s = salOf(S, f.salarie), c = computeFiche(f, S);
  const art = isArt(s), n = Math.max(1, +f.cachets || 1), h = +f.heures || 0;
  const rows = [], group = [];
  let g = null;
  for (const l of c.lines) {
    if (l.group !== g) { g = l.group; group.push(rows.length); rows.push([g, '', '', '', '', '']); }
    rows.push([l.label, eur(l.baseAmt), l.sal ? pct(l.sal) : '', l.mS ? eur(l.mS) : '', l.pat ? pct(l.pat) : '', l.mP ? eur(l.mP) : '']);
  }
  const rem = art ? [[`Cachet${n > 1 ? 's' : ''} ${f.emploi || s.emploi || 'artiste'}`, String(n), eur(c.brut / n), eur(c.brut)]] : [[`Heures ${f.emploi || s.emploi || 'technicien'}`, String(h || '—'), h ? eur(c.brut / h) : '', eur(c.brut)]];
  const notes = [];
  if (c.abattement) notes.push(`Abattement forfaitaire pour frais professionnels de ${pct(c.tDfs)} (${c.metier}, barème ${c.bar.year}) avec l’accord du salarié : ${eur(c.abattement)}, soit une base de ${eur(c.baseAb)} pour la sécurité sociale, la retraite complémentaire, le FNAL et la CSA. Non appliqué au chômage, à l’AGS, aux Congés Spectacles ni à la CSG/CRDS. Plafond : ${eur(c.bar.dfsPlafond)} par an.`);
  if (c.k !== 1) notes.push('Taux réduits « artistes du spectacle » (70 % des taux de droit commun, arrêté du 24 janvier 1975) sur maladie, vieillesse, allocations familiales, accidents du travail et FNAL ; non cumulables avec la réduction générale.');
  else notes.push('Technicien : taux de droit commun. La réduction générale des cotisations patronales (RGDU) n’est pas calculée par l’appli.');
  if (!c.a1) notes.push(`Plafond de sécurité sociale retenu : ${eur(c.plafSS)}${c.artiste && c.courte ? ` (12 × ${eur(c.bar.pssHeure)} × ${c.jours} jour${c.jours > 1 ? 's' : ''}, engagement de moins de 5 jours)` : ''}. Retraite complémentaire : T1 ${eur(c.T1)}${c.T2 ? `, T2 ${eur(c.T2)}` : ''} (${c.cadre ? 'plafond journalier cadre' : 'plafond annuel non-cadre'}). Prévoyance et santé sur ${eur(c.prevBase)} (tranche A journalière).`);
  if (c.pasMode === 'defaut') notes.push(`Impôt sur le revenu : taux non transmis par la DGFiP, application de la grille des taux par défaut (métropole) sur la base mensuelle de ${eur(c.pasInfo.baseMois)}${c.pasInfo.abatPAS ? `, après l’abattement « contrat court » de ${eur(c.pasInfo.abatPAS)} (CDD de 2 mois ou moins)` : ''} (BOI-BAREME-000037).`);
  if (c.pasMode === 'rs182') notes.push(`Artiste domicilié hors de France : retenue à la source de 15 % sur ${eur(c.pasBase)} (brut après abattement de 10 %), article 182 A bis du CGI, à déclarer sur l’imprimé n° 2494 avant le 15 du mois suivant ; sous réserve de la convention fiscale avec son pays.`);
  if (c.nonRes && !c.a1) notes.push('Non-résident fiscal : pas de CSG ni de CRDS ; cotisation salariale maladie de 5,50 % (3,85 % au taux réduit artistes).');
  if (c.a1) notes.push('Formulaire A1 : le salarié reste affilié à la sécurité sociale de son pays (règlement UE 883/2004). Pas de cotisations URSSAF, d’assurance chômage, de retraite complémentaire, de prévoyance ni de CSG/CRDS en France ; ces cotisations sont versées aux organismes de son pays (taux sur cleiss.fr). Restent dus : Congés Spectacles, Afdas et médecine du travail (Audiens). Conserver une copie du formulaire A1.');
  if (c.bar.provisoire) notes.push(`⚠ Barème ${c.bar.year} provisoire : plafonds et taux de ${2026} repris en attendant les valeurs officielles (seul le taux d’abattement ${c.bar.year} est publié).`);
  return [
    { t: 'head', title: 'BULLETIN DE PAIE', sub: `${art ? 'Artiste' : 'Technicien'} du spectacle · ${period(f)} · payé le ${dFR(f.paiement || f.date)}`, right: empLines(E) },
    { t: 'kv', cols: [
      [['Salarié', salName(s)], ['N° sécurité sociale', s.nir || '—'], ['Matricule', s.matricule || '—'], ['Emploi', f.emploi || s.emploi || '—'], ['Statut', statut(s)]],
      [['Contrat', "CDD d'usage"], ['Période', period(f)], [art ? 'Cachets' : 'Heures', art ? String(n) : String(h || '—')], ['Jours travaillés', String(c.jours)], ['Spectacle', f.spectacle || '—'], ['N° d’objet', f.objet || '—']],
    ] },
    { t: 'kv', cols: [[['Convention collective', convLabel(E)], ['N° Audiens', E.audiens || '—']], [['N° Congés Spectacles', E.cs || '—'], ['N° salarié Congés Spectacles', s.cs || '—']]] },
    { t: 'h', text: 'Rémunération' },
    { t: 'table', head: ['Élément', 'Nombre', 'Taux / base', 'Montant'], w: [50, 14, 18, 18], align: ['', 'r', 'r', 'r'], rows: rem, foot: ['Salaire brut', '', '', eur(c.brut)] },
    ...(c.abattement ? [{ t: 'table', head: ['Base de cotisations', '', '', 'Montant'], w: [50, 14, 18, 18], align: ['', '', 'r', 'r'], rows: [[`Abattement frais professionnels ${pct(c.tDfs)}`, '', '', '− ' + eur(c.abattement)]], foot: ['Brut abattu', '', '', eur(c.baseAb)] }] : []),
    { t: 'h', text: 'Cotisations et contributions sociales' },
    { t: 'table', head: ['Cotisation', 'Base', 'Taux sal.', 'Part salarié', 'Taux pat.', 'Part employeur'], w: [40, 12, 10, 13, 11, 14], align: ['', 'r', 'r', 'r', 'r', 'r'], rows, group, foot: ['Total des cotisations', '', '', eur(c.totS), '', eur(c.totP)] },
    { t: 'total', rows: [['Salaire brut', eur(c.brut)], ['Net à payer avant impôt', eur(c.netAI)], ['Net imposable', eur(c.netImposable)], [c.pasMode === 'rs182' ? `Retenue à la source non-résident (15 %)` : `Prélèvement à la source (${pct(c.tauxPAS)}${c.pasMode === 'defaut' ? ', taux par défaut' : ''})`, eur(c.pas)], ['NET À PAYER', eur(c.netPaye), true], ['Coût total pour l’employeur', eur(c.cout)]] },
    ...notes.map((text) => ({ t: 'p', small: true, text })),
    { t: 'p', small: true, text: "Congés payés : vos congés sont versés par la Caisse des Congés Spectacles (Audiens), l'employeur cotise 15,50 % du brut. Retraite complémentaire, prévoyance et santé : Audiens. Médecine du travail : Thalie Santé. Dans votre intérêt et pour vous aider à faire valoir vos droits, conservez ce bulletin de paie sans limitation de durée." },
    { t: 'p', small: true, text: SOURCES },
  ];
}

// AEM (employeur pas encore passé à la DSN) ou AE-CS (produite par France Travail à partir de la DSN)
export function aem(f, S) {
  const E = S.emp || {}, s = salOf(S, f.salarie), c = computeFiche(f, S), art = isArt(s);
  const n = Math.max(1, +f.cachets || 1), hrs = art ? n * 12 : +f.heures || 0;
  const chom = c.lines.filter((l) => ['chom', 'majchom', 'ags'].includes(l.id));
  const aecs = !!E.aecs;
  return [
    { t: 'head', title: aecs ? 'RÉCAPITULATIF POUR L’AE-CS' : 'ATTESTATION EMPLOYEUR MENSUELLE', sub: aecs ? 'Attestation employeur cinéma-spectacle produite par France Travail à partir de la DSN' : `AEM · ${art ? 'artiste (annexe 10)' : 'technicien (annexe 8)'} · France Travail Spectacle`, right: empLines(E) },
    { t: 'h', text: 'Employeur' },
    { t: 'kv', cols: [[['Raison sociale', E.raison || '—'], ['SIRET', E.siret || '—'], ['Code APE', E.ape || '—']], [['Licence spectacle', E.licence || '—'], ['Convention collective', convLabel(E)], ['GUSO', 'Non (employeur non éligible)']]] },
    { t: 'h', text: 'Salarié' },
    { t: 'kv', cols: [[['Nom, prénom', salName(s)], ['N° sécurité sociale', s.nir || '—'], ['Date de naissance', dFR(s.naissance) || '—']], [['Adresse', [s.adresse, s.cp, s.ville].filter(Boolean).join(' ') || '—'], ['Emploi', f.emploi || s.emploi || '—'], ['Statut', statut(s)]]] },
    { t: 'h', text: 'Période d’emploi et rémunération' },
    { t: 'table', head: ['Période', art ? 'Cachets' : 'Jours', art ? 'Heures (12 h / cachet)' : 'Heures', 'Salaire brut', 'Spectacle', 'N° d’objet'], w: [20, 10, 16, 16, 24, 14], align: ['', 'r', 'r', 'r', '', ''], rows: [[period(f), art ? String(n) : String(c.jours), String(hrs), eur(c.brut), f.spectacle || '—', f.objet || '—']] },
    { t: 'h', text: 'Contributions d’assurance chômage' },
    { t: 'table', head: ['Contribution', 'Base', 'Part salarié', 'Part employeur'], w: [46, 18, 18, 18], align: ['', 'r', 'r', 'r'], rows: chom.map((l) => [l.label, eur(l.baseAmt), eur(l.mS), eur(l.mP)]), foot: ['Total', '', eur(chom.reduce((a, l) => a + l.mS, 0)), eur(chom.reduce((a, l) => a + l.mP, 0))] },
    { t: 'kv', cols: [[['Nature du contrat', "CDD d'usage"], ['Motif de fin', 'Fin de contrat à durée déterminée']], [['Date de fin', dFR(f.fin || f.date)], ['Congés Spectacles', `${s.cs || 'n° à compléter'}`]]] },
    ...(aecs ? [] : [{ t: 'p', text: `Fait à ${E.ville || '…………'}, le ${dFR(f.paiement || f.date)}. Signature et cachet de l’employeur :` }]),
    { t: 'p', small: true, text: aecs ? "Votre structure déclare ses intermittents en DSN : France Travail établit lui-même l'attestation employeur cinéma-spectacle (AE-CS) et la met à disposition du salarié. Ce document est un récapitulatif." : "L'AEM disparaît progressivement : d'ici fin mars 2027, les employeurs du spectacle passent par vagues à la DSN, et France Travail produit alors l'AE-CS. Cochez « AE-CS » dans les réglages quand votre structure a basculé." },
  ];
}

export function bordereauCS(month, fiches, S) {
  const E = S.emp || {}, list = fiches.filter((f) => monthKey(f.date) === month);
  let tb = 0, tc = 0, tn = 0, rate = bareme(month.slice(0, 4)).csAvril;
  const rows = list.map((f) => { const s = salOf(S, f.salarie), c = computeFiche(f, S), cs = c.lines.find((l) => l.id === 'cs'); if (cs) rate = cs.pat; tb += c.brut; tc += cs?.mP || 0; tn += isArt(s) ? +f.cachets || 1 : 0; return [salName(s), s.cs || '—', period(f), qty(f, s), eur(c.brut), eur(cs?.mP || 0)]; });
  return [
    { t: 'head', title: 'BORDEREAU CONGÉS SPECTACLES', sub: `Récapitulatif des rémunérations · ${monthName(month)}`, right: [...empLines(E).slice(0, 3), `N° adhérent ${E.cs || '—'}`] },
    { t: 'table', head: ['Salarié', 'N° Congés Spectacles', 'Période', 'Cachets / heures', 'Salaire brut', 'Cotisation'], w: [24, 18, 20, 11, 13, 14], align: ['', '', '', 'r', 'r', 'r'], rows: rows.length ? rows : [['Aucune fiche ce mois-ci', '', '', '', '', '']], foot: ['Total', '', '', tn ? `${tn} cachets` : '', eur(tb), eur(r2(tc))] },
    { t: 'total', rows: [['Masse salariale brute (avant abattement)', eur(tb)], ['Taux de cotisation', pct(rate)], ['À VERSER AUX CONGÉS SPECTACLES', eur(r2(tc)), true]] },
    { t: 'p', small: true, text: 'Assiette : salaire brut avant tout abattement pour frais professionnels. Taux de 15,50 % du 1er janvier 2026 au 31 mars 2027 (Audiens). La cotisation est déclarée et payée via la DSN mensuelle ; ce bordereau sert de récapitulatif et de pièce de contrôle.' },
  ];
}

// Afdas : part conventionnelle 0,10 % + forfait 50 € HT, à payer chaque année avant le 28 février (via GlobalDec') ; la part légale de 2 % est payée chaque mois à l'URSSAF en DSN
export function afdas(year, fiches, S) {
  const E = S.emp || {}, list = fiches.filter((f) => f.date.startsWith(String(year)));
  let T = { sal: new Set(), n: 0, brut: 0, c: 0, leg: 0 };
  const rows = MOIS.map((m, i) => {
    const key = `${year}-${String(i + 1).padStart(2, '0')}`, L = list.filter((f) => monthKey(f.date) === key);
    let brut = 0, conv = 0, leg = 0;
    for (const f of L) { const c = computeFiche(f, S); brut += c.brut; conv += c.lines.find((l) => l.id === 'cfpAf')?.mP || 0; leg += c.lines.find((l) => l.id === 'cfp')?.mP || 0; }
    const sal = new Set(L.map((f) => f.salarie));
    sal.forEach((x) => T.sal.add(x)); T.brut += brut; T.c += conv; T.leg += leg;
    return [m.charAt(0).toUpperCase() + m.slice(1), String(sal.size), eur(r2(brut)), eur(r2(leg)), eur(r2(conv))];
  });
  const forfait = list.length ? 50 : 0;
  return [
    { t: 'head', title: 'BORDEREAU ANNUEL AFDAS', sub: `Contributions formation des intermittents du spectacle · salaires ${year} · à déclarer sur GlobalDec’ avant le 28 février ${+year + 1}`, right: [...empLines(E).slice(0, 3), `N° adhérent Afdas ${E.afdas || '—'}`] },
    { t: 'table', head: ['Mois', 'Salariés', 'Masse salariale brute', 'Part légale 2 % (URSSAF, déjà payée)', 'Part conventionnelle 0,10 %'], w: [16, 11, 23, 27, 23], align: ['', 'r', 'r', 'r', 'r'], rows, foot: ['Total', String(T.sal.size), eur(r2(T.brut)), eur(r2(T.leg)), eur(r2(T.c))] },
    { t: 'total', rows: [['Contribution conventionnelle 0,10 %', eur(r2(T.c))], ['Forfait annuel', forfait ? '50,00 € HT' : '0,00 €'], ['À PAYER À L’AFDAS', eur(r2(T.c + forfait)) + (forfait ? ' (+ TVA sur le forfait)' : ''), true]] },
    { t: 'p', small: true, text: "Depuis le 1er janvier 2022, la part légale de 2 % (et la taxe d'apprentissage) est déclarée et payée chaque mois à l'URSSAF en DSN. L'Afdas reste le collecteur de la contribution conventionnelle de 0,10 % et du forfait de 50 € HT, à régler une fois par an (source : Afdas)." },
  ];
}

// ---------- DSN ----------
export function dsnTotals(month, fiches, S) {
  const list = fiches.filter((f) => monthKey(f.date) === month), org = {};
  let brut = 0, net = 0, pas = 0;
  const per = list.map((f) => { const c = computeFiche(f, S); brut += c.brut; net += c.netPaye; pas += c.pas; for (const l of c.lines) { if (l.org.includes('annuel')) continue; const o = l.org; org[o] = r2((org[o] || 0) + l.mS + l.mP); } return { f, c }; });
  if (pas) org['DGFiP (prélèvement à la source)'] = r2(pas);
  return { list: per, org, brut: r2(brut), net: r2(net), pas: r2(pas) };
}
export function dsnRecap(month, fiches, S) {
  const E = S.emp || {}, T = dsnTotals(month, fiches, S);
  return [
    { t: 'head', title: 'DSN MENSUELLE · RÉCAPITULATIF', sub: `Période d’emploi ${monthName(month)} · à déposer sur net-entreprises.fr avant le 5 ou le 15 du mois suivant`, right: empLines(E) },
    { t: 'h', text: 'Salariés déclarés' },
    { t: 'table', head: ['Salarié', 'Date', 'Cachets / heures', 'Brut', 'Net payé', 'PAS'], w: [30, 14, 10, 16, 16, 14], align: ['', '', 'r', 'r', 'r', 'r'], rows: T.list.length ? T.list.map(({ f, c }) => { const s = salOf(S, f.salarie); return [salName(s), dFR(f.date), qty(f, s), eur(c.brut), eur(c.netPaye), eur(c.pas)]; }) : [['Aucune fiche ce mois-ci', '', '', '', '', '']], foot: ['Total', '', '', eur(T.brut), eur(T.net), eur(T.pas)] },
    { t: 'h', text: 'Montants à payer par organisme (parts salariales + patronales)' },
    { t: 'table', head: ['Organisme', 'Montant'], w: [70, 30], align: ['', 'r'], rows: Object.entries(T.org).map(([k, v]) => [k, eur(v)]), foot: ['Total', eur(r2(Object.values(T.org).reduce((a, v) => a + v, 0)))] },
    { t: 'p', text: 'Comment envoyer : connectez-vous sur net-entreprises.fr → Déclaration Sociale Nominative → Dépôt de fichier. Déposez d’abord le fichier .dsn en mode « test » et corrigez les anomalies signalées, puis en mode « réel ».' },
    { t: 'p', small: true, text: "Hors DSN : la contribution conventionnelle Afdas (0,10 % + forfait 50 € HT) et le FCAP-SVP se paient une fois par an. Le fichier .dsn généré est un brouillon au format de la norme NEODeS : il doit être contrôlé (outil gratuit DSN-Val ou dépôt en mode test) et les identifiants des organismes doivent être renseignés dans les réglages. " + SOURCES },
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
    const s = salOf(S, f.salarie), art = isArt(s), hrs = art ? Math.max(1, +f.cachets || 1) * 12 : +f.heures || c.heures;
    r('S21.G00.30.001', (s.nir || '').replace(/\s/g, '').slice(0, 13)); r('S21.G00.30.002', (s.nom || '').toUpperCase()); r('S21.G00.30.004', s.prenom); r('S21.G00.30.006', s.naissance ? d8(s.naissance) : ''); r('S21.G00.30.008', s.adresse); r('S21.G00.30.009', s.cp); r('S21.G00.30.010', s.ville); r('S21.G00.30.019', s.matricule);
    const deb = f.debut || f.date, fin = f.fin || f.date;
    r('S21.G00.40.001', d8(deb)); r('S21.G00.40.002', '07'); r('S21.G00.40.003', '04'); r('S21.G00.40.004', s.pcs || (art ? '354b' : '637c')); r('S21.G00.40.006', f.emploi || s.emploi || (art ? 'Artiste musicien' : 'Technicien du spectacle')); r('S21.G00.40.007', '02'); r('S21.G00.40.008', '99'); r('S21.G00.40.009', `C${f.id.slice(-6)}`); r('S21.G00.40.010', d8(fin)); r('S21.G00.40.011', art ? '21' : '10'); r('S21.G00.40.013', art ? String(+f.cachets || 1) : String(hrs)); r('S21.G00.40.017', E.idcc === 'autre' ? '' : E.idcc || '3090'); r('S21.G00.40.018', '200'); r('S21.G00.40.020', '200');
    r('S21.G00.50.001', d8(f.paiement || f.date)); r('S21.G00.50.002', amt(c.netImposable)); r('S21.G00.50.004', String(k + 1)); r('S21.G00.50.006', c.tauxPAS.toFixed(2)); r('S21.G00.50.007', c.pasMode === 'perso' ? '01' : '13'); r('S21.G00.50.009', amt(c.pas)); r('S21.G00.50.013', amt(c.netPaye));
    r('S21.G00.51.001', d8(deb)); r('S21.G00.51.002', d8(fin)); r('S21.G00.51.010', `C${f.id.slice(-6)}`); r('S21.G00.51.011', '001'); r('S21.G00.51.012', String(hrs)); r('S21.G00.51.013', amt(c.brut));
    for (const [code, base] of [['02', c.plafSS < c.baseAb ? c.plafSS : c.baseAb], ['03', c.baseAb], ['04', c.baseCSG], ['07', Math.min(c.brut, 4 * c.bar.pssMois)]]) { r('S21.G00.78.001', code); r('S21.G00.78.002', d8(deb)); r('S21.G00.78.003', d8(fin)); r('S21.G00.78.004', amt(base)); }
    r('S21.G00.62.001', d8(fin)); r('S21.G00.62.002', '031');
  });
  const n = L.length + 2; r('S90.G00.90.001', String(n)); r('S90.G00.90.002', '1');
  const txt = L.join('\r\n') + '\r\n';
  const bytes = new Uint8Array(txt.length); for (let i = 0; i < txt.length; i++) { const cc = txt.charCodeAt(i); bytes[i] = cc < 256 ? cc : 63; }
  return bytes;
}
