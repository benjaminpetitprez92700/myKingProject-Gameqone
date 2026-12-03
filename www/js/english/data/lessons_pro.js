// Anglais professionnel : e-mails, réunions, téléphone, présentations, négociation, entretien,
// small talk, chiffres, réclamations, feedback, rapports, service client, projet/agile, Slack.
export const PRO = [
  {
    id: 'pro-emails', cat: 'pro', lvl: 'B1', sk: 'W', title: 'E-mails professionnels', sub: 'Ouvrir, structurer, conclure… et choisir le bon registre',
    body: `
Un e-mail pro en anglais suit un schéma simple : **salutation → raison du message → détails → action attendue → formule de clôture**. Les anglophones vont droit au but : une idée par paragraphe, des phrases courtes.
## Saluer et signer selon le registre
|Registre|Ouverture|Clôture|
|Très formel (inconnu)|Dear Sir or Madam,|Yours faithfully, (UK)|
|Formel (nom connu)|Dear Ms Dubois,|Yours sincerely, / Kind regards,|
|Neutre (collègue, client connu)|Dear Tom, / Hello Tom,|Best regards, / Kind regards,|
|Informel (équipe)|Hi Tom, / Hi all,|Best, / Thanks, / Cheers, (UK)|
! **Ms** (prononcé « miz ») pour une femme quand on ne connaît pas sa situation ; jamais « Dear Madam Dubois ».
! Pas d'espace avant la virgule ni avant « : » ou « ? » en anglais : _Dear Tom,_ et non _Dear Tom ,_
## Entrer en matière
> I am writing to enquire about your training courses. (Je vous écris pour me renseigner sur…)
> Thank you for your email of 12 March. (Merci pour votre e-mail du 12 mars.)
> Further to our phone call, I am sending you the revised quote. (Suite à notre appel…)
> I hope you are well. / I hope this email finds you well. (formule de politesse, facultative)
## Demander, joindre, relancer
> Could you please send me the updated figures by Friday?
> Please find attached the contract. / I have attached the contract.
> I am just following up on my email of 3 May. (Je me permets de vous relancer…)
> I would be grateful if you could confirm the date. (très poli)
## Conclure
> Please let me know if you have any questions.
> I look forward to hearing from you. (formel) / Looking forward to hearing from you. (neutre)
> Thank you in advance for your help. (à éviter si la personne n'a pas encore accepté d'aider)
## Les pièges des francophones
! « I look forward to **hearing** » : _to_ est ici une préposition, donc verbe en **-ing** (jamais _to hear_).
! « Je reviens vers vous » = **I'll get back to you**, pas _I come back to you_.
! « Suite à » = **Further to** / **Following**, pas _Following to_.
! « Je vous prie d'agréer… » n'existe pas : une seule ligne suffit (_Kind regards,_).
! « Merci de me renvoyer… » = **Please send me…**, pas _Thank you to send me…_
! **Yours faithfully** seulement après _Dear Sir or Madam_ ; **Yours sincerely** après un nom (règle britannique ; en US, _Sincerely,_ partout).
`,
    ex: [
      { t: 'mcq', sk: 'W', q: 'Tu écris à une entreprise sans connaître le nom du destinataire. Quelle clôture choisir (anglais britannique) ?', o: ['Yours faithfully,', 'Yours sincerely,', 'Cheers,', 'Best wishes to you,'], a: 0, why: "Après **Dear Sir or Madam**, la règle britannique impose **Yours faithfully**.", ow: ['', "_Yours sincerely_ s'emploie quand on a écrit le nom de la personne (Dear Ms Smith).", "_Cheers_ est très familier : réservé aux collègues proches.", "_Best wishes to you_ est maladroit et trop personnel pour un premier contact."] },
      { t: 'mcq', sk: 'G', q: 'I look forward to ___ from you.', o: ['hearing', 'hear', 'heard', 'be hearing'], a: 0, why: "Dans **look forward to**, _to_ est une préposition : elle est suivie d'un nom ou d'un verbe en **-ing**.", ow: ['', "Erreur classique : _to_ n'est pas ici la marque de l'infinitif.", "Le participe passé n'a aucun sens après une préposition.", "_be hearing_ est une forme incorrecte après une préposition."] },
      { t: 'gap', sk: 'W', q: 'Please find ___ the invoice for March.', a: ['attached', 'enclosed'], why: "**Please find attached** = veuillez trouver ci-joint (_enclosed_ pour un courrier papier, accepté aussi)." },
      { t: 'cloze', sk: 'W', q: 'Complète cet e-mail de relance.', text: 'Dear Mr Hughes,\nI am {1} following up on my email of 4 June regarding the delivery dates. Could you {2} confirm whether the goods will arrive before the 20th?\nI would be {3} if you could reply by Thursday, as we need to plan the installation.\nI look forward to {4} from you.\nYours {5},\nClaire Martin', gaps: [
        { o: ['just', 'yet', 'still', 'already'], a: 0, why: "« I'm just following up » adoucit la relance : _just_ = simplement, je me permets." },
        { o: ['please', 'kindly to', 'gently', 'politely'], a: 0, why: "**Could you please + verbe** : la forme de demande polie standard." },
        { o: ['grateful', 'thankful', 'pleased', 'glad'], a: 0, why: "Formule figée : **I would be grateful if you could…**" },
        { a: ['hearing'], why: "look forward to + **-ing** : _hearing_." },
        { o: ['sincerely', 'faithfully', 'truly sincerely', 'regards'], a: 0, why: "On a écrit le nom (Dear Mr Hughes) → **Yours sincerely**." },
      ] },
      { t: 'sort', sk: 'V', q: 'Classe ces formules selon leur registre.', cats: ['Formel', 'Informel'], items: [['I am writing to enquire about…', 0], ['Just a quick note about…', 1], ['I would be grateful if you could…', 0], ['Can you send me…?', 1], ['Yours sincerely,', 0], ['Cheers,', 1], ['Further to our conversation,', 0], ['Thanks a lot!', 1]], why: "Le formel utilise des phrases complètes et des formules figées (_I would be grateful_) ; l'informel est court et direct." },
      { t: 'fix', sk: 'G', s: 'Thank you to send me the report before Friday.', a: ['Please send me the report before Friday.', 'Please send me the report by Friday.', 'Could you please send me the report before Friday?', 'Could you please send me the report by Friday?', 'Could you send me the report before Friday?', 'Could you send me the report by Friday?'], why: "« Merci de m'envoyer » est un calque : en anglais on demande avec **Please send me…** ou **Could you (please) send me…?**" },
      { t: 'fix', sk: 'V', s: "I come back to you as soon as possible.", a: ["I'll get back to you as soon as possible.", 'I will get back to you as soon as possible.', "I'll get back to you as soon as I can.", 'I will get back to you as soon as I can.'], keys: ['get back to you'], why: "« Je reviens vers vous » = **I'll get back to you** (futur avec _will_, verbe _get back to_)." },
      { t: 'find', sk: 'R', text: 'Further to our phone call this morning, I have attached the revised quote. Please let me know if you have any questions.', q: 'Touche le mot qui signifie « devis ».', w: 'quote', why: "**A quote** (ou _quotation_) = un devis. _Revised_ = révisé." },
      { t: 'trans', sk: 'W', fr: 'Je vous écris pour me renseigner sur vos tarifs.', a: ['I am writing to enquire about your prices.', "I'm writing to enquire about your prices.", 'I am writing to inquire about your prices.', "I'm writing to inquire about your prices.", 'I am writing to enquire about your rates.', "I'm writing to enquire about your rates.", 'I am writing to inquire about your rates.', "I'm writing to inquire about your rates.", 'I am writing to ask about your prices.', "I'm writing to ask about your prices."], keys: ['writing to'], why: "**I am writing to + verbe** ouvre un e-mail formel ; _enquire_ (UK) / _inquire_ (US) = se renseigner." },
      { t: 'rewrite', sk: 'W', task: 'Rends cette demande plus formelle en commençant par « I would be grateful if… ».', src: 'Send me the price list.', a: ['I would be grateful if you could send me the price list.', "I'd be grateful if you could send me the price list.", 'I would be grateful if you would send me the price list.'], keys: ['grateful if you', 'send me the price list'], why: "**I would be grateful if you could + base verbale** : la demande polie par excellence." },
      { t: 'wordform', sk: 'V', q: 'Thank you for your prompt ___ to my request.', root: 'RESPOND', a: ['response'], why: "Après l'adjectif _prompt_, il faut un nom : respond → **response**." },
      { t: 'write', sk: 'W', prompt: "Écris un e-mail formel (60–100 mots) à Mr Lee, d'une agence de formation : tu demandes les dates et le prix d'une formation en anglais des affaires pour 8 employés, et tu souhaites une réponse avant vendredi.", min: 60, max: 110, must: ['Dear Mr Lee', 'I am writing to', 'I would be grateful if', 'I look forward to hearing from you', 'Yours sincerely'], model: "Dear Mr Lee,\nI am writing to enquire about your Business English course. We would like to enrol eight employees from our sales team.\nCould you please send me the available dates for the next session and the total price for a group of eight? I would be grateful if you could also tell me whether the course can take place at our offices.\nAs we need to finalise our training budget, I would appreciate a reply by Friday.\nI look forward to hearing from you.\nYours sincerely,\nJulie Bernard" },
    ],
  },
  {
    id: 'pro-meetings', cat: 'pro', lvl: 'B2', sk: 'L', title: 'Mener une réunion', sub: 'Ouvrir, donner la parole, interrompre poliment, conclure',
    body: `
En réunion, le **chair** (président de séance) suit un **agenda** (ordre du jour) et tient le temps ; quelqu'un prend les **minutes** (compte rendu).
## Ouvrir la réunion
> Right, shall we get started? / Let's get down to business.
> Thanks for coming. The purpose of this meeting is to agree on the new budget.
> Has everyone got a copy of the agenda? We've got three items to cover.
## Donner la parole et gérer le temps
> Sophie, would you like to start? / What's your take on this, Mark?
> Let's move on to the next item. / I'm afraid we're running out of time.
> Can we park that for now and come back to it later? (mettre de côté)
> That's a bit off the point. Let's stick to the agenda.
## Interrompre et reprendre la parole
|Registre|Interrompre|Garder / reprendre la parole|
|Poli|Sorry to interrupt, but…|If I could just finish my point…|
|Neutre|Can I just come in here?|Let me just finish, please.|
|Direct|Hang on a second…|As I was saying…|
## Donner son avis, être d'accord ou non
> I'd say… / As I see it… / From my point of view…
> I completely agree. / That's a good point.
> I see what you mean, but… / I'm not sure I agree with that.
> I take your point, but have we considered the cost?
## Conclure
> So, to sum up, we've agreed to… / Let's recap the action points.
> Who's going to take care of that? — I'll take that on.
> Let's set a date for the next meeting. Thanks, everyone.
## Les pièges des francophones
! « L'ordre du jour » = **the agenda** ; ton agenda personnel = _diary / calendar_.
! « Un point à l'ordre du jour » = **an item on the agenda** (plus idiomatique que _a point_).
! « Je suis d'accord » = **I agree** (jamais _I am agree_).
! « Assister à une réunion » = **attend a meeting** (sans _to_) ; _assist_ = aider.
! « Faire une réunion » = **have / hold a meeting** ; _make a meeting_ est faux.
! « Remettre une réunion » = **postpone / put off** ; « l'avancer » = **bring forward**.
`,
    ex: [
      { t: 'mcq', sk: 'V', q: "Tu veux mettre un sujet de côté pour plus tard. Que dis-tu ?", o: ["Can we park that for now?", 'Can we stop that for always?', 'Can we let that fall?', 'Can we put that in the parking?'], a: 0, why: "**Park something** = le mettre de côté pour y revenir plus tard : expression très courante en réunion.", ow: ['', "_for always_ n'existe pas (on dirait _for good_) et l'idée est d'abandonner, pas de reporter.", "_Let that fall_ est un calque de « laisser tomber » ; on dirait _drop it_.", "Calque absurde : _the parking_ n'a pas ce sens figuré."] },
      { t: 'mcq', sk: 'G', q: "« Je suis d'accord avec toi sur ce point. »", o: ['I agree with you on that point.', 'I am agree with you on that point.', 'I am agreed with you in this point.', 'I agree to you on that point.'], a: 0, why: "**Agree** est un verbe : _I agree with you_. Pas de _am_.", ow: ['', "_I am agree_ est l'erreur typique des francophones : _agree_ n'est pas un adjectif.", "_I am agreed_ est très rare et _in this point_ est incorrect (on dit _on_).", "On est d'accord **with** quelqu'un ; _agree to_ = accepter (une proposition)."] },
      { t: 'listen', sk: 'L', dlg: [{ who: 'A', name: 'Chair', t: "Right, I'm afraid we're running out of time, so let's move on to the last item: the training budget." }, { who: 'B', name: 'Tom', t: "Sorry to interrupt, but could we come back to the delivery issue first? It's quite urgent." }, { who: 'A', name: 'Chair', t: "OK, but let's keep it to five minutes." }], q: 'Que fait Tom ?', o: ['Il interrompt pour revenir sur un point urgent.', 'Il propose de clore la réunion.', 'Il présente le budget formation.', "Il refuse de parler du budget."], a: 0, why: "**Sorry to interrupt, but could we come back to…** : Tom interrompt poliment pour revenir sur la livraison.", ow: ['', "Personne ne propose de clore ; le président veut passer au dernier point.", "Le budget formation est le point que le président voulait aborder, pas Tom.", "Tom ne refuse rien : il demande d'abord un autre point."] },
      { t: 'gap', sk: 'V', q: 'There are four ___ on the agenda this morning.', a: ['items', 'points'], why: "Un point de l'ordre du jour = **an item** (on accepte _points_, moins idiomatique)." },
      { t: 'sort', sk: 'V', q: 'Ces phrases servent à ouvrir ou à conclure une réunion ?', cats: ['Ouvrir', 'Conclure'], items: [["Shall we get started?", 0], ["Let's recap the action points.", 1], ['The purpose of this meeting is…', 0], ['So, to sum up…', 1], ['Has everyone got the agenda?', 0], ["Let's set a date for the next meeting.", 1], ["Let's get down to business.", 0], ['Thanks, everyone. That was very productive.', 1]], why: "On ouvre en annonçant le but et l'ordre du jour ; on conclut en résumant et en fixant la suite." },
      { t: 'fix', sk: 'V', s: 'Yesterday I assisted to a very long meeting.', a: ['Yesterday I attended a very long meeting.', 'I attended a very long meeting yesterday.', 'Yesterday I went to a very long meeting.', 'I went to a very long meeting yesterday.'], why: "« Assister à » = **attend** (sans préposition) ; _assist_ = aider." },
      { t: 'fix', sk: 'V', s: "Let's make a meeting next week to discuss it.", a: ["Let's have a meeting next week to discuss it.", "Let's hold a meeting next week to discuss it.", "Let's set up a meeting next week to discuss it.", "Let's arrange a meeting next week to discuss it.", "Let's schedule a meeting next week to discuss it."], why: "On **have / hold / set up / arrange / schedule** a meeting, jamais _make_." },
      { t: 'find', sk: 'R', text: "The meeting has been brought forward to Monday because the client is flying out on Tuesday.", q: 'Touche le mot qui, avec « brought », signifie « avancée » (date).', w: 'forward', why: "**Bring forward** = avancer une date ; l'inverse est _postpone_ ou _put off_." },
      { t: 'shadow', sk: 'L', say: "Sorry to interrupt, but can I just come in here?", tip: "« can I just » se dit vite : « k'naï-djəst ». L'accent tombe sur **come IN**, et l'intonation descend en fin de phrase pour rester poli." },
      { t: 'trans', sk: 'W', fr: 'Je comprends ce que tu veux dire, mais je ne suis pas sûr que ce soit réaliste.', a: ["I see what you mean, but I'm not sure it's realistic.", "I see what you mean, but I am not sure it is realistic.", "I see what you mean, but I'm not sure that it's realistic.", "I understand what you mean, but I'm not sure it's realistic.", "I see what you mean, but I'm not sure it is realistic.", "I see what you're saying, but I'm not sure it's realistic."], keys: ['what you', 'but', 'not sure'], why: "**I see what you mean, but…** : la manière polie de marquer un désaccord." },
      { t: 'retell', sk: 'L', say: "OK, so to sum up: we've agreed to delay the launch until May. Anna will contact the suppliers this week, and Paul will prepare a new budget for our next meeting on the fifteenth.", keys: [['delay', 'postpone', 'put off', 'push back', 'later'], ['May'], ['Anna'], ['suppliers', 'supplier'], ['budget']], model: 'They agreed to postpone the launch until May. Anna will contact the suppliers and Paul will prepare a new budget for the next meeting.', why: "Le résumé reprend la décision (lancement reporté en mai) et les deux action points (Anna/fournisseurs, Paul/budget)." },
      { t: 'write', sk: 'W', prompt: 'Écris ce que dit le président de séance pour ouvrir une réunion (50–90 mots) : remercier, annoncer le but (choisir un nouveau fournisseur), présenter les 3 points, demander à Sophie de commencer.', min: 50, max: 95, must: ['Shall we get started', 'The purpose of this meeting', 'agenda', 'would you like to start'], model: "Right, shall we get started? Thanks for coming, everyone. The purpose of this meeting is to choose a new supplier for our packaging. We've got three items on the agenda: first, the results of the tender; second, the costs; and finally, the timeline. We need to finish by eleven, so let's try to keep to time. Sophie, you've analysed the offers, so would you like to start?" },
    ],
  },
  {
    id: 'pro-phone', cat: 'pro', lvl: 'B1', sk: 'L', title: 'Téléphone et visio', sub: 'Conference calls, connexion qui coupe, épeler, laisser un message',
    body: `
Au téléphone, on ne voit pas l'autre : on reformule, on fait épeler et on confirme. En visio (**video call**, **conference call**), les problèmes techniques ont leurs propres expressions.
## Répondre et se présenter
> Good morning, Lexa Consulting, Paul speaking. How can I help?
> Hello, this is Claire Martin from Dupont Ltd. (au téléphone : **this is**, pas _I am_)
> Could I speak to Mr Brown, please? / I'm calling about the invoice you sent.
## Mettre en attente, transférer, laisser un message
> Hold on a moment, please. / Bear with me a second.
> I'll put you through. (Je vous le passe.)
> I'm afraid she's not available at the moment. / She's on another call.
> Can I take a message? / Would you like to leave a message?
> Could you ask him to call me back? My number is 06 12 34 56 78.
## En visio : problèmes de connexion
|Situation|Phrase utile|
|Tu n'entends pas bien|You're breaking up a bit. / Sorry, you cut out.|
|Le micro est coupé|I think you're on mute.|
|Pas d'image|Your camera's off. / Your video has frozen.|
|Tu reviens après une coupure|Sorry, I lost you for a second. Can you hear me now?|
|Partage d'écran|Can everyone see my screen?|
## Épeler et vérifier
> Could you spell that, please? — Sure, it's D-U-P-O-N-T.
> Is that B for Bravo or P for Papa?
> Sorry, could you repeat that? / Let me read that back to you.
! Lettres piégeuses : **A** (« eï »), **E** (« i »), **I** (« aï »), **G** (« dji »), **J** (« djeï »), **R** (« ar »), **W** (« double-you »), **Y** (« waï »).
! @ = **at**, . = **dot**, - = **dash** / hyphen, _ = **underscore**. Deux L = « double L ».
## Terminer
> Thanks for calling. / I'll send you an email to confirm.
## Les pièges des francophones
! « Je vous passe M. Brown » = **I'll put you through to Mr Brown** (pas _I pass you_).
! « Ne quittez pas » = **Hold on / Hold the line**.
! « Rappeler » = **call back** ; « raccrocher » = **hang up**.
! « C'est de la part de qui ? » = **Who's calling, please?** / **May I ask who's calling?**
`,
    ex: [
      { t: 'mcq', sk: 'V', q: "Au téléphone, tu te présentes : « Bonjour, ici Claire Martin. »", o: ['Hello, this is Claire Martin.', 'Hello, here is Claire Martin.', 'Hello, I am being Claire Martin.', "Hello, it's me Claire Martin speaking here."], a: 0, why: "Au téléphone, on dit **This is + nom** (ou _Claire Martin speaking_).", ow: ['', "_Here is_ est un calque de « ici » : il présente un objet qu'on tend.", "Le présent continu de _be_ n'a aucun sens ici.", "Phrase lourde et redondante ; _speaking_ suffit : _Claire Martin speaking_."] },
      { t: 'mcq', sk: 'V', q: "En visio, ta collègue parle mais tu ne l'entends pas : son micro est coupé.", o: ["I think you're on mute.", "I think you're muted off.", 'I think your voice is closed.', "I think you're silent mode."], a: 0, why: "**You're on mute** = tu es en sourdine (micro coupé).", ow: ['', "_muted off_ n'existe pas ; on dit _you're muted_ ou _on mute_.", "Calque : une voix n'est pas _closed_.", "Il manque _in_ et ça concerne le téléphone, pas le micro : _in silent mode_."] },
      { t: 'listen', sk: 'L', say: "Hi, it's Mark Evans from Brightline. I'm calling about the order we placed last week. Could you call me back this afternoon? My number is 07700 900 461. Thanks.", q: 'Que veut Mark ?', o: ["Être rappelé cet après-midi au sujet d'une commande.", 'Annuler sa commande de la semaine dernière.', 'Passer une nouvelle commande.', 'Laisser son adresse e-mail.'], a: 0, why: "**Could you call me back this afternoon?** : il demande à être rappelé au sujet de la commande passée.", ow: ['', "Il n'annonce aucune annulation, il appelle « about the order ».", "La commande a déjà été passée la semaine dernière (_we placed_).", "Il laisse un numéro de téléphone, pas un e-mail."] },
      { t: 'gap', sk: 'V', q: "Hold on, I'll put you ___ to the accounts department.", a: ['through'], why: "**Put someone through** = transférer l'appel, passer quelqu'un." },
      { t: 'cloze', sk: 'L', q: "Complète l'appel.", text: "A: Good morning, Lexa Consulting. How can I help?\nB: Hello, {1} is Ana Ruiz. Could I speak to Mr Taylor, please?\nA: I'm {2} he's in a meeting. Can I {3} a message?\nB: Yes, could you ask him to call me {4}?\nA: Of course. Could you {5} your surname, please?", gaps: [
        { o: ['this', 'here', 'it', 'I'], a: 0, why: "Au téléphone : **This is + nom**." },
        { o: ['afraid', 'sorry that', 'fear', 'scared'], a: 0, why: "**I'm afraid** = je suis désolé mais… (annonce une mauvaise nouvelle poliment)." },
        { o: ['take', 'make', 'do', 'get'], a: 0, why: "Celui qui note le message **takes** a message ; l'appelant **leaves** a message." },
        { a: ['back'], why: "**Call (someone) back** = rappeler." },
        { o: ['spell', 'write', 'letter', 'say by letters'], a: 0, why: "**Spell** = épeler." },
      ] },
      { t: 'sort', sk: 'V', q: 'Qui dit quoi : la personne qui appelle ou celle qui répond ?', cats: ['Qui appelle', 'Qui répond'], items: [["I'm calling about…", 0], ['How can I help?', 1], ['Could I speak to…?', 0], ["I'll put you through.", 1], ['Could you ask him to call me back?', 0], ['Can I take a message?', 1], ["Who's calling, please?", 1], ["I'd like to leave a message.", 0]], why: "L'appelant explique pourquoi il appelle et demande quelqu'un ; la personne qui répond oriente, transfère et prend les messages." },
      { t: 'fix', sk: 'V', s: 'Wait, I pass you my manager.', a: ["Hold on, I'll put you through to my manager.", "Hold on, I'll transfer you to my manager.", "Hold on a moment, I'll put you through to my manager.", "One moment, I'll put you through to my manager.", "Wait a moment, I'll put you through to my manager."], why: "« Je vous passe… » = **I'll put you through to…** ; « ne quittez pas » = _hold on_." },
      { t: 'find', sk: 'R', text: "Sorry, you're breaking up. I think my connection is unstable, so I'll turn off my camera.", q: 'Touche le mot qui, avec « breaking », signifie « la voix coupe ».', w: 'up', why: "**You're breaking up** = ta voix est hachée, ça coupe." },
      { t: 'shadow', sk: 'L', say: "That's M-A-R-T-I-N, and my email is claire dot martin at dupont dot com.", tip: "Épelle lentement : **I** se dit « aï », **R** « ar ». Fais une petite pause avant chaque **dot** et **at**." },
      { t: 'trans', sk: 'W', fr: "Pourriez-vous lui demander de me rappeler ?", a: ['Could you ask him to call me back?', 'Could you ask her to call me back?', 'Could you please ask him to call me back?', 'Could you please ask her to call me back?', 'Can you ask him to call me back?', 'Can you ask her to call me back?', 'Would you ask him to call me back?', 'Would you ask her to call me back?'], keys: ['ask', 'call me back'], why: "**Ask someone to do something** + **call back** (rappeler)." },
      { t: 'retell', sk: 'L', say: "Hi Sam, it's Laura from the London office. Our video call at three is cancelled because the client can't make it. Can we do tomorrow at ten instead? Send me a quick message to confirm. Thanks!", keys: [['cancelled', 'canceled', 'off'], ['client'], ['tomorrow'], ['ten', '10'], ['confirm']], model: "Laura says the three o'clock call is cancelled because the client can't attend. She suggests tomorrow at ten and wants Sam to confirm.", why: "On garde l'annulation, la cause (le client), la nouvelle proposition (demain 10 h) et l'action demandée (confirmer)." },
      { t: 'write', sk: 'W', prompt: 'Tu laisses un message vocal (40–80 mots) à Mr Brown : tu te présentes, tu expliques que tu appelles au sujet de la facture n° 2045, tu lui demandes de te rappeler et tu épelles ton nom.', min: 40, max: 85, must: ['this is', "I'm calling about", 'call me back', 'my number is'], model: "Hello Mr Brown, this is Hugo Lambert from Lambert Design. I'm calling about invoice number 2045, which we received yesterday. I think there may be a mistake in the total. Could you call me back when you have a moment? My number is 06 45 22 18 90. That's Lambert, L-A-M-B-E-R-T. Thank you, and have a good day." },
    ],
  },
  {
    id: 'pro-presentations', cat: 'pro', lvl: 'B2', sk: 'L', title: 'Faire une présentation', sub: 'Structurer, guider le public (signposting), répondre aux questions',
    body: `
Une bonne présentation en anglais **annonce ce qu'elle va dire, le dit, puis rappelle ce qu'elle a dit**. Les « panneaux indicateurs » (**signposting**) guident le public d'une partie à l'autre.
## L'introduction
> Good morning, everyone. Thank you for coming.
> Today I'm going to talk about our results for the first quarter.
> I've divided my talk into three parts. First,… Then,… Finally,…
> It should take about twenty minutes. Feel free to interrupt / I'll take questions at the end.
## Les transitions (signposting)
|Fonction|Expressions|
|Commencer|Let's start with… / First of all,…|
|Passer à la suite|Moving on to… / Let's turn to… / That brings me to…|
|Revenir en arrière|As I mentioned earlier,… / Going back to…|
|Donner un exemple|For instance,… / Take X, for example.|
|Commenter un visuel|As you can see on this slide,… / This graph shows…|
|Insister|What's really important here is… / I'd like to stress that…|
|Conclure|To sum up,… / To wrap up,… / In conclusion,…|
## Répondre aux questions
> That's a good question. / Thanks for asking that.
> If I understand you correctly, you're asking whether…
> I'm afraid I don't have the figures with me, but I'll get back to you on that.
> I think that's slightly outside the scope of today's talk, but we can discuss it afterwards.
> Does that answer your question?
## Conclure et remercier
> So, to sum up: sales are up, costs are stable, and we need to invest in marketing.
> Thank you for your attention. I'm happy to take any questions.
## Les pièges des francophones
! « Je vais vous présenter… » = **I'm going to talk about / walk you through…** ; _I'm going to present you…_ est faux (on présente quelque chose **to** quelqu'un).
! « Transparent / diapo » = **slide** ; « une présentation PowerPoint » = **a slide deck** ou **a presentation**.
! « Finalement » en conclusion = **finally / in conclusion** ; _eventually_ veut dire « au bout du compte ».
! « Comme vous pouvez le voir » = **As you can see** (pas _like you can see_ en registre soigné).
! « Une conférence » (exposé) = **a talk / a presentation** ; _a lecture_ = un cours magistral.
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Tu passes à la deuxième partie de ton exposé. Quelle phrase est la plus naturelle ?', o: ["Moving on to the second part, let's look at costs.", 'Now I pass to the second part.', "Let's go to the following part of after.", 'Second, I present you the costs.'], a: 0, why: "**Moving on to…** est une transition classique (signposting).", ow: ['', "_I pass to_ est un calque de « je passe à » ; on dit _I'll move on to_.", "_the following part of after_ est agrammatical.", "On ne dit pas _present you the costs_ : on présente quelque chose **to** quelqu'un."] },
      { t: 'mcq', sk: 'V', q: "Une question te prend de court et tu n'as pas les chiffres. Quelle réponse est la plus professionnelle ?", o: ["I'm afraid I don't have the figures with me, but I'll get back to you on that.", "I don't know, sorry, next question.", "That's a stupid question.", 'I will return to you after.'], a: 0, why: "On reconnaît poliment la limite (**I'm afraid…**) et on promet un suivi (**I'll get back to you**).", ow: ['', "Trop sec : on évite de balayer une question ainsi.", "Insultant pour la personne qui pose la question.", "Calque de « je reviens vers vous après » : on dit _I'll get back to you later_."] },
      { t: 'gap', sk: 'V', q: "As you can ___ on this slide, sales doubled in two years.", a: ['see'], why: "**As you can see** : formule standard pour commenter un visuel." },
      { t: 'cloze', sk: 'L', q: "Complète l'introduction de cette présentation.", text: "Good morning, everyone, and thank you for {1}. Today I'm going to {2} you through our new marketing strategy. I've {3} my talk into three parts. {4} of all, I'll look at last year's results. Then I'll present our targets, and {5}, I'll explain the budget. Please feel free to ask questions at the end.", gaps: [
        { o: ['coming', 'to come', 'come', 'came'], a: 0, why: "**Thank you for + -ing** : _thank you for coming_." },
        { o: ['walk', 'present', 'make', 'run'], a: 0, why: "**Walk someone through something** = présenter pas à pas." },
        { o: ['divided', 'cut', 'separated in', 'shared'], a: 0, why: "**I've divided my talk into three parts** : formule figée." },
        { a: ['First'], why: "**First of all** = tout d'abord." },
        { o: ['finally', 'eventually', 'at last', 'lastly of all'], a: 0, why: "Dans une énumération, **finally** ; _eventually_ = au bout du compte (faux ami)." },
      ] },
      { t: 'sort', sk: 'V', q: 'À quoi sert chaque expression ?', cats: ['Introduire', 'Passer à la suite', 'Conclure'], items: [["Today I'm going to talk about…", 0], ['That brings me to…', 1], ['To wrap up,…', 2], ["I've divided my talk into…", 0], ["Let's turn to…", 1], ['To sum up,…', 2], ['Moving on to…', 1], ['Thank you for your attention.', 2]], why: "Annonce du plan en introduction, transitions au milieu, résumé et remerciements à la fin." },
      { t: 'fix', sk: 'G', s: "I'm going to present you our new product.", a: ["I'm going to present our new product to you.", "I'm going to present our new product.", "I'm going to introduce our new product.", "I'm going to show you our new product.", "I'm going to tell you about our new product.", "I'm going to talk about our new product."], why: "**Present something to someone** : on ne dit pas _present you something_. Plus simple : _show you_ ou _talk about_." },
      { t: 'find', sk: 'R', text: "To sum up, our sales rose by twelve percent, and I'd like to stress that this growth came entirely from new customers.", q: 'Touche le mot qui signifie « souligner, insister sur ».', w: 'stress', why: "**I'd like to stress that…** = je tiens à souligner que…" },
      { t: 'wordform', sk: 'V', q: 'Thank you all for your ___ ; I hope this was useful.', root: 'ATTEND', a: ['attention'], why: "**Thank you for your attention** : il faut le nom _attention_ (et non _attendance_, la présence)." },
      { t: 'shadow', sk: 'L', say: "That brings me to the most important point of today's presentation.", tip: "Accentue les mots porteurs de sens : **BRINGS**, **MOST imPORtant**, **PREsentation**. Les petits mots (to, the, of) sont réduits." },
      { t: 'trans', sk: 'W', fr: "C'est une bonne question. Je vous recontacterai à ce sujet.", a: ["That's a good question. I'll get back to you on that.", "That is a good question. I will get back to you on that.", "That's a good question. I'll get back to you about that.", "That's a great question. I'll get back to you on that.", "Good question. I'll get back to you on that."], keys: ['question', 'get back to you'], why: "**I'll get back to you on that** = je vous recontacte à ce sujet." },
      { t: 'rewrite', sk: 'W', task: 'Transforme cette conclusion abrupte en conclusion professionnelle commençant par « To sum up ».', src: 'Sales good, costs same, we need marketing money. Finished.', a: ['To sum up, sales are good, costs are stable and we need to invest in marketing.', 'To sum up, sales are up, costs are stable and we need to invest in marketing.', 'To sum up, sales are good, costs have stayed the same and we need more money for marketing.', 'To sum up, sales are good, costs are the same and we need to invest in marketing.', 'To sum up, sales are good, costs are stable, and we need to invest in marketing.'], keys: ['To sum up', 'sales', 'costs', 'marketing'], why: "**To sum up** introduit un résumé en phrases complètes ; on évite le style télégraphique à l'oral." },
      { t: 'write', sk: 'W', prompt: "Écris l'introduction d'une présentation (60–100 mots) sur les résultats de ton équipe : salutation, sujet, plan en trois parties, durée, moment des questions.", min: 60, max: 105, must: ["Today I'm going to", "I've divided my talk into", 'First', 'Finally', 'questions'], model: "Good morning, everyone, and thank you for coming. Today I'm going to talk about our team's results for the last six months. I've divided my talk into three parts. First, I'll present the key figures. Then, I'll look at what went well and what didn't. Finally, I'll suggest some priorities for next year. It should take about fifteen minutes, and I'll be happy to answer your questions at the end." },
    ],
  },
  {
    id: 'pro-negotiation', cat: 'pro', lvl: 'C2', sk: 'V', title: 'Négocier', sub: 'Proposer, poser des conditions, faire des concessions',
    body: `
Négocier en anglais, c'est surtout **adoucir** : on propose avec des conditionnels, on lie chaque concession à une contrepartie et on évite les « non » secs.
## Proposer
> We'd like to propose a two-year contract.
> How about a 5% discount on orders over 1,000 units?
> What would you say to a fixed price for the first year?
## Poser des conditions (le conditionnel est roi)
|Structure|Exemple|
|If you…, we'll…|If you order today, we'll include free delivery.|
|If you were to…, we could…|If you were to sign for two years, we could lower the price.|
|Provided (that) / As long as|We can agree to that, provided that payment is made within 30 days.|
|On condition that|We'll accept, on condition that the deadline is extended.|
|Unless|We can't go any lower unless you increase the volume.|
## Concéder… contre quelque chose
> We could meet you halfway on the price. (couper la poire en deux)
> We might be able to move on delivery if you can be flexible on payment terms.
> That's our final offer. / That's as far as we can go.
## Refuser sans fermer la porte
> I'm afraid that's not quite what we had in mind.
> I'm not sure we could accept that as it stands.
> That would be difficult for us. Is there any room for manoeuvre on your side?
## Conclure l'accord
> I think we have a deal. / So, just to confirm what we've agreed…
> Let's put that in writing. We'll send you the contract by Friday.
## Le vocabulaire clé
|Anglais|Français|
|a counter-offer|une contre-proposition|
|a trade-off|un compromis, un arbitrage|
|a sticking point|un point de blocage|
|a deal-breaker|une condition non négociable|
|leverage|un moyen de pression|
|to reach / strike a deal|conclure un accord|
## Les pièges des francophones
! « Faire une concession » = **make a concession** ; « faire une offre » = **make an offer**.
! **Provided that** et **as long as** sont suivis du **présent**, même pour l'avenir : _provided that you pay_, pas _you will pay_.
! « Non négociable » = **non-negotiable**, pas _unnegotiable_.
! « Une remise » = **a discount** ; « un compromis » = **a compromise** (le mot _compromis_ n'existe pas en anglais).
`,
    ex: [
      { t: 'mcq', sk: 'G', q: 'We can accept these terms, provided that the goods ___ by 1 March.', o: ['arrive', 'will arrive', 'would arrive', 'arrived'], a: 0, why: "Après **provided that** (comme après _if_), on emploie le **présent** pour parler du futur.", ow: ['', "Pas de _will_ après une conjonction de condition comme _provided that_.", "_would_ ne s'emploie pas dans une condition réelle de ce type.", "Le prétérit correspondrait à une hypothèse irréelle (_if they arrived_), pas à cette condition ferme."] },
      { t: 'mcq', sk: 'V', q: "« Coupons la poire en deux sur le prix. »", o: ["Let's meet halfway on the price.", "Let's cut the pear in two on the price.", "Let's share the price in middle.", "Let's go fifty on the price."], a: 0, why: "**Meet (someone) halfway** = faire chacun la moitié du chemin, trouver un compromis. On dit aussi _split the difference_.", ow: ['', "Calque littéral sans aucun sens en anglais.", "Agrammatical et pas idiomatique.", "Incomplet : on dit _go fifty-fifty_ (partager à parts égales), pas _go fifty_."] },
      { t: 'gap', sk: 'G', q: "We can't lower the price ___ you order at least 500 units.", a: ['unless'], why: "**Unless** = à moins que, sauf si : le prix ne baisse que si la commande atteint 500 unités." },
      { t: 'cloze', sk: 'R', q: 'Complète cet extrait de négociation.', text: "A: Our price is €40 per unit.\nB: That's a bit higher than we expected. {1} we ordered 2,000 units, could you go down to €35?\nA: €35 would be difficult. We could {2} you halfway at €37.50, {3} that you pay within 30 days.\nB: That sounds reasonable. Is there any room for {4} on delivery?\nA: I'm afraid that's as {5} as we can go.\nB: All right, I think we have a {6}.", gaps: [
        { o: ['If', 'Unless', 'Although', 'Despite'], a: 0, why: "Hypothèse : **If we ordered…, could you…?** (deuxième conditionnel)." },
        { o: ['meet', 'cut', 'join', 'reach'], a: 0, why: "**Meet someone halfway** = faire un compromis à mi-chemin." },
        { o: ['provided', 'unless', 'despite', 'even'], a: 0, why: "**provided that** = à condition que." },
        { o: ['manoeuvre', 'manipulation', 'movement', 'manoeuvring of'], a: 0, why: "**room for manoeuvre** (US _maneuver_) = marge de manœuvre." },
        { a: ['far'], why: "**That's as far as we can go** = nous ne pouvons pas aller plus loin." },
        { o: ['deal', 'contract', 'agreement deal', 'bargain'], a: 0, why: "**We have a deal** = marché conclu." },
      ] },
      { t: 'sort', sk: 'V', q: 'Ces phrases rapprochent-elles les parties ou bloquent-elles la négociation ?', cats: ['Ouvre la discussion', 'Ferme la porte'], items: [['Is there any room for manoeuvre?', 0], ["That's our final offer.", 1], ['What would you say to a fixed price?', 0], ['This is non-negotiable.', 1], ['We might be able to move on delivery.', 0], ["That's a deal-breaker for us.", 1], ['How about meeting halfway?', 0], ["That's as far as we can go.", 1]], why: "Les questions ouvertes et les modaux (_might_, _could_) entretiennent la discussion ; _final_, _non-negotiable_, _deal-breaker_ posent une limite." },
      { t: 'fix', sk: 'G', s: 'We will sign the contract as long as you will reduce the price.', a: ['We will sign the contract as long as you reduce the price.', "We'll sign the contract as long as you reduce the price.", 'We will sign the contract provided that you reduce the price.', "We'll sign the contract provided that you reduce the price.", 'We will sign the contract provided you reduce the price.', "We'll sign the contract provided you reduce the price."], why: "Après **as long as** / **provided (that)**, présent simple, jamais _will_." },
      { t: 'fix', sk: 'V', s: 'For us, the delivery date is unnegotiable.', a: ['For us, the delivery date is non-negotiable.', 'For us, the delivery date is not negotiable.', 'The delivery date is non-negotiable for us.', 'The delivery date is not negotiable for us.'], why: "Le contraire de _negotiable_ est **non-negotiable** (ou _not negotiable_)." },
      { t: 'find', sk: 'R', text: "The only real sticking point was the payment schedule; everything else was agreed within an hour.", q: 'Touche le mot qui, avec « sticking », signifie « point de blocage ».', w: 'point', why: "**A sticking point** = un point de blocage dans une négociation." },
      { t: 'wordform', sk: 'V', q: "Both sides showed great ___ and the deal was signed the same day.", root: 'FLEXIBLE', a: ['flexibility'], why: "Après l'adjectif _great_, il faut un nom : flexible → **flexibility** (souplesse)." },
      { t: 'trans', sk: 'W', fr: 'Si vous signiez pour deux ans, nous pourrions baisser le prix.', a: ['If you signed for two years, we could lower the price.', 'If you were to sign for two years, we could lower the price.', 'If you signed for two years, we could reduce the price.', 'If you were to sign for two years, we could reduce the price.', 'If you signed a two-year contract, we could lower the price.', 'If you signed a two-year contract, we could reduce the price.', 'If you signed up for two years, we could lower the price.'], keys: ['If you', 'we could'], why: "Deuxième conditionnel : **If + prétérit, could + base**. _If you were to…_ rend la proposition encore plus prudente." },
      { t: 'rewrite', sk: 'W', task: "Rends ce refus plus diplomatique en commençant par « I'm afraid ».", src: 'No. Your price is too high.', a: ["I'm afraid your price is a little too high for us.", "I'm afraid your price is a bit too high for us.", "I'm afraid your price is slightly too high for us.", "I'm afraid your price is a little higher than we expected.", "I'm afraid your price is a bit higher than we expected.", "I'm afraid your price is slightly higher than we expected.", "I'm afraid your price is too high for us."], keys: ["I'm afraid", 'price'], why: "**I'm afraid** + atténuateurs (_a little, a bit, slightly_) + **for us** : on refuse sans attaquer." },
      { t: 'write', sk: 'W', prompt: "Écris la réponse (70–110 mots) d'un fournisseur à un client qui demande 15 % de remise : tu refuses poliment, tu proposes 8 % à condition d'une commande d'un an, et tu proposes d'envoyer le contrat.", min: 70, max: 115, must: ["I'm afraid", 'provided that', 'we could', 'halfway'], model: "Thank you for your proposal. I'm afraid a 15% discount would be difficult for us, as our margins are already very tight. However, we are keen to work with you, so we could meet you halfway. We could offer an 8% discount, provided that you commit to a one-year contract with monthly orders. We could also include free delivery for the first three months. If this works for you, I will send you a draft contract by Friday so that we can finalise the details." },
    ],
  },
  {
    id: 'pro-interview', cat: 'pro', lvl: 'B2', sk: 'W', title: "Entretien d'embauche et CV", sub: "Verbes d'action, questions classiques, se vendre sans se vanter",
    body: `
Un CV anglophone (**CV** au Royaume-Uni, **résumé** aux États-Unis) est court, sans photo ni âge en général, et chaque ligne commence par un **verbe d'action** au prétérit.
## Les verbes d'action
|Au lieu de…|Écris plutôt…|
|I was responsible for a team|Managed a team of six|
|I did the sales reports|Produced monthly sales reports|
|I worked on a new process|Designed and implemented a new process|
|I helped to reduce costs|Cut costs by 15%|
|I participated in the launch|Coordinated the launch of three products|
> Autres verbes utiles : **led, developed, achieved, increased, negotiated, trained, streamlined, delivered**.
! Chiffre tes résultats : _Increased sales by 20% in one year_ parle plus que _good sales results_.
## Les questions classiques
> Tell me about yourself. (présentation en 1–2 minutes, centrée sur le parcours pro)
> Why do you want to work for us? / Why are you leaving your current job?
> What are your main strengths? / What's your greatest weakness?
> Tell me about a time when you had to deal with a difficult situation.
> Where do you see yourself in five years?
> Do you have any questions for us?
## Répondre avec la méthode STAR
|Lettre|Contenu|Exemple|
|S – Situation|le contexte|Our main client was about to leave.|
|T – Task|ton rôle|I had to win back their trust.|
|A – Action|ce que tu as fait|I organised weekly calls and fixed the delivery issues.|
|R – Result|le résultat chiffré|They renewed their contract for two years.|
## Parler de soi
> I've been working in logistics for five years. (present perfect continu pour une durée qui continue)
> I'm currently in charge of a team of four.
> I'm particularly good at solving problems under pressure.
## Les pièges des francophones
! « J'ai une expérience de 5 ans » = **I have five years' experience** / **five years of experience** (experience indénombrable : jamais _an experience of_).
! « Je travaille ici depuis 2020 » = **I have worked / I've been working here since 2020**, pas _I work here since 2020_.
! « Formation » (diplômes) = **education** ou **qualifications** ; _training_ = formation professionnelle.
! « Stage » = **internship** (US) / **work placement** (UK) ; « postuler » = **apply for a job**.
! « Je suis motivé » sonne creux : **I'm really keen to…** / **I'm excited about…** + une raison précise.
`,
    ex: [
      { t: 'mcq', sk: 'G', q: "« Je travaille chez Renault depuis 2019. »", o: ["I've been working at Renault since 2019.", 'I work at Renault since 2019.', 'I am working at Renault since 2019.', 'I worked at Renault since 2019.'], a: 0, why: "Action commencée dans le passé et qui continue : **present perfect (continu)** + _since_.", ow: ['', "Calque du présent français : faux avec _since_.", "Le présent continu ne s'emploie pas avec _since_.", "Le prétérit indique une action terminée ; or tu y travailles encore."] },
      { t: 'mcq', sk: 'V', q: "Quelle ligne de CV est la plus efficace ?", o: ['Increased online sales by 25% in 12 months.', 'I was in charge of making the online sales better.', 'Responsible of online sales.', 'Did online sales.'], a: 0, why: "Verbe d'action + résultat chiffré + durée : **Increased … by 25% in 12 months**.", ow: ['', "Trop long, vague et sans résultat chiffré.", "Faute de préposition : _responsible **for**_, et aucun résultat.", "Trop vague : ne dit rien de l'impact."] },
      { t: 'gap', sk: 'V', q: "Why did you apply ___ this position?", a: ['for'], why: "**Apply for a job / a position** = postuler à un poste (_apply to_ = s'adresser à une entreprise)." },
      { t: 'cloze', sk: 'W', q: 'Complète cette réponse à « Tell me about yourself ».', text: "I've {1} working in customer service for six years. I'm {2} in charge of a team of five at Telco, where I {3} a new training programme last year. As a result, customer satisfaction {4} by 15%. I'm now keen {5} take on more responsibility, which is why I'm applying for this position.", gaps: [
        { o: ['been', 'be', 'being', 'was'], a: 0, why: "Present perfect continu : **I've been working** (durée qui continue)." },
        { o: ['currently', 'actually', 'eventually', 'presently at'], a: 0, why: "**Currently** = actuellement ; _actually_ = en fait (faux ami)." },
        { o: ['designed', 'have designed', 'design', 'was designing'], a: 0, why: "**last year** = moment terminé → prétérit." },
        { o: ['rose', 'raised', 'risen', 'arose'], a: 0, why: "**Rise / rose / risen** (intransitif) : la satisfaction a augmenté. _Raise_ demande un complément." },
        { a: ['to'], why: "**keen to + base verbale** = avoir très envie de." },
      ] },
      { t: 'sort', sk: 'V', q: "Verbe d'action fort pour un CV, ou formulation faible à éviter ?", cats: ["Verbe d'action fort", 'Formulation faible'], items: [['Led', 0], ['Was involved in', 1], ['Negotiated', 0], ['Helped with', 1], ['Streamlined', 0], ['Did', 1], ['Achieved', 0], ['Took part in', 1]], why: "Un recruteur veut savoir ce que **tu** as fait et obtenu : _led, negotiated, achieved_ montrent une action ; _was involved in, helped with_ restent vagues." },
      { t: 'fix', sk: 'V', s: 'I have an experience of three years in sales.', a: ["I have three years' experience in sales.", 'I have three years of experience in sales.', "I've got three years' experience in sales.", "I've got three years of experience in sales.", "I've had three years' experience in sales.", 'I have three years of sales experience.'], why: "**Experience** (= expérience professionnelle) est indénombrable : pas d'_an_. On dit _three years' experience_." },
      { t: 'fix', sk: 'V', s: 'I did a stage in a bank during my studies.', a: ['I did an internship in a bank during my studies.', 'I did an internship at a bank during my studies.', 'I did a work placement in a bank during my studies.', 'I did a work placement at a bank during my studies.', 'I did a placement at a bank during my studies.', 'I did a placement in a bank during my studies.'], why: "« Stage » = **internship** (US) ou **(work) placement** (UK). _A stage_ = une scène, une étape." },
      { t: 'find', sk: 'R', text: 'In my previous role, I streamlined the ordering process, which cut delivery times by half.', q: 'Touche le verbe qui signifie « rationaliser, simplifier ».', w: 'streamlined', why: "**To streamline** = rationaliser, rendre plus efficace." },
      { t: 'wordform', sk: 'V', q: "I have the right ___ for this role: a master's in finance and five years in banking.", root: 'QUALIFY', a: ['qualifications'], why: "Après _the right_, un nom pluriel : qualify → **qualifications** (diplômes, compétences reconnues)." },
      { t: 'retell', sk: 'L', say: "Last year our biggest client was unhappy with late deliveries. My job was to keep them. I set up weekly calls with their team and reorganised our shipping schedule. In the end, they renewed their contract for two more years.", keys: [['client', 'customer'], ['late', 'deliveries', 'delivery'], ['calls', 'call', 'schedule'], ['renewed', 'renew', 'kept', 'stayed']], model: 'A big client was unhappy about late deliveries. The speaker organised weekly calls and changed the shipping schedule, and the client renewed the contract for two years.', why: "C'est une réponse STAR : situation (client mécontent), tâche (le garder), action (appels, planning), résultat (contrat renouvelé)." },
      { t: 'trans', sk: 'W', fr: "Je postule au poste de chef de projet.", a: ["I'm applying for the position of project manager.", 'I am applying for the position of project manager.', "I'm applying for the project manager position.", 'I am applying for the project manager position.', "I'm applying for the post of project manager.", "I'm applying for the project manager role.", "I'm applying for the role of project manager.", "I'm applying for the project manager job."], keys: ['applying for', 'project manager'], why: "**Apply for a job / position / role** ; « chef de projet » = _project manager_." },
      { t: 'write', sk: 'W', prompt: 'Réponds par écrit (70–110 mots) à la question « Tell me about a time when you solved a problem », en suivant la méthode STAR et en donnant un résultat chiffré.', min: 70, max: 115, must: ['As a result', 'I had to', 'I decided to'], model: "In my last job, our team was receiving more than two hundred complaints a month about late invoices. As the new accounts assistant, I had to find out why. I decided to map the whole invoicing process with my colleagues, and we discovered that invoices were checked twice by different departments. I suggested a single online approval step and trained the team to use it. As a result, invoices were sent four days earlier on average, and complaints fell by 60% in three months." },
    ],
  },
  {
    id: 'pro-smalltalk', cat: 'pro', lvl: 'B1', sk: 'L', title: 'Small talk au travail', sub: 'Briser la glace, relancer, savoir conclure',
    body: `
Le **small talk** (bavardage) crée la relation avant de parler affaires. Le secret : des questions ouvertes, des réponses qui **rebondissent**, et des sujets neutres.
## Les sujets sûrs… et ceux à éviter
|Sujets sûrs|À éviter au début|
|le voyage, le trajet|le salaire|
|la météo|la politique, la religion|
|le week-end, les vacances|l'âge, la vie privée|
|la ville, la nourriture|les critiques de l'entreprise|
|le sport, les séries|les blagues risquées|
## Briser la glace
> How was your trip? / Did you find us all right?
> Is this your first time in Lyon?
> Lovely weather today, isn't it? / Awful weather, isn't it?
> How's business? / How are things in your department?
## Rebondir (ne pas répondre par un seul mot)
> A: Did you have a good weekend? — B: Yes, thanks, I went hiking in the Alps. **How about you?**
> Oh really? What was that like? / That sounds great! / Did you? Where did you go?
! Une réponse sèche (« Yes. ») tue la conversation : réponds + ajoute un détail + renvoie la question.
## Les question tags pour engager la conversation
> It's a great venue, **isn't it?** / You work with Anna, **don't you?** / The coffee's not bad, **is it?**
> Intonation descendante = on attend un simple accord ; montante = vraie question.
## Conclure poliment
> Anyway, I'd better let you go. / I should get back to work.
> It was really nice talking to you. / Let's catch up later.
> Shall we get started? (pour passer aux choses sérieuses)
## Les pièges des francophones
! « Comment ça va ? » → **How are you?** n'attend pas un vrai bilan : **Fine, thanks. And you?** / **Not bad, thanks.**
! « Enchanté » = **Nice to meet you** (première rencontre) ; ensuite **Nice to see you (again)**.
! **How do you do?** est très formel et vieilli ; la réponse est… _How do you do?_
! « Qu'est-ce que tu fais dans la vie ? » = **What do you do?** (pas _What are you doing?_ = que fais-tu en ce moment ?).
! « Le temps qu'il fait » = **the weather** ; _the time_ = l'heure.
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Un collègue te demande « How are you? » en passant dans le couloir.', o: ['Fine, thanks. How about you?', "I'm a bit tired because I slept badly and my back hurts.", 'I am in good health.', "Yes, I'm."], a: 0, why: "C'est une salutation : réponse brève et positive + on renvoie la question.", ow: ['', "Trop de détails : _How are you?_ n'est pas une vraie demande de bilan.", "Trop formel et médical.", "Ne répond pas à la question, et _I'm_ ne peut pas finir une phrase (on dirait _Yes, I am_)."] },
      { t: 'mcq', sk: 'G', q: "You work in the marketing team, ___ ?", o: ["don't you", "aren't you", "isn't it", "do you"], a: 0, why: "Phrase affirmative avec un verbe au présent simple → tag négatif avec **don't**.", ow: ['', "_aren't you_ irait avec _You are…_, pas avec _You work_.", "_isn't it_ est la traduction universelle de « n'est-ce pas » : faux en anglais.", "Phrase affirmative → le tag doit être négatif."] },
      { t: 'listen', sk: 'L', dlg: [{ who: 'A', name: 'Emma', t: 'Hi, you must be David. Did you find us all right?' }, { who: 'B', name: 'David', t: "Yes, thanks, the taxi driver knew the way. It's my first time in Manchester, actually." }, { who: 'A', name: 'Emma', t: "Oh really? Well, if you have time after the meeting, the old town is lovely." }], q: "Qu'apprend-on sur David ?", o: ["C'est la première fois qu'il vient à Manchester.", 'Il a eu du mal à trouver les bureaux.', 'Il est venu en train.', 'Il connaît bien la vieille ville.'], a: 0, why: "**It's my first time in Manchester, actually.** (_actually_ = en fait).", ow: ['', "Il dit le contraire : le chauffeur de taxi connaissait le chemin.", "Il est venu en taxi.", "C'est sa première visite ; Emma lui recommande la vieille ville."] },
      { t: 'gap', sk: 'V', q: "Anyway, I'd better ___ you go. It was nice talking to you.", a: ['let'], why: "**I'd better let you go** : formule polie pour terminer une conversation." },
      { t: 'sort', sk: 'V', q: 'Sujet sûr pour un premier échange, ou à éviter ?', cats: ['Sujet sûr', 'À éviter'], items: [['How was your flight?', 0], ['How much do you earn?', 1], ['Have you been to Lyon before?', 0], ['Who did you vote for?', 1], ['Did you have a good weekend?', 0], ['How old are you?', 1], ['Have you tried the local food?', 0], ['Are you married?', 1]], why: "Le voyage, la ville, le week-end sont neutres ; argent, politique, âge et vie privée sont tabous avec quelqu'un qu'on connaît peu." },
      { t: 'fix', sk: 'G', s: 'What are you doing in life?', a: ['What do you do?', 'What do you do for a living?', 'What do you do for work?', 'What line of work are you in?'], why: "« Que faites-vous dans la vie ? » = **What do you do (for a living)?** _What are you doing?_ = que fais-tu en ce moment ?" },
      { t: 'find', sk: 'R', text: "It was lovely to catch up with Jane at the conference; we hadn't seen each other since the Berlin trade fair.", q: 'Touche le mot qui, avec « catch », signifie « prendre des nouvelles ».', w: 'up', why: "**Catch up (with someone)** = prendre des nouvelles, rattraper le temps perdu." },
      { t: 'shadow', sk: 'L', say: "Lovely weather today, isn't it?", tip: "Intonation **descendante** sur _isn't it_ : tu n'attends pas une vraie réponse, juste un accord. « isn't it » se lie : « iz-nit »." },
      { t: 'shadow', sk: 'L', say: 'Oh really? What was that like?', tip: "Monte sur **REAlly?** pour montrer ton intérêt. « What was that » se réduit : « wot-wəz-that ». Accent sur **LIKE**." },
      { t: 'trans', sk: 'W', fr: "C'est votre première fois à Paris ?", a: ['Is this your first time in Paris?', 'Is it your first time in Paris?', 'Is this your first visit to Paris?', 'Is it your first visit to Paris?', 'Is this the first time you have been to Paris?', "Is this the first time you've been to Paris?"], keys: ['first', 'Paris'], why: "**Is this your first time in…?** ; attention : _the first time you **have been**_ (present perfect), pas _you are_." },
      { t: 'rewrite', sk: 'W', task: "Réponds de façon plus engageante : reprends « Yes, thanks », ajoute un détail et renvoie la question avec « How about you? ».", src: 'A: Did you have a good weekend? B: Yes.', a: ['Yes, thanks, I went to the beach with my family. How about you?', 'Yes, thanks, I went hiking. How about you?', 'Yes, thanks, I visited my parents. How about you?', 'Yes, thanks, it was very relaxing. How about you?', 'Yes, thanks, I went to a concert. How about you?', 'Yes, thanks, I saw some friends. How about you?'], keys: ['Yes, thanks', 'How about you?'], why: "Réponse + détail + question en retour : c'est ce qui fait vivre le small talk." },
      { t: 'write', sk: 'W', prompt: "Écris un court dialogue (60–100 mots) entre toi et un client que tu accueilles à l'accueil : trajet, première visite, un conseil sur la ville, puis transition vers la réunion.", min: 60, max: 105, must: ['Did you find us all right', 'first time', 'shall we get started'], model: "A: Hello, you must be Mr Grant. Nice to meet you. Did you find us all right?\nB: Yes, thanks. The train was on time, and your office is very close to the station.\nA: Great. Is this your first time in Bordeaux?\nB: Yes, it is. I've heard it's beautiful.\nA: It is! If you have time this evening, walk along the river; the view is lovely.\nB: Thanks, I will.\nA: Right, would you like a coffee? Then shall we get started?" },
    ],
  },
  {
    id: 'pro-figures', cat: 'pro', lvl: 'B2', sk: 'V', title: 'Chiffres et graphiques', sub: 'Dire les nombres et les dates, décrire une tendance',
    body: `
Pour décrire un graphique, il faut trois choses : **lire les chiffres correctement**, choisir le **bon verbe de tendance** et préciser **l'ampleur** avec un adverbe.
## Lire les chiffres
|Écrit|Se dit|
|2,500|two thousand five hundred (virgule = séparateur des milliers)|
|3.75|three point seven five (le point = virgule décimale)|
|15%|fifteen per cent (US percent)|
|€2.4m|two point four million euros|
|1/4 · 3/4|a quarter · three quarters|
|Q3|the third quarter (trimestre)|
! **Million** sans -s après un nombre : _three million people_ (mais _millions of people_).
## Les dates
> 3 March 2026 se dit « the third of March » (UK) / March 3 « March third » (US).
> In the 1990s = in the nineties. / From 2020 to 2025. / Between May and June.
## Verbes de tendance
|Hausse|Baisse|Stabilité / autre|
|rise, increase, go up|fall, decrease, go down|remain stable, stay the same|
|grow, climb|drop, decline|level off, stabilise (stabilize US)|
|soar, rocket (très fort)|plunge, plummet (très fort)|fluctuate (varier)|
|peak at (atteindre un pic)|bottom out (toucher le fond)|recover (se redresser)|
## Ampleur et vitesse
> Sales rose **sharply** / **dramatically** / **significantly**. (fortement)
> Prices increased **slightly** / **gradually** / **steadily**. (légèrement, progressivement, régulièrement)
> Verbe + adverbe : _rise sharply_ ; adjectif + nom : _a sharp rise_.
## Les prépositions qui changent tout
> Sales rose **by** 10%. (de 10 % : la différence)
> Sales rose **to** €5m. (pour atteindre 5 M€)
> Sales rose **from** €4m **to** €5m.
> There was a rise **of** 10% **in** sales. (avec le nom)
## Les pièges des francophones
! **Rise** (intransitif : _prices rise_) vs **raise** (transitif : _we raised prices_). Rise / rose / risen.
! « Une baisse de 5 % » = **a 5% drop / a drop of 5%** ; devant le nom, le nombre reste invariable (_a five-per-cent drop_).
! « Milliard » = **billion** ; _a milliard_ n'existe pas.
! « Le chiffre d'affaires » = **turnover** (UK) / **revenue** ; _figure_ = un chiffre.
`,
    ex: [
      { t: 'mcq', sk: 'G', q: 'Our sales ___ by 12% last year.', o: ['rose', 'raised', 'arose', 'rised'], a: 0, why: "**Rise** est intransitif (rien après) : _sales rose_. Prétérit : **rose**.", ow: ['', "_Raise_ est transitif : on _raises prices_ ; ici il n'y a pas de complément.", "_Arise_ = surgir (un problème), pas augmenter.", "_Rised_ n'existe pas : rise / rose / risen."] },
      { t: 'mcq', sk: 'G', q: 'Profits increased ___ €2 million to €2.5 million.', o: ['from', 'by', 'of', 'at'], a: 0, why: "**from X to Y** : point de départ et point d'arrivée.", ow: ['', "_by_ introduit l'écart (by €0.5 million), pas le point de départ.", "_of_ suit un nom (an increase of), pas un verbe.", "_at_ s'emploie pour un niveau stable (remain at), pas un point de départ."] },
      { t: 'listen', sk: 'L', say: "In the third quarter, revenue climbed steadily to four point two million euros, before levelling off in October.", q: 'Que dit le commentaire ?', o: ["Le chiffre a augmenté régulièrement jusqu'à 4,2 M€, puis s'est stabilisé.", 'Le chiffre a chuté à 4,2 M€ en octobre.', 'Le chiffre a augmenté de 4,2 M€.', 'Le chiffre a atteint 42 M€ au troisième trimestre.'], a: 0, why: "**climbed steadily to** (augmenter régulièrement jusqu'à) + **levelling off** (se stabiliser).", ow: ['', "_climbed_ indique une hausse, pas une chute.", "_to_ donne le niveau atteint ; une hausse _de_ 4,2 M€ serait _by_.", "« four point two » = 4,2, pas 42."] },
      { t: 'gap', sk: 'G', q: 'There was a sharp ___ in unemployment in 2009 (une forte hausse).', a: ['rise', 'increase'], why: "Après l'adjectif _sharp_, un nom : **a sharp rise / increase**." },
      { t: 'cloze', sk: 'R', q: 'Complète la description du graphique.', text: "The graph shows our online sales {1} January to June. Sales rose {2} in the first two months, {3} 40,000 units in February. They then {4} off and remained {5} until April. In May, however, they dropped {6} 15% because of a supply problem.", gaps: [
        { o: ['from', 'since', 'between', 'of'], a: 0, why: "**from January to June** : période avec début et fin." },
        { o: ['sharply', 'sharp', 'sharpness', 'sharper of'], a: 0, why: "Un adverbe modifie le verbe _rose_ : **rose sharply**." },
        { o: ['reaching', 'reached to', 'arriving', 'getting'], a: 0, why: "**reaching** = pour atteindre (reach + nombre, sans préposition)." },
        { a: ['levelled', 'leveled'], why: "**level off** = se stabiliser (UK _levelled_, US _leveled_)." },
        { o: ['stable', 'stably', 'stability', 'still stable'], a: 0, why: "**remain + adjectif** : _remained stable_ (verbe d'état)." },
        { o: ['by', 'of', 'to', 'at'], a: 0, why: "**drop by 15%** : _by_ introduit l'écart." },
      ] },
      { t: 'sort', sk: 'V', q: 'Classe ces verbes selon la tendance.', cats: ['Hausse', 'Baisse', 'Stabilité'], items: [['soar', 0], ['plummet', 1], ['level off', 2], ['climb', 0], ['decline', 1], ['remain steady', 2], ['rocket', 0], ['drop', 1], ['stabilise', 2]], why: "_soar, rocket, climb_ = monter ; _plummet, drop, decline_ = baisser ; _level off, stabilise, remain steady_ = se stabiliser." },
      { t: 'fix', sk: 'G', s: 'The company raised its turnover of 8% last year.', a: ['The company increased its turnover by 8% last year.', 'The company raised its turnover by 8% last year.', "The company's turnover rose by 8% last year.", "The company's turnover increased by 8% last year.", "The company's turnover went up by 8% last year."], why: "Après un verbe, l'écart se marque avec **by** : _increased by 8%_." },
      { t: 'fix', sk: 'V', s: 'The project cost three millions euros.', a: ['The project cost three million euros.', 'The project cost 3 million euros.', 'The project cost €3 million.', 'The project cost €3m.'], why: "Après un nombre, **million** reste invariable : _three million euros_." },
      { t: 'find', sk: 'R', text: "After peaking in March, share prices plummeted in April and only began to recover in the autumn.", q: 'Touche le mot qui signifie « chuter brutalement ».', w: 'plummeted', why: "**To plummet** = s'effondrer, chuter brutalement. _peak_ = atteindre un pic, _recover_ = se redresser." },
      { t: 'wordform', sk: 'V', q: 'Prices have risen ___ over the past five years.', root: 'STEADY', a: ['steadily'], why: "Pour qualifier le verbe _have risen_, il faut l'adverbe : steady → **steadily**." },
      { t: 'trans', sk: 'W', fr: 'Les ventes ont baissé de 5 % au deuxième trimestre.', a: ['Sales fell by 5% in the second quarter.', 'Sales dropped by 5% in the second quarter.', 'Sales decreased by 5% in the second quarter.', 'Sales went down by 5% in the second quarter.', 'Sales fell by 5% in Q2.', 'Sales dropped by 5% in Q2.', 'Sales fell 5% in the second quarter.', 'Sales dropped 5% in the second quarter.', 'Sales declined by 5% in the second quarter.', 'Sales fell by 5 per cent in the second quarter.', 'Sales fell by 5 percent in the second quarter.'], keys: ['Sales', '5'], why: "Verbe de baisse au prétérit + **by 5%** + **in the second quarter** (trimestre = _quarter_)." },
      { t: 'write', sk: 'W', prompt: "Décris ce graphique (70–110 mots) : nombre d'abonnés d'une appli — janvier 10 000 ; mars 18 000 ; mai 18 500 ; juillet 14 000 ; septembre 22 000. Utilise au moins trois verbes de tendance différents et des adverbes.", min: 70, max: 115, must: ['rose', 'levelled off', 'by', 'reaching'], model: "The graph shows the number of subscribers to our app between January and September. In the first quarter, the figure rose sharply from 10,000 to 18,000. It then levelled off and remained stable at around 18,500 until May. Over the summer, however, subscriptions fell by about 24%, dropping to 14,000 in July. Finally, they recovered strongly in August and September, reaching a peak of 22,000. Overall, the number of subscribers more than doubled over the period." },
    ],
  },
  {
    id: 'pro-complaints', cat: 'pro', lvl: 'B2', sk: 'W', title: 'Réclamations et excuses', sub: 'Se plaindre fermement, répondre avec tact',
    body: `
Une bonne réclamation est **ferme mais polie** : on expose les faits, on dit ce qu'on attend, et on fixe un délai. Une bonne réponse **reconnaît, s'excuse, explique, répare**.
## Écrire une réclamation
> I am writing to complain about the service I received on 4 May.
> I ordered a laptop on 2 April (order no. 4471), but it has still not arrived.
> I was extremely disappointed to find that the screen was damaged.
> I would therefore like a full refund / a replacement / a partial refund.
> I would appreciate it if you could deal with this matter by the end of the week.
> Otherwise, I will have no choice but to cancel my order.
## Répondre à une réclamation
|Étape|Exemple|
|Remercier|Thank you for bringing this to our attention.|
|S'excuser|Please accept our apologies for the inconvenience. / I'm very sorry that…|
|Expliquer (sans se justifier)|The delay was caused by a problem with our supplier.|
|Réparer|We will send you a replacement free of charge.|
|Rassurer|We have taken steps to ensure this does not happen again.|
## Les degrés d'excuse
|Registre|Formule|
|Très formel|We sincerely apologise for any inconvenience caused.|
|Formel|Please accept our apologies for the delay.|
|Neutre|I'm very sorry about the mix-up.|
|Informel|Sorry about that! / My bad. (très familier)|
## Le vocabulaire clé
> a refund (un remboursement) · a replacement (un remplacement) · faulty / defective (défectueux)
> a delay (un retard) · compensation (un dédommagement) · a voucher (un bon d'achat)
## Les pièges des francophones
! « S'excuser **pour** » = **apologise for** (UK) / apologize (US), et « s'excuser **auprès de** quelqu'un » = **apologise to someone**.
! « Une réclamation » = **a complaint** ; _a reclamation_ veut dire tout autre chose (récupération de terres).
! « Rembourser » = **refund** (verbe et nom) ; _reimburse_ s'emploie pour des frais avancés.
! **Inconvenience** = désagrément, gêne (pas « inconvénient » au sens de défaut = _drawback_).
! « Je suis déçu de… » = **I was disappointed with / by** (pas _deceived_ = trompé).
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Tu veux que le magasin te rende ton argent. Que demandes-tu ?', o: ['a refund', 'a reimbursement of the shop', 'a reclamation', 'a payback'], a: 0, why: "**A refund** = un remboursement après un achat.", ow: ['', "_Reimbursement_ concerne plutôt des frais avancés (notes de frais) ; « of the shop » n'a pas de sens.", "Faux ami : _reclamation_ = remise en état (de terres), pas réclamation.", "_Payback_ = retour sur investissement ou vengeance."] },
      { t: 'mcq', sk: 'G', q: 'We apologise ___ the delay in delivering your order.', o: ['for', 'of', 'about to', 'to'], a: 0, why: "**Apologise for something** ; _to_ s'emploie pour la personne (apologise **to** a customer).", ow: ['', "Calque : on ne dit pas _apologise of_.", "_about to_ = sur le point de : sans rapport.", "_to_ introduit la personne, pas la raison."] },
      { t: 'gap', sk: 'V', q: 'Please accept our apologies for any ___ this may have caused.', a: ['inconvenience'], why: "**inconvenience** = gêne, désagrément : formule figée des excuses écrites." },
      { t: 'cloze', sk: 'W', q: 'Complète la réponse du service client.', text: "Dear Mr Owen,\nThank you for {1} this to our attention. I am very sorry to hear that the coffee machine you received was {2}.\nThe problem was {3} by a fault in one of our batches. We will send you a {4} free of charge, and we will also refund the delivery costs.\nPlease {5} our apologies for the inconvenience.\nYours sincerely,", gaps: [
        { o: ['bringing', 'bring', 'taking', 'putting'], a: 0, why: "**Thank you for bringing this to our attention** : formule figée (for + -ing)." },
        { o: ['faulty', 'false', 'wrong made', 'defected'], a: 0, why: "**faulty** = défectueux. _false_ = faux (inexact)." },
        { o: ['caused', 'created by', 'made', 'due'], a: 0, why: "**was caused by** = a été causé par." },
        { a: ['replacement', 'new machine', 'new one'], why: "**a replacement** = un produit de remplacement." },
        { o: ['accept', 'receive', 'take', 'excuse'], a: 0, why: "**Please accept our apologies** : formule d'excuse formelle." },
      ] },
      { t: 'sort', sk: 'V', q: "Ces phrases viennent du client mécontent ou de l'entreprise qui répond ?", cats: ['Client', 'Entreprise'], items: [['I am writing to complain about…', 0], ['Thank you for bringing this to our attention.', 1], ['I would like a full refund.', 0], ["We have taken steps to ensure this doesn't happen again.", 1], ['Otherwise, I will have no choice but to cancel.', 0], ['Please accept our apologies.', 1], ['I was extremely disappointed with…', 0], ['We will send you a replacement free of charge.', 1]], why: "Le client expose le problème et exige ; l'entreprise remercie, s'excuse, répare et rassure." },
      { t: 'fix', sk: 'V', s: 'I was very deceived by the quality of your product.', a: ['I was very disappointed by the quality of your product.', 'I was very disappointed with the quality of your product.', 'I was extremely disappointed with the quality of your product.', 'I was extremely disappointed by the quality of your product.'], why: "« Déçu » = **disappointed** ; _deceived_ = trompé, dupé (faux ami)." },
      { t: 'fix', sk: 'G', s: 'We apologise to the delay and we excuse us for the inconvenience.', a: ['We apologise for the delay and for the inconvenience.', 'We apologize for the delay and for the inconvenience.', 'We apologise for the delay and the inconvenience.', 'We apologize for the delay and the inconvenience.', 'We apologise for the delay and any inconvenience caused.', 'We apologize for the delay and any inconvenience caused.'], why: "**apologise for something** ; _we excuse us_ n'existe pas en anglais." },
      { t: 'find', sk: 'R', text: 'As a goodwill gesture, we are pleased to offer you a voucher for twenty pounds, which you can use on your next purchase.', q: "Touche le mot qui signifie « bon d'achat ».", w: 'voucher', why: "**A voucher** = un bon d'achat. _A goodwill gesture_ = un geste commercial." },
      { t: 'wordform', sk: 'V', q: 'We will pay you ___ for the damage to your car.', root: 'COMPENSATE', a: ['compensation'], why: "Après _pay you_, un nom : compensate → **compensation** (dédommagement)." },
      { t: 'trans', sk: 'W', fr: 'Je vous écris pour me plaindre du retard de ma commande.', a: ['I am writing to complain about the delay in my order.', "I'm writing to complain about the delay in my order.", 'I am writing to complain about the delay with my order.', "I'm writing to complain about the delay with my order.", 'I am writing to complain about the late delivery of my order.', "I'm writing to complain about the late delivery of my order.", 'I am writing to complain about the delay to my order.', "I'm writing to complain about the delay to my order."], keys: ['writing to complain about'], why: "**complain about something** ; « le retard de » = _the delay in / with / to_." },
      { t: 'rewrite', sk: 'W', task: 'Rends cette réclamation ferme mais polie en commençant par « I would appreciate it if ».', src: 'Fix this problem now!', a: ['I would appreciate it if you could fix this problem as soon as possible.', "I'd appreciate it if you could fix this problem as soon as possible.", 'I would appreciate it if you could solve this problem as soon as possible.', 'I would appreciate it if you could deal with this problem as soon as possible.', 'I would appreciate it if you could fix this problem quickly.', 'I would appreciate it if you could resolve this problem as soon as possible.'], keys: ['appreciate it if you could'], why: "**I would appreciate it if you could…** : ferme et poli. N'oublie pas le **it**." },
      { t: 'write', sk: 'W', prompt: "Écris une réclamation (80–120 mots) : tu as commandé une chaise de bureau (commande n° 7781) le 2 mai ; elle est arrivée avec un pied cassé. Tu demandes un remplacement sous 7 jours, sinon un remboursement.", min: 80, max: 125, must: ['I am writing to complain', 'order', 'replacement', 'refund', 'I would appreciate it if'], model: "Dear Sir or Madam,\nI am writing to complain about an office chair I ordered from your website on 2 May (order no. 7781).\nThe chair was delivered on 9 May, but when I opened the box, I found that one of the legs was broken. As a result, the chair cannot be used safely. I have attached two photos of the damage.\nI would appreciate it if you could send me a replacement within seven days. If this is not possible, I would like a full refund, including the delivery costs.\nI look forward to your prompt reply.\nYours faithfully,\nMarc Lefebvre" },
    ],
  },
  {
    id: 'pro-feedback', cat: 'pro', lvl: 'C2', sk: 'V', title: 'Donner un feedback avec diplomatie', sub: 'Softeners, méthode sandwich et understatement à la britannique',
    body: `
En anglais (surtout britannique), une critique directe paraît vite brutale. On **adoucit** (softeners), on parle du travail et non de la personne, et on propose une piste d'amélioration.
## Les softeners (atténuateurs)
|Direct (à éviter)|Diplomatique|
|Your report is bad.|The report could be a little clearer in places.|
|This is wrong.|I'm not sure this is quite right.|
|You're always late.|I've noticed you've been late a few times recently.|
|You must change this.|It might be worth changing this.|
|I don't like it.|I'm not entirely convinced by it.|
> Outils : **a bit, slightly, a little, quite, perhaps, might, could, I wonder if…, not entirely, not quite**.
> Phrases interro-négatives : _Wouldn't it be better to…?_ / _Couldn't we…?_
## La méthode sandwich (positif → amélioration → positif)
> Your presentation was really well organised. (positif précis)
> **One thing you might want to work on** is the timing: the last part felt a bit rushed. (amélioration)
> Overall, though, it was a strong first attempt. (encouragement)
! Limite de la méthode : si le « pain » est trop épais, le message passe inaperçu. Sois clair sur le point à améliorer.
## Feedback constructif : la structure SBI
|Étape|Exemple|
|Situation|In yesterday's client meeting,…|
|Behaviour|you interrupted the client several times,…|
|Impact|which seemed to make him a little defensive.|
> Then: _How do you think we could handle that next time?_ (on invite l'autre à proposer)
## Recevoir un feedback
> Thanks, that's really helpful. / Fair point, I'll work on that.
> Could you give me an example? / What would you suggest?
## L'understatement : décoder le britannique
|On dit…|On veut souvent dire…|
|That's an interesting idea.|Je ne suis pas d'accord.|
|With the greatest respect,…|Vous avez tort.|
|Quite good.|Moyen (UK) / plutôt bien.|
|I'll bear it in mind.|Je ne vais probablement rien faire.|
|Not bad at all.|Très bien.|
## Les pièges des francophones
! « Faire un retour » = **give feedback** ; **feedback** est indénombrable : _some feedback, a piece of feedback_, jamais _a feedback_ ni _feedbacks_.
! « Remarque » = **comment** ; _remark_ est plus rare et peut sembler négatif.
! « Tu dois » sonne comme un ordre : préfère **you might want to / it could be worth + -ing**.
! **Constructive criticism** = critique constructive ; _critic_ = un critique (la personne).
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Quelle formulation est la plus diplomatique pour signaler un rapport trop long ?', o: ['The report might be a little long for the board.', 'Your report is far too long.', 'Nobody will read this report.', 'You must cut your report.'], a: 0, why: "**might** + **a little** : deux atténuateurs qui rendent la remarque acceptable.", ow: ['', "_far too long_ est direct et vise la personne (_your_).", "Exagéré et blessant.", "_must_ sonne comme un ordre."] },
      { t: 'mcq', sk: 'V', q: "Ton manager britannique dit : « That's an interesting idea… » d'un ton hésitant. Que pense-t-il probablement ?", o: ["Il n'est pas convaincu.", "Il trouve l'idée brillante.", "Il veut l'appliquer tout de suite.", "Il n'a pas compris."], a: 0, why: "L'**understatement** britannique : _interesting_ avec hésitation signale souvent un désaccord poli.", ow: ['', "Pour un vrai enthousiasme, il dirait _That's a great idea!_", "Rien n'indique qu'il veut agir.", "Il a compris, il formule simplement un désaccord poli."] },
      { t: 'gap', sk: 'G', q: 'Thanks for the ___ on my presentation; it was really useful.', a: ['feedback', 'comments'], why: "**feedback** est indénombrable : pas d'article _a_ ni de pluriel." },
      { t: 'cloze', sk: 'W', q: 'Complète ce feedback « sandwich ».', text: "Hi Leo,\nThanks for the draft. The structure is really {1}, and the charts are very clear.\nOne thing you {2} want to look at is the conclusion: it feels a {3} rushed. It {4} be worth adding a short summary of the risks.\n{5}, though, it's a strong piece of work. Let me know if you'd like to discuss it.", gaps: [
        { o: ['effective', 'efficient', 'performant', 'effectful'], a: 0, why: "Une structure qui fonctionne bien = **effective**. _Performant_ n'existe pas en anglais ; _efficient_ = qui ne gaspille rien." },
        { o: ['might', 'must', 'should absolutely', 'have to'], a: 0, why: "**You might want to…** : suggestion douce." },
        { a: ['bit', 'little', 'touch'], why: "**a bit / a little rushed** = un peu précipité : atténuateur." },
        { o: ['could', 'must', 'will', 'shall'], a: 0, why: "**It could be worth + -ing** = ça vaudrait peut-être la peine de…" },
        { o: ['Overall', 'At all', 'Eventually', 'In total'], a: 0, why: "**Overall** = dans l'ensemble : on termine sur une note positive." },
      ] },
      { t: 'sort', sk: 'V', q: 'Phrase diplomatique ou trop directe ?', cats: ['Diplomatique', 'Trop directe'], items: [["I'm not entirely convinced by this.", 0], ['This is wrong.', 1], ['It might be worth checking the figures.', 0], ['You made a lot of mistakes.', 1], ["Wouldn't it be better to wait?", 0], ['That idea is useless.', 1], ['Perhaps we could look at it again.', 0], ['You need to redo it.', 1]], why: "Les atténuateurs (_not entirely, might, perhaps_) et les questions négatives adoucissent ; les jugements absolus heurtent." },
      { t: 'fix', sk: 'G', s: 'Thank you for your feedbacks, they were very helpful.', a: ['Thank you for your feedback, it was very helpful.', 'Thank you for your feedback; it was very helpful.', 'Thank you for your feedback. It was very helpful.', 'Thank you for your comments, they were very helpful.', 'Thank you for your comments; they were very helpful.'], why: "**Feedback** est indénombrable : pas de -s, et le pronom est _it_ (ou passer à _comments_, dénombrable)." },
      { t: 'find', sk: 'R', text: "With the greatest respect, I'm not sure the timeline is entirely realistic, and I wonder if we should revisit it.", q: "Touche le mot qui, avec « not », adoucit le jugement (« pas tout à fait »).", w: 'entirely', why: "**not entirely** = pas tout à fait : atténuateur typique." },
      { t: 'wordform', sk: 'V', q: 'She always gives very ___ criticism, so people listen to her.', root: 'CONSTRUCT', a: ['constructive'], why: "Devant le nom _criticism_, un adjectif : construct → **constructive**." },
      { t: 'shadow', sk: 'L', say: "One thing you might want to work on is the timing.", tip: "Ton doux et descendant. Accent sur **ONE thing**, **WORK on**, **TIming** ; « want to » se réduit en « wanna » à l'oral." },
      { t: 'rewrite', sk: 'W', task: 'Rends cette critique diplomatique en commençant par « It might be worth ».', src: 'Your slides have too much text. Remove some.', a: ['It might be worth removing some of the text from your slides.', 'It might be worth cutting some of the text on your slides.', 'It might be worth reducing the amount of text on your slides.', 'It might be worth removing some text from the slides.', 'It might be worth cutting down the text on your slides.', 'It might be worth putting less text on your slides.'], keys: ['It might be worth', 'text'], why: "**It might be worth + -ing** transforme un ordre en suggestion." },
      { t: 'trans', sk: 'W', fr: "Tu pourrais peut-être raccourcir l'introduction.", a: ['You might want to shorten the introduction.', 'Perhaps you could shorten the introduction.', 'Maybe you could shorten the introduction.', 'You could perhaps shorten the introduction.', 'You might like to shorten the introduction.', 'You may want to shorten the introduction.', 'Perhaps you could make the introduction shorter.', 'Maybe you could make the introduction shorter.'], keys: ['introduction'], why: "**You might want to…** ou **Perhaps you could…** : la suggestion polie, à la place d'un « you must »." },
      { t: 'write', sk: 'W', prompt: "Écris un feedback écrit (70–110 mots) à une collègue, Nadia, sur sa première présentation client : utilise la méthode sandwich, au moins trois softeners et propose d'en discuter.", min: 70, max: 115, must: ['really', 'might want to', 'a bit', 'Overall'], model: "Hi Nadia,\nWell done on your first client presentation. Your slides were really clear, and you answered the technical questions with a lot of confidence.\nOne thing you might want to work on is the timing: the introduction was a bit long, so the last section felt slightly rushed. It could be worth practising with a timer next time, or cutting one or two slides.\nOverall, though, it was a very solid start, and the client clearly appreciated it. Shall we have a quick chat on Thursday to plan the next one?\nBest,\nSam" },
    ],
  },
  {
    id: 'pro-reports', cat: 'pro', lvl: 'C1', sk: 'W', title: 'Rapports, résumés et minutes', sub: 'Écrire clair, impersonnel et structuré',
    body: `
Un rapport en anglais est **structuré, factuel et concis**. On écrit pour un lecteur pressé : le plus important d'abord (**executive summary**), des titres clairs, des phrases courtes.
## La structure d'un rapport
|Partie|Rôle|Phrase type|
|Executive summary|l'essentiel en 5 lignes|This report examines… and recommends…|
|Introduction|but et méthode|The aim of this report is to… / Data was collected from…|
|Findings|les résultats|The survey revealed that… / It was found that…|
|Conclusions|ce que ça signifie|It is clear that… / The evidence suggests that…|
|Recommendations|ce qu'il faut faire|It is recommended that… / We would advise…|
## Le style impersonnel
> **The passive** : _A survey was carried out_ (plutôt que _We did a survey_).
> **It + passif** : _It was found that… / It is recommended that the team (should) be expanded._
> **Hedging** (prudence) : _The results suggest that… / This appears to be… / It is likely that…_
## Résumer (summary)
> The article argues that… / According to the author,… / The main point is that…
> Reformule avec tes mots ; pas de détails ni d'exemples ; pas d'opinion personnelle.
## Rédiger des minutes (compte rendu de réunion)
|Élément|Exemple|
|Présents / excusés|Present: AB, CD. Apologies: EF.|
|Point|Item 2: Budget for Q3.|
|Discussion|JD reported that costs had risen by 4%.|
|Décision|It was agreed that the launch would be postponed.|
|Action|Action: SM to contact suppliers by 15 June.|
! Dans les minutes, le **discours indirect** fait reculer les temps : _"Costs have risen"_ → _JD reported that costs **had risen**_.
## Connecteurs utiles
> In addition, / Furthermore, (de plus) · However, / Nevertheless, (cependant)
> As a result, / Consequently, (par conséquent) · Overall, / In summary, (globalement)
## Les pièges des francophones
! « Les données » = **data** (indénombrable en anglais courant : _data **is**_ ; _data are_ en style scientifique).
! « Il ressort que » = **It appears that / It emerged that**.
! **Actual** = réel ; « actuel » = **current**.
! « Recommander de faire » = **recommend doing** ou **recommend that sb (should) do** ; jamais _recommend to do_.
`,
    ex: [
      { t: 'mcq', sk: 'G', q: 'We strongly recommend ___ the project until September.', o: ['postponing', 'to postpone', 'postpone', 'that postpone'], a: 0, why: "**recommend + -ing** (ou _recommend that we postpone_).", ow: ['', "Calque du français : _recommend to do_ est incorrect.", "Il manque un sujet : _recommend that we postpone_.", "Il manque le sujet après _that_."] },
      { t: 'mcq', sk: 'G', q: "Minutes : le directeur a dit « Sales have improved. » Comment l'écrire ?", o: ['The director reported that sales had improved.', 'The director reported that sales have improved yesterday.', 'The director said sales improve.', 'The director told that sales had improved.'], a: 0, why: "Discours indirect au passé : le present perfect recule au **past perfect**.", ow: ['', "_yesterday_ est incompatible avec le present perfect.", "Le présent simple change le sens (vérité générale).", "_tell_ exige un complément de personne : _told us that_."] },
      { t: 'gap', sk: 'G', q: 'A survey ___ carried out among 300 employees.', a: ['was'], why: "Passif au prétérit : **was carried out** (style impersonnel du rapport)." },
      { t: 'cloze', sk: 'W', q: 'Complète ces minutes de réunion.', text: "Present: AB, JD, SM. {1}: LT.\nItem 1: Office move\nJD reported that the new lease {2} been signed. It was {3} that the move would take place in March.\nAction: SM {4} send a timeline to all staff by 10 February.\nItem 2: {5} other business\nNone.", gaps: [
        { o: ['Apologies', 'Excuses', 'Absents', 'Sorries'], a: 0, why: "Dans les minutes, les absents excusés : **Apologies**." },
        { o: ['had', 'has', 'have', 'was'], a: 0, why: "Discours indirect : **reported that the lease had been signed** (past perfect)." },
        { o: ['agreed', 'accorded', 'decided on', 'okayed by'], a: 0, why: "**It was agreed that…** : formule standard d'une décision." },
        { a: ['to'], why: "Abréviation des minutes : **SM to send…** = SM doit envoyer." },
        { o: ['Any', 'Some', 'All', 'No'], a: 0, why: "**Any other business (AOB)** = questions diverses." },
      ] },
      { t: 'sort', sk: 'V', q: "Dans quelle partie du rapport trouve-t-on ces phrases ?", cats: ['Findings', 'Recommendations'], items: [['The survey revealed that 60% of staff…', 0], ['It is recommended that…', 1], ['It was found that…', 0], ['We would advise the board to…', 1], ['Most respondents said that…', 0], ['The company should consider…', 1], ['The data shows a clear rise in…', 0], ['A training programme should be introduced.', 1]], why: "Les _findings_ décrivent ce qu'on a trouvé ; les _recommendations_ disent ce qu'il faut faire." },
      { t: 'fix', sk: 'G', s: 'The datas show that costs are actual higher than planned.', a: ['The data shows that costs are actually higher than planned.', 'The data show that costs are actually higher than planned.', 'The figures show that costs are actually higher than planned.'], why: "**Data** n'a pas de -s ; et il faut l'adverbe **actually** (en fait), _actual_ étant un adjectif." },
      { t: 'find', sk: 'R', text: "The findings suggest that remote work may have a positive effect on productivity, although further research is needed.", q: "Touche le verbe qui exprime la prudence (« laissent penser que »).", w: 'suggest', why: "**suggest** (et _may_) : le _hedging_ évite d'affirmer trop fort." },
      { t: 'wordform', sk: 'V', q: 'The main ___ of the report is that staff need more training.', root: 'CONCLUDE', a: ['conclusion'], why: "Après _The main_, un nom : conclude → **conclusion**." },
      { t: 'rewrite', sk: 'W', task: 'Réécris au passif, style rapport, en commençant par « It was decided ».', src: 'We decided to close the Lyon office.', a: ['It was decided to close the Lyon office.', 'It was decided that the Lyon office would be closed.', 'It was decided that the Lyon office should be closed.', 'It was decided that the Lyon office would close.'], keys: ['It was decided', 'Lyon office'], why: "**It was decided to / that…** : tournure impersonnelle typique des rapports et des minutes." },
      { t: 'trans', sk: 'W', fr: "L'objectif de ce rapport est d'analyser les ventes de 2025.", a: ['The aim of this report is to analyse 2025 sales.', 'The aim of this report is to analyse the 2025 sales.', 'The aim of this report is to analyze 2025 sales.', 'The aim of this report is to analyze the 2025 sales.', 'The aim of this report is to analyse sales in 2025.', 'The purpose of this report is to analyse 2025 sales.', 'The purpose of this report is to analyse the 2025 sales.', 'The purpose of this report is to analyze the 2025 sales.', 'The aim of this report is to analyse sales for 2025.', 'The purpose of this report is to analyse sales in 2025.'], keys: ['of this report is to'], why: "**The aim / purpose of this report is to…** ; _analyse_ (UK) / _analyze_ (US)." },
      { t: 'retell', sk: 'L', say: "The survey of four hundred customers found that most of them were happy with the product, but many complained about slow delivery. The report recommends working with a second delivery company before the Christmas period.", keys: [['survey', 'customers'], ['happy', 'satisfied', 'pleased'], ['delivery', 'deliveries'], ['second', 'another', 'new'], ['Christmas']], model: 'A survey showed that customers like the product but find delivery too slow, so the report recommends using a second delivery company before Christmas.', why: "Un bon résumé de rapport : résultat principal, problème, recommandation." },
      { t: 'write', sk: 'W', prompt: "Écris l'executive summary (70–110 mots) d'un rapport sur le télétravail : enquête auprès de 250 salariés ; 78 % satisfaits ; problème de communication entre équipes ; recommande deux jours de présence fixe par semaine.", min: 70, max: 115, must: ['This report', 'It was found that', 'However', 'It is recommended that'], model: "This report examines the impact of remote working on our staff since January. A survey was carried out among 250 employees in all departments. It was found that 78% of respondents were satisfied with the current arrangement and that most felt more productive at home. However, many employees reported difficulties in communicating with other teams, which has slowed down several projects. It is recommended that all teams should be in the office on two fixed days per week, so that meetings and collaborative work can be scheduled more easily." },
    ],
  },
  {
    id: 'pro-customer', cat: 'pro', lvl: 'C1', sk: 'L', title: 'Service client et situations délicates', sub: 'Désamorcer, reformuler, dire non sans perdre le client',
    body: `
Face à un client mécontent, la langue sert à **désamorcer** : on écoute, on montre de l'empathie, on reformule, puis on propose une solution concrète. On ne contredit jamais frontalement.
## Les étapes (méthode LEARN)
|Étape|Phrases utiles|
|Listen (écouter)|I see. / Go on. / I understand.|
|Empathise|I can see why you're frustrated. / That must be very annoying.|
|Apologise|I'm really sorry about this. / I do apologise for the trouble.|
|Resolve|What I can do is… / Let me see what I can do.|
|Notify (confirmer)|I'll email you a confirmation within the hour.|
## Reformuler pour vérifier
> So, if I understand correctly, your parcel arrived damaged and you'd like a replacement?
> Just to make sure I've got this right: you were charged twice?
## Dire non sans dire « no »
|Brutal|Professionnel|
|That's impossible.|I'm afraid that isn't something we're able to do.|
|It's not my job.|Let me put you in touch with the right person.|
|You're wrong.|I can see where the confusion might have come from.|
|Calm down!|I understand this is frustrating. Let's see how we can sort it out.|
|There's nothing I can do.|What I can do is offer you…|
! Mettre l'accent sur ce qu'on **peut** faire : _What I can do is…_ (phrase clivée très efficace).
## Gérer l'agressivité
> I want to help you, but I need you to stop shouting, please.
> I'm going to have to end this call if the language continues.
## Gagner du temps
> Could you bear with me for a moment while I check?
> I'll look into it and get back to you by the end of the day.
## Les pièges des francophones
! **I do apologise** : le _do_ d'insistance renforce l'excuse (registre soigné).
! « Je comprends votre frustration » = **I understand your frustration** ; évite _I understand you_ seul, qui sonne vide.
! « Le client est roi » = **the customer is always right**.
! **Eventually** ≠ « éventuellement » : _We'll eventually refund you_ signifie « on finira par vous rembourser » (pas rassurant !).
`,
    ex: [
      { t: 'mcq', sk: 'V', q: "Un client exige un remboursement que ta politique interdit. Quelle réponse est la plus professionnelle ?", o: ["I'm afraid that isn't something we're able to do, but what I can do is offer you a voucher.", "That's impossible, sorry.", 'No, read the conditions.', "It's not my problem, it's the policy."], a: 0, why: "On refuse avec **I'm afraid…** puis on recentre sur **What I can do is…**.", ow: ['', "Trop sec : aucune alternative proposée.", "Agressif et condescendant.", "Rejette la faute et ferme la discussion."] },
      { t: 'mcq', sk: 'V', q: 'Que veut dire « Could you bear with me for a moment? »', o: ["Pouvez-vous patienter un instant ?", "Pouvez-vous m'accompagner ?", 'Pouvez-vous me supporter ?', 'Pouvez-vous me rappeler ?'], a: 0, why: "**Bear with me** = patientez un instant (pendant que je vérifie).", ow: ['', "Accompagner = _come with me_.", "Contresens littéral : ici _bear with_ = patienter.", "Rappeler = _call me back_."] },
      { t: 'listen', sk: 'L', dlg: [{ who: 'A', name: 'Customer', t: "This is the third time I've called! My internet has been down since Monday and nobody has done anything." }, { who: 'B', name: 'Agent', t: "I'm really sorry about this, and I can see why you're frustrated. Let me check your line right now, and if needed, I'll book a technician for tomorrow morning." }], q: "Que fait l'agent en premier ?", o: ["Il s'excuse et montre de l'empathie.", 'Il demande au client de se calmer.', 'Il transfère l\'appel.', 'Il propose un remboursement.'], a: 0, why: "**I'm really sorry… I can see why you're frustrated** : excuse + empathie, avant la solution.", ow: ['', "Il ne dit jamais _calm down_, ce qui aggraverait la situation.", "Il garde l'appel et vérifie lui-même la ligne.", "Il propose un technicien, pas un remboursement."] },
      { t: 'gap', sk: 'V', q: 'I ___ apologise for the trouble this has caused you.', a: ['do', 'sincerely', 'really'], why: "**I do apologise** : _do_ d'insistance (ou _sincerely / really_)." },
      { t: 'cloze', sk: 'L', q: 'Complète la réponse de cet agent.', text: "Agent: So, if I {1} correctly, you were charged twice for the same order?\nCustomer: Exactly. It's ridiculous.\nAgent: I {2} see why you're annoyed. Could you {3} with me while I check your account? … Right, I can see the double payment. What I {4} do is refund the second payment today. I'll email you a {5} within the hour.", gaps: [
        { o: ['understand', 'listen', 'hear well', 'catch up'], a: 0, why: "**If I understand correctly** : formule de reformulation." },
        { o: ['can', 'must', 'should', 'would'], a: 0, why: "**I can see why…** = je comprends pourquoi : empathie." },
        { a: ['bear'], why: "**Bear with me** = patientez un instant." },
        { o: ['can', 'could have', 'will can', 'am able'], a: 0, why: "**What I can do is…** : on met en avant la solution." },
        { o: ['confirmation', 'confirm', 'confirming', 'confirmed'], a: 0, why: "Après _a_, un nom : **a confirmation**." },
      ] },
      { t: 'sort', sk: 'V', q: 'Cette phrase calme le client ou risque de l\'énerver ?', cats: ['Désamorce', 'Envenime'], items: [["I can see why you're frustrated.", 0], ['Calm down, please.', 1], ['Let me see what I can do.', 0], ["That's not my department.", 1], ["What I can do is…", 0], ["You should have read the terms.", 1], ["I'll look into it right away.", 0], ['There is nothing I can do.', 1]], why: "L'empathie et les solutions apaisent ; les ordres, les reproches et les refus secs aggravent." },
      { t: 'fix', sk: 'V', s: "Don't worry, we will eventually refund you if the product is faulty.", a: ["Don't worry, we will refund you if the product is faulty.", "Don't worry, we'll refund you if the product is faulty.", "Don't worry, we will refund you if the product turns out to be faulty.", "Don't worry, we will of course refund you if the product is faulty."], why: "_eventually_ = « on finira par » : pas rassurant ! Pour « éventuellement », on supprime le mot (le _if_ suffit)." },
      { t: 'find', sk: 'R', text: "I'm afraid I'm not authorised to change your contract, but let me put you in touch with my supervisor, who can help.", q: "Touche le mot qui signifie « responsable, superviseur ».", w: 'supervisor', why: "**supervisor** = responsable hiérarchique direct. _put you in touch with_ = vous mettre en relation avec." },
      { t: 'shadow', sk: 'L', say: "I can see why you're frustrated. Let me see what I can do.", tip: "Voix calme et un peu plus lente que d'habitude. Accent sur **SEE**, **WHY**, **FRUStrated**. Intonation descendante : elle rassure." },
      { t: 'rewrite', sk: 'W', task: 'Reformule poliment en commençant par « Let me put you in touch ».', src: "It's not my job. Call someone else.", a: ['Let me put you in touch with the right person.', 'Let me put you in touch with someone who can help.', 'Let me put you in touch with the right department.', 'Let me put you in touch with a colleague who can help you.', 'Let me put you in touch with someone who can help you.'], keys: ['Let me put you in touch with'], why: "**Let me put you in touch with…** : on oriente le client au lieu de le renvoyer." },
      { t: 'trans', sk: 'W', fr: "Je vais me renseigner et je vous recontacte avant la fin de la journée.", a: ["I'll look into it and get back to you by the end of the day.", 'I will look into it and get back to you by the end of the day.', "I'll look into it and get back to you before the end of the day.", "I'll find out and get back to you by the end of the day.", "I'll check and get back to you by the end of the day.", "I'll look into it and call you back by the end of the day.", "I'll look into it and come back to you by the end of the day."], keys: ['by the end of the day', 'you'], why: "**look into it** (se renseigner) + **get back to you** (recontacter) + **by** (au plus tard)." },
      { t: 'write', sk: 'W', prompt: "Réponds par e-mail (80–120 mots) à une cliente dont le colis n'est jamais arrivé après 3 semaines : empathie, excuse, reformulation du problème, solution (renvoi express gratuit + bon de 15 €), confirmation.", min: 80, max: 125, must: ['I can understand', 'apologise', 'What we can do', 'voucher'], model: "Dear Ms Carter,\nThank you for your message. I can understand how frustrating it must be to wait three weeks for a parcel that never arrived, and I do apologise for the trouble this has caused.\nI have checked your order (no. 5521), and it seems the parcel was lost during transport. What we can do is send you a new parcel today by express delivery, free of charge. As a goodwill gesture, I have also added a €15 voucher to your account.\nYou will receive a tracking number by email within the hour.\nKind regards,\nDaniel Moore\nCustomer Service" },
    ],
  },
  {
    id: 'pro-agile', cat: 'pro', lvl: 'B2', sk: 'V', title: 'Le vocabulaire du projet et de l\'agile', sub: 'Deadline, milestone, stakeholder, to scope, sprint…',
    body: `
Le monde du projet parle un anglais à part, souvent repris tel quel en français. Bien l'utiliser, c'est connaître le sens exact… et les verbes qui vont avec.
## Le projet classique
|Anglais|Français|Collocations|
|a deadline|une date limite|meet / miss a deadline|
|a milestone|un jalon|reach a milestone|
|a stakeholder|une partie prenante|keep stakeholders informed|
|the scope|le périmètre|scope creep (dérive du périmètre)|
|a deliverable|un livrable|hand over deliverables|
|a bottleneck|un goulot d'étranglement|remove a bottleneck|
|a workload|une charge de travail|a heavy workload|
|the budget|le budget|go over / stay within budget|
## Les verbes clés
> **to scope** a project (définir le périmètre) · **to roll out** (déployer) · **to prioritise** (prioriser)
> **to be on track** (être dans les temps) · **to fall behind (schedule)** (prendre du retard)
> **to escalate** an issue (faire remonter un problème) · **to sign off** on something (valider)
## L'agile (Scrum)
|Terme|Sens|
|a sprint|cycle court (1 à 4 semaines)|
|the backlog|liste des tâches à faire, priorisée|
|a user story|besoin décrit du point de vue de l'utilisateur|
|the stand-up (daily)|point quotidien de 15 min|
|a retrospective (retro)|bilan de fin de sprint|
|a blocker|obstacle qui empêche d'avancer|
|velocity|quantité de travail livrée par sprint|
> Au stand-up : _Yesterday I finished the login page. Today I'm working on the tests. No blockers._
> User story : _As a customer, I want to save my basket so that I can buy later._
## Les pièges des francophones
! « Respecter une deadline » = **meet a deadline** (pas _respect_). « La rater » = **miss** it.
! « Planning » = **schedule** / **timeline** (_planning_ = l'action de planifier).
! « Un processus » = **a process** (pluriel _processes_) ; _processus_ n'existe pas en anglais.
! « Valider » = **approve / sign off on / confirm**, pas _validate_ dans le sens d'« approuver » une décision.
! **Eventually**, **actually** : toujours ces faux amis dans les comptes rendus d'avancement !
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'We worked all weekend, but we still ___ the deadline.', o: ['missed', 'lost', 'failed', 'passed'], a: 0, why: "**Miss a deadline** = rater une échéance (l'inverse : _meet a deadline_).", ow: ['', "_lose a deadline_ n'est pas une collocation anglaise.", "_fail_ demande _to meet_ : _we failed to meet the deadline_.", "_pass_ ne se dit pas pour une échéance."] },
      { t: 'mcq', sk: 'V', q: "Les clients demandent sans cesse de nouvelles fonctionnalités et le projet grossit. C'est…", o: ['scope creep', 'a milestone', 'velocity', 'a sign-off'], a: 0, why: "**Scope creep** = dérive du périmètre : le projet s'élargit sans contrôle.", ow: ['', "_A milestone_ est un jalon, une étape clé.", "_Velocity_ mesure le travail livré par sprint.", "_A sign-off_ est une validation officielle."] },
      { t: 'gap', sk: 'V', q: "Don't worry, the project is on ___ : we'll deliver on time.", a: ['track', 'schedule'], why: "**on track / on schedule** = dans les temps." },
      { t: 'cloze', sk: 'R', q: 'Complète ce point de stand-up.', text: "Yesterday I finished the payment page. Today I'm working on the user {1} for the new search feature. I've got one {2}: I'm still waiting for access to the test server, so I might {3} behind. Could someone {4} this to IT? Apart from that, we're on {5} to finish the sprint on Friday.", gaps: [
        { o: ['story', 'history', 'tale', 'report'], a: 0, why: "**user story** = besoin décrit du point de vue de l'utilisateur." },
        { o: ['blocker', 'stopper', 'blocking', 'block-out'], a: 0, why: "**a blocker** = obstacle qui empêche d'avancer." },
        { a: ['fall', 'get'], why: "**fall behind (schedule)** = prendre du retard." },
        { o: ['escalate', 'climb', 'raise up', 'elevate'], a: 0, why: "**escalate an issue** = faire remonter un problème." },
        { o: ['track', 'road', 'way', 'line'], a: 0, why: "**be on track** = être dans les temps." },
      ] },
      { t: 'sort', sk: 'V', q: 'Bonne ou mauvaise nouvelle pour le chef de projet ?', cats: ['Bonne nouvelle', 'Mauvaise nouvelle'], items: [["We're on track.", 0], ["We've hit a bottleneck.", 1], ['The client signed off on the design.', 0], ['We missed the deadline.', 1], ["We've reached the first milestone.", 0], ["We're going over budget.", 1], ["We're well within budget.", 0], ["We've fallen behind schedule.", 1]], why: "_on track, signed off, reached a milestone, within budget_ = tout va bien ; _bottleneck, missed, over budget, fallen behind_ = problème." },
      { t: 'fix', sk: 'V', s: 'We must absolutely respect the deadline of Friday.', a: ['We absolutely must meet the Friday deadline.', 'We must meet the Friday deadline.', 'We must meet the deadline on Friday.', 'We absolutely must meet the deadline on Friday.', "We have to meet Friday's deadline.", "We must meet Friday's deadline."], why: "On **meets** a deadline (pas _respect_)." },
      { t: 'fix', sk: 'V', s: "Can you send me the planning of the project?", a: ['Can you send me the project schedule?', 'Can you send me the schedule for the project?', 'Can you send me the project timeline?', 'Can you send me the timeline for the project?', 'Can you send me the project plan?', "Can you send me the project's schedule?"], why: "« Le planning » = **the schedule / timeline / plan** ; _planning_ désigne l'action de planifier." },
      { t: 'find', sk: 'R', text: "Before we roll out the new app, all the key stakeholders need to sign off on the final design.", q: "Touche le mot qui signifie « parties prenantes ».", w: 'stakeholders', why: "**Stakeholders** = toutes les personnes concernées par le projet (clients, direction, utilisateurs…)." },
      { t: 'wordform', sk: 'V', q: 'Each sprint ends with a ___ where the team discusses what went well.', root: 'RETROSPECT', a: ['retrospective', 'retro'], why: "Le nom de la réunion de bilan : **retrospective** (souvent abrégé _retro_)." },
      { t: 'match', sk: 'V', q: 'Associe chaque terme à sa définition.', pairs: [['milestone', 'jalon, étape clé'], ['backlog', 'liste priorisée des tâches'], ['bottleneck', "goulot d'étranglement"], ['deliverable', 'livrable'], ['workload', 'charge de travail'], ['to roll out', 'déployer']] },
      { t: 'trans', sk: 'W', fr: 'Nous avons pris du retard à cause d\'un goulot d\'étranglement.', a: ["We've fallen behind because of a bottleneck.", 'We have fallen behind because of a bottleneck.', "We've fallen behind schedule because of a bottleneck.", 'We have fallen behind schedule because of a bottleneck.', 'We fell behind because of a bottleneck.', 'We fell behind schedule because of a bottleneck.', "We're behind schedule because of a bottleneck.", 'We are behind schedule because of a bottleneck.'], keys: ['behind', 'bottleneck'], why: "**fall behind (schedule)** = prendre du retard ; **a bottleneck** = un goulot d'étranglement." },
      { t: 'write', sk: 'W', prompt: "Écris un court point d'avancement (60–100 mots) pour les parties prenantes : premier jalon atteint, une difficulté (bottleneck sur les tests), risque de retard, mais budget respecté ; tu demandes une validation du design avant vendredi.", min: 60, max: 105, must: ['milestone', 'bottleneck', 'on track', 'budget', 'sign off'], model: "Hi all,\nQuick update on the website project. We reached our first milestone last week: the new homepage is live on the test server. However, we've hit a bottleneck in testing, as only one tester is available, so we may fall behind by a few days. The rest of the project is on track, and we are still well within budget. To keep to the schedule, could you please sign off on the final design by Friday?\nThanks,\nInès" },
    ],
  },
  {
    id: 'pro-slack', cat: 'pro', lvl: 'C1', sk: 'W', title: 'Mails informels et Slack', sub: 'FYI, ASAP, EOD… et le bon ton à l\'écrit rapide',
    body: `
Sur Slack, Teams ou dans un mail rapide entre collègues, on écrit **court et direct**, mais le ton compte encore plus qu'à l'oral : un message sec peut sembler agressif.
## Les abréviations courantes
|Abréviation|Sens|Français|
|FYI|for your information|pour info|
|ASAP|as soon as possible|dès que possible|
|EOD / COB|end of day / close of business|d'ici la fin de journée|
|EOW|end of week|d'ici la fin de semaine|
|OOO|out of office|absent|
|TBC / TBD|to be confirmed / to be decided|à confirmer / à décider|
|IMO / IMHO|in my (humble) opinion|à mon avis|
|BTW|by the way|au fait|
|WFH|working from home|en télétravail|
|PTO|paid time off (US)|congés|
|LMK|let me know|tiens-moi au courant|
|TL;DR|too long; didn't read|en résumé|
## Le ton : éviter de paraître sec
|Sec|Plus chaleureux|
|Send me the file.|Could you send me the file when you get a chance?|
|Why isn't it done?|Any update on this?|
|ASAP!!!|Would it be possible to have this by EOD?|
|No.|I don't think that'll work, but how about…?|
> **Quick question:** do you know who's handling the Smith account?
> **Just a heads-up:** the server will be down tonight. (petit avertissement)
> **Gentle reminder:** timesheets are due today. (rappel poli)
> **No worries!** / **No rush.** / **Happy to help.** / **Thanks so much!**
## Règles d'usage
! Les majuscules = crier. **URGENT!!!** paraît agressif.
! Évite « ASAP » avec un supérieur ou un client : préfère une date précise (_by Thursday_).
! **Per my last email** est souvent perçu comme passif-agressif (« comme je l'ai déjà dit… »).
! Un emoji (thumbs up, smile) adoucit, mais reste sobre avec un client.
## Les pièges des francophones
! « Pour info » = **FYI**, pas _for info_ seul dans un message neutre (passable mais moins idiomatique).
! « Je te tiens au courant » = **I'll keep you posted** / **I'll let you know**.
! « Pas de souci » = **No worries** (UK, AUS) / **No problem**.
! « Bonne journée » ne se traduit pas mot à mot en fin de message : **Have a good one!** / **Thanks!** suffit.
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Que signifie « Can you send it by EOD? »', o: ["Peux-tu l'envoyer d'ici la fin de la journée ?", "Peux-tu l'envoyer à l'équipe de direction ?", "Peux-tu l'envoyer par e-mail ?", "Peux-tu l'envoyer la semaine prochaine ?"], a: 0, why: "**EOD** = end of day : d'ici la fin de la journée.", ow: ['', "Aucune abréviation de ce type pour la direction ici.", "_by email_ serait écrit en entier.", "« La semaine prochaine » = _next week_ ; « fin de semaine » = _EOW_."] },
      { t: 'mcq', sk: 'V', q: 'Quel message est le plus adapté pour relancer un collègue sans paraître agressif ?', o: ['Hi Sam, any update on the budget file? No rush, just checking.', 'Why is the budget file still not done???', 'PER MY LAST EMAIL, I need the file.', 'Budget file. Now.'], a: 0, why: "**Any update on…?** + **No rush** : relance légère et amicale.", ow: ['', "La question accusatrice et les points d'interrogation multiples paraissent agressifs.", "Majuscules + _per my last email_ = passif-agressif.", "Trop sec : sonne comme un ordre."] },
      { t: 'gap', sk: 'V', q: "I'm not sure yet, but I'll keep you ___ .", a: ['posted', 'updated', 'informed'], why: "**I'll keep you posted** = je te tiens au courant." },
      { t: 'cloze', sk: 'W', q: 'Complète ce message Slack.', text: "Hi team, just a quick {1}-up: I'm {2} tomorrow (dentist), so I'll be offline until 2pm. {3}, the client call is now on Friday, time {4}. Let me {5} if you need anything before then. Thanks!", gaps: [
        { o: ['heads', 'head', 'eyes', 'hands'], a: 0, why: "**a heads-up** = un petit avertissement." },
        { o: ['WFH', 'ASAP', 'FYI', 'TL;DR'], a: 0, why: "**WFH** = working from home." },
        { o: ['BTW', 'EOD', 'OOO', 'LMK'], a: 0, why: "**BTW** = by the way, au fait." },
        { o: ['TBC', 'EOW', 'PTO', 'IMO'], a: 0, why: "**TBC** = to be confirmed, à confirmer." },
        { a: ['know'], why: "**Let me know** (LMK) = tiens-moi au courant." },
      ] },
      { t: 'sort', sk: 'V', q: 'Ton plutôt amical ou plutôt sec / agressif ?', cats: ['Amical', 'Sec ou agressif'], items: [['No worries!', 0], ['Per my last email…', 1], ['Thanks so much!', 0], ['URGENT!!! Reply now.', 1], ['Happy to help.', 0], ['As I already said twice…', 1], ['Any update on this?', 0], ['Why is this still not done?', 1]], why: "Les formules courtes et positives créent un bon climat ; les majuscules, reproches et rappels insistants paraissent hostiles." },
      { t: 'fix', sk: 'V', s: 'For info, the meeting is moved to 3pm. I hold you informed.', a: ["FYI, the meeting has been moved to 3pm. I'll keep you posted.", "FYI, the meeting has moved to 3pm. I'll keep you posted.", "FYI, the meeting has been moved to 3pm. I'll keep you updated.", "FYI, the meeting is now at 3pm. I'll keep you posted.", "FYI, the meeting has been moved to 3pm. I'll let you know.", "FYI, the meeting's been moved to 3pm. I'll keep you posted."], why: "« Pour info » = **FYI** ; « je te tiens au courant » = **I'll keep you posted** (pas _I hold you_)." },
      { t: 'find', sk: 'R', text: "Gentle reminder: please submit your timesheets by COB Friday. Ping me if you have any issues!", q: "Touche le mot qui signifie « envoie-moi un petit message ».", w: 'Ping', why: "**Ping me** = envoie-moi un message rapide (Slack, chat)." },
      { t: 'match', sk: 'V', q: 'Associe chaque abréviation à son sens.', pairs: [['OOO', 'absent du bureau'], ['TBD', 'à décider'], ['IMO', 'à mon avis'], ['LMK', 'tiens-moi au courant'], ['TL;DR', 'en résumé'], ['ASAP', 'dès que possible']] },
      { t: 'rewrite', sk: 'W', task: "Adoucis ce message à un collègue en commençant par « Could you ».", src: 'Send me the slides.', a: ['Could you send me the slides when you get a chance?', 'Could you send me the slides when you have a moment?', 'Could you send me the slides, please?', 'Could you please send me the slides?', 'Could you send me the slides when you have a minute?', 'Could you send me the slides when you get a moment?'], keys: ['Could you', 'send me the slides'], why: "**Could you… when you get a chance?** : demande amicale, sans pression." },
      { t: 'trans', sk: 'W', fr: "Pas de souci, je te tiens au courant !", a: ["No worries, I'll keep you posted!", "No problem, I'll keep you posted!", "No worries, I'll let you know!", "No problem, I'll let you know!", "No worries, I'll keep you updated!", "No problem, I'll keep you updated!", "No worries, I will keep you posted!"], keys: ['No'], why: "**No worries / No problem** + **I'll keep you posted / let you know**." },
      { t: 'wordform', sk: 'V', q: "Sorry for the late ___ — I was OOO yesterday.", root: 'REPLY', a: ['reply', 'response'], why: "Après _the late_, un nom : **reply** (même forme que le verbe) ou _response_." },
      { t: 'write', sk: 'W', prompt: "Écris un message Slack (40–80 mots) à ton équipe : tu seras OOO vendredi, le rendu du rapport est avancé à jeudi EOD, la date de la réunion client est TBC ; ton amical, au moins trois abréviations.", min: 40, max: 85, must: ['heads-up', 'OOO', 'EOD', 'TBC', 'Thanks'], model: "Hi team! Just a quick heads-up: I'll be OOO on Friday, so the report deadline has moved to Thursday EOD. Could you send me your sections by Wednesday if possible? The client meeting is still TBC; I'll keep you posted as soon as I hear back. Ping me if you have any questions. Thanks so much, everyone!" },
    ],
  },
];
