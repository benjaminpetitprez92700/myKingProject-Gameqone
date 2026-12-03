// Conversation et vie courante.
export const CONV = [
  {
    id: 'cv-opinion', cat: 'conv', lvl: 'B1', sk: 'L', title: 'Donner son avis, être d\'accord ou pas', sub: 'I reckon, fair point, I\'m not so sure…',
    body: `
Donner son avis en anglais, c'est surtout savoir **graduer** : du plus affirmé au plus prudent.
## Donner son avis
|Expression|Registre / nuance|
|I think / I believe…|neutre, passe-partout|
|In my opinion… / In my view…|un peu plus formel|
|I reckon… (UK) / I guess… (US)|familier|
|If you ask me…|familier, avis spontané|
|As far as I'm concerned…|« en ce qui me concerne »|
|I'm convinced that… / I'm pretty sure that…|avis fort|
> **If you ask me**, the film was far too long.
> **As far as I'm concerned**, it's a waste of money.
## Être d'accord
> I agree (with you). · Absolutely. · Exactly! · Fair point. · You've got a point there.
> I couldn't agree more. (Je suis tout à fait d'accord.)
> Me too. / Me neither. / So do I. / Neither do I.
## Pas d'accord (poliment)
> I'm not so sure about that. · I see what you mean, but… · I take your point, but…
> I'm afraid I disagree. · That's not how I see it.
> I couldn't disagree more. (fort, presque brutal)
## Demander l'avis des autres
> What do you think? · How do you feel about…? · What's your take on…? · Do you agree?
! **I am agree** n'existe pas : _agree_ est un verbe. On dit **I agree**, **I don't agree** (jamais _I'm not agree_).
! « Selon moi » ≠ _according to me_ (très maladroit). _According to_ s'emploie pour une source extérieure : _according to the BBC_.
! « Pour moi… » ≠ _for me…_ dans un débat ; préfère _In my view_ ou _I think_.
! _Me too_ répond à une phrase affirmative, _Me neither_ à une négative : « I don't like it. — **Me neither**. »
! « Je suis d'accord avec ça » : **I agree with that**, mais on est d'accord **on** un sujet (_we agree on the price_) et **to** une proposition (_he agreed to help_).
## Récapitulatif
|Force|D'accord|Pas d'accord|
|forte|I couldn't agree more.|I couldn't disagree more.|
|moyenne|I agree. / Exactly.|I don't agree. / I disagree.|
|douce|I suppose so. / Fair enough.|I'm not so sure. / I see your point, but…|
`,
    ex: [
      { t: 'mcq', q: '"This restaurant is overpriced." — "___ The portions are tiny!"', o: ['I couldn\'t agree more.', 'I am agree.', 'I couldn\'t disagree more.', 'According to me.'], a: 0, why: "**I couldn't agree more** = je ne pourrais pas être plus d'accord, donc tout à fait d'accord ; la suite (_the portions are tiny_) confirme.", ow: ['', "_I am agree_ n'existe pas : _agree_ est un verbe, on dit _I agree_.", "_I couldn't disagree more_ = je ne suis absolument pas d'accord, ce qui contredit la suite.", "_According to me_ ne s'emploie pas pour donner son avis ; et la phrase n'a pas de sens ici."] },
      { t: 'mcq', q: '"I don\'t really like horror films." — "___"', o: ['Me neither.', 'Me too.', 'So do I.', 'Neither I.'], a: 0, why: "Après une phrase **négative**, on répond **Me neither** (ou _Neither do I_).", ow: ['', "_Me too_ répond à une phrase affirmative ; ici, elle est négative.", "_So do I_ répond aussi à une affirmative (I like… — So do I).", "_Neither I_ est incorrect : il faut _Neither do I_ ou _Me neither_."] },
      { t: 'mcq', q: 'Quelle formule est la plus polie pour exprimer un désaccord ?', o: ['I see what you mean, but I\'m not sure it would work.', 'You\'re wrong.', 'That\'s stupid.', 'No, it\'s false.'], a: 0, why: "On reconnaît d'abord le point de vue de l'autre (**I see what you mean**), puis on nuance (**I'm not sure**).", ow: ['', "_You're wrong_ est très direct, voire agressif en anglais.", "_That's stupid_ est insultant.", "_It's false_ est un calque de « c'est faux » ; on dirait _That's not true_ ou _I don't think that's right_, mais c'est de toute façon brutal."] },
      { t: 'gap', q: '___ far as I\'m concerned, the meeting was a complete waste of time.', a: ['As', 'as'], why: "L'expression figée est **As far as I'm concerned** = en ce qui me concerne." },
      { t: 'gap', q: 'We finally agreed ___ the price after an hour of discussion.', a: ['on'], why: "On est d'accord **on** un point précis (_agree on the price_) ; **with** une personne, **to** une proposition." },
      { t: 'fix', s: 'I am not agree with this decision.', a: ['I don\'t agree with this decision.', 'I do not agree with this decision.', 'I disagree with this decision.'], keys: ['agree with this decision'], why: "_Agree_ est un verbe : la négation se fait avec **don't** (_I don't agree_), ou on utilise **disagree**." },
      { t: 'fix', s: 'According to me, we should leave earlier.', a: ['In my opinion, we should leave earlier.', 'In my view, we should leave earlier.', 'I think we should leave earlier.', 'Personally, I think we should leave earlier.', 'If you ask me, we should leave earlier.'], why: "_According to_ introduit une source extérieure (_according to the report_). Pour son propre avis : **In my opinion**, **I think**, **In my view**." },
      { t: 'sort', q: 'Accord ou désaccord ?', cats: ['accord', 'désaccord'], items: [['Fair point.', 0, 'Fair point = bonne remarque, je te l\'accorde.'], ['I\'m not so sure about that.', 1], ['You\'ve got a point there.', 0], ['That\'s not how I see it.', 1], ['Exactly!', 0], ['I take your point, but…', 1, 'Le « but » annonce une objection.'], ['Fair enough.', 0, 'Fair enough = d\'accord, c\'est juste (accord parfois résigné).'], ['I beg to differ.', 1, 'Formule soutenue (et souvent ironique) pour « je ne suis pas d\'accord ».']], why: 'Attention aux formules qui commencent par un accord et finissent par « but » : elles annoncent un désaccord.' },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Emma', t: "So, what's your take on the new timetable?" },
        { who: 'B', name: 'Jack', t: "Honestly? I see why they did it, but starting at seven thirty is a nightmare for anyone with kids." },
        { who: 'A', name: 'Emma', t: "Fair point. Although finishing at three is quite nice." },
        { who: 'B', name: 'Jack', t: "I suppose so. I'd still rather start later, though." },
      ], q: 'What is Jack\'s opinion of the new timetable?', o: ['He mostly dislikes it.', 'He loves it.', 'He has no opinion.', 'He thinks it is good for parents.'], a: 0, why: "Jack comprend la logique (_I see why they did it_) mais trouve le début à 7 h 30 « un cauchemar » et préférerait commencer plus tard.", ow: ['', "Il parle de _nightmare_ : il n'adore pas du tout.", "Il donne clairement son avis (_Honestly?…_).", "Au contraire, il dit que c'est un cauchemar pour ceux qui ont des enfants."] },
      { t: 'trans', fr: "Si tu veux mon avis, c'est trop cher.", a: ['If you ask me, it\'s too expensive.', 'If you ask me, it is too expensive.', 'If you ask me it\'s too expensive', 'If you want my opinion, it\'s too expensive.', 'If you want my opinion, it is too expensive.'], keys: ['if you', 'too expensive'], why: "« Si tu veux mon avis » = **If you ask me** (le plus naturel) ou _If you want my opinion_. « Cher » = _expensive_." },
      { t: 'shadow', say: "I see what you mean, but I'm not so sure about that.", tip: "Accent sur **mean** et **sure** ; « but I'm » se lie (« bə-taïm »). Intonation descendante et calme : ce n'est pas une attaque." },
      { t: 'find', text: 'Mark thinks remote work is great, and I take his point about the commute, but I still reckon people need to see each other in person.', q: 'Touche le mot familier qui signifie « je pense, j\'estime ».', w: 'reckon', why: "**I reckon** (surtout britannique) = je pense, j'estime. Équivalent américain courant : _I guess_." },
    ],
  },
  {
    id: 'cv-hedging', cat: 'conv', lvl: 'B2', sk: 'V', title: 'Nuancer et adoucir', sub: 'I\'d say, sort of, it seems, tend to…',
    body: `
Les anglophones, surtout britanniques, **adoucissent** beaucoup leurs affirmations. Une phrase trop catégorique paraît arrogante ou agressive. Cet art s'appelle le _hedging_.
## Adoucir une opinion
|Expression|Effet|
|I'd say (that)…|« je dirais que… »|
|I'd have thought…|« j'aurais pensé que… » (désaccord doux)|
|It seems (that)… / It looks like…|on observe, on n'affirme pas|
|I tend to think… / People tend to…|généralisation prudente|
|To some extent… / In a way…|« dans une certaine mesure »|
|As far as I know…|« pour autant que je sache »|
## Atténuer un mot
> It's **sort of** / **kind of** complicated. (un peu, en quelque sorte — oral)
> It's **a bit** expensive. · It's **slightly** late. · He's **rather** tired.
> It's **not exactly** cheap. (= c'est cher, dit poliment)
> It **might** / **could** be a problem.
## Les modaux et adverbes de probabilité
> **Perhaps** we should wait. · It's **probably** the best option. · It's **likely** to rain.
> There **may** be a few issues. · That **would** seem to be the case. (très prudent, écrit)
## Questions négatives pour suggérer
> **Wouldn't it be better** to call them first? (suggestion douce)
> **Don't you think** it's a bit risky?
! _Sort of_ et _kind of_ sont oraux ; à l'écrit formel, on préfère _somewhat_ ou _to some extent_.
! _Tend to_ est suivi de la base verbale : **He tends to exaggerate** (jamais _tends exaggerating_).
! « Il semble que » = **It seems that…**, pas _It seems me that_. « Il me semble que » = _It seems to me that…_
! _Quite_ est ambigu en anglais britannique : _quite good_ = « assez bien » (mitigé), pas « très bien ».
! Trop de hedging tue le message : une ou deux nuances par phrase suffisent.
## Récapitulatif
|Direct (trop brutal)|Adouci|
|That's wrong.|I'm not sure that's quite right.|
|It's expensive.|It's not exactly cheap. / It's a bit pricey.|
|You're late.|You seem to be running a bit late.|
|This won't work.|I'm not sure this would work.|
`,
    ex: [
      { t: 'mcq', q: 'Quelle phrase est la plus nuancée ?', o: ['It seems that the plan might need a few changes.', 'The plan is bad.', 'The plan must be changed.', 'The plan is completely wrong.'], a: 0, why: "**It seems** + **might** + **a few** : trois atténuateurs qui rendent la critique acceptable.", ow: ['', "_The plan is bad_ est catégorique et brutal.", "_Must_ exprime une obligation forte, aucune nuance.", "_Completely wrong_ est le contraire d'une nuance."] },
      { t: 'mcq', q: 'He ___ exaggerate when he\'s nervous.', o: ['tends to', 'tends', 'is tending to', 'tends for'], a: 0, why: "**Tend to + base verbale** = avoir tendance à.", ow: ['', "Il manque _to_ : _tend to exaggerate_.", "_Tend_ ne s'emploie quasiment pas à la forme progressive pour une habitude.", "_Tend for_ n'existe pas dans ce sens."] },
      { t: 'mcq', q: '"Was the hotel cheap?" — "Well, it wasn\'t ___ cheap." (= c\'était cher)', o: ['exactly', 'really not', 'at all', 'very much'], a: 0, why: "**Not exactly + adjectif** = litote polie pour dire le contraire : _not exactly cheap_ = assez cher.", ow: ['', "_Wasn't really not cheap_ est une double négation incorrecte.", "_Not cheap at all_ existerait, mais l'ordre _not at all cheap_ est différent et c'est catégorique, pas nuancé.", "_Not very much cheap_ est agrammatical."] },
      { t: 'gap', q: 'It ___ to me that we\'re going round in circles.', a: ['seems', 'appears'], why: "« Il me semble que » = **It seems to me that…** (ou _It appears to me_, plus formel)." },
      { t: 'wordform', q: 'The results are ___ disappointing, but not a disaster.', root: 'SLIGHT', a: ['slightly'], why: "Devant un adjectif, il faut un adverbe : slight → **slightly** (légèrement)." },
      { t: 'fix', s: 'It seems me that the price is a bit high.', a: ['It seems to me that the price is a bit high.', 'It seems to me the price is a bit high.'], keys: ['seems to me'], why: "« Il me semble » = **It seems to me** : _seem_ demande _to_ devant la personne." },
      { t: 'sort', q: 'Phrase directe ou adoucie ?', cats: ['directe', 'adoucie'], items: [['That\'s wrong.', 0], ['I\'m not sure that\'s quite right.', 1], ['You must change it.', 0], ['Wouldn\'t it be better to change it?', 1, 'La question négative transforme l\'ordre en suggestion.'], ['It\'s kind of confusing.', 1, 'kind of = un peu, en quelque sorte.'], ['This report is useless.', 0], ['I\'d say it needs a bit more work.', 1], ['It might be worth checking again.', 1]], why: "Les marqueurs de nuance : modaux (might, would), _I'd say_, _a bit_, _kind of_, questions négatives." },
      { t: 'rewrite', task: 'Adoucis la phrase avec « I\'d say » et « a bit ».', src: 'The presentation is too long.', a: ['I\'d say the presentation is a bit too long.', 'I would say the presentation is a bit too long.', 'I\'d say the presentation is a bit long.', 'I would say the presentation is a bit long.', 'I\'d say that the presentation is a bit too long.', 'I\'d say that the presentation is a bit long.'], keys: ['say', 'a bit'], why: "**I'd say** présente l'affirmation comme une opinion, **a bit** réduit l'intensité de _too long_." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Sarah', t: "So, what did you make of the new manager?" },
        { who: 'B', name: 'Tom', t: "Well, she seems nice enough. I'd say she's a bit too keen on meetings, though. We had three yesterday." },
        { who: 'A', name: 'Sarah', t: "Three? That's sort of excessive." },
        { who: 'B', name: 'Tom', t: "Maybe she'll calm down once she settles in." },
      ], q: 'What does Tom really think about the new manager?', o: ['She is pleasant but organises too many meetings.', 'She is unpleasant and lazy.', 'She is perfect.', 'She will be fired soon.'], a: 0, why: "_She seems nice enough_ (plutôt sympa) + _a bit too keen on meetings_ (un peu trop de réunions) : critique adoucie.", ow: ['', "Il dit qu'elle a l'air sympa (_nice enough_), et rien ne parle de paresse.", "Il formule une critique sur les réunions.", "Personne ne parle de renvoi ; Tom pense qu'elle va se calmer."] },
      { t: 'find', text: 'To some extent, the new policy has worked, although it would seem that smaller shops have tended to suffer.', q: 'Touche le mot qui signifie « mesure » dans l\'expression « dans une certaine mesure ».', w: 'extent', why: "**To some extent** = dans une certaine mesure, jusqu'à un certain point." },
      { t: 'shadow', say: "I'd say it's sort of a grey area, to be honest.", tip: "« I'd say » se prononce presque « aïd-saï » ; « sort of » se réduit en « sor-təv ». Ton détendu, descendant à la fin." },
      { t: 'trans', fr: "Les gens ont tendance à oublier ce genre de détail.", a: ['People tend to forget this kind of detail.', 'People tend to forget that kind of detail.', 'People tend to forget this sort of detail.', 'People tend to forget that sort of detail.', 'People tend to forget these kinds of details.', 'People tend to forget details like this.', 'People tend to forget details like that.'], keys: ['people tend to forget'], why: "« Avoir tendance à » = **tend to + base verbale**. _People_ est déjà pluriel : _people tend_ (sans s)." },
    ],
  },
  {
    id: 'cv-story', cat: 'conv', lvl: 'B1', sk: 'L', title: 'Raconter une histoire et réagir', sub: 'No way! You\'re kidding! And then what?',
    body: `
Une bonne anecdote se raconte avec des **temps du passé**, des **mots de transition** et de petites pauses ; l'auditeur, lui, **réagit** sans arrêt.
## Commencer
> You'll never guess what happened to me yesterday!
> Did I tell you about…? · So, the other day…
> This is going to sound crazy, but…
## Faire avancer le récit
|Étape|Expressions|
|début|So, … / Well, … / The other day…|
|suite|Then… / After that… / Next thing I knew…|
|surprise|Suddenly… / All of a sudden… / Out of nowhere…|
|fin|In the end… / Eventually… / It turned out that…|
> I **was waiting** for the bus when this guy **came up** to me. (past continuous = décor, prétérit = action)
## Les fillers (mots pour gagner du temps)
> **you know**, **like** (familier), **I mean**, **well**, **so**, **basically**, **anyway**
> And he was, **like**, "What are you doing here?" (_be like_ = dire, à l'oral familier)
## Réagir
|Surprise|Compassion|Encouragement|
|No way!|Oh no!|And then what?|
|You're kidding! / You're joking!|That's awful.|What happened next?|
|Seriously?|Poor you!|Go on…|
|Really?|What a nightmare!|So what did you do?|
> **You're kidding!** = Tu plaisantes ! · **No way!** = Pas possible ! · **Get out!** (US familier)
! _Eventually_ = finalement, au bout du compte (faux ami : ≠ éventuellement).
! « Tu rigoles ! » = **You're kidding!**, pas _You laugh!_
! Les francophones abusent du _present perfect_ dans les récits : un événement daté (_yesterday_, _last week_) se raconte au **prétérit**.
! _Like_ et _you know_ sont naturels à l'oral, mais en excès ils agacent ; évite-les à l'écrit.
`,
    ex: [
      { t: 'mcq', q: '"I won £500 on a scratch card this morning!" — "___"', o: ['No way!', 'Poor you!', 'That\'s awful.', 'Never mind.'], a: 0, why: "**No way!** exprime une surprise (souvent ravie) : « Pas possible ! »", ow: ['', "_Poor you!_ = Mon pauvre ! : compassion, pas adapté à une bonne nouvelle.", "_That's awful_ = c'est affreux : contresens.", "_Never mind_ = ce n'est pas grave : on console, alors que c'est une bonne nouvelle."] },
      { t: 'mcq', q: 'I ___ along the beach when I saw a dolphin.', o: ['was walking', 'walked', 'have walked', 'am walking'], a: 0, why: "Action en cours (le décor) interrompue par une action brève : **past continuous** + prétérit.", ow: ['', "_Walked_ est possible grammaticalement mais ne montre pas que la promenade était en cours quand il a vu le dauphin.", "Le _present perfect_ ne s'emploie pas pour un récit passé terminé.", "Le présent ne correspond pas à _saw_ (passé)."] },
      { t: 'mcq', q: 'We waited for hours and ___ the plane took off at midnight.', o: ['in the end', 'at the end', 'eventually it', 'in the end of'], a: 0, why: "**In the end** = finalement, au bout du compte.", ow: ['', "_At the end_ demande un complément : _at the end of the day_.", "Avec _eventually it_, la phrase contiendrait deux sujets (_it the plane_).", "_In the end of_ n'existe pas ; on dit _at the end of_."] },
      { t: 'gap', q: 'It turned ___ that he had been lying all along.', a: ['out'], why: "**It turned out that…** = il s'est avéré que… (très utile pour la chute d'une histoire)." },
      { t: 'sort', q: 'Quelle réaction ?', cats: ['surprise', 'compassion', 'relance'], items: [['You\'re kidding!', 0], ['Poor you!', 1], ['And then what?', 2], ['Seriously?', 0], ['What a nightmare!', 1], ['Go on…', 2], ['No way!', 0], ['That\'s awful.', 1], ['So what did you do?', 2]], why: "Réagir montre qu'on écoute : surprise, compassion ou relance pour connaître la suite." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Lucy', t: "You'll never guess who I bumped into at the station. My old maths teacher!" },
        { who: 'B', name: 'Ben', t: "No way! Did he recognise you?" },
        { who: 'A', name: 'Lucy', t: "Well, he did, but he thought I was my sister. He was, like, 'Hello Emily, how's university?'" },
        { who: 'B', name: 'Ben', t: "You're kidding! So what did you do?" },
        { who: 'A', name: 'Lucy', t: "I just played along. It was easier!" },
      ], q: 'What did Lucy do when the teacher called her Emily?', o: ['She pretended to be her sister.', 'She corrected him.', 'She ignored him and left.', 'She called her sister.'], a: 0, why: "_I just played along_ = j'ai joué le jeu : elle a fait comme si elle était sa sœur.", ow: ['', "Elle ne l'a pas corrigé : _It was easier_ de jouer le jeu.", "Elle ne l'a pas ignoré, elle a joué le jeu.", "Elle n'appelle pas sa sœur."] },
      { t: 'retell', dlg: [
        { who: 'A', name: 'Dan', t: "So last Saturday I was cycling to work, and all of a sudden a dog ran out in front of me." },
        { who: 'B', name: 'Mia', t: "Oh no! Did you fall off?" },
        { who: 'A', name: 'Dan', t: "I did, right into a puddle. But the owner was so apologetic that she paid for my dry cleaning and bought me a coffee." },
      ], q: 'Résume l\'histoire de Dan en une ou deux phrases.', keys: [['dog'], ['fell', 'fall', 'puddle'], ['owner', 'woman'], ['paid', 'coffee', 'cleaning']], model: 'While Dan was cycling to work, a dog ran in front of him and he fell into a puddle, but the owner paid for his dry cleaning and bought him a coffee.', why: "Les éléments clés : le chien, la chute dans la flaque, et la réaction de la propriétaire (pressing et café)." },
      { t: 'fix', s: 'Yesterday I have seen an accident on the motorway.', a: ['Yesterday I saw an accident on the motorway.', 'I saw an accident on the motorway yesterday.'], keys: ['saw'], why: "Avec un moment passé précis (_yesterday_), on utilise le **prétérit** : _I saw_, jamais le _present perfect_." },
      { t: 'cloze', q: 'Complète l\'anecdote.', text: "So, the other day I {1} queuing at the supermarket when, {2} of a sudden, the lights went out. {3} thing I knew, everybody was using their phone as a torch. In the {4}, the manager let us all leave without paying!", gaps: [
        { o: ['was', 'were', 'am', 'have been'], a: 0, why: "Past continuous pour le décor : _I was queuing_." },
        { o: ['all', 'every', 'each', 'out'], a: 0, why: "**All of a sudden** = tout à coup, expression figée." },
        { a: ['Next', 'next'], why: "**Next thing I knew** = et tout à coup, l'instant d'après." },
        { o: ['end', 'final', 'last', 'finish'], a: 0, why: "**In the end** = finalement." },
      ] },
      { t: 'trans', fr: "Tu rigoles ! Et après, qu'est-ce qui s'est passé ?", a: ['You\'re kidding! What happened next?', 'You\'re joking! What happened next?', 'You are kidding! What happened next?', 'You\'re kidding! And then what happened?', 'You\'re joking! And then what happened?', 'You\'re kidding! What happened then?', 'You\'re joking! What happened then?', 'You\'re kidding! What happened after that?', 'You\'re joking! What happened after that?'], keys: ['you', 'what happened'], why: "« Tu rigoles ! » = **You're kidding!** / _You're joking!_ ; « Qu'est-ce qui s'est passé ensuite ? » = **What happened next?** (sujet = _what_, donc pas d'auxiliaire _did_)." },
      { t: 'shadow', say: "You'll never guess what happened to me yesterday!", tip: "Accent fort sur **never** et **guess**, intonation montante d'excitation. « what happened » se lie : « wo-tə-pənd »." },
      { t: 'find', text: 'We missed the last train, so we had to walk home. Eventually, at around three in the morning, we got back, absolutely exhausted.', q: 'Touche le mot qui signifie « finalement, au bout du compte » (faux ami).', w: 'Eventually', why: "**Eventually** = finalement, après beaucoup de temps ou d'efforts. Ce n'est pas « éventuellement » (= _possibly_)." },
    ],
  },
  {
    id: 'cv-clarify', cat: 'conv', lvl: 'B1', sk: 'L', title: 'Faire répéter, clarifier, reformuler', sub: 'Sorry? What do you mean by…? So you\'re saying…',
    body: `
Ne pas comprendre est normal, même pour les natifs. L'important est de **le dire poliment** et efficacement.
## Faire répéter
|Expression|Registre|
|Sorry? / Pardon?|neutre, très courant (UK)|
|Sorry, could you say that again?|poli|
|Could you repeat that, please?|poli, un peu scolaire|
|Sorry, I didn't catch that.|naturel : « je n'ai pas saisi »|
|Could you speak a bit more slowly, please?|demander de ralentir|
|What? / Eh?|familier, voire impoli|
## Demander une clarification
> What do you mean by "flexible"?
> Sorry, I'm not with you. / I'm not sure I follow.
> Could you give me an example?
> How do you spell that? · What does "gutted" mean?
## Vérifier qu'on a compris (reformuler)
> **So you're saying** that we need to leave at six?
> **If I understand correctly**, the meeting's been moved.
> **In other words**, it's cancelled? · **You mean** the blue one?
## Se reformuler soi-même
> **What I mean is**… · **Let me put it another way**… · **What I'm trying to say is**…
> **I mean**, … (correction rapide à l'oral)
! « Je n'ai pas compris » : on dit souvent **I didn't catch that** (je n'ai pas entendu) plutôt que _I didn't understand_, qui peut sembler accuser l'autre.
! **What?** seul est brusque. Préfère **Sorry?** avec une intonation montante.
! « Qu'est-ce que tu veux dire ? » = **What do you mean?**, pas _What do you want to say?_
! « Comment ça s'écrit ? » = **How do you spell it?**, pas _How do you write it?_ (compris, mais moins naturel).
! **Pardon?** se prononce à l'anglaise (PAR-dən) et veut dire « Pardon, vous pouvez répéter ? ». Pour s'excuser, on dit _Sorry_.
## Récapitulatif
|Besoin|Phrase clé|
|répéter|Sorry, I didn't catch that.|
|ralentir|Could you slow down a bit?|
|sens d'un mot|What does … mean?|
|vérifier|So you're saying…?|
|se reformuler|What I mean is…|
`,
    ex: [
      { t: 'mcq', q: 'Tu n\'as pas entendu le nom de ton interlocuteur. Que dis-tu ?', o: ['Sorry, I didn\'t catch your name.', 'What? Repeat.', 'I don\'t hear your name.', 'Say again your name.'], a: 0, why: "**I didn't catch your name** est la formule naturelle et polie.", ow: ['', "_What? Repeat._ est brusque, presque un ordre.", "_I don't hear_ est un calque maladroit ; on emploie le prétérit _I didn't catch_.", "L'ordre des mots est incorrect et le ton trop sec."] },
      { t: 'mcq', q: '« Qu\'est-ce que tu veux dire par « bientôt » ? »', o: ['What do you mean by "soon"?', 'What do you want to say by "soon"?', 'What means "soon"?', 'What do you mean with "soon"?'], a: 0, why: "« Vouloir dire » = **mean** ; la préposition est **by** : _What do you mean by…?_", ow: ['', "_Want to say_ est un calque du français.", "Il manque l'auxiliaire et la structure ne vise pas l'intention de la personne : _What does \"soon\" mean?_", "La préposition correcte est _by_, pas _with_."] },
      { t: 'mcq', q: 'Pour vérifier que tu as bien compris, tu dis :', o: ['So you\'re saying the shop closes at five?', 'You say the shop closes at five, no?', 'You have said the shop closes at five?', 'Do you say the shop closes at five?'], a: 0, why: "**So you're saying…?** est la formule standard pour reformuler et vérifier.", ow: ['', "_…, no?_ est un calque du français ; on utiliserait une question tag (_doesn't it?_).", "Le _present perfect_ n'est pas naturel ici.", "_Do you say_ demande si c'est une habitude de dire cela."] },
      { t: 'gap', q: 'Sorry, I\'m not sure I ___. Could you explain that again?', a: ['follow', 'understand'], why: "**I'm not sure I follow** = je ne suis pas sûr de suivre, de comprendre." },
      { t: 'gap', q: 'Let me put it ___ way: we\'re out of money.', a: ['another', 'a different'], why: "**Let me put it another way** = laissez-moi le dire autrement." },
      { t: 'fix', s: 'How do you write your surname?', a: ['How do you spell your surname?'], keys: ['spell'], why: "Pour demander l'orthographe, on dit **spell** : _How do you spell it?_" },
      { t: 'sort', q: 'À quoi sert chaque phrase ?', cats: ['faire répéter', 'demander le sens', 'reformuler / vérifier'], items: [['Sorry, could you say that again?', 0], ['What does "skint" mean?', 1], ['So you mean we\'re not invited?', 2], ['I didn\'t catch that.', 0], ['Could you give me an example?', 1], ['In other words, it\'s a no?', 2], ['Could you speak a bit more slowly?', 0], ['If I understand correctly, you\'re leaving?', 2]], why: "Trois besoins différents : réentendre, comprendre un mot ou une idée, vérifier sa compréhension." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Receptionist', t: "Your room is on the fourth floor; take the lift on your left, and breakfast is served in the conservatory." },
        { who: 'B', name: 'Guest', t: "Sorry, I didn't catch that last bit. Breakfast is served where?" },
        { who: 'A', name: 'Receptionist', t: "In the conservatory, the glass room at the back of the hotel." },
        { who: 'B', name: 'Guest', t: "Ah, so you mean the room next to the garden?" },
        { who: 'A', name: 'Receptionist', t: "Exactly." },
      ], q: 'What did the guest not understand at first?', o: ['Where breakfast is served', 'Which floor the room is on', 'Where the lift is', 'What time breakfast is'], a: 0, why: "Le client dit : _I didn't catch that last bit. Breakfast is served where?_", ow: ['', "L'étage n'est pas remis en question.", "L'ascenseur n'est pas évoqué dans sa question.", "L'heure du petit-déjeuner n'est jamais mentionnée."] },
      { t: 'trans', fr: "Pardon, vous pourriez parler un peu plus lentement ?", a: ['Sorry, could you speak a bit more slowly?', 'Sorry, could you speak a little more slowly?', 'Sorry, could you speak a bit slower?', 'Sorry, could you speak a little slower?', 'Sorry, could you talk a bit more slowly?', 'Sorry, could you slow down a bit?', 'Excuse me, could you speak a bit more slowly?', 'Sorry, could you speak more slowly?'], keys: ['could you'], why: "**Could you…?** pour une demande polie ; « plus lentement » = _more slowly_ (à l'oral on entend aussi _slower_), ou **slow down**." },
      { t: 'shadow', say: "Sorry, I didn't quite catch that. Could you say it again?", tip: "« didn't quite » : le t de didn't est presque avalé (« didn-kwaït »). « Could you » se lie en « cou-djou ». Intonation montante à la fin." },
      { t: 'retell', say: "Right, so the training is on Tuesday, not Monday as planned, because the trainer is ill. It starts at ten instead of nine, and it'll be in room twelve on the second floor.", q: 'Reformule les changements comme pour vérifier : « So you\'re saying… »', keys: [['Tuesday'], ['ten', '10'], ['twelve', '12'], ['ill', 'sick']], model: "So you're saying the training has been moved to Tuesday at ten, in room twelve, because the trainer is ill?", why: "Reformuler les informations clés (jour, heure, salle, raison) permet de vérifier qu'on a tout compris." },
      { t: 'find', text: 'I\'m sorry, I\'m not with you. Do you mean the report is late, or that it\'s been cancelled altogether?', q: 'Touche le mot qui exprime « complètement, purement et simplement ».', w: 'altogether', why: "**Altogether** = complètement, entièrement : _cancelled altogether_ = purement et simplement annulé." },
    ],
  },
  {
    id: 'cv-phrasal2', cat: 'conv', lvl: 'B2', sk: 'V', title: 'Phrasal verbs du quotidien (2)', sub: 'pick up, drop off, fall out, end up…',
    body: `
Deuxième série : les phrasal verbs de la maison, des relations et des imprévus. Retiens-les **en contexte**.
## À la maison et en ville
|Phrasal verb|Sens|
|pick up|aller chercher (quelqu'un) / ramasser / apprendre sur le tas|
|drop off|déposer (quelqu'un, un objet)|
|try on|essayer (un vêtement)|
|look after|s'occuper de, garder|
|throw away|jeter|
|tidy up|ranger|
|fill in (UK) / fill out (US)|remplir (un formulaire)|
|eat out|aller au restaurant|
|pop in / pop round|passer (rapidement) chez quelqu'un|
## Les relations
|Phrasal verb|Sens|
|get on (well) with (UK) / get along with|bien s'entendre avec|
|fall out (with)|se brouiller (avec)|
|make up|se réconcilier|
|let down|décevoir, laisser tomber|
|cheer up|remonter le moral / reprendre le moral|
|hang out (with)|traîner, passer du temps (avec)|
## Les imprévus
|Phrasal verb|Sens|
|break down|tomber en panne / s'effondrer (émotion)|
|run into|tomber sur (quelqu'un)|
|end up|finir par, se retrouver à|
|go off|sonner (réveil, alarme) / tourner (lait) / exploser|
|call back / ring back (UK)|rappeler|
> My car **broke down**, so I **ended up** taking a taxi.
> Can you **pick** me **up** at the station? (le pronom se place AVANT la particule)
! Avec un pronom, les verbes séparables imposent : **pick me up**, **throw it away** (jamais _pick up me_).
! _End up_ + **-ing** : _we ended up staying_ (jamais _ended up to stay_).
! _Make up_ a aussi d'autres sens : inventer (_make up an excuse_), se maquiller (_make-up_).
! _Look after_ = garder, s'occuper de ; _look for_ = chercher ; _look up_ = chercher (dans un dictionnaire).
`,
    ex: [
      { t: 'mcq', q: 'Can you ___ the kids at school on your way to work?', o: ['drop off', 'drop out', 'drop in', 'drop by'], a: 0, why: "**Drop off** = déposer quelqu'un quelque part.", ow: ['', "_Drop out_ = abandonner (les études, une course).", "_Drop in_ = passer voir quelqu'un sans prévenir.", "_Drop by_ = passer (chez quelqu'un), pas « déposer »."] },
      { t: 'mcq', q: 'They ___ over money and haven\'t spoken since.', o: ['fell out', 'made up', 'got on', 'let down'], a: 0, why: "**Fall out (with someone)** = se brouiller : ils ne se parlent plus depuis.", ow: ['', "_Make up_ = se réconcilier, l'inverse.", "_Get on_ = bien s'entendre, contradictoire avec _haven't spoken since_.", "_Let down_ = décevoir ; demande un complément (_let someone down_)."] },
      { t: 'mcq', q: 'We were going to cook, but we ___ ordering a pizza.', o: ['ended up', 'ended', 'finished by', 'ended up to'], a: 0, why: "**End up + -ing** = finir par faire quelque chose.", ow: ['', "_Ended ordering_ n'est pas correct sans _up_.", "_Finish by_ est un calque de « finir par ».", "_End up_ n'est pas suivi de _to_."] },
      { t: 'mcq', q: 'The milk has ___. Don\'t drink it!', o: ['gone off', 'gone out', 'gone away', 'gone down'], a: 0, why: "**Go off** (UK) = tourner, ne plus être bon (aliment).", ow: ['', "_Go out_ = sortir, ou s'éteindre (lumière, feu).", "_Go away_ = partir, s'en aller.", "_Go down_ = baisser, descendre."] },
      { t: 'gap', q: 'Can I try this jacket ___? — Sure, the changing rooms are over there.', a: ['on'], why: "**Try on** = essayer un vêtement (avant de l'acheter)." },
      { t: 'gap', q: 'Who\'s going to look ___ the dog while we\'re on holiday?', a: ['after'], why: "**Look after** = s'occuper de, garder." },
      { t: 'fix', s: 'These shoes are too old. Throw away them.', a: ['These shoes are too old. Throw them away.'], keys: ['throw them away'], why: "Avec un pronom, le verbe séparable s'écrit **throw them away** : le pronom se place entre le verbe et la particule." },
      { t: 'match', q: 'Associe chaque phrasal verb à son sens.', pairs: [['pick up', 'aller chercher'], ['break down', 'tomber en panne'], ['run into', 'tomber sur quelqu\'un'], ['cheer up', 'remonter le moral'], ['fill in', 'remplir (un formulaire)'], ['hang out', 'traîner, passer du temps']] },
      { t: 'cloze', q: 'Complète le message.', text: "Hi Sam! Sorry I can't {1} you up from the airport tomorrow: my car {2} down this morning. Could you take a taxi? Also, I {3} into Jess at the gym, and she and Tom have finally {4} up after their argument. Good news!", gaps: [
        { o: ['pick', 'take', 'fetch', 'bring'], a: 0, why: "**Pick someone up** = aller chercher quelqu'un." },
        { o: ['broke', 'fell', 'went', 'turned'], a: 0, why: "**Break down** = tomber en panne." },
        { o: ['ran', 'fell', 'went', 'came'], a: 0, why: "**Run into someone** = tomber sur quelqu'un par hasard." },
        { a: ['made'], why: "**Make up** = se réconcilier (participe passé : _made up_)." },
      ] },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Kate', t: "How was the party?" },
        { who: 'B', name: 'Jamie', t: "Great, but I was supposed to leave at midnight and I ended up staying till four." },
        { who: 'A', name: 'Kate', t: "No wonder you look tired! Did you get a taxi?" },
        { who: 'B', name: 'Jamie', t: "No, Mark dropped me off on his way home." },
      ], q: 'How did Jamie get home?', o: ['A friend gave him a lift.', 'He took a taxi.', 'He walked.', 'He stayed at the party.'], a: 0, why: "_Mark dropped me off on his way home_ = Mark l'a déposé chez lui.", ow: ['', "Il répond _No_ à la question sur le taxi.", "Il n'est pas question de marcher.", "Il est resté jusqu'à 4 h mais est rentré ensuite."] },
      { t: 'trans', fr: "Je m'entends très bien avec mes collègues.", a: ['I get on very well with my colleagues.', 'I get on really well with my colleagues.', 'I get along very well with my colleagues.', 'I get along really well with my colleagues.', 'I get on well with my colleagues.', 'I get along well with my colleagues.'], keys: ['with my colleagues'], why: "« S'entendre avec » = **get on with** (UK) ou **get along with** (US et UK). « Collègues » = _colleagues_." },
      { t: 'shadow', say: "Could you pick me up at around six?", tip: "« pick me up » se lie : « pi-kmi-yup ». L'accent tombe sur la particule **up**, comme presque toujours dans les phrasal verbs." },
    ],
  },
  {
    id: 'cv-idioms2', cat: 'conv', lvl: 'C1', sk: 'V', title: 'Expressions idiomatiques (2)', sub: 'spill the beans, the last straw, sit on the fence…',
    body: `
Une deuxième série d'expressions très vivantes. Un idiome ne se traduit jamais mot à mot : apprends-le avec son contexte.
## Secrets, problèmes et décisions
|Expression|Sens|
|to spill the beans|vendre la mèche, tout raconter|
|the last straw|la goutte d'eau qui fait déborder le vase|
|a storm in a teacup (UK)|une tempête dans un verre d'eau|
|to sit on the fence|ne pas prendre parti, ménager la chèvre et le chou|
|to bite the bullet|serrer les dents, se résoudre à faire quelque chose de pénible|
|the elephant in the room|le sujet tabou que tout le monde évite|
|to be in hot water|être dans le pétrin|
|to get cold feet|se dégonfler, avoir la trouille au dernier moment|
## Temps et efforts
|Expression|Sens|
|to miss the boat|rater le coche|
|to jump the gun|agir trop tôt, griller les étapes|
|by the skin of your teeth|de justesse|
|to go the extra mile|faire un effort supplémentaire|
|to cut to the chase|aller droit au but|
|to be on the ball|être vif, réactif, au taquet|
## Goûts et comparaisons
|Expression|Sens|
|not my cup of tea|pas mon truc|
|a far cry from|très loin de, rien à voir avec|
|to have a lot on your plate|avoir beaucoup de pain sur la planche|
> I hate to **spill the beans**, but the party is a surprise.
> Missing the train was **the last straw**: I quit the next day.
! Les idiomes sont figés : on dit **the last straw**, pas _the last drop_.
! Certains sont typiquement britanniques (_a storm in a teacup_) ; l'équivalent américain est _a tempest in a teapot_.
! Ne les accumule pas : un ou deux idiomes bien placés sonnent naturels, dix sonnent ridicules.
`,
    ex: [
      { t: 'mcq', q: 'He was supposed to propose to her, but he ___ at the last minute.', o: ['got cold feet', 'spilled the beans', 'went the extra mile', 'cut to the chase'], a: 0, why: "**Get cold feet** = se dégonfler au dernier moment.", ow: ['', "_Spill the beans_ = révéler un secret.", "_Go the extra mile_ = faire un effort supplémentaire, le contraire ici.", "_Cut to the chase_ = aller droit au but."] },
      { t: 'mcq', q: 'We only caught the flight ___ — the gate was closing.', o: ['by the skin of our teeth', 'on the ball', 'in hot water', 'a far cry from'], a: 0, why: "**By the skin of your teeth** = de justesse.", ow: ['', "_On the ball_ = vif, réactif ; ne décrit pas le fait d'attraper un avion de justesse.", "_In hot water_ = dans le pétrin.", "_A far cry from_ = très loin de ; il faudrait un complément."] },
      { t: 'mcq', q: 'Stop ___ and tell us which candidate you support!', o: ['sitting on the fence', 'biting the bullet', 'missing the boat', 'jumping the gun'], a: 0, why: "**Sit on the fence** = ne pas prendre parti : on lui demande justement de choisir.", ow: ['', "_Bite the bullet_ = se résoudre à faire quelque chose de pénible.", "_Miss the boat_ = rater une occasion.", "_Jump the gun_ = agir trop tôt."] },
      { t: 'mcq', q: 'Today\'s tiny office is ___ the huge headquarters we used to have.', o: ['a far cry from', 'the last straw of', 'a storm in a teacup of', 'the elephant in the room of'], a: 0, why: "**A far cry from** = très différent de, rien à voir avec.", ow: ['', "_The last straw_ = la goutte d'eau qui fait déborder le vase, et ne se construit pas avec _of_ ici.", "_A storm in a teacup_ = beaucoup de bruit pour rien.", "_The elephant in the room_ = le sujet tabou."] },
      { t: 'gap', q: 'Opera isn\'t really my cup of ___; I prefer jazz.', a: ['tea'], why: "**Not my cup of tea** = pas mon truc." },
      { t: 'gap', q: 'I know you don\'t want to go to the dentist, but you\'ll have to bite the ___.', a: ['bullet'], why: "**Bite the bullet** = serrer les dents et faire quelque chose de désagréable." },
      { t: 'fix', s: 'His rude email was the last drop, so I complained to HR.', a: ['His rude email was the last straw, so I complained to HR.'], keys: ['the last straw'], why: "« La goutte d'eau qui fait déborder le vase » = **the last straw** (la dernière paille qui brise le dos du chameau)." },
      { t: 'match', q: 'Associe chaque expression à son équivalent français.', pairs: [['to spill the beans', 'vendre la mèche'], ['to miss the boat', 'rater le coche'], ['a storm in a teacup', 'une tempête dans un verre d\'eau'], ['to be in hot water', 'être dans le pétrin'], ['to cut to the chase', 'aller droit au but'], ['to have a lot on your plate', 'avoir du pain sur la planche']] },
      { t: 'find', text: 'Nobody mentioned the redundancies during the meeting; it was the elephant in the room. Mind you, Claire was on the ball and asked about budgets.', q: 'Touche le mot de l\'expression qui désigne « le sujet tabou que tout le monde évite ».', w: 'elephant', why: "**The elephant in the room** = le problème évident dont personne n'ose parler." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Ella', t: "Did you hear? Rob told everyone about Sophie's new job before she'd even told her boss." },
        { who: 'B', name: 'Nick', t: "Typical Rob. He can never keep a secret. Is she in hot water now?" },
        { who: 'A', name: 'Ella', t: "A bit. But honestly, it's a storm in a teacup. Her boss will get over it." },
      ], q: 'How does Ella see the situation?', o: ['It is a fuss about nothing serious.', 'It is a disaster for Sophie.', 'Rob was right to tell everyone.', 'Sophie will lose her new job.'], a: 0, why: "**A storm in a teacup** = beaucoup de bruit pour pas grand-chose ; _Her boss will get over it_ confirme.", ow: ['', "Elle relativise : ce n'est pas une catastrophe.", "Personne n'approuve Rob : Nick dit qu'il ne sait jamais garder un secret.", "Rien ne dit qu'elle va perdre son nouveau poste."] },
      { t: 'sort', q: 'Sens positif ou négatif ?', cats: ['plutôt positif', 'plutôt négatif'], items: [['go the extra mile', 0], ['be on the ball', 0], ['be in hot water', 1], ['miss the boat', 1], ['get cold feet', 1], ['cut to the chase', 0, 'Aller droit au but est en général apprécié.'], ['jump the gun', 1, 'Agir trop tôt, de façon précipitée.']], why: "Classer les idiomes par connotation aide à les mémoriser et à les utiliser dans le bon contexte." },
      { t: 'trans', fr: "Allons droit au but : combien ça coûte ?", a: ['Let\'s cut to the chase: how much does it cost?', 'Let\'s cut to the chase. How much does it cost?', 'Let us cut to the chase: how much does it cost?', 'Let\'s cut to the chase: how much is it?', 'Let\'s cut to the chase. How much is it?'], keys: ['cut to the chase', 'how much'], why: "« Aller droit au but » = **cut to the chase** ; « combien ça coûte ? » = _how much does it cost?_ ou _how much is it?_" },
    ],
  },
  {
    id: 'cv-slang', cat: 'conv', lvl: 'B2', sk: 'L', title: 'Anglais familier et argot UK / US', sub: 'gonna, mate, reckon, cheers, dude…',
    body: `
Dans les séries et la rue, l'anglais est plein de **formes réduites** et de mots familiers. Il faut les **comprendre**, et les utiliser avec prudence.
## Les formes réduites de l'oral
|Forme orale|Forme complète|
|gonna|going to|
|wanna|want to / want a|
|gotta|(have) got to|
|kinda / sorta|kind of / sort of|
|dunno|don't know|
|lemme / gimme|let me / give me|
|y'all (US Sud)|you all|
> I'm **gonna** grab a coffee. **Wanna** come?
! On les entend partout, mais on ne les **écrit** pas dans un mail professionnel.
## Britannique
|Mot|Sens|
|mate|pote|
|cheers|merci / santé / salut|
|reckon|penser, estimer|
|knackered|crevé|
|skint|fauché|
|gutted|dégoûté, très déçu|
|chuffed|ravi, content|
|quid|livre sterling (invariable : _ten quid_)|
|fancy|avoir envie de (_fancy a pint?_)|
|a cuppa|une tasse de thé|
## Américain
|Mot|Sens|
|dude / buddy|mec, pote|
|awesome|génial|
|bucks|dollars|
|to hang out|traîner ensemble|
|my bad|ma faute, désolé|
|What's up? / Sup?|Quoi de neuf ? / Salut|
! _Quid_ ne prend pas de -s : **twenty quid**, jamais _twenty quids_.
! **Cheers** n'est pas seulement « santé » : au Royaume-Uni, c'est un merci très courant.
! _Gutted_ (déçu) et _chuffed_ (ravi) sont des contraires : ne les confonds pas.
! Évite l'argot avec des inconnus ou au travail tant que tu ne maîtrises pas le registre.
`,
    ex: [
      { t: 'mcq', q: '"I lost my phone on the train yesterday." — "Oh, you must be ___."', o: ['gutted', 'chuffed', 'skint', 'buzzing'], a: 0, why: "**Gutted** (UK familier) = dégoûté, très déçu.", ow: ['', "_Chuffed_ = ravi, le contraire.", "_Skint_ = fauché ; ça ne décrit pas la déception.", "_Buzzing_ = surexcité, très content."] },
      { t: 'mcq', q: 'Au Royaume-Uni, un inconnu te tient la porte. Tu dis :', o: ['Cheers!', 'Dude!', 'Sup?', 'My bad.'], a: 0, why: "**Cheers!** = merci, très courant au Royaume-Uni.", ow: ['', "_Dude_ est une interpellation américaine (mec), pas un remerciement.", "_Sup?_ = salut, quoi de neuf (US).", "_My bad_ = c'est ma faute (US) : on s'excuse, on ne remercie pas."] },
      { t: 'mcq', q: '"That jacket cost me fifty ___."', o: ['quid', 'quids', 'bucks pounds', 'pound'], a: 0, why: "**Quid** = livre sterling, invariable : _fifty quid_.", ow: ['', "_Quid_ ne prend jamais de -s.", "_Bucks pounds_ mélange deux mots (bucks = dollars).", "_Pound_ doit être au pluriel : _fifty pounds_."] },
      { t: 'mcq', q: '"I dunno" signifie :', o: ['I don\'t know.', 'I don\'t need.', 'I\'m done now.', 'I\'m not doing it.'], a: 0, why: "**Dunno** = _don't know_.", ow: ['', "_Need_ ne fait pas partie de la contraction.", "_Done now_ ne correspond pas à la forme orale.", "_I'm not doing it_ se dirait _I'm not gonna do it_."] },
      { t: 'sort', q: 'Britannique ou américain ?', cats: ['UK', 'US'], items: [['knackered', 0], ['dude', 1], ['quid', 0], ['bucks', 1], ['chuffed', 0], ['my bad', 1], ['a cuppa', 0], ['y\'all', 1]], why: "Certains mots trahissent immédiatement l'origine du locuteur." },
      { t: 'match', q: 'Associe le mot familier britannique à son sens.', pairs: [['knackered', 'crevé'], ['skint', 'fauché'], ['chuffed', 'ravi'], ['mate', 'pote'], ['reckon', 'penser'], ['fancy', 'avoir envie de']] },
      { t: 'rewrite', task: 'Réécris en anglais standard (sans formes réduites).', src: "I dunno, I'm kinda tired. I'm gonna stay in.", a: ['I don\'t know, I\'m kind of tired. I\'m going to stay in.', 'I do not know, I am kind of tired. I am going to stay in.', 'I don\'t know, I\'m a bit tired. I\'m going to stay in.', 'I don\'t know, I\'m sort of tired. I\'m going to stay in.', 'I don\'t know, I\'m rather tired. I\'m going to stay in.'], keys: ['know', 'going to stay in'], why: "_dunno_ = don't know ; _kinda_ = kind of ; _gonna_ = going to." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Liam', t: "Alright mate? Fancy a pint after work?" },
        { who: 'B', name: 'Josh', t: "Cheers, but I can't. I'm skint till payday." },
        { who: 'A', name: 'Liam', t: "Don't worry, I'll get them in. You can buy next time." },
        { who: 'B', name: 'Josh', t: "Go on then. You're a legend!" },
      ], q: 'Why did Josh first say no?', o: ['He had no money.', 'He was too tired.', 'He doesn\'t drink beer.', 'He had to work late.'], a: 0, why: "**Skint** = fauché : il n'a pas d'argent avant le jour de paie.", ow: ['', "_Knackered_ voudrait dire fatigué ; il dit _skint_.", "Rien ne dit qu'il ne boit pas de bière ; il accepte finalement.", "Il ne parle pas de travail tardif."] },
      { t: 'retell', dlg: [
        { who: 'A', name: 'Zoe', t: "I'm absolutely knackered. I was up all night with the baby." },
        { who: 'B', name: 'Amy', t: "Oh no. D'you wanna go home early? I reckon the boss won't mind." },
        { who: 'A', name: 'Zoe', t: "Nah, I gotta finish this report first. I'll grab a cuppa and crack on." },
      ], q: 'Résume la conversation en anglais standard.', keys: [['tired', 'exhausted'], ['baby'], ['report'], ['tea', 'cup']], model: "Zoe is exhausted because she was up all night with her baby. Amy suggests she goes home early, but Zoe has to finish a report, so she'll have a cup of tea and keep working.", why: "Il faut traduire l'argot : knackered = exhausted, cuppa = cup of tea, crack on = continuer à travailler." },
      { t: 'fix', s: 'Dear Mr Brown, I\'m gonna send you the contract tomorrow.', a: ['Dear Mr Brown, I\'m going to send you the contract tomorrow.', 'Dear Mr Brown, I am going to send you the contract tomorrow.', 'Dear Mr Brown, I will send you the contract tomorrow.', 'Dear Mr Brown, I\'ll send you the contract tomorrow.'], keys: ['send you the contract tomorrow'], why: "_Gonna_ est réservé à l'oral familier ; dans un mail, on écrit **going to** ou **will**." },
      { t: 'shadow', say: "I'm gonna grab a coffee. Wanna come?", tip: "« gonna » = « gə-nə », « wanna » = « wo-nə ». Le rythme est rapide, l'accent tombe sur **grab**, **coffee** et **come**." },
      { t: 'find', text: 'Cheers for the lift, mate. I was totally knackered after the match and I reckon I\'d have fallen asleep on the bus.', q: 'Touche le mot qui signifie « crevé, épuisé ».', w: 'knackered', why: "**Knackered** (UK familier) = crevé, épuisé." },
    ],
  },
  {
    id: 'cv-british', cat: 'conv', lvl: 'C2', sk: 'L', title: 'Humour britannique et politesse indirecte', sub: '« Not bad » = excellent, « with respect » = vous avez tort',
    body: `
Les Britanniques disent rarement ce qu'ils pensent **directement**. Ils minimisent (_understatement_), ironisent et enrobent leurs critiques. Pour un francophone, le risque est de **tout prendre au premier degré**.
## L'understatement (la litote)
|Ce qu'ils disent|Ce qu'ils veulent dire|
|Not bad at all.|Excellent.|
|It's a bit chilly.|Il gèle.|
|That's a bit of a problem.|C'est une catastrophe.|
|I was slightly annoyed.|J'étais furieux.|
|It's not ideal.|C'est très mauvais.|
|He's not the brightest.|Il est bête.|
## La politesse codée
|Ce qu'ils disent|Ce qu'ils veulent dire|
|With the greatest respect…|Vous avez tort (voire : vous êtes idiot).|
|That's a brave decision.|C'est une décision folle.|
|Very interesting.|Je ne suis pas d'accord / ça ne m'intéresse pas.|
|I'll bear it in mind.|Je n'en ferai rien.|
|I hear what you say.|Je ne suis pas d'accord et je ne changerai pas d'avis.|
|Quite good.|Moyen, un peu décevant.|
|Perhaps you could think about…|Fais-le, c'est un ordre.|
|Sorry, but…|Je vais vous contredire / vous reprocher quelque chose.|
## Le sarcasme et l'ironie
> **Oh, brilliant.** (en voyant qu'il pleut) = c'est nul.
> **Lovely weather we're having.** (sous la pluie)
> **Well, that went well.** (après un échec)
L'intonation plate ou exagérée et le contexte signalent l'ironie ; le visage reste souvent impassible (_deadpan_).
## L'autodérision
> I'm not exactly an expert, but… · I'm hopeless at this sort of thing.
Se moquer de soi-même est très apprécié ; se vanter, très mal vu.
! **Quite** : en britannique, _quite good_ = « pas mal, sans plus » ; en américain, _quite good_ = « très bien ».
! **Not bad** n'est pas une critique : c'est souvent un vrai compliment.
! _Sorry_ s'emploie partout, même quand ce n'est pas ta faute (quelqu'un te bouscule : tu dis _Sorry!_).
! Les Américains sont en général plus directs : _That's awesome!_ y veut vraiment dire « génial ».
`,
    ex: [
      { t: 'mcq', q: 'Ton manager britannique dit de ton rapport : « It\'s quite good. » Il pense probablement :', o: ['It\'s OK but could be better.', 'It\'s outstanding.', 'It\'s terrible.', 'He hasn\'t read it.'], a: 0, why: "En anglais britannique, **quite good** = correct, sans plus : un compliment tiède.", ow: ['', "Pour « excellent », il dirait plutôt _really good_, voire _not bad at all_.", "Ce n'est pas une critique aussi forte.", "Rien n'indique qu'il ne l'a pas lu."] },
      { t: 'mcq', q: 'En réunion, un collègue anglais commence par « With the greatest respect… ». Il va :', o: ['strongly disagree with you', 'congratulate you', 'thank you for your work', 'agree completely'], a: 0, why: "**With the greatest respect** annonce presque toujours un désaccord fort.", ow: ['', "Pour féliciter, il dirait _Well done_ ou _Great job_.", "Rien dans la formule n'annonce un remerciement.", "C'est justement l'inverse : un désaccord."] },
      { t: 'mcq', q: 'Il neige, la voiture ne démarre pas, et ton voisin anglais dit : « Well, this is a bit inconvenient. » C\'est un exemple de :', o: ['understatement', 'exaggeration', 'compliment', 'apology'], a: 0, why: "L'**understatement** minimise une situation clairement grave ou pénible.", ow: ['', "L'exagération (_overstatement_) serait le contraire.", "Il ne complimente personne.", "Il ne s'excuse pas."] },
      { t: 'mcq', q: '« I\'ll bear it in mind » après ta suggestion signifie souvent :', o: ['Your suggestion will probably be ignored.', 'Your idea will be adopted tomorrow.', 'He wants more details now.', 'He is angry with you.'], a: 0, why: "**I'll bear it in mind** (j'en tiendrai compte) est souvent une façon polie de dire qu'on n'en fera rien.", ow: ['', "Rien ne suggère une adoption immédiate.", "Il ne demande pas de détails.", "C'est poli, pas agressif."] },
      { t: 'sort', q: 'Que veut vraiment dire le locuteur britannique ?', cats: ['c\'est positif', 'c\'est négatif'], items: [['Not bad at all.', 0, 'Litote : c\'est en fait très bien.'], ['That\'s a brave decision.', 1, 'Brave = risqué, voire insensé.'], ['Very interesting…', 1, 'Souvent : je ne suis pas d\'accord.'], ['I can\'t complain.', 0, 'Ça va plutôt bien.'], ['It\'s not ideal.', 1], ['I hear what you say.', 1], ['That\'ll do nicely.', 0, 'Ça convient très bien.'], ['It\'s not the worst idea.', 0, 'Litote : c\'est une assez bonne idée.']], why: "Les Britanniques inversent souvent le sens apparent : litote pour le positif, politesse pour le négatif." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Oliver', t: "How was your holiday in Scotland?" },
        { who: 'B', name: 'Harriet', t: "Well, it rained for nine days out of ten, the hotel lost our booking, and I sprained my ankle on the first walk." },
        { who: 'A', name: 'Oliver', t: "Oh dear." },
        { who: 'B', name: 'Harriet', t: "So, yes. Not exactly the relaxing break we'd hoped for." },
      ], q: 'How does Harriet describe her holiday?', o: ['With ironic understatement: it was terrible.', 'Enthusiastically: it was perfect.', 'Angrily, blaming Oliver.', 'Neutrally: it was average.'], a: 0, why: "Après une liste de catastrophes, _Not exactly the relaxing break we'd hoped for_ est une litote ironique.", ow: ['', "La liste (pluie, réservation perdue, entorse) contredit cette idée.", "Oliver n'y est pour rien et elle ne s'en prend pas à lui.", "Ce n'était pas moyen, c'était catastrophique ; la litote le cache."] },
      { t: 'find', text: 'The engineer looked at the smoking engine for a moment and said, quite calmly, "Hmm. That\'s a bit of a problem." The car never ran again.', q: 'Touche le mot qui, dans la litote, minimise la gravité de la situation.', w: 'bit', why: "**A bit of a problem** : _a bit_ minimise un problème en réalité énorme (la voiture ne redémarrera jamais)." },
      { t: 'rewrite', task: 'Dis la même chose à la britannique, avec une litote commençant par « It\'s not… ».', src: 'This hotel is terrible.', a: ['It\'s not the best hotel.', 'It\'s not the greatest hotel.', 'It\'s not exactly the best hotel.', 'It\'s not exactly the Ritz.', 'It\'s not the best hotel I\'ve stayed in.', 'It\'s not the best hotel I\'ve ever stayed in.', 'It\'s not ideal.', 'It\'s not exactly ideal.', 'It\'s not the nicest hotel.', 'It\'s not great.', 'It\'s not exactly great.'], keys: ["it's not"], why: "La litote nie le contraire : _It's not the best hotel_ / _not exactly the Ritz_ = c'est mauvais." },
      { t: 'fix', s: 'Thanks for your proposal, it is very bad and we refuse it.', a: ['Thanks for your proposal, but I\'m afraid it\'s not quite what we\'re looking for.', 'Thanks for your proposal, but I\'m afraid it isn\'t quite what we\'re looking for.', 'Thank you for your proposal, but I\'m afraid it\'s not quite what we\'re looking for.', 'Thanks for your proposal, but I\'m afraid we can\'t accept it.', 'Thank you for your proposal, but I\'m afraid we can\'t accept it.', 'Thanks for your proposal, but I\'m afraid we won\'t be able to accept it.'], keys: ["i'm afraid"], why: "Un refus britannique s'adoucit avec **I'm afraid** et une formulation indirecte (_not quite what we're looking for_)." },
      { t: 'cloze', q: 'Décode ce mail britannique.', text: "Hi Tom,\nThanks for the draft. It's {1} good, and there are some interesting ideas. {2} you could think about shortening the introduction? Also, with the greatest {3}, I'm not {4} sure the figures on page 3 are right.", gaps: [
        { o: ['quite', 'very', 'much', 'such'], a: 0, why: "**Quite good** = correct sans plus : le compliment est tiède." },
        { o: ['Perhaps', 'Must', 'Surely', 'Absolutely'], a: 0, why: "**Perhaps you could…** = suggestion polie qui équivaut à une consigne." },
        { a: ['respect'], why: "**With the greatest respect** annonce un désaccord." },
        { o: ['entirely', 'never', 'totally not', 'any'], a: 0, why: "**I'm not entirely sure** = je pense que c'est faux, dit poliment." },
      ] },
      { t: 'shadow', say: "Oh, brilliant. That's exactly what I needed today.", tip: "Ironie britannique : ton plat, presque las, avec un léger appui sur **brilliant** et **exactly**. Pas de sourire dans la voix." },
      { t: 'wordform', q: 'British humour often relies on ___: saying much less than you mean.', root: 'UNDERSTATE', a: ['understatement'], why: "Après _relies on_, il faut un nom : understate → **understatement** (la litote)." },
    ],
  },
  {
    id: 'cv-feelings', cat: 'conv', lvl: 'B2', sk: 'V', title: 'Sentiments et personnalité', sub: 'bored / boring, upset, moody, outgoing…',
    body: `
Pour décrire ce qu'on ressent et qui sont les gens, il faut des **adjectifs précis** et éviter les faux amis.
## -ed ou -ing ?
- **-ed** : ce que **la personne ressent** → _I'm bored, interested, tired, confused._
- **-ing** : ce qui **provoque** le sentiment → _The film is boring, interesting, tiring, confusing._
> I was **embarrassed** because my speech was so **embarrassing**.
|ressenti (-ed)|cause (-ing)|
|bored|boring|
|excited|exciting|
|disappointed|disappointing|
|annoyed|annoying|
|exhausted|exhausting|
|overwhelmed|overwhelming|
## Sentiments précis
|Au lieu de…|Dis plutôt…|
|very happy|delighted, thrilled, over the moon|
|very sad|devastated, heartbroken, down|
|very angry|furious, livid, fuming|
|a bit angry|annoyed, irritated, fed up (with)|
|worried|anxious, concerned, nervous|
|surprised|amazed, astonished, taken aback|
## Personnalité
|Positif|Négatif|
|outgoing (sociable)|bossy (autoritaire)|
|easy-going (facile à vivre)|moody (lunatique)|
|reliable (fiable)|stubborn (têtu)|
|thoughtful (attentionné)|selfish (égoïste)|
|hard-working (travailleur)|lazy (paresseux)|
|down-to-earth (les pieds sur terre)|big-headed (prétentieux)|
! **Sensible** = raisonnable ; « sensible » = **sensitive**.
! **Sympathetic** = compatissant ; « sympathique » = **nice**, **friendly**, **likeable**.
! **Excited** = enthousiaste, impatient (pas de sens sexuel, contrairement à « excité »).
! **Upset** = contrarié, peiné (pas « vexé » au sens d'orgueil blessé seulement ; on dit aussi _offended_).
! _Nervous_ = anxieux, stressé ; « nerveux » au sens d'irritable = _edgy_, _irritable_.
! **I'm boring** = je suis ennuyeux (pour les autres !). « Je m'ennuie » = **I'm bored**.
`,
    ex: [
      { t: 'mcq', q: 'The lecture went on for three hours. I was so ___.', o: ['bored', 'boring', 'bore', 'boredom'], a: 0, why: "On décrit ce que **la personne ressent** : adjectif en **-ed** → _bored_.", ow: ['', "_Boring_ décrit la conférence (la cause), pas le ressenti ; _I was boring_ = j'étais ennuyeux.", "_Bore_ est un verbe ou un nom (un raseur).", "_Boredom_ est le nom (l'ennui)."] },
      { t: 'mcq', q: 'My new colleague is really ___. Everyone likes her.', o: ['nice', 'sympathetic', 'sensible', 'sympathic'], a: 0, why: "« Sympathique » se dit **nice** (ou _friendly_, _likeable_).", ow: ['', "_Sympathetic_ = compatissant, faux ami.", "_Sensible_ = raisonnable, faux ami.", "_Sympathic_ n'existe pas."] },
      { t: 'mcq', q: 'He never changes his mind, even when he\'s clearly wrong. He\'s so ___.', o: ['stubborn', 'moody', 'reliable', 'outgoing'], a: 0, why: "**Stubborn** = têtu, entêté.", ow: ['', "_Moody_ = lunatique, d'humeur changeante.", "_Reliable_ = fiable, qualité positive.", "_Outgoing_ = sociable, extraverti."] },
      { t: 'mcq', q: 'She was ___ when she heard she\'d got the job.', o: ['over the moon', 'fed up', 'taken aback by disappointment', 'down'], a: 0, why: "**Over the moon** = ravi, aux anges : logique quand on obtient un poste.", ow: ['', "_Fed up_ = en avoir marre.", "_Taken aback_ = décontenancé ; ici l'ajout « by disappointment » ne colle pas à une bonne nouvelle.", "_Down_ = déprimé."] },
      { t: 'wordform', q: 'The instructions were really ___; nobody knew what to do.', root: 'CONFUSE', a: ['confusing'], why: "Les instructions **provoquent** la confusion : adjectif en **-ing** → _confusing_." },
      { t: 'wordform', q: 'I\'m ___ with my job. I\'ve been doing the same thing for ten years.', root: 'SATISFY', a: ['dissatisfied', 'unsatisfied'], why: "Il faut un adjectif négatif décrivant le ressenti : **dissatisfied** (le plus courant) ou _unsatisfied_." },
      { t: 'sort', q: 'Qualité ou défaut ?', cats: ['qualité', 'défaut'], items: [['easy-going', 0], ['big-headed', 1], ['thoughtful', 0], ['selfish', 1], ['down-to-earth', 0], ['bossy', 1], ['reliable', 0], ['moody', 1]], why: "Ces adjectifs de personnalité sont très fréquents à l'oral ; attention aux composés à trait d'union." },
      { t: 'fix', s: 'I am very excited to meet you, you are so sympathetic!', a: ['I am very excited to meet you, you are so nice!', 'I\'m very excited to meet you, you\'re so nice!', 'I am very excited to meet you, you are so friendly!', 'I\'m very excited to meet you, you\'re so friendly!', 'I am very excited to meet you, you are so likeable!', 'I am really excited to meet you, you are so nice!'], why: "_Sympathetic_ = compatissant. Pour « sympathique » : **nice**, **friendly**, **likeable**. (_Excited_ est ici correct : enthousiaste.)" },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Anna', t: "How's your new flatmate?" },
        { who: 'B', name: 'Chloe', t: "She's lovely, really easy-going. But she's a bit moody in the mornings; you can't talk to her before her coffee." },
        { who: 'A', name: 'Anna', t: "Ha! Sounds like me." },
        { who: 'B', name: 'Chloe', t: "And she's so thoughtful. She left me flowers when I was down last week." },
      ], q: 'Which word best sums up Chloe\'s overall opinion of her flatmate?', o: ['Positive', 'Negative', 'Indifferent', 'Furious'], a: 0, why: "_lovely_, _easy-going_, _thoughtful_ : l'avis est très positif, avec un petit bémol (_moody in the mornings_).", ow: ['', "Un seul petit défaut (le matin) ; le reste est très positif.", "Elle en parle avec chaleur, pas avec indifférence.", "Rien n'indique de colère."] },
      { t: 'match', q: 'Associe l\'adjectif fort à son sens.', pairs: [['devastated', 'anéanti'], ['livid', 'furieux'], ['thrilled', 'ravi'], ['astonished', 'stupéfait'], ['fed up', 'qui en a marre'], ['anxious', 'anxieux']] },
      { t: 'trans', fr: "Je m'ennuie, ce film est vraiment ennuyeux.", a: ['I\'m bored, this film is really boring.', 'I am bored, this film is really boring.', 'I\'m bored; this film is really boring.', 'I\'m bored, this movie is really boring.', 'I am bored, this movie is really boring.', 'I\'m bored. This film is really boring.', 'I\'m bored. This movie is really boring.'], keys: ['bored', 'boring'], why: "Le ressenti → **bored** ; la cause → **boring**. « Film » = _film_ (UK) ou _movie_ (US)." },
      { t: 'shadow', say: "I was absolutely gutted, but I'm over it now.", tip: "Accent fort sur **absolutely** et **gutted** ; « over it » se lie : « ow-və-rit »." },
    ],
  },
  {
    id: 'cv-health', cat: 'conv', lvl: 'B1', sk: 'L', title: 'Santé : chez le médecin, à la pharmacie', sub: 'I\'ve got a sore throat, prescription, side effects…',
    body: `
Décrire ses symptômes clairement est essentiel. Au Royaume-Uni, on consulte son **GP** (_general practitioner_, médecin généraliste) ; aux États-Unis, son _doctor_ ou _physician_.
## Décrire ses symptômes
> I've got / I have **a headache**, **a sore throat**, **a temperature** (UK) / **a fever** (US), **a cough**, **a cold**.
> My back **hurts**. · My knee **aches**. · I feel **sick** (nausée, UK) / I feel **dizzy** (vertiges).
> I've **been feeling** tired **for** a week. (present perfect continuous + for)
> I think I've **sprained** my ankle. · I've **cut** my finger. · I've been **stung** by a bee.
|-ache|douleur continue|
|headache|mal de tête|
|stomach ache|mal au ventre|
|toothache|mal de dents|
|backache|mal au dos|
## Chez le médecin
> I'd like to **make an appointment** with Dr Patel.
> What seems to be the problem? · How long have you had these symptoms?
> I'll **give you a prescription**. (une ordonnance)
> Are you **allergic to** anything? · Are you **taking any medication**?
## À la pharmacie (chemist's UK / pharmacy, drugstore US)
> Can you recommend something **for** a cough?
> Do I need a prescription for this? · Is it available **over the counter**? (sans ordonnance)
> Take **two tablets** **three times a day** **after meals**.
> Are there any **side effects**? (effets secondaires) · It may cause **drowsiness**.
! « J'ai mal à la tête » = **I've got a headache**, pas _I have mal_… ni _My head hurts me_.
! **I feel sick** (UK) = j'ai la nausée ; **I'm sick** (US) = je suis malade. « Être malade » (UK) = _I'm ill_ / _I'm not well_.
! « Un médicament » = **a medicine** / **some medication** ; _drug_ existe mais évoque souvent la drogue.
! « Une ordonnance » = **a prescription** (pas _an ordinance_). « Prescrire » = _prescribe_.
! On a mal **à** = _a pain in my chest_ ; on dit _I've got a pain in my…_
! **Temperature** (UK) = fièvre : _I've got a temperature_ = j'ai de la fièvre.
`,
    ex: [
      { t: 'mcq', q: 'Comment dire « J\'ai de la fièvre » en anglais britannique ?', o: ['I\'ve got a temperature.', 'I have a fever of temperature.', 'I am fever.', 'I have hot.'], a: 0, why: "En anglais britannique : **I've got a temperature** (en américain : _I have a fever_).", ow: ['', "_A fever of temperature_ n'a pas de sens.", "_I am fever_ est agrammatical.", "_I have hot_ est un calque fautif ; « j'ai chaud » = _I'm hot_."] },
      { t: 'mcq', q: 'I\'ve ___ a sore throat for three days.', o: ['had', 'have', 'got', 'been'], a: 0, why: "Durée jusqu'à maintenant avec **for** → present perfect : _I've had_.", ow: ['', "_I've have_ est incorrect : il faut le participe passé.", "_I've got … for three days_ ne marque pas la durée ; _have got_ n'a pas de present perfect en ce sens.", "_I've been a sore throat_ = j'ai été un mal de gorge : absurde."] },
      { t: 'mcq', q: 'Can I buy this cream ___, or do I need a prescription?', o: ['over the counter', 'under the table', 'on the counter', 'behind the desk'], a: 0, why: "**Over the counter** = en vente libre, sans ordonnance.", ow: ['', "_Under the table_ = au noir, illégalement.", "_On the counter_ = posé sur le comptoir (sens littéral).", "_Behind the desk_ n'a pas de sens ici."] },
      { t: 'mcq', q: '« J\'ai la nausée » (anglais britannique) :', o: ['I feel sick.', 'I am sick of it.', 'I have nausea feeling.', 'I am ill of stomach.'], a: 0, why: "En britannique, **I feel sick** = j'ai envie de vomir.", ow: ['', "_I'm sick of it_ = j'en ai marre.", "_Nausea feeling_ n'est pas naturel ; on dirait _I feel nauseous_.", "_Ill of stomach_ est un calque incorrect."] },
      { t: 'gap', q: 'The doctor gave me a ___ for antibiotics.', a: ['prescription'], why: "« Une ordonnance » = **a prescription**." },
      { t: 'gap', q: 'Take two tablets three ___ a day, after meals.', a: ['times'], why: "« Trois fois par jour » = **three times a day**." },
      { t: 'sort', q: 'Qui dit quoi ?', cats: ['patient', 'médecin / pharmacien'], items: [['I\'ve been feeling dizzy since Monday.', 0], ['What seems to be the problem?', 1], ['Are you allergic to anything?', 1], ['Is it available over the counter?', 0], ['I\'ll write you a prescription.', 1], ['Are there any side effects?', 0], ['Take this twice a day with food.', 1], ['I think I\'ve sprained my wrist.', 0]], why: "Repérer les rôles aide à préparer ses propres phrases chez le médecin." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Pharmacist', t: "Hello, how can I help?" },
        { who: 'B', name: 'Customer', t: "I've got a really bad cough and a runny nose. Can you recommend something?" },
        { who: 'A', name: 'Pharmacist', t: "This syrup is good. Take ten millilitres every four hours. It may make you drowsy, though, so don't drive after taking it." },
        { who: 'B', name: 'Customer', t: "Oh. I need to drive to work. Is there an alternative?" },
        { who: 'A', name: 'Pharmacist', t: "Yes, this one's non-drowsy. It's a little more expensive." },
      ], q: 'Why does the customer ask for another product?', o: ['The first one could make him sleepy and he has to drive.', 'The first one is too expensive.', 'He is allergic to the syrup.', 'He needs a prescription for it.'], a: 0, why: "_It may make you drowsy… don't drive_ / _I need to drive to work_ : le sirop risque d'endormir.", ow: ['', "C'est l'alternative qui est plus chère, pas le premier sirop.", "Aucune allergie n'est mentionnée.", "Les deux produits sont en vente libre."] },
      { t: 'fix', s: 'I have mal to my back since yesterday.', a: ['I\'ve had backache since yesterday.', 'I have had backache since yesterday.', 'I\'ve had a backache since yesterday.', 'I\'ve had back pain since yesterday.', 'My back has been hurting since yesterday.', 'My back has hurt since yesterday.', 'I\'ve had a bad back since yesterday.', 'I\'ve had a pain in my back since yesterday.'], why: "« Avoir mal au dos » = **have backache** / **my back hurts** ; avec _since_, on emploie le present perfect." },
      { t: 'trans', fr: "Est-ce que ce médicament a des effets secondaires ?", a: ['Does this medicine have any side effects?', 'Does this medication have any side effects?', 'Does this medicine have side effects?', 'Does this medication have side effects?', 'Are there any side effects with this medicine?', 'Are there any side effects with this medication?', 'Has this medicine got any side effects?'], keys: ['side effects'], why: "« Effets secondaires » = **side effects** ; « médicament » = _medicine_ ou _medication_ (évite _drug_)." },
      { t: 'shadow', say: "I've had a sore throat and a temperature since Tuesday.", tip: "« sore throat » : le th est sourd (langue entre les dents) ; « temperature » se dit en trois syllabes, « TEM-prə-tchə »." },
      { t: 'find', text: 'Take one tablet every eight hours. Do not exceed the stated dose. This medicine may cause drowsiness; if affected, do not drive or operate machinery.', q: 'Touche le mot qui signifie « somnolence ».', w: 'drowsiness', why: "**Drowsiness** = somnolence (adjectif : _drowsy_). Mention très fréquente sur les notices." },
    ],
  },
  {
    id: 'cv-travel', cat: 'conv', lvl: 'B1', sk: 'L', title: 'En voyage : hôtel, aéroport, location', sub: 'check in, boarding pass, the AC isn\'t working…',
    body: `
Voyager, c'est surtout savoir **demander**, **réserver** et **se plaindre** poliment.
## À l'aéroport
|Mot|Sens|
|check in / check-in desk|enregistrement / comptoir d'enregistrement|
|boarding pass|carte d'embarquement|
|hand luggage / carry-on (US)|bagage cabine|
|hold luggage / checked bag|bagage en soute|
|gate|porte d'embarquement|
|delayed / cancelled|retardé / annulé|
|connecting flight|correspondance|
|baggage reclaim (UK) / baggage claim (US)|retrait des bagages|
> Is this flight **on time**? · My luggage **hasn't arrived**. · I've **missed my connection**.
## À l'hôtel
> I've **booked** a double room **for** three nights **under the name** Martin.
> What time is **check-out**? · Is breakfast **included**?
> Could I have **a late check-out**? · Could you **call me a taxi**?
## Signaler un problème
> The air conditioning **isn't working**. · There's **no hot water**.
> The room is **next to the lift** and it's very noisy. · Could I **change rooms**?
> **I'm afraid** there's a problem with my bill. · I was **charged twice**.
## Louer une voiture
> I'd like to **hire** (UK) / **rent** (US) a car for a week.
> Is **insurance** included? · Is there **unlimited mileage**? · Do I return it **with a full tank**?
! « Réserver » = **book** (ou _reserve_) ; on dit _I've booked a table/room_, jamais _I've reserved me_.
! **Location** est un faux ami : il veut dire « emplacement ». « Location de voiture » = **car hire** (UK) / **car rental** (US).
! « Rater » un avion = **miss**, pas _lose_ (_lose_ = perdre).
! **Luggage** et **baggage** sont indénombrables : _my luggage is_, jamais _luggages_. Pour compter : _two bags_, _three pieces of luggage_.
! « Il n'y a pas d'eau chaude » = **There's no hot water** ; « l'eau chaude ne marche pas » = _The hot water isn't working_.
`,
    ex: [
      { t: 'mcq', q: 'Our flight was ___ because of the storm, so we spent the night at the airport.', o: ['cancelled', 'lost', 'missed', 'booked'], a: 0, why: "**Cancelled** = annulé (US : _canceled_).", ow: ['', "On perd (_lose_) un objet, pas un vol.", "_Missed_ = raté par le passager ; la tempête annule, elle ne « rate » pas.", "_Booked_ = réservé : pas de raison de dormir à l'aéroport."] },
      { t: 'mcq', q: 'How many ___ are you checking in?', o: ['bags', 'luggages', 'baggages', 'luggage'], a: 0, why: "_Luggage_ est indénombrable ; pour compter, on dit **bags** (ou _pieces of luggage_).", ow: ['', "_Luggages_ n'existe pas : indénombrable.", "_Baggages_ n'existe pas non plus.", "_How many luggage_ est incorrect : _many_ demande un dénombrable."] },
      { t: 'mcq', q: 'I\'d like to ___ a car for the weekend.', o: ['hire', 'locate', 'lend', 'borrow'], a: 0, why: "« Louer » (comme client) = **hire** (UK) ou **rent**.", ow: ['', "_Locate_ = localiser, trouver l'emplacement.", "_Lend_ = prêter (on donne).", "_Borrow_ = emprunter, sans payer ; on ne loue pas."] },
      { t: 'mcq', q: 'The receptionist says: "Could I see your passport, please?" You answer:', o: ['Sure, here you are.', 'Yes, you could.', 'Yes, I see.', 'Of course, take.'], a: 0, why: "**Here you are** / _Here you go_ = tenez, voilà (en tendant un objet).", ow: ['', "_Yes, you could_ répond littéralement à la question, ce qui sonne bizarre et impoli.", "_I see_ = je comprends.", "_Take_ seul est sec ; on dit _Here you are_."] },
      { t: 'gap', q: 'I\'ve booked a room ___ the name of Dupont.', a: ['under', 'in'], why: "« Au nom de » = **under the name (of)** ou _in the name of_." },
      { t: 'gap', q: 'Excuse me, the air conditioning in my room isn\'t ___.', a: ['working'], why: "« Ne marche pas » = **isn't working** (aussi _doesn't work_)." },
      { t: 'sort', q: 'Aéroport ou hôtel ?', cats: ['aéroport', 'hôtel'], items: [['boarding pass', 0], ['check-out time', 1], ['baggage reclaim', 0], ['room service', 1], ['connecting flight', 0], ['late check-out', 1], ['departure gate', 0], ['wake-up call', 1]], why: "Classer le vocabulaire par lieu aide à le retrouver au bon moment." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Guest', t: "Hi, I'm in room 214. I'm afraid there's a problem: there's no hot water in the shower." },
        { who: 'B', name: 'Receptionist', t: "I'm so sorry about that. Our engineer is off today. Would you like to move to another room?" },
        { who: 'A', name: 'Guest', t: "Yes, please, as long as it's not next to the lift. The last one was very noisy." },
        { who: 'B', name: 'Receptionist', t: "Of course. Room 309 is quiet and has a view of the park. I'll bring you the key." },
      ], q: 'Why does the guest get room 309?', o: ['His shower has no hot water and he wants a quiet room.', 'He wants a park view.', 'His room was too small.', 'He wants a room next to the lift.'], a: 0, why: "Problème d'eau chaude + demande d'une chambre loin de l'ascenseur ; la 309 est calme.", ow: ['', "La vue sur le parc est un bonus proposé, pas sa demande.", "La taille de la chambre n'est pas évoquée.", "C'est justement ce qu'il veut éviter."] },
      { t: 'fix', s: 'We lost our flight because the taxi was late.', a: ['We missed our flight because the taxi was late.', 'We missed our plane because the taxi was late.'], keys: ['missed'], why: "« Rater » un avion, un train = **miss** ; _lose_ = perdre (un objet)." },
      { t: 'cloze', q: 'Complète la demande de location.', text: "Hello, I'd like to {1} a car for five days. Is insurance {2}? And do I have to return it with a {3} tank? Also, is there unlimited {4}?", gaps: [
        { o: ['hire', 'locate', 'lend', 'take on'], a: 0, why: "**Hire a car** (UK) = louer une voiture (US : _rent_)." },
        { o: ['included', 'including', 'inclusive of', 'contained'], a: 0, why: "**Is insurance included?** = l'assurance est-elle comprise ?" },
        { a: ['full'], why: "**With a full tank** = avec le plein." },
        { o: ['mileage', 'kilometring', 'distance travel', 'roads'], a: 0, why: "**Unlimited mileage** = kilométrage illimité." },
      ] },
      { t: 'trans', fr: "J'ai été débité deux fois pour la même nuit.", a: ['I\'ve been charged twice for the same night.', 'I have been charged twice for the same night.', 'I was charged twice for the same night.'], keys: ['charged twice', 'same night'], why: "« Débiter, facturer » = **charge** ; « deux fois » = _twice_." },
      { t: 'shadow', say: "I'm afraid there's a problem with my room. Could I possibly change?", tip: "« I'm afraid » se dit d'un souffle, « aïm-ə-FRAID ». « Could I possibly » : ton doux et montant, c'est une demande polie." },
    ],
  },
  {
    id: 'cv-restaurant', cat: 'conv', lvl: 'B1', sk: 'L', title: 'Au restaurant et entre amis', sub: 'inviter, refuser poliment, partager l\'addition',
    body: `
Sortir, inviter, refuser, payer : autant de situations où la **politesse** anglaise compte autant que le vocabulaire.
## Inviter et proposer
> **Do you fancy** going for a curry on Friday? (UK familier)
> **Would you like to** come round for dinner?
> **How about** / **What about** trying that new Thai place?
> **Are you free** on Saturday?
## Accepter / refuser poliment
|Accepter|Refuser poliment|
|I'd love to!|I'd love to, but I'm afraid I can't.|
|Sounds great!|That's really kind, but I've already got plans.|
|Count me in!|I'm not sure I can make it.|
|Why not?|Can I take a rain check? (US : une autre fois ?)|
! Refuser par un simple _No_ est très brutal : on remercie, on s'excuse, on donne une raison.
## Au restaurant
> Have you got a table for four? · We've **booked** a table **for** eight o'clock.
> Could we see the **menu** / the **wine list**, please?
> I'll **have** the salmon. · **Could I have** the steak, **medium rare**?
> Is this dish **spicy**? · I'm **vegetarian** / **allergic to nuts**.
> Could we have **the bill** (UK) / **the check** (US), please?
## Payer
> **It's on me.** / **My treat.** (C'est moi qui invite.)
> **Shall we split the bill?** / **Let's go halves.** (moitié-moitié)
> Is **service included**? · **Keep the change.**
! « Je vais prendre… » = **I'll have…**, pas _I take…_ ni _I will take_ (compréhensible mais moins naturel).
! **Menu** = la carte ; « le menu à prix fixe » = **the set menu**. « Entrée » = **starter** (UK) / **appetizer** (US) ; aux États-Unis, _entrée_ = le **plat principal** !
! « L'addition » = **the bill** (UK) / **the check** (US), jamais _the addition_.
! Au Royaume-Uni, le pourboire tourne autour de 10–12,5 % (souvent inclus : _service charge_) ; aux États-Unis, 15–20 % est attendu.
`,
    ex: [
      { t: 'mcq', q: '« Ça te dit d\'aller au cinéma ce soir ? »', o: ['Do you fancy going to the cinema tonight?', 'Does it tell you to go to the cinema tonight?', 'Do you fancy to go to the cinema tonight?', 'You say cinema tonight?'], a: 0, why: "**Do you fancy + -ing?** = ça te dit de… ? (UK familier).", ow: ['', "Calque mot à mot de « ça te dit » : incompréhensible.", "_Fancy_ est suivi de **-ing**, pas de _to_.", "Calque familier incompréhensible en anglais."] },
      { t: 'mcq', q: 'Quel refus est le plus naturel et poli ?', o: ['I\'d love to, but I\'m afraid I\'ve already got plans.', 'No, I don\'t want.', 'Impossible for me.', 'No thanks, I am not interested by you.'], a: 0, why: "Structure polie : enthousiasme (**I'd love to**) + regret (**I'm afraid**) + raison.", ow: ['', "_No, I don't want_ est brutal et incomplet (il manque _to_).", "_Impossible for me_ est un calque sec.", "_Not interested by you_ est blessant et la préposition correcte est _in_."] },
      { t: 'mcq', q: 'The waiter asks: "Are you ready to order?" You say:', o: ['Yes, I\'ll have the soup, please.', 'Yes, I take the soup.', 'Yes, give me soup.', 'Yes, I am going to take a soup.'], a: 0, why: "**I'll have…** est la formule naturelle pour commander.", ow: ['', "_I take_ est un calque du français ; le présent simple n'est pas naturel ici.", "_Give me_ est impoli.", "_I'm going to take a soup_ est maladroit ; on dit _I'll have the soup_."] },
      { t: 'mcq', q: 'Ton ami veut payer, mais tu insistes pour inviter. Tu dis :', o: ['No, no, it\'s on me.', 'No, it\'s for me.', 'No, I invite.', 'No, it\'s my invitation.'], a: 0, why: "**It's on me** / _My treat_ = c'est moi qui invite.", ow: ['', "_It's for me_ = c'est pour moi (à qui est destiné quelque chose).", "_I invite_ est un calque : on dit _It's on me_.", "_My invitation_ désigne la carte ou l'invitation, pas le paiement."] },
      { t: 'gap', q: 'Shall we ___ the bill? — Sure, that\'s fair.', a: ['split'], why: "**Split the bill** = partager l'addition." },
      { t: 'gap', q: 'Could we have the ___, please? (l\'addition, UK)', a: ['bill'], why: "« L'addition » = **the bill** (UK) ; en américain : _the check_." },
      { t: 'sort', q: 'Accepter ou refuser ?', cats: ['accepter', 'refuser'], items: [['Count me in!', 0], ['Can I take a rain check?', 1, 'Une autre fois ? (US)'], ['Sounds great!', 0], ['I\'m not sure I can make it.', 1], ['I\'d love to!', 0], ['That\'s kind, but I\'ve got plans.', 1], ['Why not?', 0], ['I\'ll have to pass, I\'m afraid.', 1, 'Pass = décliner.']], why: "Un refus anglais contient presque toujours un adoucisseur (I'm afraid, kind, not sure)." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Waiter', t: "Are you ready to order?" },
        { who: 'B', name: 'Nadia', t: "Yes. Is the chicken curry very spicy?" },
        { who: 'A', name: 'Waiter', t: "It's quite hot, I'm afraid. The korma is much milder." },
        { who: 'B', name: 'Nadia', t: "I'll have the korma, then. And could I have some tap water, please?" },
      ], q: 'Why does Nadia choose the korma?', o: ['It is less spicy.', 'It is cheaper.', 'She is vegetarian.', 'The curry is not available.'], a: 0, why: "_The korma is much milder_ : beaucoup moins épicé.", ow: ['', "Le prix n'est pas mentionné.", "Rien n'indique qu'elle soit végétarienne.", "Le curry est disponible, mais très épicé."] },
      { t: 'fix', s: 'Excuse me, can we have the addition, please?', a: ['Excuse me, can we have the bill, please?', 'Excuse me, could we have the bill, please?', 'Excuse me, can we have the check, please?', 'Excuse me, could we have the check, please?'], why: "« L'addition » = **the bill** (UK) / **the check** (US)." },
      { t: 'trans', fr: "Merci beaucoup pour l'invitation, mais je ne pourrai pas venir.", a: ['Thanks a lot for the invitation, but I won\'t be able to come.', 'Thank you very much for the invitation, but I won\'t be able to come.', 'Thank you so much for the invitation, but I won\'t be able to come.', 'Thanks a lot for the invitation, but I won\'t be able to make it.', 'Thank you very much for the invitation, but I won\'t be able to make it.', 'Thank you so much for the invitation, but I won\'t be able to make it.', 'Thanks so much for the invitation, but I won\'t be able to make it.', 'Thanks so much for the invitation, but I won\'t be able to come.', 'Thank you very much for the invitation, but I can\'t come.', 'Thanks a lot for the invitation, but I can\'t make it.'], keys: ['for the invitation', 'but'], why: "« Je ne pourrai pas » = **I won't be able to** ; « venir » à un événement = _come_ ou **make it**." },
      { t: 'find', text: 'Dinner was lovely. When the bill came, Tom grabbed it and said, "Put your wallet away, this is my treat." We left a generous tip.', q: 'Touche le mot qui, dans l\'expression, signifie « c\'est moi qui invite ».', w: 'treat', why: "**My treat** = c'est moi qui régale, c'est ma tournée." },
      { t: 'shadow', say: "That's really kind of you, but I'm afraid I can't make it this time.", tip: "« kind of you » se lie : « kaïn-də-vyou ». Ton chaleureux sur **really kind**, puis plus doux et descendant pour le refus." },
    ],
  },
  {
    id: 'cv-debate', cat: 'conv', lvl: 'C1', sk: 'W', title: 'Débattre et argumenter', sub: 'Admittedly… / That may be true, but… / On the contrary',
    body: `
Un bon débat en anglais repose sur trois gestes : **affirmer**, **concéder** et **contre-argumenter**, avec élégance.
## Présenter un argument
> **The main reason is that**… · **One argument in favour of** this is…
> **What's more**, … / **On top of that**, … (de plus, à l'oral)
> **Take** Sweden, **for example**. · **Studies suggest that**…
## Concéder (reconnaître un point)
|Expression|Effet|
|Admittedly, …|Certes, …|
|That may be true, but…|C'est peut-être vrai, mais…|
|I'll grant you that…|Je vous l'accorde…|
|Granted, … / True, …|Certes|
|Fair enough, but…|D'accord, mais…|
|I accept that…, however…|J'admets que…, cependant…|
## Contre-argumenter
> **On the other hand**, … (d'un autre côté : pour comparer deux aspects)
> **On the contrary**, … (au contraire : pour contredire)
> **Even so**, … · **All the same**, … (malgré tout)
> **That's beside the point.** (là n'est pas la question)
> **That doesn't necessarily mean that**…
> **Surely** we can't just ignore… (question rhétorique, surprise)
## Garder la parole / la reprendre
> **If I could just finish**… · **Let me finish my point.**
> **Can I come in here?** · **Sorry to interrupt, but**…
## Conclure
> **All things considered**, … · **At the end of the day**, … (oral) · **On balance**, …
! **On the contrary** ≠ **on the other hand** : le premier contredit, le second ajoute un autre aspect.
! **Surely** n'est pas « sûrement » : il exprime la surprise ou l'incrédulité (_Surely you don't believe that?_). « Sûrement » = _probably_.
! **Actually** pour contredire poliment : _Actually, that's not quite true._
! « Par contre » ≠ _by contrast_ dans la conversation : préfère _but_, _however_ ou _on the other hand_.
! **Argument** = aussi « dispute » : _we had an argument_ = on s'est disputés.
`,
    ex: [
      { t: 'mcq', q: '"Electric cars are expensive." — "___, but they\'re much cheaper to run."', o: ['Admittedly', 'On the contrary', 'Surely', 'Moreover'], a: 0, why: "**Admittedly** = certes : on concède un point avant de le contrebalancer.", ow: ['', "_On the contrary_ contredirait l'idée qu'elles sont chères, or le locuteur l'accepte.", "_Surely_ exprime l'incrédulité, pas la concession.", "_Moreover_ ajoute un argument dans le même sens."] },
      { t: 'mcq', q: '"You must hate the countryside." — "___, I love it. I go hiking every weekend."', o: ['On the contrary', 'On the other hand', 'Admittedly', 'Even so'], a: 0, why: "**On the contrary** contredit directement l'affirmation précédente.", ow: ['', "_On the other hand_ introduirait un autre aspect, pas une contradiction.", "_Admittedly_ concède, il n'y a rien à concéder ici.", "_Even so_ = malgré tout ; ne marque pas la contradiction directe."] },
      { t: 'mcq', q: '___ you don\'t think we should cancel the whole festival because of one complaint?', o: ['Surely', 'Certainly', 'Sure', 'Surely that'], a: 0, why: "**Surely** en début de question rhétorique exprime l'incrédulité : « Vous ne pensez quand même pas que… ? »", ow: ['', "_Certainly_ = certainement ; ne marque pas l'incrédulité.", "_Sure_ en tête serait très familier et changerait le sens (affirmation).", "_Surely that_ rend la phrase agrammaticale."] },
      { t: 'gap', q: 'I\'ll ___ you that the plan is risky, but doing nothing is even riskier.', a: ['grant'], why: "**I'll grant you that** = je vous l'accorde." },
      { t: 'gap', q: 'All things ___, I think the benefits outweigh the costs.', a: ['considered'], why: "**All things considered** = tout bien considéré." },
      { t: 'sort', q: 'Fonction de chaque expression ?', cats: ['concéder', 'contre-argumenter', 'conclure'], items: [['Admittedly, …', 0], ['That may be true, but…', 0], ['That doesn\'t necessarily mean…', 1], ['On balance, …', 2], ['Granted, …', 0], ['That\'s beside the point.', 1], ['All things considered, …', 2], ['Even so, …', 1]], why: "Concéder puis contre-argumenter rend un raisonnement plus convaincant." },
      { t: 'fix', s: 'Smoking is bad for you. By contrast, it\'s also very expensive.', a: ['Smoking is bad for you. What\'s more, it\'s also very expensive.', 'Smoking is bad for you. Moreover, it\'s also very expensive.', 'Smoking is bad for you. On top of that, it\'s also very expensive.', 'Smoking is bad for you. Besides, it\'s also very expensive.', 'Smoking is bad for you. Furthermore, it\'s also very expensive.', 'Smoking is bad for you. In addition, it\'s also very expensive.'], why: "Les deux idées vont dans le même sens : il faut un connecteur d'**addition** (_What's more_, _Moreover_), pas d'opposition." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Ruth', t: "The city should ban cars from the centre. Air pollution is at record levels." },
        { who: 'B', name: 'Greg', t: "I'll grant you that pollution is a problem. Even so, a total ban would kill local shops. People won't come in by bus with heavy shopping." },
        { who: 'A', name: 'Ruth', t: "That doesn't necessarily follow. Cities like Ghent banned cars and footfall actually went up." },
      ], q: 'What is Greg\'s position?', o: ['He accepts there is pollution but opposes a total ban.', 'He fully supports the ban.', 'He denies there is any pollution.', 'He thinks buses should be banned.'], a: 0, why: "_I'll grant you that pollution is a problem_ (concession) + _Even so, a total ban would kill local shops_ (contre-argument).", ow: ['', "Il s'oppose à l'interdiction totale.", "Il reconnaît au contraire le problème de pollution.", "Il parle des bus comme d'une alternative peu pratique, pas d'une interdiction."] },
      { t: 'retell', say: "Supporters of a four-day week argue that it boosts productivity and wellbeing. Critics, however, point out that it doesn't suit every sector, especially hospitals and shops, which need staff every day. On balance, trials suggest it can work for office jobs.", q: 'Résume les deux positions et la conclusion.', keys: [['productivity', 'productive', 'wellbeing', 'well-being'], ['sector', 'hospitals', 'shops', 'every job', 'all jobs'], ['office']], model: 'Supporters say a four-day week makes people more productive and happier, but critics say it does not suit every sector, like hospitals and shops. On balance, it seems to work for office jobs.', why: "Un bon résumé de débat donne l'argument pour, l'argument contre et la conclusion nuancée." },
      { t: 'rewrite', task: 'Ajoute une concession avec « That may be true, but… ».', src: 'Tourism brings money. It also destroys local culture.', a: ['That may be true, but it also destroys local culture.', 'Tourism brings money. That may be true, but it also destroys local culture.', 'That may be true, but tourism also destroys local culture.'], keys: ['that may be true, but'], why: "**That may be true, but…** reconnaît l'argument adverse avant d'apporter le sien." },
      { t: 'trans', fr: "Là n'est pas la question : le vrai problème, c'est le coût.", a: ['That\'s beside the point: the real problem is the cost.', 'That is beside the point: the real problem is the cost.', 'That\'s beside the point. The real problem is the cost.', 'That\'s beside the point: the real issue is the cost.', 'That\'s beside the point. The real issue is the cost.', 'That\'s not the point: the real problem is the cost.', 'That\'s not the point. The real problem is the cost.', 'That\'s not the point: the real issue is the cost.'], keys: ['the point', 'the cost'], why: "« Là n'est pas la question » = **That's beside the point** (ou _That's not the point_)." },
      { t: 'shadow', say: "Admittedly, it's expensive. Even so, I think it's worth it.", tip: "Petite pause après **Admittedly** et **Even so** (virgule = respiration). Accent sur **worth**." },
    ],
  },
  {
    id: 'cv-discourse', cat: 'conv', lvl: 'C1', sk: 'L', title: 'Les mots de liaison de l\'oral', sub: 'anyway, by the way, mind you, actually, I mean…',
    body: `
À l'oral, les natifs ponctuent leurs phrases de petits **marqueurs de discours**. Ils ne changent pas le sens, mais ils organisent la conversation et donnent un ton naturel.
## Changer de sujet ou y revenir
|Marqueur|Usage|
|By the way, …|au fait (nouveau sujet secondaire)|
|Anyway, …|bref, enfin bref (revenir au sujet / conclure)|
|Speaking of… / Talking of…|à propos de…|
|Where was I?|où en étais-je ?|
|As I was saying, …|comme je disais…|
## Nuancer, corriger, préciser
|Marqueur|Usage|
|Actually, …|en fait (corrige, contredit poliment, surprend)|
|I mean, …|enfin, je veux dire (précise, se corrige)|
|Mind you, …|remarque, cela dit (ajoute une réserve, UK)|
|Having said that, …|cela dit, …|
|At least…|au moins, du moins|
|Or rather…|ou plutôt…|
## Gérer l'échange
|Marqueur|Usage|
|Well, …|bon, eh bien (réfléchir, adoucir une réponse)|
|Right, … / OK, so…|bon, alors (passer à l'étape suivante)|
|You know, …|tu sais (impliquer l'interlocuteur)|
|To be honest, … / Honestly, …|franchement|
|Let's face it, …|soyons honnêtes, …|
|Basically, …|en gros, bref|
> The hotel was lovely. **Mind you**, it wasn't cheap.
> **Actually**, I've changed my mind. · **Anyway**, I'd better go.
> **By the way**, did you call your mum?
! **Actually** = « en fait », jamais « actuellement » (= _currently_, _at the moment_).
! **Anyway** ne prend pas de -s en anglais soigné (_anyways_ est familier US).
! **By the way** introduit une parenthèse ; pour « d'ailleurs » (argument en plus), on dit plutôt _besides_ ou _in fact_.
! **Mind you** est très britannique et légèrement familier ; à l'écrit, préfère _having said that_ ou _however_.
! Ne commence pas toutes tes phrases par _So_ ou _Well_ : variété et modération.
`,
    ex: [
      { t: 'mcq', q: 'The food was amazing. ___, it was a bit overpriced.', o: ['Mind you', 'By the way', 'Speaking of', 'Basically'], a: 0, why: "**Mind you** ajoute une réserve à ce qu'on vient de dire : « remarque, … ».", ow: ['', "_By the way_ introduit un sujet nouveau, sans lien de réserve.", "_Speaking of_ demande un complément (_speaking of food, …_).", "_Basically_ résume ; il n'introduit pas une réserve."] },
      { t: 'mcq', q: '"So you\'re from Paris?" — "___, I\'m from Lyon, but I live in Paris."', o: ['Actually', 'Currently', 'Anyway', 'By the way'], a: 0, why: "**Actually** corrige poliment une information erronée : « En fait… »", ow: ['', "_Currently_ = actuellement ; ne corrige pas.", "_Anyway_ sert à revenir au sujet ou à conclure.", "_By the way_ introduit un nouveau sujet."] },
      { t: 'mcq', q: '…and then the dog ran off with my sandwich. ___, as I was saying, the meeting starts at nine.', o: ['Anyway', 'Actually', 'Mind you', 'I mean'], a: 0, why: "**Anyway** permet de clore une digression et de revenir au sujet principal.", ow: ['', "_Actually_ corrigerait ou contredirait.", "_Mind you_ ajouterait une réserve.", "_I mean_ préciserait la phrase précédente."] },
      { t: 'mcq', q: 'He\'s a great player. ___, he\'s the best in the team.', o: ['I mean', 'Anyway', 'By the way', 'Mind you'], a: 0, why: "**I mean** précise et renforce ce qu'on vient de dire.", ow: ['', "_Anyway_ changerait de sujet ou conclurait.", "_By the way_ introduirait un sujet sans rapport.", "_Mind you_ apporterait une réserve, or la suite renforce l'éloge."] },
      { t: 'gap', q: 'By the ___, have you seen my keys anywhere?', a: ['way'], why: "**By the way** = au fait (pour introduire un nouveau sujet)." },
      { t: 'cloze', q: 'Complète ce message vocal.', text: "Hi, it's me. {1}, I've booked the restaurant for eight. {2} the way, Sam's coming too. {3} you, he might be late, as usual. {4}, see you there!", gaps: [
        { o: ['Right', 'Mind', 'Actually not', 'Besides of'], a: 0, why: "**Right, …** ouvre le message et annonce l'information principale." },
        { a: ['By'], why: "**By the way** = au fait." },
        { o: ['Mind', 'Watch', 'Look', 'Remind'], a: 0, why: "**Mind you** = remarque, cela dit (réserve)." },
        { o: ['Anyway', 'Actually', 'I mean', 'Basically not'], a: 0, why: "**Anyway** sert à conclure, à clore la conversation." },
      ] },
      { t: 'sort', q: 'À quoi sert le marqueur ?', cats: ['changer / revenir au sujet', 'corriger / nuancer'], items: [['By the way', 0], ['Actually', 1], ['Anyway', 0], ['Mind you', 1], ['Speaking of which', 0], ['Having said that', 1], ['As I was saying', 0], ['Or rather', 1]], why: "Certains marqueurs organisent la conversation, d'autres modulent ce qu'on dit." },
      { t: 'fix', s: 'Actually, I live in Bristol since two years.', a: ['Currently, I live in Bristol.', 'At the moment, I live in Bristol.', 'I\'ve been living in Bristol for two years.', 'I have been living in Bristol for two years.', 'I\'ve lived in Bristol for two years.', 'I have lived in Bristol for two years.', 'Actually, I\'ve been living in Bristol for two years.', 'Actually, I\'ve lived in Bristol for two years.'], why: "Deux erreurs : _actually_ ≠ « actuellement » (_currently_) et une durée jusqu'à maintenant demande le **present perfect + for** : _I've been living here for two years_." },
      { t: 'listen', dlg: [
        { who: 'A', name: 'Megan', t: "How was the new gym?" },
        { who: 'B', name: 'Ryan', t: "Brilliant. The equipment's all brand new. Mind you, it's packed after six." },
        { who: 'A', name: 'Megan', t: "Speaking of six, are we still meeting for dinner at seven?" },
        { who: 'B', name: 'Ryan', t: "Actually, could we make it half seven? I've got a call." },
      ], q: 'What does Ryan want to change?', o: ['The time of the dinner', 'The gym he goes to', 'The restaurant', 'The day of the dinner'], a: 0, why: "_Actually, could we make it half seven?_ : il propose 19 h 30 au lieu de 19 h.", ow: ['', "Il est ravi de la salle de sport.", "Le restaurant n'est jamais mentionné.", "Seule l'heure change ; le jour reste le même."] },
      { t: 'find', text: 'I loved the book. Having said that, the ending was a bit rushed. Anyway, I\'d definitely recommend it.', q: 'Touche le mot qui sert à conclure et clore le sujet.', w: 'Anyway', why: "**Anyway** clôt la réserve précédente et conclut : « bref, je le recommande »." },
      { t: 'trans', fr: "Au fait, tu as appelé ta mère ?", a: ['By the way, did you call your mum?', 'By the way, did you call your mom?', 'By the way, have you called your mum?', 'By the way, have you called your mom?', 'By the way, did you ring your mum?', 'By the way, have you rung your mum?', 'By the way, did you call your mother?', 'By the way, have you called your mother?'], keys: ['by the way', 'your'], why: "« Au fait » = **By the way**. « Mère » familier = _mum_ (UK) / _mom_ (US)." },
      { t: 'shadow', say: "Anyway, I'd better get going. Mind you, it was lovely to see you.", tip: "« I'd better » se réduit presque à « aï-bé-tə ». « Mind you » : accent sur **mind**, petite pause après." },
    ],
  },
];
