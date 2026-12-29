// Fiche de paye — interface : tableau de bord (dossiers par mois), création de fiches, documents, reporting, réglages.
import { COTIS, CONVENTIONS, METIERS_DFS, bareme, computeFiche, eur, pct, dFR, monthKey, monthName, weekKey, r2 } from './calc.js';
import { bulletin, aem, bordereauCS, afdas, dsnRecap, dsnFile, dsnTotals } from './docs.js';
import { toPDF, toHTML, saveFiles } from './pdf.js';

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);

// données fictives de démonstration (à remplacer par les vraies dans les réglages)
const EMP_DEFAULT = { idcc: '3090', effectif: 3, atmp: 1.3, tauxReduit: true, dfs: true, reducMaladie: true, apprentissage: false, aecs: false };
function demo() {
  const lea = { id: 'demo-lea', type: 'artiste', metier: 'musicien', accordDFS: true, cadre: false, prenom: 'Léa', nom: 'Martin', nir: '2 90 05 75 111 222 33', naissance: '1990-05-12', adresse: '8 rue des Musiciens', cp: '75011', ville: 'Paris', emploi: 'Guitariste', pcs: '354b', tauxPAS: '', matricule: 'M001', cs: 'CS-100245' };
  const hugo = { id: 'demo-hugo', type: 'artiste', metier: 'musicien', accordDFS: true, cadre: false, prenom: 'Hugo', nom: 'Bernard', nir: '1 88 11 69 123 456 78', naissance: '1988-11-03', adresse: '3 quai du Jazz', cp: '69002', ville: 'Lyon', emploi: 'Batteur', pcs: '354b', tauxPAS: 3.5, matricule: 'M002', cs: 'CS-100877' };
  const sam = { id: 'demo-sam', type: 'technicien', metier: 'aucun', cadre: false, prenom: 'Sam', nom: 'Petit', nir: '1 95 02 75 222 333 44', naissance: '1995-02-20', adresse: '5 rue du Son', cp: '93100', ville: 'Montreuil', emploi: 'Technicien son', pcs: '637c', tauxPAS: '', matricule: 'T001', cs: 'CS-200311' };
  const ana = { id: 'demo-ana', type: 'artiste', metier: 'musicien', accordDFS: true, cadre: false, a1: true, nonResident: true, prenom: 'Ana', nom: 'Silva', nir: '', naissance: '1992-07-08', adresse: 'Rua das Flores 12', cp: '1200-195', ville: 'Lisboa (Portugal)', emploi: 'Chanteuse', pcs: '354b', tauxPAS: '', matricule: 'E001', cs: '' };
  const F = (date, sal, montant, extra = {}) => ({ id: uid(), demo: true, date, debut: date, fin: date, paiement: date, salarie: sal, mode: 'net', montant, cachets: 1, jours: 1, cddCourt: true, emploi: { 'demo-lea': 'Guitariste', 'demo-hugo': 'Batteur', 'demo-sam': 'Technicien son', 'demo-ana': 'Chanteuse' }[sal], spectacle: 'Concert', lieu: 'Salle Exemple, Paris', objet: '', ...extra });
  return {
    emp: { ...EMP_DEFAULT, raison: 'Les Nuits Sonores Productions (fictif)', siret: '12345678900012', ape: '9001Z', licence: 'PLATESV-R-2023-000123', adresse: '12 rue des Lilas', cp: '75011', ville: 'Paris', urssaf: 'URSSAF Île-de-France', audiens: 'AUD-000000', cs: 'CS-000000', afdas: 'AF-000000', contact: 'Benjamin', email: 'contact@exemple.fr', tel: '06 00 00 00 00' },
    salaries: [lea, hugo, sam, ana], over: {}, dsnNorme: 'P27V01', dsnReel: false, demo: true, v: 3,
    fiches: [
      F('2027-01-06', 'demo-lea', 300, { spectacle: 'Concert du Nouvel An', lieu: 'Le Petit Théâtre, Paris' }),
      F('2027-01-06', 'demo-sam', 220, { cachets: 0, heures: 10, spectacle: 'Concert du Nouvel An', lieu: 'Le Petit Théâtre, Paris' }),
      F('2026-12-12', 'demo-hugo', 250, { spectacle: 'Soirée jazz' }),
      F('2026-12-12', 'demo-ana', 350, { spectacle: 'Soirée jazz' }),
      F('2026-12-20', 'demo-lea', 520, { cachets: 2, jours: 2, debut: '2026-12-19', fin: '2026-12-20', spectacle: 'Festival d’hiver' }),
      F('2026-12-20', 'demo-sam', 380, { cachets: 0, heures: 18, jours: 2, debut: '2026-12-19', fin: '2026-12-20', spectacle: 'Festival d’hiver' }),
      F('2026-11-15', 'demo-hugo', 180, { spectacle: 'Bal populaire' }),
      F('2026-11-28', 'demo-lea', 300, { spectacle: 'Concert acoustique' }),
      F('2026-10-04', 'demo-hugo', 400, { mode: 'brut', spectacle: 'Fête de la ville' }),
    ],
  };
}

export function mountPaie({ root, fx, getData, saveData }) {
  let S = getData();
  if (!S || !S.emp) S = demo();
  S.fiches = S.fiches || []; S.salaries = S.salaries || []; S.over = S.over || {};
  if (S.v !== 3) { // ancienne version : nouveaux réglages officiels
    if (S.demo) S = demo();
    else { S.emp = { ...EMP_DEFAULT, ...S.emp }; delete S.rates; delete S.reduit; delete S.abattement; S.v = 3; S.salaries.forEach((x) => { x.type = x.type || 'artiste'; x.metier = x.metier || 'musicien'; if (x.accordDFS == null) x.accordDFS = true; }); }
  }
  const save = () => saveData(JSON.parse(JSON.stringify(S)));
  save();
  const stack = [];
  const tap = () => fx?.tap?.();
  const sal = (id) => S.salaries.find((x) => x.id === id) || {};
  const salName = (s) => [s.prenom, s.nom].filter(Boolean).join(' ') || 'Salarié';
  const isArt = (s) => (s.type || 'artiste') === 'artiste';
  const qty = (f) => (isArt(sal(f.salarie)) ? `${+f.cachets || 1} cachet${(+f.cachets || 1) > 1 ? 's' : ''}` : `${+f.heures || 0} h`);
  const sorted = () => [...S.fiches].sort((a, b) => b.date.localeCompare(a.date));
  const toast = (m) => { const t = document.createElement('div'); t.className = 'pa-toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
  const fileBase = (f) => `${f.date}_${salName(sal(f.salarie)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-')}`;
  async function download(files, folder) { try { const how = await saveFiles(files, folder); toast(how === 'native' ? `📁 Enregistré dans Documents/FichesDePaye${folder ? '/' + folder : ''}` : `⬇️ ${files.length > 1 ? files.length + ' fichiers téléchargés' : 'Fichier téléchargé'}`); } catch (e) { toast('Impossible d’enregistrer : ' + (e.message || e)); } }
  const pdf = (blocks, title) => toPDF(blocks, { title, footer: `${S.emp.raison || ''} · généré par King Game Arena · ${dFR(today())}` });

  function go(v, arg, push = true) { if (push) stack.push([v, arg]); V[v](arg); root.scrollTop = 0; }
  const V = {};

  // ---------- tableau de bord ----------
  V.dash = () => {
    const year = String(new Date().getFullYear()), list = sorted();
    const yl = S.fiches.filter((f) => f.date.startsWith(year) || f.date.startsWith(String(+year + 1)));
    const sum = (L, k) => r2(L.reduce((a, f) => a + computeFiche(f, S)[k], 0));
    const months = [...new Set(list.map((f) => monthKey(f.date)))];
    const cur = monthKey(today());
    root.innerHTML = `
      ${S.demo ? `<div class="pa-demo">🧪 Données <b>fictives</b> de démonstration. Renseigne ton employeur, tes artistes et tes techniciens dans ⚙️ Réglages. <button data-a="cleardemo">Effacer la démo</button></div>` : ''}
      <div class="pa-kpis">
        <div><small>Fiches</small><b>${S.fiches.length}</b></div>
        <div><small>Net versé</small><b>${eur(sum(S.fiches, 'netPaye'))}</b></div>
        <div><small>Brut</small><b>${eur(sum(S.fiches, 'brut'))}</b></div>
        <div><small>Coût employeur</small><b>${eur(sum(S.fiches, 'cout'))}</b></div>
      </div>
      <button class="btn primary pa-big" data-a="new">➕ Nouvelle fiche de paye</button>
      <div class="pa-actions">
        <button data-a="report">📈<span>Reporting</span></button>
        <button data-a="dsn">📤<span>DSN du mois</span></button>
        <button data-a="afdas">🎓<span>AFDAS annuel</span></button>
        <button data-a="settings">⚙️<span>Réglages</span></button>
      </div>
      <h4 class="pa-h">📂 Mes fiches de paye</h4>
      ${months.length ? months.map((m) => { const L = list.filter((f) => monthKey(f.date) === m); return `
        <details class="pa-folder" ${m === months[0] ? 'open' : ''}><summary><span>📁 ${monthName(m)}</span><small>${L.length} fiche${L.length > 1 ? 's' : ''} · ${eur(sum(L, 'netPaye'))} net</small></summary>
          <div class="pa-flist">${L.map((f) => { const c = computeFiche(f, S); return `<button class="pa-fiche" data-f="${f.id}"><b>${dFR(f.date)}</b><span>${esc(salName(sal(f.salarie)))} · ${esc(f.emploi || '')} · ${qty(f)}</span><em>${eur(c.netPaye)}<small>brut ${eur(c.brut)}</small></em></button>`; }).join('')}</div>
          <div class="pa-frow"><button class="btn" data-month="${m}">📄 Documents du mois</button><button class="btn ghost" data-zip="${m}">⬇️ Tout télécharger</button></div>
        </details>`; }).join('') : '<p class="muted">Aucune fiche pour l’instant.</p>'}`;
    const on = (sel, f) => root.querySelectorAll(sel).forEach((b) => (b.onclick = () => { tap(); f(b); }));
    on('[data-a="new"]', () => go('form', null));
    on('[data-a="report"]', () => go('report'));
    on('[data-a="dsn"]', () => go('month', cur));
    on('[data-a="afdas"]', () => go('afdas', +year));
    on('[data-a="settings"]', () => go('settings'));
    on('[data-a="cleardemo"]', () => { if (!confirm('Effacer toutes les données fictives (employeur, salariés, fiches) ?')) return; S = { emp: { ...EMP_DEFAULT }, salaries: [], fiches: [], over: {}, dsnNorme: 'P27V01', dsnReel: false, v: 3 }; save(); go('settings', null, false); });
    on('[data-f]', (b) => go('fiche', { id: b.dataset.f, tab: 'bul' }));
    on('[data-month]', (b) => go('month', b.dataset.month));
    on('[data-zip]', (b) => downloadMonth(b.dataset.zip));
    void yl;
  };

  async function downloadMonth(m) {
    const L = S.fiches.filter((f) => monthKey(f.date) === m), files = [];
    for (const f of L) { files.push({ name: `Bulletin_${fileBase(f)}.pdf`, bytes: pdf(bulletin(f, S), 'Bulletin de paie'), mime: 'application/pdf' }); files.push({ name: `AEM_${fileBase(f)}.pdf`, bytes: pdf(aem(f, S), 'AEM'), mime: 'application/pdf' }); }
    files.push({ name: `Conges-Spectacles_${m}.pdf`, bytes: pdf(bordereauCS(m, S.fiches, S), 'Bordereau Congés Spectacles'), mime: 'application/pdf' });
    files.push({ name: `DSN-recapitulatif_${m}.pdf`, bytes: pdf(dsnRecap(m, S.fiches, S), 'DSN'), mime: 'application/pdf' });
    files.push({ name: `DSN_${m}.dsn`, bytes: dsnFile(m, S.fiches, S), mime: 'text/plain' });
    await download(files, m);
  }

  // ---------- formulaire ----------
  V.form = (id) => {
    const f0 = id ? S.fiches.find((x) => x.id === id) : null;
    const f = f0 ? { ...f0 } : { id: uid(), date: today(), mode: 'net', montant: 300, cachets: 1, jours: 1, heures: 8, cddCourt: true, salarie: S.salaries[0]?.id || '', emploi: S.salaries[0]?.emploi || 'Artiste musicien' };
    const salOpts = () => S.salaries.map((s) => `<option value="${s.id}" ${s.id === f.salarie ? 'selected' : ''}>${isArt(s) ? '🎤' : '🎛️'} ${esc(salName(s))} · ${esc(s.emploi || '')}</option>`).join('');
    root.innerHTML = `<h3 class="pa-title">${f0 ? '✏️ Modifier la fiche' : '➕ Nouvelle fiche de paye'}</h3>
      <div class="pa-form">
        <label>Date de travail<input type="date" name="date" value="${f.date}"></label>
        <label>Fin de période <small>(si plusieurs jours)</small><input type="date" name="fin" value="${f.fin && f.fin !== f.date ? f.fin : ''}"></label>
        <label class="full">Salarié (artiste ou technicien)<select name="salarie">${salOpts()}<option value="__new">➕ Ajouter un salarié…</option></select></label>
        <label>Emploi<input name="emploi" value="${esc(f.emploi || '')}" placeholder="Guitariste, régisseur…"></label>
        <label>Jours travaillés<input type="number" min="1" step="1" name="jours" value="${f.jours || f.cachets || 1}"></label>
        <label class="pa-art">Nombre de cachets<input type="number" min="1" step="1" name="cachets" value="${f.cachets || 1}"></label>
        <label class="pa-tech">Nombre d’heures<input type="number" min="1" step="0.5" name="heures" value="${f.heures || 8}"></label>
        <label class="pa-check"><input type="checkbox" name="cddCourt" ${f.cddCourt !== false ? 'checked' : ''}> CDD d’usage de 3 mois ou moins (majoration chômage 0,5 %)</label>
        <label class="full">Montant
          <div class="pa-seg"><button type="button" data-m="net" class="${f.mode !== 'brut' ? 'on' : ''}">Net à payer</button><button type="button" data-m="brut" class="${f.mode === 'brut' ? 'on' : ''}">Brut</button></div>
          <input type="number" min="0" step="0.01" inputmode="decimal" name="montant" value="${f.montant ?? ''}" class="pa-amount"></label>
        <label>Taux PAS pour cette fiche (%) <small>(vide = taux du salarié ou grille par défaut)</small><input type="number" min="0" step="0.1" name="tauxPAS" value="${f.tauxPAS ?? ''}" placeholder="auto"></label>
        <label>Date de paiement<input type="date" name="paiement" value="${f.paiement || f.date}"></label>
        <label class="full">Spectacle<input name="spectacle" value="${esc(f.spectacle || '')}" placeholder="Concert du Nouvel An"></label>
        <label>Lieu<input name="lieu" value="${esc(f.lieu || '')}"></label>
        <label>N° d’objet <small>(France Travail)</small><input name="objet" value="${esc(f.objet || '')}"></label>
      </div>
      <div class="pa-live"></div>
      <div class="pa-frow"><button class="btn ghost" data-a="cancel">Annuler</button><button class="btn primary" data-a="ok">💾 Enregistrer</button></div>`;
    const q = (n) => root.querySelector(`[name="${n}"]`);
    const showType = () => { const a = isArt(sal(q('salarie').value)); root.querySelector('.pa-art').style.display = a ? '' : 'none'; root.querySelector('.pa-tech').style.display = a ? 'none' : ''; };
    const read = () => { for (const n of ['date', 'fin', 'salarie', 'emploi', 'cachets', 'heures', 'jours', 'montant', 'tauxPAS', 'paiement', 'spectacle', 'lieu', 'objet']) f[n] = q(n).value; f.cddCourt = q('cddCourt').checked; const a = isArt(sal(f.salarie)); f.cachets = a ? Math.max(1, +f.cachets || 1) : 0; f.heures = a ? 0 : Math.max(0.5, +f.heures || 1); f.jours = Math.max(1, +f.jours || 1); f.montant = +f.montant || 0; f.tauxPAS = f.tauxPAS === '' ? '' : +f.tauxPAS || 0; f.debut = f.date; if (!f.fin || f.fin < f.date) f.fin = f.date; if (!f.paiement) f.paiement = f.date; };
    const live = () => { read(); const c = computeFiche(f, S); root.querySelector('.pa-live').innerHTML = `${c.abattement ? `<div class="full"><small>Abattement ${pct(c.tDfs)} : base ${eur(c.baseAb)}</small></div>` : ''}${c.bar.provisoire ? `<div class="full"><small>⚠ barème ${c.bar.year} provisoire (plafonds 2026)</small></div>` : ''}<div class="full"><small>${c.pasMode === 'rs182' ? `Retenue à la source non-résident 15 % : ${eur(c.pas)}` : c.pasMode === 'exo' ? 'Pas de retenue (convention fiscale)' : c.pasMode === 'defaut' ? `Impôt : taux par défaut ${pct(c.tauxPAS)} (grille, après abattement contrat court)` : `Impôt : taux transmis ${pct(c.tauxPAS)}`}${c.a1 ? ' · Formulaire A1 : pas de cotisations sociales françaises' : ''}</small></div><div><small>Brut</small><b>${eur(c.brut)}</b></div><div><small>Cotisations salarié</small><b>${eur(c.totS)}</b></div><div class="s"><small>Net à payer</small><b>${eur(c.netPaye)}</b></div><div><small>Coût employeur</small><b>${eur(c.cout)}</b></div>`; };
    let lastDate = f.date;
    q('date').addEventListener('input', () => { if (!q('paiement').value || q('paiement').value === lastDate) q('paiement').value = q('date').value; lastDate = q('date').value; });
    root.querySelectorAll('input,select').forEach((i) => i.addEventListener('input', live));
    q('salarie').onchange = () => { if (q('salarie').value === '__new') { go('salarie', null); return; } const s = sal(q('salarie').value); q('emploi').value = s.emploi || q('emploi').value; showType(); live(); };
    root.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { tap(); f.mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('on', x === b)); live(); }));
    root.querySelector('[data-a="cancel"]').onclick = () => { tap(); back(); };
    root.querySelector('[data-a="ok"]').onclick = () => {
      read(); if (!f.salarie || f.salarie === '__new') { toast('Choisis un salarié'); return; } if (!f.montant) { toast('Indique un montant'); return; }
      if (f0) Object.assign(f0, f); else S.fiches.push(f);
      save(); fx?.win?.(); stack.pop(); go('fiche', { id: f.id, tab: 'bul' });
    };
    showType(); live();
  };

  // ---------- une fiche : bulletin et AEM ----------
  V.fiche = ({ id, tab }) => {
    const f = S.fiches.find((x) => x.id === id); if (!f) return back();
    const blocks = tab === 'aem' ? aem(f, S) : bulletin(f, S);
    root.innerHTML = `<div class="pa-tabs"><button data-t="bul" class="${tab !== 'aem' ? 'on' : ''}">📄 Bulletin de paie</button><button data-t="aem" class="${tab === 'aem' ? 'on' : ''}">🧾 AEM</button></div>
      <div class="pa-dl"><button class="btn primary" data-d="one">⬇️ ${tab === 'aem' ? 'AEM' : 'Bulletin'} en PDF</button><button class="btn" data-d="both">⬇️ Bulletin + AEM</button></div>
      ${toHTML(blocks)}
      <div class="pa-frow"><button class="btn" data-a="edit">✏️ Modifier</button><button class="btn" data-a="dup">📄 Dupliquer</button><button class="btn danger" data-a="del">🗑️ Supprimer</button></div>`;
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { tap(); stack[stack.length - 1] = ['fiche', { id, tab: b.dataset.t }]; V.fiche({ id, tab: b.dataset.t }); }));
    root.querySelector('[data-d="one"]').onclick = () => { tap(); download([{ name: `${tab === 'aem' ? 'AEM' : 'Bulletin'}_${fileBase(f)}.pdf`, bytes: pdf(blocks, tab === 'aem' ? 'AEM' : 'Bulletin de paie'), mime: 'application/pdf' }], monthKey(f.date)); };
    root.querySelector('[data-d="both"]').onclick = () => { tap(); download([{ name: `Bulletin_${fileBase(f)}.pdf`, bytes: pdf(bulletin(f, S), 'Bulletin de paie'), mime: 'application/pdf' }, { name: `AEM_${fileBase(f)}.pdf`, bytes: pdf(aem(f, S), 'AEM'), mime: 'application/pdf' }], monthKey(f.date)); };
    root.querySelector('[data-a="edit"]').onclick = () => { tap(); go('form', id); };
    root.querySelector('[data-a="dup"]').onclick = () => { tap(); const n = { ...f, id: uid(), date: today(), debut: today(), fin: today(), paiement: today(), demo: false }; S.fiches.push(n); save(); go('form', n.id); };
    root.querySelector('[data-a="del"]').onclick = () => { if (!confirm('Supprimer cette fiche de paye ?')) return; S.fiches = S.fiches.filter((x) => x.id !== id); save(); back(); };
  };

  // ---------- documents du mois : Congés Spectacles + DSN ----------
  V.month = (m) => {
    const months = [...new Set([monthKey(today()), ...S.fiches.map((f) => monthKey(f.date))])].sort().reverse();
    const tab = V.month.tab || 'dsn';
    const blocks = tab === 'cs' ? bordereauCS(m, S.fiches, S) : dsnRecap(m, S.fiches, S);
    const T = dsnTotals(m, S.fiches, S);
    root.innerHTML = `<label class="pa-lab">Mois<select class="pa-sel" data-k="m">${months.map((x) => `<option value="${x}" ${x === m ? 'selected' : ''}>${monthName(x)}</option>`).join('')}</select></label>
      <div class="pa-tabs"><button data-t="dsn" class="${tab === 'dsn' ? 'on' : ''}">📤 DSN</button><button data-t="cs" class="${tab === 'cs' ? 'on' : ''}">🏖️ Congés Spectacles</button></div>
      ${tab === 'dsn' ? `<div class="pa-dsn"><b>${T.list.length} fiche${T.list.length > 1 ? 's' : ''} à déclarer</b><span>Mode du fichier : ${S.dsnReel ? '<b class="warn">réel</b>' : '<b>test</b> (à changer dans les réglages)'}</span>
        <div class="pa-dl"><button class="btn primary" data-d="dsn">⬇️ Fichier DSN (.dsn)</button><button class="btn" data-d="pdf">⬇️ Récapitulatif PDF</button></div>
        <a class="btn ghost pa-net" href="https://www.net-entreprises.fr/" target="_blank" rel="noopener">🌐 Ouvrir net-entreprises.fr pour déposer</a></div>`
        : `<div class="pa-dl"><button class="btn primary" data-d="pdf">⬇️ Bordereau PDF</button></div>`}
      ${toHTML(blocks)}`;
    root.querySelector('[data-k="m"]').onchange = (e) => { stack[stack.length - 1] = ['month', e.target.value]; V.month(e.target.value); };
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { tap(); V.month.tab = b.dataset.t; V.month(m); }));
    root.querySelector('[data-d="pdf"]').onclick = () => { tap(); download([{ name: `${tab === 'cs' ? 'Conges-Spectacles' : 'DSN-recapitulatif'}_${m}.pdf`, bytes: pdf(blocks, tab === 'cs' ? 'Bordereau Congés Spectacles' : 'DSN'), mime: 'application/pdf' }], m); };
    const dd = root.querySelector('[data-d="dsn"]'); if (dd) dd.onclick = () => { tap(); if (!T.list.length) { toast('Aucune fiche ce mois-ci'); return; } download([{ name: `DSN_${m}.dsn`, bytes: dsnFile(m, S.fiches, S), mime: 'text/plain' }], m); };
  };

  // ---------- AFDAS ----------
  V.afdas = (year) => {
    const years = [...new Set([new Date().getFullYear(), ...S.fiches.map((f) => +f.date.slice(0, 4))])].sort().reverse();
    const blocks = afdas(year, S.fiches, S);
    root.innerHTML = `<label class="pa-lab">Année<select class="pa-sel" data-k="y">${years.map((y) => `<option ${y === year ? 'selected' : ''}>${y}</option>`).join('')}</select></label>
      <div class="pa-dl"><button class="btn primary" data-d="pdf">⬇️ Bordereau AFDAS ${year} (PDF)</button></div>${toHTML(blocks)}`;
    root.querySelector('[data-k="y"]').onchange = (e) => { stack[stack.length - 1] = ['afdas', +e.target.value]; V.afdas(+e.target.value); };
    root.querySelector('[data-d="pdf"]').onclick = () => { tap(); download([{ name: `AFDAS_${year}.pdf`, bytes: pdf(blocks, 'Bordereau AFDAS'), mime: 'application/pdf' }], String(year)); };
  };

  // ---------- reporting ----------
  V.report = () => {
    const per = V.report.per || 'month', met = V.report.met || 'netPaye';
    const groups = {};
    for (const f of S.fiches) {
      const k = per === 'week' ? weekKey(f.date) : monthKey(f.date), c = computeFiche(f, S);
      const g = (groups[k] = groups[k] || { n: 0, cachets: 0, netPaye: 0, brut: 0, cot: 0, cout: 0 });
      g.n++; g.cachets += +f.cachets || 1; g.netPaye += c.netPaye; g.brut += c.brut; g.cot += c.totS + c.totP; g.cout += c.cout;
    }
    const keys = Object.keys(groups).sort();
    const label = (k) => (per === 'week' ? k.replace('-S', ' · sem. ') : monthName(k));
    const tot = keys.reduce((a, k) => { for (const x of ['n', 'cachets', 'netPaye', 'brut', 'cot', 'cout']) a[x] = (a[x] || 0) + groups[k][x]; return a; }, {});
    const METS = { netPaye: 'Net versé', brut: 'Brut', cout: 'Coût employeur', cot: 'Cotisations' };
    root.innerHTML = `<h3 class="pa-title">📈 Reporting</h3>
      <div class="pa-seg"><button data-p="week" class="${per === 'week' ? 'on' : ''}">Par semaine</button><button data-p="month" class="${per === 'month' ? 'on' : ''}">Par mois</button></div>
      <div class="pa-seg">${Object.entries(METS).map(([k, v]) => `<button data-me="${k}" class="${met === k ? 'on' : ''}">${v}</button>`).join('')}</div>
      <div class="pa-chart"><canvas></canvas></div>
      <div class="pa-kpis"><div><small>Total net</small><b>${eur(tot.netPaye)}</b></div><div><small>Total brut</small><b>${eur(tot.brut)}</b></div><div><small>Cotisations</small><b>${eur(tot.cot)}</b></div><div><small>Coût total</small><b>${eur(tot.cout)}</b></div></div>
      <div class="pd-tw"><table class="pd-t pa-rt"><thead><tr><th>${per === 'week' ? 'Semaine' : 'Mois'}</th><th class="r">Fiches</th><th class="r">Cachets</th><th class="r">Net</th><th class="r">Brut</th><th class="r">Coût</th></tr></thead>
      <tbody>${keys.slice().reverse().map((k) => { const g = groups[k]; return `<tr><td>${label(k)}</td><td class="r">${g.n}</td><td class="r">${g.cachets}</td><td class="r">${eur(g.netPaye)}</td><td class="r">${eur(g.brut)}</td><td class="r">${eur(g.cout)}</td></tr>`; }).join('')}</tbody>
      <tfoot><tr><td>Total</td><td class="r">${tot.n || 0}</td><td class="r">${tot.cachets || 0}</td><td class="r">${eur(tot.netPaye)}</td><td class="r">${eur(tot.brut)}</td><td class="r">${eur(tot.cout)}</td></tr></tfoot></table></div>`;
    root.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { tap(); V.report.per = b.dataset.p; V.report(); }));
    root.querySelectorAll('[data-me]').forEach((b) => (b.onclick = () => { tap(); V.report.met = b.dataset.me; V.report(); }));
    drawChart(root.querySelector('.pa-chart canvas'), keys.map((k) => ({ label: per === 'week' ? k.slice(-3) : monthName(k).slice(0, 4) + ' ' + k.slice(2, 4), v: r2(groups[k][met]) })), METS[met]);
  };
  function drawChart(cv, pts, title) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const L = 46, R = 12, T = 22, B = 30, pw = w - L - R, ph = h - T - B;
    c.fillStyle = 'rgba(255,255,255,0.7)'; c.font = '700 11px system-ui'; c.fillText(title + ' (barres) · cumul (courbe)', L, 14);
    if (!pts.length) { c.fillText('Pas encore de données', L, h / 2); return; }
    const max = Math.max(...pts.map((p) => p.v), 1), cum = []; pts.reduce((a, p, i) => (cum[i] = a + p.v), 0);
    const cmax = Math.max(cum[cum.length - 1], 1), n = pts.length, bw = Math.min(38, (pw / n) * 0.6);
    c.strokeStyle = 'rgba(255,255,255,0.12)'; c.fillStyle = 'rgba(255,255,255,0.55)'; c.font = '10px system-ui'; c.textAlign = 'right';
    for (let k = 0; k <= 4; k++) { const y = T + ph - (ph * k) / 4; c.beginPath(); c.moveTo(L, y); c.lineTo(w - R, y); c.stroke(); c.fillText(Math.round((max * k) / 4) + ' €', L - 4, y + 3); }
    c.textAlign = 'center';
    pts.forEach((p, i) => {
      const x = L + (pw * (i + 0.5)) / n, bh = (ph * p.v) / max;
      const g = c.createLinearGradient(0, T + ph - bh, 0, T + ph); g.addColorStop(0, '#5b8cff'); g.addColorStop(1, '#2a4bb3'); c.fillStyle = g;
      c.beginPath(); c.roundRect(x - bw / 2, T + ph - bh, bw, bh, 4); c.fill();
      if (n <= 14 || i % Math.ceil(n / 10) === 0) { c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillText(p.label, x, h - 12); }
    });
    c.strokeStyle = '#ffd34a'; c.lineWidth = 2.5; c.beginPath();
    cum.forEach((v, i) => { const x = L + (pw * (i + 0.5)) / n, y = T + ph - (ph * v) / cmax; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    cum.forEach((v, i) => { const x = L + (pw * (i + 0.5)) / n, y = T + ph - (ph * v) / cmax; c.fillStyle = '#ffd34a'; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); });
    c.fillStyle = '#ffd34a'; c.textAlign = 'right'; c.font = '700 11px system-ui'; c.fillText('Cumul : ' + eur(cum[cum.length - 1]), w - R, 14);
  }

  // ---------- réglages ----------
  const EMP = [['raison', 'Raison sociale'], ['siret', 'SIRET (14 chiffres)'], ['ape', 'Code APE'], ['licence', 'N° de licence d’entrepreneur de spectacles'], ['adresse', 'Adresse'], ['cp', 'Code postal'], ['ville', 'Ville'], ['urssaf', 'URSSAF (organisme)'], ['audiens', 'N° Audiens'], ['cs', 'N° adhérent Congés Spectacles'], ['afdas', 'N° adhérent Afdas'], ['contact', 'Contact DSN'], ['email', 'E-mail'], ['tel', 'Téléphone']];
  const OPTS = [['tauxReduit', 'Taux réduits « artistes du spectacle » (70 %, arrêté du 24/01/1975)'], ['dfs', 'Abattement forfaitaire pour frais professionnels (si le salarié est d’accord)'], ['reducMaladie', 'Techniciens : taux réduits maladie (−6 pts < 2,25 SMIC) et allocations familiales (−1,8 pt < 3,3 SMIC)'], ['apprentissage', 'Structure soumise à la taxe d’apprentissage (0,59 % sur la masse intermittents + 10 %)'], ['aecs', 'Ma structure est passée à la DSN intermittents (AE-CS au lieu de l’AEM)']];
  V.settings = () => {
    const E = S.emp, b = bareme(new Date().getFullYear());
    root.innerHTML = `<h3 class="pa-title">⚙️ Réglages</h3>
      <details class="pa-folder" open><summary><span>🏢 Employeur</span><small>${esc(E.raison || 'à compléter')}</small></summary><div class="pa-form">
        ${EMP.map(([k, l]) => `<label class="${['raison', 'adresse', 'licence'].includes(k) ? 'full' : ''}">${l}<input data-emp="${k}" value="${esc(E[k] || '')}"></label>`).join('')}
        <label class="full">Convention collective<select data-empsel="idcc">${Object.entries(CONVENTIONS).map(([k, c]) => `<option value="${k}" ${(E.idcc || '3090') === k ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label>
        <label>Effectif (salariés)<input type="number" min="1" data-emp="effectif" value="${esc(E.effectif ?? 1)}"></label>
        <label>Taux accidents du travail (%) <small>(notification Urssaf)</small><input type="number" step="0.01" data-emp="atmp" value="${esc(E.atmp ?? 1.3)}"></label>
        ${OPTS.map(([k, l]) => `<label class="pa-check"><input type="checkbox" data-opt="${k}" ${E[k] !== false && (E[k] || ['tauxReduit', 'dfs', 'reducMaladie'].includes(k)) ? 'checked' : ''}> ${l}</label>`).join('')}
      </div></details>
      <details class="pa-folder" open><summary><span>🎤 Salariés</span><small>${S.salaries.filter(isArt).length} artiste(s) · ${S.salaries.filter((x) => !isArt(x)).length} technicien(s)</small></summary><div class="pa-flist">${S.salaries.map((x) => `<button class="pa-fiche" data-s="${x.id}"><b>${isArt(x) ? '🎤' : '🎛️'}</b><span><b>${esc(salName(x))}</b><br>${isArt(x) ? 'Artiste' : 'Technicien'}${x.cadre ? ' cadre' : ''} · ${esc(x.emploi || '')} · ${x.a1 ? '🌍 A1 · ' : ''}${x.nonResident ? 'non-résident · ' : ''}PAS ${x.tauxPAS === '' || x.tauxPAS == null ? 'par défaut' : pct(+x.tauxPAS)}</span><em>✏️</em></button>`).join('')}</div><button class="btn" data-a="addsal">➕ Ajouter un artiste ou un technicien</button></details>
      <details class="pa-folder"><summary><span>📊 Barèmes et taux</span><small>barème ${b.year}${b.provisoire ? ' provisoire' : ''}</small></summary>
        <p class="pa-note">Plafond de la Sécurité sociale ${eur(b.pssMois)} / mois, ${eur(b.pssJour)} / jour, ${eur(b.pssHeure)} / heure · SMIC ${eur(b.smicH)} / h · Congés Spectacles ${pct(b.csAvril)} · abattement musiciens ${b.dfs.musicien} %, comédiens et danseurs ${b.dfs.dramatique} % (plafond ${eur(b.dfsPlafond)} / an). Sources : Audiens Paramètres 2026, Unédic, Afdas.</p>
        <p class="pa-note">Taux de droit commun (le taux réduit artistes ×0,7 s’applique automatiquement aux lignes marquées « 70 % »). Laisse vide pour garder le taux officiel, ou tape ton taux pour le remplacer.</p>
        <div class="pd-tw"><table class="pd-t pa-rates"><thead><tr><th>Actif</th><th>Cotisation</th><th class="r">Salarié %</th><th class="r">Employeur %</th></tr></thead><tbody>
        ${Object.entries(COTIS).filter(([id]) => !['rcT1', 'rcT2', 'prev', 'sante', 'prevTB', 'csgd', 'csgn'].includes(id)).map(([id, c]) => `<tr><td><input type="checkbox" data-off="${id}" ${S.over[id]?.off ? '' : 'checked'}></td><td>${esc(c.label)}${c.red ? ' <small>(70 %)</small>' : ''}<br><small>${esc(c.org)}</small></td><td class="r"><input type="number" step="0.001" data-os="${id}" placeholder="${c.s}" value="${esc(S.over[id]?.s ?? '')}"></td><td class="r"><input type="number" step="0.001" data-op="${id}" placeholder="${c.p}" value="${esc(S.over[id]?.p ?? '')}"></td></tr>`).join('')}
        </tbody></table></div>
        <p class="pa-note">Fixés par profil (Audiens 2026) : retraite artiste non cadre 4,44 / 4,45 %, technicien non cadre et cadres 3,93 / 3,94 % (T2 non-cadre 10,79 / 10,80 %, cadre 8,64 / 12,95 %) ; prévoyance 0,12 / 0,34 % (cadres 0,88 %) et santé 0,77 % (cadres 0,81 %) sur 220 € / jour ; CSG 6,80 % + CSG/CRDS 2,90 % sur 98,25 % du brut + prévoyance patronale.</p>
        <button class="btn ghost" data-a="resetrates">↺ Revenir aux taux officiels</button></details>
      <details class="pa-folder"><summary><span>📤 DSN</span><small>${S.dsnReel ? 'mode réel' : 'mode test'}</small></summary><div class="pa-form">
        <label>Version de la norme<input data-k="dsnNorme" value="${esc(S.dsnNorme || 'P27V01')}"></label>
        <label class="pa-check"><input type="checkbox" data-a="reel" ${S.dsnReel ? 'checked' : ''}> Fichier en mode « réel » (sinon « test »)</label></div></details>
      <button class="btn ghost" data-a="demo">🧪 Recharger les données fictives de démo</button>`;
    const set = (k, v) => { S.emp[k] = v; S.demo = false; save(); };
    root.querySelectorAll('[data-emp]').forEach((i) => (i.oninput = () => set(i.dataset.emp, i.type === 'number' ? (i.value === '' ? '' : +i.value) : i.value.trim())));
    root.querySelectorAll('[data-empsel]').forEach((i) => (i.onchange = () => set(i.dataset.empsel, i.value)));
    root.querySelectorAll('[data-opt]').forEach((i) => (i.onchange = () => set(i.dataset.opt, i.checked)));
    const ov = (id) => (S.over[id] = S.over[id] || {});
    root.querySelectorAll('[data-os]').forEach((i) => (i.oninput = () => { ov(i.dataset.os).s = i.value === '' ? undefined : +i.value; save(); }));
    root.querySelectorAll('[data-op]').forEach((i) => (i.oninput = () => { ov(i.dataset.op).p = i.value === '' ? undefined : +i.value; save(); }));
    root.querySelectorAll('[data-off]').forEach((i) => (i.onchange = () => { ov(i.dataset.off).off = !i.checked; save(); }));
    root.querySelector('[data-a="reel"]').onchange = (e) => { S.dsnReel = e.target.checked; save(); };
    root.querySelector('[data-k="dsnNorme"]').oninput = (e) => { S.dsnNorme = e.target.value.trim(); save(); };
    root.querySelector('[data-a="resetrates"]').onclick = () => { S.over = {}; save(); V.settings(); };
    root.querySelector('[data-a="addsal"]').onclick = () => { tap(); go('salarie', null); };
    root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { tap(); go('salarie', b.dataset.s); }));
    root.querySelector('[data-a="demo"]').onclick = () => { if (!confirm('Remplacer toutes tes données par la démo fictive ?')) return; S = demo(); save(); V.settings(); };
  };
  const SAL = [['prenom', 'Prénom'], ['nom', 'Nom'], ['emploi', 'Emploi (instrument, poste)'], ['nir', 'N° de sécurité sociale'], ['naissance', 'Date de naissance', 'date'], ['matricule', 'Matricule'], ['adresse', 'Adresse'], ['cp', 'Code postal'], ['ville', 'Ville'], ['cs', 'N° Congés Spectacles du salarié'], ['tauxPAS', 'Taux PAS transmis par les impôts (%) — vide = grille par défaut', 'number'], ['pcs', 'Code PCS-ESE (354b musicien, 637c technicien)']];
  V.salarie = (id) => {
    const s0 = id ? S.salaries.find((x) => x.id === id) : null, s = s0 ? { ...s0 } : { id: uid(), type: 'artiste', metier: 'musicien', accordDFS: true, cadre: false, emploi: 'Musicien', pcs: '354b', tauxPAS: 0 };
    root.innerHTML = `<h3 class="pa-title">${s0 ? '✏️ Modifier le salarié' : '➕ Nouveau salarié'}</h3>
      <div class="pa-seg" data-g="type"><button type="button" data-v="artiste" class="${isArt(s) ? 'on' : ''}">🎤 Artiste (annexe 10, au cachet)</button><button type="button" data-v="technicien" class="${isArt(s) ? '' : 'on'}">🎛️ Technicien (annexe 8, à l’heure)</button></div>
      <div class="pa-form">
        <label class="pa-check"><input type="checkbox" data-b="cadre" ${s.cadre ? 'checked' : ''}> Cadre (retraite et prévoyance cadres, APEC)</label>
        <label class="full">Métier pour l’abattement frais professionnels<select data-k="metier">${Object.entries(METIERS_DFS).map(([k, m]) => `<option value="${k}" ${(s.metier || 'aucun') === k ? 'selected' : ''}>${m.label}</option>`).join('')}</select></label>
        <label class="pa-check"><input type="checkbox" data-b="accordDFS" ${s.accordDFS !== false ? 'checked' : ''}> Le salarié a donné son accord écrit pour l’abattement</label>
        <label class="pa-check"><input type="checkbox" data-b="a1" ${s.a1 ? 'checked' : ''}> 🌍 Formulaire A1 fourni (reste affilié à la sécurité sociale de son pays : pas de cotisations URSSAF, chômage, retraite ni CSG/CRDS en France)</label>
        <label class="pa-check"><input type="checkbox" data-b="nonResident" ${s.nonResident ? 'checked' : ''}> Domicilié fiscalement hors de France (retenue à la source de 15 % sur le brut − 10 %, art. 182 A bis CGI ; pas de CSG/CRDS)</label>
        <label class="pa-check"><input type="checkbox" data-b="conventionExo" ${s.conventionExo ? 'checked' : ''}> Convention fiscale : pas d’imposition en France (pas de retenue)</label>
        ${SAL.map(([k, l, ty]) => `<label class="${['adresse'].includes(k) ? 'full' : ''}">${l}<input data-k="${k}" type="${ty || 'text'}" value="${esc(s[k] ?? '')}"></label>`).join('')}</div>
      <div class="pa-frow">${s0 ? '<button class="btn danger" data-a="del">🗑️ Supprimer</button>' : ''}<button class="btn primary" data-a="ok">💾 Enregistrer</button></div>`;
    root.querySelectorAll('[data-g="type"] button').forEach((bt) => (bt.onclick = () => {
      tap(); s.type = bt.dataset.v; root.querySelectorAll('[data-g="type"] button').forEach((x) => x.classList.toggle('on', x === bt));
      const m = root.querySelector('[data-k="metier"]'), pcs = root.querySelector('[data-k="pcs"]');
      if (s.type === 'technicien') { m.value = 'aucun'; if (!pcs.value || pcs.value === '354b') pcs.value = '637c'; } else { if (m.value === 'aucun') m.value = 'musicien'; if (!pcs.value || pcs.value === '637c') pcs.value = '354b'; }
    }));
    root.querySelector('[data-a="ok"]').onclick = () => {
      root.querySelectorAll('[data-k]').forEach((i) => (s[i.dataset.k] = i.dataset.k === 'tauxPAS' ? (i.value === '' ? '' : +i.value || 0) : i.value.trim()));
      root.querySelectorAll('[data-b]').forEach((i) => (s[i.dataset.b] = i.checked));
      if (!s.nom && !s.prenom) { toast('Indique au moins un nom'); return; }
      if (s0) Object.assign(s0, s); else S.salaries.push(s);
      save(); tap(); back();
    };
    const del = root.querySelector('[data-a="del"]');
    if (del) del.onclick = () => { if (S.fiches.some((f) => f.salarie === id)) { toast('Ce salarié a des fiches : supprime-les d’abord'); return; } if (!confirm('Supprimer ce salarié ?')) return; S.salaries = S.salaries.filter((x) => x.id !== id); save(); back(); };
  };

  function back() {
    if (stack.length <= 1) return false;
    stack.pop(); const [v, a] = stack[stack.length - 1]; V[v](a); root.scrollTop = 0; return true;
  }
  go('dash');
  return { back, stop() {} };
}
