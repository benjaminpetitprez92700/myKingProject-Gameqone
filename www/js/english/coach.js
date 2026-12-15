// Écrans du coach IA : réglage de la clé, correction de textes, partenaire de conversation.
import * as AI from './ai.js';
import { esc, md } from './engine.js';
import { sayOne, stopSpeech, listen, canListen, stopListening } from './speech.js';

const euros = (usd) => { const e = usd * 0.93; return e < 0.01 ? 'moins de 1 centime' : `${e.toFixed(2).replace('.', ',')} €`; };
const spinner = (txt) => `<div class="ai-wait"><span class="ai-dots"><i></i><i></i><i></i></span> ${esc(txt)}</div>`;
export const errorBox = (e) => `<div class="en-feed ko"><b>⚠️ ${esc(e.message || e)}</b>${e.code === 'auth' || e.code === 'nokey' ? '<p>Corrige-la dans les Réglages du profil (section « 🤖 Coach IA »).</p>' : ''}</div>`;
export const cardsFromErrors = (list) => (list || []).filter((x) => x.original && x.correction && x.original !== x.correction).map((x) => ({ front: `Corrige : _${x.original}_`, back: `**${x.correction}**${x.explanation_fr ? `\n💡 ${x.explanation_fr}` : ''}` }));

// rendu d'une correction (utilisé par le coach et par les rédactions des thèmes)
export function renderCorrection(r) {
  const col = r.score >= 80 ? '#2ecc71' : r.score >= 60 ? '#ffbe0b' : '#ff5a4f';
  return `<div class="ai-corr">
    <div class="ai-score"><div class="ai-ring" style="--p:${r.score};--c:${col}"><b>${r.score}</b><small>/100</small></div><div><b>Niveau estimé : ${esc(r.level)}</b><p>${md(r.summary_fr)}</p></div></div>
    ${r.errors.length ? `<h4>✏️ ${r.errors.length} correction${r.errors.length > 1 ? 's' : ''}</h4><div class="ai-errs">${r.errors.map((x) => `<div class="ai-err"><div><s>${esc(x.original)}</s> → <b>${esc(x.correction)}</b> <span class="ai-type">${esc(x.type)}</span></div><p>${md(x.explanation_fr)}</p></div>`).join('')}</div>` : '<p class="en-feed ok">✅ Aucune faute repérée. Bravo !</p>'}
    <details ${r.errors.length ? '' : 'open'}><summary>📝 Ton texte corrigé</summary><div class="en-model">${md(r.corrected_text)}</div></details>
    <details open><summary>✨ Version améliorée (niveau au-dessus)</summary><div class="en-model">${md(r.improved_version)}</div><button class="btn ghost ai-say">🔊 Écouter</button></details>
    ${r.strengths_fr.length ? `<h4>👍 Points forts</h4><ul>${r.strengths_fr.map((s) => `<li>${md(s)}</li>`).join('')}</ul>` : ''}
    ${r.tips_fr.length ? `<h4>🎯 Pour progresser</h4><ul>${r.tips_fr.map((s) => `<li>${md(s)}</li>`).join('')}</ul>` : ''}
  </div>`;
}
export function bindCorrection(el, r) { const b = el.querySelector('.ai-say'); if (b) b.onclick = () => sayOne(r.improved_version); }

// correction d'une rédaction d'exercice (bouton dans R.write)
export async function correctInto(el, { text, task, level }) {
  el.innerHTML = spinner('Le coach lit ton texte…');
  try { const r = await AI.correctText({ text, task, level }); el.innerHTML = renderCorrection(r); bindCorrection(el, r); return r; }
  catch (e) { el.innerHTML = errorBox(e); return null; }
}

// formulaire de la clé API (utilisé dans les Réglages du profil)
export function mountKeyForm(el, { fx, onChange } = {}) {
  const draw = () => {
    const k = AI.getKey();
    el.innerHTML = `<div class="ai-keyform">
      <div class="ai-state ${k ? 'on' : 'off'}">${k ? '✅ Activé sur cet appareil' : '🔒 Non activé'}</div>
      ${k ? '' : '<ol class="ai-steps"><li>Va sur <b>platform.claude.com</b> et crée un compte (différent de claude.ai).</li><li>Ajoute un peu de crédit (Billing) et fixe une <b>limite de dépenses</b> mensuelle.</li><li>Dans <b>API keys</b>, crée une clé et colle-la ci-dessous.</li></ol>'}
      <input class="ai-key" type="password" autocomplete="off" spellcheck="false" placeholder="Clé API : sk-ant-…" value="${esc(k)}">
      <div class="ai-row"><button class="btn primary" data-a="save">${k ? 'Modifier et tester' : 'Enregistrer et tester'}</button>${k ? '<button class="btn ghost" data-a="del">Supprimer la clé</button>' : ''}</div>
      <div class="ai-out"></div>
      <p class="muted small">🔒 La clé reste <b>uniquement sur cet appareil</b> (ni dans le code, ni dans la sauvegarde). Tes textes sont envoyés à Anthropic pour être corrigés. 💶 Modèle Claude Haiku (le moins cher) : environ 1 € pour plusieurs centaines de corrections ou conversations.${k ? ` Utilisation : ${AI.usage().n} demande(s), environ ${euros(AI.usageCost())}.` : ''}</p>
    </div>`;
    const out = el.querySelector('.ai-out'), inp = el.querySelector('.ai-key');
    el.querySelector('[data-a="save"]').onclick = async () => {
      const v = inp.value.trim();
      if (!/^sk-ant-/.test(v)) { out.innerHTML = errorBox('Une clé Anthropic commence par « sk-ant- ».'); return; }
      const prev = AI.getKey();
      AI.setKey(v); out.innerHTML = spinner('Test de la clé…');
      try { await AI.testKey(); fx?.star?.(2); onChange?.(); draw(); el.querySelector('.ai-out').innerHTML = '<div class="en-feed ok"><b>✅ Clé valide : le coach IA est activé dans le module anglais !</b></div>'; }
      catch (e) { out.innerHTML = errorBox(e); if (e.code === 'auth') { AI.setKey(prev && prev !== v ? prev : null); onChange?.(); } }
    };
    const del = el.querySelector('[data-a="del"]');
    if (del) del.onclick = () => { if (confirm('Supprimer la clé de cet appareil ? Le coach IA sera désactivé.')) { AI.setKey(null); fx?.tap(); onChange?.(); draw(); } };
  };
  draw();
}

export function coachViews(ctx) {
  const { root, fx, setTitle, go, P } = ctx;
  const level = () => P.cefr(P.globalRating(ctx.d()));
  const V = {};

  V.coach = () => {
    setTitle('Coach IA');
    if (!AI.hasKey()) return V.coachOff();
    const u = AI.usage();
    root.innerHTML = `<div class="en-page">
      <div class="en-intro"><h2>🤖 Ton coach d'anglais</h2><p>Propulsé par Claude (Anthropic). Il corrige tes textes en détail et joue avec toi des situations réelles, en s'adaptant à ton niveau (<b>${level()}</b>).</p></div>
      <button class="en-cta mission" data-v="coachCorrect"><span>✍️</span><b>Corriger un texte</b><small>E-mail, rédaction, message… fautes expliquées en français + version améliorée</small></button>
      <button class="en-cta place" data-v="coachScenes"><span>💬</span><b>Partenaire de conversation</b><small>12 situations : entretien, réunion, client mécontent, médecin, débat…</small></button>
      <p class="muted small">Utilisation : ${u.n} demande${u.n > 1 ? 's' : ''} · environ <b>${euros(AI.usageCost(u))}</b> facturés sur ton compte Anthropic (estimation).</p>
      <button class="btn ghost en-set" data-a="key">🔑 Clé API (Réglages)</button>
    </div>`;
    root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { fx?.tap(); go(b.dataset.v); }));
    root.querySelector('[data-a="key"]').onclick = () => { fx?.tap(); V.coachKey(); };
  };

  // pas de clé : la fonctionnalité est désactivée, la clé se saisit dans les Réglages du profil
  V.coachOff = () => {
    setTitle('Coach IA');
    root.innerHTML = `<div class="en-page"><div class="mode-card ai-off">
      <h3>🔒 Coach IA non activé</h3>
      <p>Cette fonctionnalité utilise l'IA Claude et nécessite <b>une clé API Anthropic</b>. Elle n'est pas encore activée sur cet appareil.</p>
      <p>Une fois activé, le coach corrige tes textes en détail et joue avec toi des conversations réelles (entretien, réunion, hôtel, médecin…).</p>
      <button class="btn primary" data-a="set">⚙️ Activer dans les Réglages</button>
      <p class="muted small">Réglages du profil → section « 🤖 Coach IA ». Tout le reste du module anglais fonctionne sans clé.</p>
    </div></div>`;
    root.querySelector('[data-a="set"]').onclick = () => { fx?.tap(); ctx.openSettings?.(); };
  };
  V.coachKey = () => { if (ctx.openSettings) ctx.openSettings(); else V.coachOff(); };

  // ---------- Correction ----------
  V.coachCorrect = () => {
    setTitle('Corriger un texte');
    const prompts = ctx.writePrompts();
    let task = '';
    root.innerHTML = `<div class="en-page">
      <div class="mode-card"><h3>Sujet <small class="muted">(facultatif)</small></h3>
        <div class="ai-row"><button class="btn ghost" data-a="rand">🎲 Me proposer un sujet</button><button class="btn ghost" data-a="free">Sujet libre</button></div>
        <div class="en-q ai-task hidden"></div></div>
      <textarea class="en-area big ai-text" rows="9" spellcheck="false" placeholder="Écris ou colle ton texte en anglais (e-mail, rédaction, message, post…)"></textarea>
      <div class="en-wc">0 mot</div>
      <button class="btn primary" data-a="go">🤖 Corriger mon texte</button>
      <div class="ai-res"></div></div>`;
    const ta = root.querySelector('.ai-text'), wc = root.querySelector('.en-wc'), tk = root.querySelector('.ai-task'), res = root.querySelector('.ai-res');
    const count = () => ta.value.split(/\s+/).filter(Boolean).length;
    ta.oninput = () => { const n = count(); wc.textContent = `${n} mot${n > 1 ? 's' : ''}`; };
    root.querySelector('[data-a="rand"]').onclick = () => { const p = prompts[Math.floor(Math.random() * prompts.length)]; task = p.prompt; tk.innerHTML = `${md(p.prompt)}<br><small class="muted">${p.min}–${p.max} mots · ${esc(p.src)}</small>`; tk.classList.remove('hidden'); };
    root.querySelector('[data-a="free"]').onclick = () => { task = ''; tk.classList.add('hidden'); };
    const btn = root.querySelector('[data-a="go"]');
    btn.onclick = async () => {
      if (count() < 5) { res.innerHTML = errorBox('Écris au moins une ou deux phrases.'); return; }
      btn.disabled = true; ta.disabled = true; res.innerHTML = spinner('Le coach lit ton texte…');
      try {
        const r = await AI.correctText({ text: ta.value, task, level: level() });
        res.innerHTML = renderCorrection(r) + '<p class="ai-added"></p><button class="btn primary" data-a="again">✍️ Nouveau texte</button>';
        bindCorrection(res, r);
        const d = ctx.d(); let n = 0; for (const c of cardsFromErrors(r.errors)) if (P.addCard(d, c, 'Coach IA · correction')) n++;
        P.rate(d, { sk: 'W', lvl: r.level in P.LV ? r.level : level(), part: r.score / 100, ok: r.score >= 60 }); ctx.save();
        if (n) res.querySelector('.ai-added').textContent = `📒 ${n} correction${n > 1 ? 's' : ''} ajoutée${n > 1 ? 's' : ''} à ton carnet de révision.`;
        res.querySelector('[data-a="again"]').onclick = () => { fx?.tap(); V.coachCorrect(); };
        r.score >= 80 ? fx?.star?.(2) : fx?.tap?.();
        setTimeout(() => res.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      } catch (e) { res.innerHTML = errorBox(e); btn.disabled = false; ta.disabled = false; }
    };
  };

  // ---------- Conversation ----------
  V.coachScenes = () => {
    setTitle('Partenaire de conversation');
    root.innerHTML = `<div class="en-page"><p class="en-hint">Choisis une situation. Ton partenaire joue son rôle ; sous chacun de tes messages, une correction s'affiche. À la fin, tu reçois un bilan complet.</p>
      <div class="en-list">${AI.SCENARIOS.map((s) => `<button data-s="${s.id}"><span class="ai-ic">${s.icon}</span><div><b>${esc(s.name)}</b><small>${esc(s.desc)}</small></div></button>`).join('')}</div></div>`;
    root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { fx?.tap(); go('coachChat', b.dataset.s); }));
  };

  V.coachChat = (id) => {
    const sc = AI.SCENARIOS.find((s) => s.id === id) || AI.SCENARIOS[0];
    setTitle(`${sc.icon} ${sc.name}`);
    let history = AI.chatStart(sc), busy = false, speak = ctx.d().settings.aiSpeak !== false;
    const SR = canListen();
    root.innerHTML = `<div class="en-page ai-chatpage">
      <div class="ai-top"><button class="btn ghost ai-mini" data-a="voice">${speak ? '🔊 Voix : oui' : '🔇 Voix : non'}</button><button class="btn ghost ai-mini" data-a="end" disabled>🏁 Terminer et bilan</button></div>
      <div class="ai-chat"></div>
      <div class="ai-input"><textarea rows="2" spellcheck="false" placeholder="Réponds en anglais…"></textarea>${SR ? '<button class="ai-mic" title="Parler">🎙️</button>' : ''}<button class="ai-send">➤</button></div>
      <p class="muted small">💡 Astuce : sur téléphone, le micro du clavier permet aussi de répondre à l'oral.</p></div>`;
    const box = root.querySelector('.ai-chat'), ta = root.querySelector('.ai-input textarea'), send = root.querySelector('.ai-send'), endB = root.querySelector('[data-a="end"]');
    const addPartner = (reply, fr) => {
      const m = document.createElement('div'); m.className = 'ai-msg them';
      m.innerHTML = `<div class="ai-bub">${esc(reply)}</div><div class="ai-tools"><button data-t="say">🔊</button>${fr ? '<button data-t="fr">🇫🇷</button>' : ''}</div>${fr ? `<div class="ai-fr hidden">${esc(fr)}</div>` : ''}`;
      m.querySelector('[data-t="say"]').onclick = () => sayOne(reply);
      const f = m.querySelector('[data-t="fr"]'); if (f) f.onclick = () => m.querySelector('.ai-fr').classList.toggle('hidden');
      box.appendChild(m); m.scrollIntoView({ behavior: 'smooth', block: 'end' });
      if (speak) sayOne(reply);
    };
    const addMe = (text) => { const m = document.createElement('div'); m.className = 'ai-msg me'; m.innerHTML = `<div class="ai-bub">${esc(text)}</div><div class="ai-fb">${spinner('…')}</div>`; box.appendChild(m); m.scrollIntoView({ behavior: 'smooth', block: 'end' }); return m; };
    const fbHtml = (f) => f.status === 'perfect' ? '<span class="ai-ok">✅ Parfait</span>' : `<div class="ai-fix ${f.status}"><b>${f.status === 'minor' ? '🟡 Plus naturel' : '✏️ Correction'} :</b> ${esc(f.corrected)}${f.explanation_fr ? `<p>${md(f.explanation_fr)}</p>` : ''}</div>`;
    addPartner(sc.opener, '');
    const turns = () => history.filter((m) => m.role === 'user').length - 1;
    const submit = async () => {
      const text = ta.value.trim(); if (!text || busy) return;
      busy = true; send.disabled = true; ta.value = ''; stopSpeech();
      const me = addMe(text);
      const wait = document.createElement('div'); wait.className = 'ai-msg them'; wait.innerHTML = `<div class="ai-bub">${spinner('')}</div>`; box.appendChild(wait);
      try {
        const { data, history: h } = await AI.chatTurn({ sc, level: level(), name: ctx.name, history, text });
        history = h; wait.remove();
        me.querySelector('.ai-fb').innerHTML = fbHtml(data.feedback);
        addPartner(data.reply, data.reply_fr);
        endB.disabled = turns() < 2;
      } catch (e) { wait.remove(); me.querySelector('.ai-fb').innerHTML = errorBox(e); ta.value = text; }
      busy = false; send.disabled = false; ta.focus();
    };
    send.onclick = submit;
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } };
    root.querySelector('[data-a="voice"]').onclick = (e) => { speak = !speak; ctx.d().settings.aiSpeak = speak; ctx.save(); e.target.textContent = speak ? '🔊 Voix : oui' : '🔇 Voix : non'; if (!speak) stopSpeech(); };
    const mic = root.querySelector('.ai-mic');
    if (mic) mic.onclick = async () => {
      if (mic.classList.contains('on')) { stopListening(); return; }
      mic.classList.add('on'); ta.placeholder = '🎙️ Parle en anglais…';
      try { const t = await listen(); ta.value = (ta.value ? ta.value + ' ' : '') + t; }
      catch (err) { ta.placeholder = '⚠️ ' + err.message; }
      mic.classList.remove('on'); if (ta.placeholder.startsWith('🎙️')) ta.placeholder = 'Réponds en anglais…';
    };
    endB.onclick = async () => {
      if (busy) return; busy = true; endB.disabled = true; send.disabled = true; stopSpeech();
      const out = document.createElement('div'); out.className = 'ai-debrief'; out.innerHTML = spinner('Le coach prépare ton bilan…'); box.after(out);
      root.querySelector('.ai-input').remove(); out.scrollIntoView({ behavior: 'smooth' });
      try {
        const r = await AI.chatDebrief({ sc, history });
        const col = r.score >= 80 ? '#2ecc71' : r.score >= 60 ? '#ffbe0b' : '#ff5a4f';
        out.innerHTML = `<div class="ai-corr"><h3>🏁 Bilan de la conversation</h3>
          <div class="ai-score"><div class="ai-ring" style="--p:${r.score};--c:${col}"><b>${r.score}</b><small>/100</small></div><div><b>Niveau estimé : ${esc(r.level)}</b><p>${md(r.summary_fr)}</p></div></div>
          ${r.strengths_fr.length ? `<h4>👍 Points forts</h4><ul>${r.strengths_fr.map((s) => `<li>${md(s)}</li>`).join('')}</ul>` : ''}
          ${r.mistakes.length ? `<h4>✏️ À retenir</h4><div class="ai-errs">${r.mistakes.map((x) => `<div class="ai-err"><div><s>${esc(x.original)}</s> → <b>${esc(x.correction)}</b></div><p>${md(x.explanation_fr)}</p></div>`).join('')}</div>` : ''}
          ${r.phrases.length ? `<h4>💬 Expressions utiles</h4><div class="ai-errs">${r.phrases.map((p) => `<div class="ai-err"><div><b>${esc(p.en)}</b> <button class="ai-say1" data-say="${esc(p.en)}">🔊</button></div><p>${esc(p.fr)}</p></div>`).join('')}</div>` : ''}
          <div class="en-feed info">🎯 <b>Pour la prochaine fois :</b> ${md(r.next_tip_fr)}</div>
          <p class="ai-added"></p><div class="ai-row"><button class="btn primary" data-a="again">🔁 Rejouer</button><button class="btn ghost" data-a="other">Autre situation</button></div></div>`;
        out.querySelectorAll('.ai-say1').forEach((b) => (b.onclick = () => sayOne(b.dataset.say)));
        const d = ctx.d(); let n = 0;
        for (const c of cardsFromErrors(r.mistakes)) if (P.addCard(d, c, `Coach IA · ${sc.name}`)) n++;
        for (const p of r.phrases) if (P.addCard(d, { front: `🇫🇷 ${p.fr}`, back: `**${p.en}**`, say: p.en }, `Coach IA · ${sc.name}`)) n++;
        P.rate(d, { sk: 'W', lvl: r.level in P.LV ? r.level : level(), part: r.score / 100, ok: r.score >= 60 });
        P.rate(d, { sk: 'L', lvl: level(), part: Math.min(1, r.score / 100 + 0.1), ok: true });
        d.aiChats = (d.aiChats || 0) + 1; ctx.save();
        if (n) out.querySelector('.ai-added').textContent = `📒 ${n} fiche${n > 1 ? 's' : ''} ajoutée${n > 1 ? 's' : ''} à ton carnet (corrections et expressions).`;
        out.querySelector('[data-a="again"]').onclick = () => { fx?.tap(); V.coachChat(id); };
        out.querySelector('[data-a="other"]').onclick = () => { fx?.tap(); ctx.replace('coachScenes'); };
        r.score >= 80 ? fx?.win?.() : fx?.star?.(1);
      } catch (e) { out.innerHTML = errorBox(e) + '<button class="btn ghost" data-a="retry">Réessayer</button>'; out.querySelector('[data-a="retry"]').onclick = () => { out.remove(); busy = false; endB.disabled = false; endB.click(); }; }
    };
    setTimeout(() => ta.focus(), 300);
  };
  return V;
}
