// Leçons de vocabulaire, d'orthographe et de prononciation.
export const VOCAB = [
  {
    id: 'false-friends', cat: 'vocab', lvl: 'B2', sk: 'V', title: 'Les faux amis', sub: 'actually, eventually, library, sensible…',
    body: `
Ces mots ressemblent au français mais n'ont pas le même sens.
|Anglais|Veut dire|Pour dire le mot français|
|actually|en fait|actuellement = currently|
|eventually|finalement|éventuellement = possibly|
|library|bibliothèque|librairie = bookshop|
|sensible|raisonnable|sensible = sensitive|
|deception|tromperie|déception = disappointment|
|to attend|assister à|attendre = to wait|
|to pretend|faire semblant|prétendre = to claim|
|chance|hasard, probabilité|chance = luck|
|agenda|ordre du jour|agenda = diary / planner|
|lecture|cours magistral|lecture = reading|
|resume (US)|CV|résumé = summary|
|to assist|aider|assister à = to attend|
|achieve|réussir, atteindre|achever = to finish|
|abusive|injurieux, violent|abusif = excessive, unfair|
> **Actually**, I think you're right. (En fait…)
> We'll **eventually** find a solution. (Nous finirons par…)
`,
    ex: [
      { t: 'mcq', q: '"Actuellement, je travaille à Londres."', o: ['Currently, I work in London.', 'Actually, I work in London.', 'Eventually, I work in London.', 'Presently I am working at London.'], a: 0, why: "« Actuellement » (en ce moment) se dit **currently**. _Actually_ est un faux ami : il veut dire « en fait ».", ow: ['', "_Actually_ = en fait, pas « actuellement ».", "_Eventually_ = finalement, à la fin ; rien à voir avec « actuellement ».", "_Presently_ est rare dans ce sens et on travaille **in** London, pas _at_ London."] },
      { t: 'mcq', q: 'She was very ___ about the criticism; she cried.', o: ['sensitive', 'sensible', 'sensational', 'sentimental'], a: 0, why: "« Sensible » (qui se vexe facilement) se dit **sensitive**. _Sensible_ en anglais veut dire « raisonnable ».", ow: ['', "_Sensible_ = raisonnable ; « sensible » se dit _sensitive_.", "_Sensational_ = sensationnel, spectaculaire.", "_Sentimental_ = attaché aux souvenirs ; ici elle est blessée par la critique."] },
      { t: 'mcq', q: 'I bought this novel at a small ___ near the station.', o: ['bookshop', 'library', 'librairy', 'bookcase'], a: 0, why: "On **achète** un livre dans une librairie : **bookshop** (US _bookstore_).", ow: ['', "_Library_ = bibliothèque, où l'on emprunte les livres sans les acheter.", "_Librairy_ n'existe pas : mélange du français « librairie » et de _library_.", "_Bookcase_ = une étagère, une bibliothèque (le meuble)."] },
      { t: 'mcq', q: 'What a ___! The concert was cancelled.', o: ['disappointment', 'deception', 'delusion', 'deceit'], a: 0, why: "« Déception » se dit **disappointment**. _Deception_ est un faux ami qui veut dire « tromperie ».", ow: ['', "_Deception_ = tromperie, mensonge, pas « déception ».", "_Delusion_ = illusion, idée fausse.", "_Deceit_ = malhonnêteté, tromperie."] },
      { t: 'mcq', q: 'Over 200 people ___ the conference.', o: ['attended', 'assisted', 'waited', 'attended to'], a: 0, why: "« Assister à » une conférence se dit **attend** (sans préposition).", ow: ['', "_Assist_ = aider ; « assister à » se dit _attend_.", "_Wait_ = attendre ; il faudrait d'ailleurs _wait for_.", "_Attend to_ = s'occuper de (un client, un problème), pas « être présent à »."] },
      { t: 'mcq', q: '"Je pourrais éventuellement venir lundi."', o: ['I could possibly come on Monday.', 'I could eventually come on Monday.', 'I could actually come on Monday.', 'I could finally come on Monday.'], a: 0, why: "« Éventuellement » (peut-être) se dit **possibly** ; _eventually_ veut dire « finalement, à la longue ».", ow: ['', "_Eventually_ = finalement, au bout du compte : faux ami.", "_Actually_ = en fait ; ça ne traduit pas l'idée de possibilité.", "_Finally_ = enfin, finalement ; ce n'est pas « peut-être »."] },
      { t: 'mcq', q: "What's on the ___ for today's meeting?", o: ['agenda', 'diary', 'calendar', 'planning'], a: 0, why: "En anglais, **agenda** = l'ordre du jour d'une réunion. Le carnet « agenda » se dit _diary_ ou _planner_.", ow: ['', "_Diary_ = l'agenda personnel (le carnet), pas l'ordre du jour.", "_Calendar_ = le calendrier, pas les points d'une réunion.", "_Planning_ = l'action de planifier ; le « planning » français se dit _schedule_."] },
      { t: 'mcq', q: 'He ___ to be asleep when his mum came in.', o: ['pretended', 'claimed', 'pretexted', 'attended'], a: 0, why: "**Pretend** = faire semblant : _he pretended to be asleep_ = il faisait semblant de dormir.", ow: ['', "_Claim_ = prétendre, affirmer ; ici il fait semblant, il n'affirme rien.", "_Pretext_ est un nom (prétexte), pas un verbe courant.", "_Attend_ = assister à ; aucun sens ici."] },
      { t: 'mcq', q: 'After years of effort, she finally ___ her goal.', o: ['achieved', 'achieved to', 'finished', 'ended'], a: 0, why: "**Achieve a goal** = atteindre un objectif. _Achieve_ ne veut pas dire « achever » (= _finish_).", ow: ['', "_Achieve_ est suivi directement d'un complément : pas de _to_.", "_Finish_ = achever, terminer ; on ne « termine » pas un objectif, on l'atteint.", "_End_ = mettre fin à ; on ne met pas fin à un objectif."] },
    ],
  },
  {
    id: 'phrasal', cat: 'vocab', lvl: 'B2', sk: 'V', title: 'Phrasal verbs essentiels', sub: 'Les 30 qu\'on entend partout',
    body: `
Un phrasal verb = verbe + particule ; le sens change souvent complètement.
## Au travail
|bring up|aborder (un sujet)|
|carry out|mener, réaliser|
|come up with|trouver (une idée)|
|deal with|gérer, s'occuper de|
|figure out|comprendre, trouver|
|follow up (on)|relancer, faire un suivi|
|put off|reporter|
|run out of|manquer de, être à court de|
|set up|mettre en place, créer|
|take over|reprendre, prendre le contrôle|
|turn down|refuser|
|look into|examiner, se pencher sur|
## Au quotidien
|come across|tomber sur|
|get over|se remettre de|
|give up|abandonner, arrêter|
|look forward to|avoir hâte de|
|put up with|supporter, tolérer|
|show up / turn up|arriver, se pointer|
|sort out|régler, arranger|
|catch up (with)|rattraper, prendre des nouvelles|
|work out|faire du sport / s'arranger / calculer|
> We need to **come up with** a better plan.
> I can't **put up with** this noise any longer.
`,
    ex: [
      { t: 'mcq', q: "We've ___ coffee. Can you buy some?", o: ['run out of', 'run over', 'run into', 'run up'], a: 0, why: "**Run out of** = ne plus avoir de, être à court de : il n'y a plus de café.", ow: ['', "_Run over_ = écraser (avec une voiture) ou déborder.", "_Run into_ = tomber sur quelqu'un, rencontrer par hasard.", "_Run up_ = accumuler (une dette, une facture)."] },
      { t: 'mcq', q: "The meeting has been ___ until next week.", o: ['put off', 'put out', 'put up', 'put down'], a: 0, why: "**Put off** = reporter, remettre à plus tard : la réunion est reportée à la semaine prochaine.", ow: ['', "_Put out_ = éteindre (un feu, une cigarette).", "_Put up_ = monter, accrocher, ou héberger quelqu'un.", "_Put down_ = poser, ou rabaisser quelqu'un."] },
      { t: 'mcq', q: 'She ___ the job offer because the salary was too low.', o: ['turned down', 'turned up', 'turned out', 'turned over'], a: 0, why: "**Turn down** = refuser (une offre, une invitation).", ow: ['', "_Turn up_ = arriver, se pointer, ou monter le son.", "_Turn out_ = s'avérer, se révéler.", "_Turn over_ = retourner (une page, un objet)."] },
      { t: 'mcq', q: 'I ___ an old photo of us while cleaning the attic.', o: ['came across', 'came up', 'came over', 'came out'], a: 0, why: "**Come across** = tomber sur, trouver par hasard.", ow: ['', "_Come up_ = surgir, être abordé (un sujet, un problème).", "_Come over_ = passer chez quelqu'un.", "_Come out_ = sortir, paraître (un livre, un film)."] },
      { t: 'mcq', q: "It took him months to ___ the break-up.", o: ['get over', 'get by', 'get off', 'get away'], a: 0, why: "**Get over** = se remettre de (une rupture, une maladie).", ow: ['', "_Get by_ = se débrouiller, s'en sortir (avec peu).", "_Get off_ = descendre (d'un bus, d'un train).", "_Get away_ = s'échapper, partir en vacances."] },
      { t: 'mcq', q: 'Can you ___ why the server keeps crashing?', o: ['figure out', 'figure in', 'figure up', 'figure on'], a: 0, why: "**Figure out** = comprendre, trouver la cause ou la solution.", ow: ['', "_Figure in_ = inclure dans un calcul.", "_Figure up_ n'est pas une expression courante.", "_Figure on_ = compter sur, prévoir (US familier)."] },
      { t: 'mcq', q: 'Only five people ___ for the training session.', o: ['showed up', 'showed off', 'showed out', 'showed in'], a: 0, why: "**Show up** = venir, se présenter, se pointer.", ow: ['', "_Show off_ = frimer, se vanter.", "_Show out_ = raccompagner quelqu'un vers la sortie.", "_Show in_ = faire entrer quelqu'un."] },
      { t: 'gap', q: "I'll ___ up on this with the client tomorrow (relancer).", a: ['follow'], why: "**Follow up on something** = relancer, assurer le suivi d'un dossier." },
      { t: 'gap', q: "We need to come up ___ a solution by Friday.", a: ['with'], why: "**Come up with** = trouver, imaginer (une idée, une solution) : la particule _with_ est obligatoire." },
      { t: 'match', q: 'Associe chaque phrasal verb à son sens.', pairs: [['bring up', 'aborder un sujet'], ['carry out', 'réaliser'], ['set up', 'créer, installer'], ['take over', 'prendre le contrôle'], ['look into', 'examiner'], ['sort out', 'régler']] },
    ],
  },
  {
    id: 'collocations', cat: 'vocab', lvl: 'B2', sk: 'V', title: 'Collocations : make, do, take, have', sub: 'Les mots qui vont ensemble',
    body: `
Une collocation, c'est une association naturelle de mots. Les natifs ne disent pas « do a mistake ».
## make (créer, produire un résultat)
make a decision, a mistake, progress, an effort, money, a profit, a phone call, an appointment, a complaint, a difference, sense, a suggestion
## do (tâche, activité, travail)
do business, homework, the shopping, research, a favour, your best, damage, harm, an exercise, a job
## take
take a photo, a break, a decision (US aussi make), notes, a seat, responsibility, part in, place (avoir lieu), advantage of, a risk
## have
have a look, a go, a chat, a shower, fun, a meeting, lunch, an argument
## Adjectifs + noms
heavy rain / traffic / smoker · strong coffee / wind / accent · high price / risk · deeply concerned · bitterly disappointed · highly unlikely · fully aware
`,
    ex: [
      { t: 'mcq', q: "I think you've ___ a mistake.", o: ['made', 'done', 'taken', 'had'], a: 0, why: "La collocation est **make a mistake** (faire une erreur), jamais _do a mistake_.", ow: ['', "_Do a mistake_ est une erreur typique de francophone : on dit _make_.", "_Take a mistake_ n'existe pas.", "_Have a mistake_ n'existe pas dans ce sens."] },
      { t: 'mcq', q: 'Could you ___ me a favour?', o: ['do', 'make', 'take', 'give'], a: 0, why: "On dit **do someone a favour** (rendre service) : _do_ s'emploie pour les services et les tâches.", ow: ['', "_Make a favour_ est un calque de « faire » : on dit _do_.", "_Take a favour_ n'existe pas.", "_Give a favour_ n'est pas naturel ; on dit _do me a favour_."] },
      { t: 'mcq', q: "The ceremony will ___ place in the town hall.", o: ['take', 'make', 'have', 'do'], a: 0, why: "**Take place** = avoir lieu : expression figée.", ow: ['', "_Make place_ n'existe pas (on dit _make room_ pour « faire de la place »).", "_Have place_ est un calque de « avoir lieu » : on dit _take place_.", "_Do place_ n'existe pas."] },
      { t: 'mcq', q: "Let's ___ a short break.", o: ['take', 'do', 'make', 'get'], a: 0, why: "**Take a break** = faire une pause : _take_ s'emploie avec break, photo, seat, risk…", ow: ['', "_Do a break_ n'est pas naturel.", "_Make a break_ veut plutôt dire s'échapper (_make a break for it_).", "_Get a break_ = avoir de la chance ou obtenir un répit, pas « faire une pause »."] },
      { t: 'mcq', q: "There was ___ traffic on the motorway.", o: ['heavy', 'strong', 'big', 'thick'], a: 0, why: "On dit **heavy traffic** (circulation dense), comme _heavy rain_.", ow: ['', "_Strong_ va avec coffee, wind, accent, pas avec traffic.", "_Big traffic_ n'est pas une collocation naturelle.", "_Thick_ va avec fog ou smoke, pas avec traffic."] },
      { t: 'mcq', q: 'It is ___ unlikely that he will come.', o: ['highly', 'strongly', 'heavily', 'deeply'], a: 0, why: "**Highly unlikely** = très peu probable : _highly_ accompagne likely, unlikely, recommended.", ow: ['', "_Strongly_ va avec des verbes d'opinion : _strongly disagree_, _strongly recommend_.", "_Heavily_ va avec rain, smoke, invest, pas avec unlikely.", "_Deeply_ va avec des sentiments : _deeply concerned_, _deeply moved_."] },
      { t: 'mcq', q: "We've ___ a lot of progress this year.", o: ['made', 'done', 'taken', 'got'], a: 0, why: "On dit **make progress** (progresser) : _make_ s'emploie pour un résultat obtenu.", ow: ['', "_Do progress_ est une erreur fréquente : on dit _make progress_.", "_Take progress_ n'existe pas.", "_Get progress_ n'est pas naturel."] },
      { t: 'mcq', q: 'The storm ___ a lot of damage.', o: ['did', 'made', 'took', 'had'], a: 0, why: "On dit **do damage** (causer des dégâts), comme _do harm_.", ow: ['', "_Make damage_ est un calque : la collocation est _do damage_.", "_Take damage_ = subir des dégâts ; ici c'est la tempête qui les cause.", "_Have damage_ n'est pas naturel ici."] },
      { t: 'spot', s: 'I need to do a decision before Friday.', bad: [3], fix: 'I need to make a decision before Friday.', why: "On dit **make a decision** (UK) ou _take a decision_, jamais _do a decision_." },
      { t: 'match', q: 'Associe pour former des collocations naturelles.', pairs: [['strong', 'coffee'], ['bitterly', 'disappointed'], ['fully', 'aware'], ['take', 'advantage of'], ['make', 'sense'], ['do', 'research']] },
    ],
  },
  {
    id: 'idioms', cat: 'vocab', lvl: 'C1', sk: 'V', title: 'Expressions idiomatiques', sub: 'Pour parler comme un natif',
    body: `
|Expression|Sens|
|it's a piece of cake|c'est du gâteau|
|to break the ice|briser la glace|
|to hit the nail on the head|mettre le doigt dessus|
|to be on the same page|être sur la même longueur d'onde|
|to cut corners|bâcler, rogner sur la qualité|
|to beat around the bush|tourner autour du pot|
|to call it a day|s'arrêter là (pour aujourd'hui)|
|the ball is in your court|c'est à toi de jouer|
|to pull someone's leg|faire marcher quelqu'un|
|a blessing in disguise|un mal pour un bien|
|to cost an arm and a leg|coûter les yeux de la tête|
|once in a blue moon|tous les 36 du mois|
|to get the hang of something|prendre le coup de main|
|to let the cat out of the bag|vendre la mèche|
|to be under the weather|ne pas être dans son assiette|
|to bite off more than you can chew|avoir les yeux plus gros que le ventre|
> Stop **beating around the bush** and tell me what happened.
> Losing that job was **a blessing in disguise**.
`,
    ex: [
      { t: 'mcq', q: "It's late and we're all tired. Let's ___.", o: ['call it a day', 'break the ice', 'hit the road', 'cut corners'], a: 0, why: "**Call it a day** = s'arrêter là pour aujourd'hui : parfait quand tout le monde est fatigué.", ow: ['', "_Break the ice_ = briser la glace, détendre l'atmosphère au début.", "_Hit the road_ = prendre la route, partir ; ce n'est pas « arrêter de travailler ».", "_Cut corners_ = bâcler, rogner sur la qualité."] },
      { t: 'mcq', q: "I'm not joking! Well… OK, I was ___.", o: ['pulling your leg', 'beating around the bush', 'breaking the ice', 'on the same page'], a: 0, why: "**Pull someone's leg** = faire marcher quelqu'un, le taquiner : il avoue qu'il plaisantait.", ow: ['', "_Beat around the bush_ = tourner autour du pot.", "_Break the ice_ = briser la glace.", "_Be on the same page_ = être sur la même longueur d'onde."] },
      { t: 'mcq', q: "We've made our offer. Now the ball is ___.", o: ['in your court', 'on your side', 'in your hands', 'at your feet'], a: 0, why: "L'expression figée est **the ball is in your court** = c'est à toi de jouer, de décider.", ow: ['', "_On your side_ ne forme pas l'expression ; elle est figée avec _court_.", "_In your hands_ existe (_it's in your hands_) mais pas avec _the ball is_.", "_At your feet_ = à tes pieds, sens littéral ; ce n'est pas l'expression."] },
      { t: 'mcq', q: 'She only visits once ___.', o: ['in a blue moon', 'upon a time', 'in a lifetime', 'and for all'], a: 0, why: "**Once in a blue moon** = très rarement, « tous les 36 du mois ».", ow: ['', "_Once upon a time_ = il était une fois (début de conte).", "_Once in a lifetime_ = une fois dans sa vie, unique ; pas une visite répétée.", "_Once and for all_ = une bonne fois pour toutes."] },
      { t: 'mcq', q: "I'm feeling a bit ___ today; I think I'm getting a cold.", o: ['under the weather', 'over the moon', 'out of the blue', 'on cloud nine'], a: 0, why: "**Under the weather** = un peu malade, pas dans son assiette : logique avec un rhume.", ow: ['', "_Over the moon_ = aux anges, ravi.", "_Out of the blue_ = à l'improviste, sans prévenir.", "_On cloud nine_ = sur un petit nuage, très heureux."] },
      { t: 'mcq', q: "That's exactly the problem — you've ___.", o: ['hit the nail on the head', 'let the cat out of the bag', 'cut corners', 'bitten off more than you can chew'], a: 0, why: "**Hit the nail on the head** = mettre le doigt dessus, viser juste.", ow: ['', "_Let the cat out of the bag_ = vendre la mèche, révéler un secret.", "_Cut corners_ = bâcler le travail.", "_Bite off more than you can chew_ = avoir les yeux plus gros que le ventre."] },
      { t: 'match', q: 'Associe chaque expression à son équivalent français.', pairs: [['cost an arm and a leg', 'coûter les yeux de la tête'], ['let the cat out of the bag', 'vendre la mèche'], ['a piece of cake', 'du gâteau'], ['cut corners', 'bâcler'], ['get the hang of it', 'prendre le coup de main'], ['a blessing in disguise', 'un mal pour un bien']] },
      { t: 'trans', fr: "Arrête de tourner autour du pot !", a: ['Stop beating around the bush', 'Stop beating about the bush'], keys: ['beating', 'the bush'], why: "« Tourner autour du pot » = **beat around the bush** (UK aussi _about the bush_) ; après _stop_, le verbe prend -ing." },
    ],
  },
  {
    id: 'linkers', cat: 'vocab', lvl: 'B2', sk: 'W', title: 'Mots de liaison', sub: 'however, although, despite, whereas, therefore…',
    body: `
## Opposition
> **Although** it was raining, we went out. (+ proposition)
> **Despite / In spite of** the rain, we went out. (+ nom ou -ing, jamais « despite of »)
> It was raining. **However**, we went out. (en début de phrase, suivi d'une virgule)
> I love tea, **whereas** my wife prefers coffee. (contraste)
## Cause et conséquence
> **Because of / Due to** the strike, the flight was cancelled.
> The flight was cancelled. **Therefore / As a result / Consequently**, we stayed.
## Ajout
> **Moreover / Furthermore / In addition**, the price is reasonable.
## But
> We left early **so as to / in order to** avoid traffic. / **so that** we could avoid traffic.
! « Even if » (même si, hypothèse) ≠ « even though » (bien que, réalité).
`,
    ex: [
      { t: 'mcq', q: '___ the bad weather, the match went ahead.', o: ['Despite', 'Although', 'However', 'Despite of'], a: 0, why: "**Despite** est suivi d'un nom (_the bad weather_), sans _of_.", ow: ['', "_Although_ doit être suivi d'une proposition (sujet + verbe) : _although the weather was bad_.", "_However_ relie deux phrases et se place après un point, suivi d'une virgule.", "_Despite of_ n'existe pas : c'est _despite_ ou _in spite of_."] },
      { t: 'mcq', q: '___ he worked hard, he failed the exam.', o: ['Although', 'Despite', 'In spite of', 'However'], a: 0, why: "Devant une proposition (sujet + verbe : _he worked_), on emploie **although**.", ow: ['', "_Despite_ est suivi d'un nom ou d'un -ing, pas de _he worked_.", "_In spite of_ est suivi d'un nom ou d'un -ing, pas d'une proposition.", "_However_ ne peut pas introduire une subordonnée ; il commence une nouvelle phrase."] },
      { t: 'mcq', q: 'Sales fell sharply. ___, the company had to cut costs.', o: ['As a result', 'Whereas', 'Although', 'Despite this fact that'], a: 0, why: "La deuxième phrase est une **conséquence** de la première : _as a result_ = par conséquent.", ow: ['', "_Whereas_ exprime un contraste entre deux choses et ne commence pas une phrase ainsi.", "_Although_ exprime une concession (bien que) et doit être suivi d'une proposition.", "_Despite this fact that_ est incorrect ; il faudrait _despite the fact that_ + proposition, et le sens serait une opposition."] },
      { t: 'mcq', q: 'My brother is outgoing, ___ I am rather shy.', o: ['whereas', 'despite', 'therefore', 'moreover'], a: 0, why: "**Whereas** (alors que, tandis que) oppose deux personnes ou deux faits.", ow: ['', "_Despite_ est suivi d'un nom, pas d'une proposition (_I am_).", "_Therefore_ = donc ; ici il n'y a pas de conséquence.", "_Moreover_ = de plus ; il ajoute une idée, il n'oppose pas."] },
      { t: 'spot', s: 'In spite of it was late, they continued working.', bad: [0, 1, 2], fix: 'Although it was late, they continued working. (ou : In spite of the late hour, …)', why: "**In spite of** est suivi d'un nom ou d'un -ing ; devant une proposition (_it was late_), il faut **although**." },
      { t: 'mcq', q: "___ though she's rich, she lives very simply.", o: ['Even', 'Even if', 'Despite', 'Although even'], a: 0, why: "**Even though** = bien que (fait réel) : elle est vraiment riche.", ow: ['', "_Even if though_ n'existe pas ; et _even if_ exprime une hypothèse.", "_Despite though_ n'existe pas ; _despite_ est suivi d'un nom.", "_Although even though_ cumule deux conjonctions : incorrect."] },
      { t: 'rewrite', task: 'Relie avec « Despite… ».', src: 'It was very cold. They went swimming.', a: ['Despite the cold they went swimming', 'Despite the cold weather they went swimming', 'Despite it being very cold they went swimming', 'Despite the fact that it was very cold they went swimming'], keys: ['despite', 'went swimming'], why: "**Despite** se construit avec un nom (_the cold_), un -ing (_it being cold_) ou _the fact that_ + proposition." },
    ],
  },
  {
    id: 'register', cat: 'vocab', lvl: 'C1', sk: 'W', title: 'Formel ou familier ?', sub: 'Adapter son registre à l\'écrit',
    body: `
|Familier|Neutre / formel|
|get|receive, obtain|
|ask for|request|
|tell|inform|
|buy|purchase|
|need|require|
|help|assist|
|start|commence, initiate|
|about|regarding, concerning|
|get in touch|contact|
|sorry|we apologise for|
|ASAP|at your earliest convenience|
## Formules d'e-mail
> I am writing **with regard to** / **in response to** your email of 3 May.
> **Please find attached** the updated contract.
> I would be grateful if you could… / **Could you possibly**…
> **I look forward to hearing from you.**
> Kind regards / Best regards (Yours sincerely : lettre formelle à une personne nommée)
! En anglais formel, on évite les contractions (don't → do not).
`,
    ex: [
      { t: 'mcq', q: 'Formal version: "We need more information."', o: ['Further information is required.', 'We wanna know more.', 'Gimme more info.', 'More info needed, pls.'], a: 0, why: "Le registre formel utilise **require** (au lieu de _need_), **further** et souvent le passif.", ow: ['', "_Wanna_ (= want to) est très familier, réservé à l'oral.", "_Gimme_ (= give me) et _info_ sont de l'argot oral.", "Style télégraphique avec _info_ et _pls_ : bon pour un SMS, pas pour un écrit formel."] },
      { t: 'mcq', q: 'Best opening for a formal email:', o: ['I am writing with regard to your order.', "Hey, it's about your order.", 'So, your order…', 'Yo, quick one about your order.'], a: 0, why: "**I am writing with regard to…** est la formule d'ouverture formelle classique, sans contraction.", ow: ['', "_Hey_ et la contraction _it's_ sont familiers.", "_So,…_ en ouverture fait très oral et n'annonce pas l'objet clairement.", "_Yo_ et _quick one_ relèvent de l'argot entre amis."] },
      { t: 'rewrite', task: 'Rends la phrase plus formelle.', src: "Sorry we're late sending the documents.", a: ['We apologise for the delay in sending the documents', 'We apologize for the delay in sending the documents', 'We apologise for the late delivery of the documents'], keys: ['apologi', 'delay'], sk: 'W', why: "À l'écrit formel, _sorry_ devient **we apologise for** + nom (_the delay_), et on évite la contraction _we're_." },
      { t: 'rewrite', task: 'Rends la phrase plus formelle.', src: 'Can you send me the report ASAP?', a: ['Could you send me the report at your earliest convenience', 'I would be grateful if you could send me the report at your earliest convenience', 'Could you please send me the report at your earliest convenience'], keys: ['earliest convenience'], sk: 'W', why: "_ASAP_ est familier : on écrit **at your earliest convenience**, et _could you_ est plus poli que _can you_." },
      { t: 'match', q: 'Associe le mot familier à son équivalent formel.', pairs: [['buy', 'purchase'], ['help', 'assist'], ['need', 'require'], ['ask for', 'request'], ['about', 'regarding'], ['tell', 'inform']] },
      { t: 'mcq', q: 'Best closing line:', o: ['I look forward to hearing from you.', 'I look forward to hear from you.', 'I wait your answer.', 'Waiting for your return.'], a: 0, why: '« Waiting for your return » est un calque du français.', ow: ['', "Après _look forward to_, _to_ est une préposition : il faut le -ing (_hearing_).", "_Wait_ demande _for_ (_wait for_), et la phrase est trop sèche pour un e-mail formel.", "Calque de « dans l'attente de votre retour » : _your return_ voudrait dire « votre retour (de voyage) »."] },
    ],
  },
  {
    id: 'confusing', cat: 'vocab', lvl: 'C1', sk: 'V', title: 'Mots souvent confondus', sub: 'affect / effect, raise / rise, borrow / lend…',
    body: `
|affect (verbe)|effect (nom)|The cuts **affected** us. / The **effect** was huge.|
|rise (intransitif)|raise (transitif)|Prices **rose**. / They **raised** prices.|
|borrow (emprunter)|lend (prêter)|Can I **borrow** your pen? / Can you **lend** me your pen?|
|lose (perdre)|loose (lâche)|Don't **lose** it. / The screw is **loose**.|
|economic (économie)|economical (économe)|**economic** crisis / an **economical** car|
|historic (marquant)|historical (lié à l'histoire)|a **historic** victory / **historical** records|
|principal (principal)|principle (principe)|the **principal** reason / a matter of **principle**|
|stationary (immobile)|stationery (fournitures)|
|complement (compléter)|compliment (complimenter)|
|lie / lay|s'allonger / poser quelque chose|I **lie** down. / **Lay** the book on the table.|
|remind (rappeler à qqn)|remember (se souvenir)|**Remind** me to call him.|
`,
    ex: [
      { t: 'mcq', q: 'The new law will ___ thousands of families.', o: ['affect', 'effect', 'infect', 'afflict'], a: 0, why: "Après _will_, il faut un verbe : **affect** = avoir un effet sur, toucher.", ow: ['', "_Effect_ est (presque toujours) un nom : _the effect_ ; le verbe est _affect_.", "_Infect_ = infecter, contaminer.", "_Afflict_ = accabler (une maladie, un malheur) : trop fort et peu naturel ici."] },
      { t: 'mcq', q: 'The company ___ salaries by 3%.', o: ['raised', 'rose', 'risen', 'arose'], a: 0, why: "**Raise** est transitif (on augmente **quelque chose**) : _raised salaries_.", ow: ['', "_Rise/rose_ est intransitif : _salaries rose_, mais pas _the company rose salaries_.", "_Risen_ est un participe passé intransitif et il manque _has_.", "_Arise/arose_ = survenir, apparaître (un problème)."] },
      { t: 'mcq', q: 'Could you ___ me £20 until Friday?', o: ['lend', 'borrow', 'loan to', 'rent'], a: 0, why: "**Lend** = prêter (à quelqu'un) : _lend me £20_.", ow: ['', "_Borrow_ = emprunter : _Can I borrow £20 from you?_", "_Loan to me_ serait possible, mais _loan to_ + _me_ dans cet ordre est incorrect.", "_Rent_ = louer contre paiement."] },
      { t: 'mcq', q: "This car is very ___: it uses little fuel.", o: ['economical', 'economic', 'economics', 'economy'], a: 0, why: "**Economical** = économe, qui consomme peu.", ow: ['', "_Economic_ = lié à l'économie d'un pays : _economic crisis_.", "_Economics_ = la science économique (nom).", "_Economy_ est un nom (l'économie), pas un adjectif."] },
      { t: 'mcq', q: "It was a ___ moment: the first woman president.", o: ['historic', 'historical', 'historian', 'history'], a: 0, why: "**Historic** = historique au sens de marquant, qui entre dans l'histoire.", ow: ['', "_Historical_ = qui concerne l'histoire, le passé : _historical documents_.", "_Historian_ = un historien (personne).", "_History_ est un nom, pas un adjectif."] },
      { t: 'mcq', q: 'Please ___ me to send the invoice.', o: ['remind', 'remember', 'recall', 'memorise'], a: 0, why: "**Remind someone to do something** = rappeler à quelqu'un de faire quelque chose.", ow: ['', "_Remember_ = se souvenir soi-même ; on ne dit pas _remember me to_.", "_Recall_ = se rappeler (un souvenir) ou rappeler un produit.", "_Memorise_ = apprendre par cœur."] },
      { t: 'spot', s: 'Unemployment has raised sharply this year.', bad: [2], fix: 'Unemployment has risen sharply this year.', why: "Le chômage augmente tout seul, sans complément : verbe intransitif **rise** (risen), pas _raise_." },
      { t: 'mcq', q: "I'm going to ___ down for a while; I've got a headache.", o: ['lie', 'lay', 'lain', 'laid'], a: 0, why: "**Lie down** = s'allonger (sans complément) ; après _going to_, on met la base verbale.", ow: ['', "_Lay_ = poser quelque chose ; il faut un complément (_lay the book_).", "_Lain_ est le participe passé de _lie_ : impossible après _going to_.", "_Laid_ est le passé de _lay_ (poser) : mauvais verbe et mauvaise forme."] },
    ],
  },
  {
    id: 'word-formation', cat: 'vocab', lvl: 'C1', sk: 'V', title: 'Formation des mots', sub: 'Préfixes et suffixes : rely → reliable → reliability',
    body: `
## Suffixes de noms
-ment (develop**ment**), -tion (decide → deci**sion**), -ness (aware**ness**), -ity (reliab**ility**), -ance/-ence (perform**ance**, independ**ence**)
## Suffixes d'adjectifs
-able/-ible (afford**able**), -ful / -less (help**ful** / help**less**), -ous (danger**ous**), -ive (effect**ive**), -al (environment**al**)
## Préfixes négatifs
un- (**un**likely), in-/im-/il-/ir- (**im**possible, **il**legal, **ir**relevant, **in**efficient), dis- (**dis**agree), mis- (**mis**understand), over-/under- (**over**estimate)
> The plan was **unrealistic** and **impractical**.
`,
    ex: [
      { t: 'gap', q: 'The ___ (rely) of this car is impressive.', a: ['reliability'], why: "Après _the_, il faut un nom : rely → reliable → **reliability** (fiabilité), avec le suffixe -ity." },
      { t: 'gap', q: 'That decision was totally ___ (responsible).', a: ['irresponsible'], why: "Le sens est négatif ; devant un mot qui commence par **r**, le préfixe in- devient **ir-** : _irresponsible_." },
      { t: 'gap', q: 'Thanks for your ___ (help) advice.', a: ['helpful'], why: "Devant le nom _advice_, il faut un adjectif : help + **-ful** = _helpful_ (utile)." },
      { t: 'gap', q: "It's ___ (likely) that they will win; they're far behind.", a: ['unlikely'], why: "Ils sont loin derrière, donc c'est **peu probable** : préfixe négatif **un-** → _unlikely_." },
      { t: 'gap', q: 'We need to raise ___ (aware) of climate change.', a: ['awareness'], why: "Après _raise_, il faut un nom : aware + **-ness** = _awareness_ (prise de conscience)." },
      { t: 'gap', q: 'Smoking is ___ (legal) in most public places.', a: ['illegal'], why: "Le sens est négatif ; devant **l**, le préfixe in- devient **il-** : _illegal_." },
      { t: 'gap', q: 'Her ___ (perform) in the final was outstanding.', a: ['performance'], why: "Après _her_, il faut un nom : perform + **-ance** = _performance_." },
      { t: 'gap', q: 'I think you ___ (understand) me; that is not what I said.', a: ['misunderstood'], why: "**mis-** = mal, de travers : _misunderstand_ (mal comprendre), au passé **misunderstood** (verbe irrégulier)." },
    ],
  },
];

export const SPELLING = [
  {
    id: 'doubling', cat: 'spell', lvl: 'B2', sk: 'G', title: 'Doubler ou non la consonne', sub: 'stopped, travelling, beginning, offered',
    body: `
## Mots d'une syllabe : consonne + voyelle + consonne → on double
> stop → sto**pp**ed, big → bi**gg**er, run → ru**nn**ing
## Plusieurs syllabes : on double si l'accent est sur la dernière
> be**gin** → begi**nn**ing, pre**fer** → prefe**rr**ed, oc**cur** → occu**rr**ed
> **of**fer → offe**r**ed, **vis**it → visi**t**ed (accent au début : pas de doublement)
## Le cas du L
UK : trave**ll**ing, cance**ll**ed · US : trave**l**ing, cance**l**ed
## Le e final
> make → making, hope → hoping (le e disparaît) · mais agree → agreeing, see → seeing
`,
    ex: [
      { t: 'gap', q: 'The meeting was ___ (cancel, UK spelling).', a: ['cancelled'], strict: true, why: "En anglais britannique, on double le **l** final : _cancelled_ (US : _canceled_)." },
      { t: 'gap', q: "It's only the ___ (begin) of the project.", a: ['beginning'], strict: true, why: "be**GIN** est accentué sur la dernière syllabe, qui finit par voyelle + consonne : on double le n → _beginning_." },
      { t: 'gap', q: 'He ___ (prefer) the other option.', a: ['preferred'], strict: true, why: "pre**FER** est accentué sur la dernière syllabe : on double le r → _preferred_." },
      { t: 'gap', q: 'They ___ (offer) me a job.', a: ['offered'], strict: true, why: "**OF**fer est accentué sur la première syllabe : pas de doublement → _offered_." },
      { t: 'gap', q: 'She ___ (stop) at the red light.', a: ['stopped'], strict: true, why: "Mot d'une syllabe en consonne + voyelle + consonne : on double le p → _stopped_." },
      { t: 'gap', q: "I'm ___ (write) a novel.", a: ['writing'], strict: true, why: "Le **e** final muet disparaît devant -ing, et on ne double pas le t (voyelle longue) : _writing_." },
      { t: 'gap', q: 'An error has ___ (occur).', a: ['occurred'], strict: true, why: "oc**CUR** est accentué sur la dernière syllabe : on double le r → _occurred_." },
      { t: 'gap', q: "We're ___ (plan) a trip to Scotland.", a: ['planning'], strict: true, why: "Mot d'une syllabe en consonne + voyelle + consonne : on double le n → _planning_." },
    ],
  },
  {
    id: 'uk-us', cat: 'spell', lvl: 'B2', sk: 'V', title: 'Anglais britannique ou américain', sub: 'colour / color, centre / center, flat / apartment',
    body: `
## Orthographe
|UK|US|
|colour, favour, behaviour|color, favor, behavior|
|centre, theatre, metre|center, theater, meter|
|organise, realise (ou -ize)|organize, realize|
|travelled, cancelled|traveled, canceled|
|defence, licence (nom)|defense, license|
|programme, catalogue|program, catalog|
## Vocabulaire
|UK|US|
|flat|apartment|
|lift|elevator|
|lorry|truck|
|petrol|gas|
|holiday|vacation|
|CV|résumé|
|motorway|highway / freeway|
|queue|line|
|ground floor / first floor|first floor / second floor|
|autumn|fall|
! Choisis une norme et reste cohérent dans un même texte.
`,
    ex: [
      { t: 'mcq', q: 'US spelling:', o: ['color', 'colour', 'coulor', 'collor'], a: 0, why: "L'américain supprime le **u** des mots en -our : _colour_ → **color**.", ow: ['', "_Colour_ est l'orthographe britannique.", "_Coulor_ n'existe pas : influence du français « couleur ».", "_Collor_ n'existe pas : un seul l."] },
      { t: 'mcq', q: 'UK spelling:', o: ['centre', 'center', 'centr', 'senter'], a: 0, why: "Le britannique écrit **-re** (_centre, theatre, metre_), l'américain **-er**.", ow: ['', "_Center_ est l'orthographe américaine.", "_Centr_ n'existe pas : il manque la terminaison.", "_Senter_ n'existe pas : le mot s'écrit avec un c."] },
      { t: 'mcq', q: 'In the US, you put ___ in your car.', o: ['gas', 'petrol', 'fuel oil', 'essence'], a: 0, why: "L'essence se dit **gas** (gasoline) aux États-Unis, _petrol_ au Royaume-Uni.", ow: ['', "_Petrol_ est le mot britannique.", "_Fuel oil_ = fioul, mazout de chauffage.", "_Essence_ en anglais = l'essence au sens de nature profonde, pas le carburant."] },
      { t: 'mcq', q: 'In the UK, you wait in a ___.', o: ['queue', 'line', 'row', 'file'], a: 0, why: "Une file d'attente se dit **queue** en anglais britannique, _line_ en américain.", ow: ['', "_Line_ est le mot américain.", "_Row_ = une rangée (de sièges, de maisons).", "_File_ = un fichier ou un dossier ; « file d'attente » ne se dit pas _file_."] },
      { t: 'match', q: 'Associe le mot britannique au mot américain.', pairs: [['flat', 'apartment'], ['lift', 'elevator'], ['lorry', 'truck'], ['holiday', 'vacation'], ['motorway', 'freeway'], ['autumn', 'fall']] },
      { t: 'mcq', q: 'An American on the "first floor" is…', o: ['at street level', 'one floor up', 'in the basement', 'on the roof'], a: 0, why: "Aux États-Unis, le **first floor** est le rez-de-chaussée (UK : _ground floor_).", ow: ['', "Un étage au-dessus, c'est le _first floor_ britannique, mais le _second floor_ américain.", "Le sous-sol se dit _basement_ dans les deux pays.", "Le toit (_roof_) n'est pas un étage numéroté."] },
    ],
  },
  {
    id: 'homophones', cat: 'spell', lvl: 'B1', sk: 'G', title: 'Homophones à l\'écrit', sub: 'their / there / they\'re, its / it\'s, your / you\'re',
    body: `
|their|leur(s)|**their** house|
|there|là, il y a|**there** is|
|they're|they are|**they're** late|
|its|son, sa (chose)|the company and **its** staff|
|it's|it is / it has|**it's** raining|
|your|ton, votre|**your** car|
|you're|you are|**you're** right|
|then|puis, alors|
|than|que (comparaison)|bigger **than**|
|who's|who is|
|whose|dont, à qui|
|accept|accepter|
|except|sauf|
|whether|si (choix)|
|weather|météo|
! « its » n'a jamais d'apostrophe pour le possessif.
`,
    ex: [
      { t: 'mcq', q: "The company lost ___ biggest client.", o: ['its', "it's", 'it is', "its'"], a: 0, why: "Le possessif (son, sa) s'écrit **its**, sans apostrophe.", ow: ['', "_It's_ = it is / it has, ce n'est pas un possessif.", "_It is_ n'est pas un possessif.", "_Its'_ n'existe pas en anglais."] },
      { t: 'mcq', q: "___ going to be late again.", o: ["They're", 'Their', 'There', 'Theyr'], a: 0, why: "Il faut sujet + verbe : **they're** = _they are_ going to…", ow: ['', "_Their_ = leur(s), un possessif : il manque le verbe.", "_There_ = là / il y a ; _there going_ n'a pas de sens.", "_Theyr_ n'existe pas : il manque l'apostrophe et le e."] },
      { t: 'mcq', q: 'She is taller ___ her brother.', o: ['than', 'then', 'that', 'as'], a: 0, why: "Après un comparatif (_taller_), « que » se dit **than**.", ow: ['', "_Then_ = puis, alors : ce n'est pas un mot de comparaison.", "_That_ = que (conjonction) ou ce, cela ; pas après un comparatif.", "_As_ s'emploie dans _as tall as_ (aussi grand que), pas après _taller_."] },
      { t: 'mcq', q: "I don't know ___ to accept the offer.", o: ['whether', 'weather', 'wether', 'wheather'], a: 0, why: "**Whether** = si (choix entre deux possibilités) : accepter ou non.", ow: ['', "_Weather_ = la météo, le temps qu'il fait.", "_Wether_ = un mouton castré : rien à voir.", "_Wheather_ n'existe pas : mélange de _whether_ et _weather_."] },
      { t: 'mcq', q: "___ the person in charge here?", o: ["Who's", 'Whose', 'Who', 'Whom'], a: 0, why: "Il manque le verbe : **who's** = _who is_ the person in charge?", ow: ['', "_Whose_ = à qui, dont (possession) : il manque le verbe.", "_Who_ seul laisse la phrase sans verbe.", "_Whom_ est un pronom complément et il manque aussi le verbe."] },
      { t: 'spot', s: "Your going to love it's new design.", bad: [0, 4], fix: "You're going to love its new design.", why: "**You're** = you are (il faut un verbe avant _going_) ; le possessif **its** n'a jamais d'apostrophe." },
      { t: 'mcq', q: 'Everyone came ___ Paul.', o: ['except', 'accept', 'expect', 'excepted'], a: 0, why: "**Except** = sauf : tout le monde est venu sauf Paul.", ow: ['', "_Accept_ = accepter, un verbe qui se prononce presque pareil.", "_Expect_ = s'attendre à, attendre.", "_Excepted_ s'emploie rarement, et après le nom (_Paul excepted_)."] },
    ],
  },
  {
    id: 'misspelled', cat: 'spell', lvl: 'C1', sk: 'G', title: 'Les mots les plus mal orthographiés', sub: 'accommodation, definitely, necessary, separate…',
    body: `
|Correct|Erreur fréquente|Astuce|
|accommodation|accomodation|deux c, deux m|
|definitely|definately|contient « finite »|
|necessary|neccessary|un collar (c), deux sleeves (s)|
|separate|seperate|il y a « a rat » dans separate|
|occasion|occassion|deux c, un s|
|recommend|reccomend|un c, deux m|
|embarrass|embarass|deux r, deux s|
|environment|enviroment|n'oublie pas le n|
|business|buisness|bus + iness|
|receive|recieve|i avant e, sauf après c|
|address|adress|deux d, deux s (le français n'a qu'un d)|
|independent|independant|-ent en anglais|
|developer|developper|un seul p en anglais|
`,
    ex: [
      { t: 'mcq', q: 'Correct spelling:', o: ['accommodation', 'accomodation', 'acommodation', 'accommodasion'], a: 0, why: "**Accommodation** prend deux c et deux m (le mot est assez grand pour loger les deux).", ow: ['', "Il manque un m : deux c **et** deux m.", "Il manque un c : deux c et deux m.", "La terminaison est -tion, pas -sion."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['definitely', 'definately', 'definitly', 'defenitely'], a: 0, why: "**Definitely** contient le mot _finite_ : defin**ite**ly.", ow: ['', "Erreur la plus fréquente : pas de a, pensez à _finite_.", "Il manque le e de _finite_ avant -ly.", "Le mot vient de _define_ : de-**fi**-, pas de-fe-."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['separate', 'seperate', 'separete', 'seprate'], a: 0, why: "Il y a **a rat** dans s-e-p-**a-r-a**-t-e : deux a au milieu.", ow: ['', "Pas de e après le p : il y a « a rat » dans separate.", "La syllabe finale s'écrit -rate, pas -rete.", "Il manque le a après le p."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['address', 'adress', 'addres', 'adres'], a: 0, why: "En anglais, **address** prend deux d et deux s (le français « adresse » n'a qu'un d).", ow: ['', "Influence du français : en anglais il faut deux d.", "Il manque un s final : deux d et deux s.", "Il manque un d et un s."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['independent', 'independant', 'indépendent', 'independint'], a: 0, why: "En anglais, la terminaison est **-ent** : _independent_.", ow: ['', "La terminaison -ant vient du français ; en anglais c'est -ent.", "Pas d'accent en anglais : _independent_.", "La terminaison est -ent, pas -int."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['receive', 'recieve', 'receeve', 'recive'], a: 0, why: "Règle : **i avant e, sauf après c** → rec**ei**ve.", ow: ['', "Après c, on écrit ei, pas ie.", "Le son « i » long s'écrit ei ici, pas ee.", "Il manque le e : rec**ei**ve."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['necessary', 'neccessary', 'necesary', 'neccesary'], a: 0, why: "**Necessary** : un c, deux s (une chemise a un col et deux manches).", ow: ['', "Un seul c au début.", "Il faut deux s.", "Un seul c et deux s : c'est l'inverse."] },
      { t: 'mcq', q: 'Correct spelling:', o: ['recommend', 'reccomend', 'recomend', 'reccommend'], a: 0, why: "**Recommend** = re + commend : un c, deux m.", ow: ['', "C'est l'inverse : un c et deux m.", "Il manque un m.", "Un seul c : re + commend."] },
    ],
  },
];

export const PRON = [
  {
    id: 'ed-endings', cat: 'pron', lvl: 'B1', sk: 'L', title: 'La terminaison -ed', sub: '/t/, /d/ ou /ɪd/ ?',
    body: `
## /ɪd/ (une syllabe en plus) après t ou d
> want**ed**, decid**ed**, need**ed**, start**ed**
## /t/ après un son sourd : p, k, f, s, sh, ch, x
> stopp**ed** (stopt), work**ed**, laugh**ed**, miss**ed**, watch**ed**
## /d/ dans les autres cas
> play**ed**, call**ed**, open**ed**, liv**ed**
! Les francophones ajoutent souvent une syllabe : « work-ed » est faux, on dit « workt ».
`,
    ex: [
      { t: 'mcq', q: '"wanted" se prononce…', o: ['/ɪd/ — want-id', '/t/ — wantt', '/d/ — wantd'], a: 0, why: "Après un **t** ou un **d**, -ed se prononce /ɪd/ et ajoute une syllabe : want-id.", ow: ['', "/t/ après un t est impossible à entendre : on ajoute une syllabe /ɪd/.", "/d/ ne s'emploie pas après t ou d : il faut /ɪd/."] },
      { t: 'mcq', q: '"worked" se prononce…', o: ['/t/ — workt', '/ɪd/ — work-id', '/d/ — workd'], a: 0, why: "Après le son sourd **k**, -ed se prononce /t/ : une seule syllabe, « workt ».", ow: ['', "/ɪd/ n'existe qu'après t ou d ; « work-id » est l'erreur typique des francophones.", "/d/ s'emploie après un son sonore ; k est sourd, donc /t/."] },
      { t: 'mcq', q: '"played" se prononce…', o: ['/d/ — playd', '/ɪd/ — play-id', '/t/ — playt'], a: 0, why: "Après une voyelle ou un son sonore, -ed se prononce /d/ : « playd ».", ow: ['', "/ɪd/ seulement après t ou d ; pas de syllabe en plus ici.", "/t/ seulement après un son sourd (p, k, f, s, sh, ch) ; _play_ finit par une voyelle."] },
      { t: 'mcq', q: 'Lequel a une syllabe de plus avec -ed ?', o: ['decided', 'stopped', 'called', 'washed'], a: 0, why: "_Decide_ finit par un **d** : -ed se prononce /ɪd/ et ajoute une syllabe (de-ci-did).", ow: ['', "_Stopped_ se prononce /t/ (« stopt ») : pas de syllabe en plus.", "_Called_ se prononce /d/ (« calld ») : pas de syllabe en plus.", "_Washed_ se prononce /t/ (« washt ») : pas de syllabe en plus."] },
      { t: 'listen', say: 'She decided to stop and she walked home.', q: 'Combien de mots finissent par le son /ɪd/ ?', o: ['1', '0', '2', '3'], a: 0, why: 'Seul « decided » ; « walked » se prononce /t/.', ow: ['', "_Decided_ finit bien par /ɪd/, car _decide_ se termine par un d.", "_Walked_ ne compte pas : après k, -ed se prononce /t/.", "Il n'y a que deux verbes en -ed, et un seul se prononce /ɪd/."] },
      { t: 'mcq', q: '"laughed" se prononce…', o: ['/t/ — laft', '/ɪd/ — laff-id', '/d/ — lafd'], a: 0, why: "_Laugh_ finit par le son sourd **f** : -ed se prononce /t/, « laft ».", ow: ['', "/ɪd/ seulement après t ou d ; ici on n'ajoute pas de syllabe.", "/d/ suit un son sonore ; le son f est sourd, donc /t/."] },
    ],
  },
  {
    id: 'minimal', cat: 'pron', lvl: 'B2', sk: 'L', title: 'Sons difficiles pour les francophones', sub: 'ship / sheep, th, h aspiré, live / leave',
    body: `
## i court /ɪ/ et i long /iː/
> ship / sheep, live / leave, fill / feel, bitch / beach (attention !)
## Le « th »
Langue entre les dents : **th**ink /θ/ (sourd), **th**is /ð/ (sonore). Pas « sink » ni « zis ».
## Le h aspiré
On le prononce : **h**appy, **h**ungry, **h**ouse. Et on ne l'ajoute pas : I'm **angry** ≠ I'm **hungry**.
## Voyelles proches
> walk /ɔː/ ≠ work /ɜː/ · full /ʊ/ ≠ fool /uː/ · cat /æ/ ≠ cut /ʌ/
`,
    ex: [
      { t: 'pairs', w: ['ship', 'sheep'], a: 1, why: "_Ship_ (bateau) a un i **court** et relâché /ɪ/, presque « é » ; _sheep_ (mouton) a un i **long** et tendu /iː/, comme un « i » français tenu." },
      { t: 'pairs', w: ['live', 'leave'], a: 0, why: "_Live_ (vivre) : i **court** /ɪ/, bref et relâché ; _leave_ (partir) : i **long** /iː/, lèvres étirées comme pour sourire." },
      { t: 'pairs', w: ['think', 'sink'], a: 0, why: "_Think_ commence par /θ/ : bout de la langue **entre les dents**, on souffle ; _sink_ (couler, évier) commence par un simple s." },
      { t: 'pairs', w: ['walk', 'work'], a: 1, why: "_Work_ a la voyelle /ɜː/, proche de « eu » avec la bouche détendue ; _walk_ a /ɔː/, un « o » long et arrondi (le l ne se prononce pas)." },
      { t: 'pairs', w: ['hungry', 'angry'], a: 0, why: "_Hungry_ (affamé) commence par un **h aspiré**, un souffle audible ; _angry_ (en colère) commence directement par la voyelle." },
      { t: 'pairs', w: ['full', 'fool'], a: 1, why: "_Fool_ (idiot) a un « ou » **long** et tendu /uː/ ; _full_ (plein) a un « ou » **court** et relâché /ʊ/." },
      { t: 'pairs', w: ['cat', 'cut'], a: 1, why: "_Cut_ a /ʌ/, un « a » bref et sourd au centre de la bouche ; _cat_ a /æ/, entre « a » et « è », bouche bien ouverte." },
      { t: 'pairs', w: ['thirteen', 'thirty'], a: 0, why: "_Thirteen_ (13) est accentué à la fin (thir**TEEN**, avec un « i » long) ; _thirty_ (30) est accentué au début (**THIR**ty) et finit par un « i » bref." },
    ],
  },
  {
    id: 'stress', cat: 'pron', lvl: 'C1', sk: 'L', title: "L'accent tonique", sub: 'PHOtograph, phoTOgrapher, photoGRAphic',
    body: `
En anglais, une syllabe est plus forte que les autres. Mal la placer peut rendre un mot incompréhensible.
## Le suffixe déplace l'accent
> **PHO**tograph → pho**TO**grapher → photo**GRA**phic
> e**CO**nomy → eco**NO**mic
## Noms et verbes à deux syllabes
Nom : accent sur la 1re · Verbe : accent sur la 2e
> a **RE**cord / to re**CORD** · a **PRE**sent / to pre**SENT** · an **OB**ject / to ob**JECT** · an **IN**crease / to in**CREASE**
## Mots pièges pour les francophones
> **COM**fortable, **VEG**etable, de**VEL**op, **IN**teresting, ho**TEL**, **E**vent → e**VENT**
`,
    ex: [
      { t: 'mcq', q: 'Où est l\'accent dans "photographer" ?', o: ['pho-TO-grapher', 'PHO-tographer', 'photo-GRA-pher', 'photogra-PHER'], a: 0, why: "Le suffixe **-er** déplace l'accent sur la syllabe juste avant -grapher : pho**TO**grapher.", ow: ['', "**PHO**tograph est accentué au début, mais l'ajout de -er déplace l'accent.", "L'accent sur GRA, c'est pour photo**GRA**phic (suffixe -ic).", "Les suffixes comme -er ne sont jamais accentués."] },
      { t: 'mcq', q: '"to record" (verbe) :', o: ['re-CORD', 'RE-cord'], a: 0, why: "Pour les mots de deux syllabes qui sont nom et verbe, le **verbe** est accentué sur la 2e syllabe : to re**CORD**.", ow: ['', "**RE**cord, accentué au début, c'est le nom (un disque, un record)."] },
      { t: 'mcq', q: '"a present" (un cadeau) :', o: ['PRE-sent', 'pre-SENT'], a: 0, why: "Le **nom** est accentué sur la 1re syllabe : a **PRE**sent.", ow: ['', "pre**SENT**, accentué à la fin, c'est le verbe (présenter)."] },
      { t: 'mcq', q: '"comfortable" :', o: ['COM-fortable', 'com-FOR-table', 'comfor-TA-ble'], a: 0, why: "**COM**fortable est accentué au début, et le milieu est réduit : « KUMF-tuh-bl ».", ow: ['', "Erreur courante : on n'accentue pas FOR, souvent presque avalé.", "Calque du français « confortable » : en anglais -table n'est pas accentué."] },
      { t: 'mcq', q: '"economic" :', o: ['eco-NO-mic', 'e-CO-nomic', 'ECO-nomic'], a: 0, why: "Avec le suffixe **-ic**, l'accent tombe juste avant : eco**NO**mic.", ow: ['', "e**CO**nomy est accentué sur CO, mais -ic déplace l'accent sur NO.", "L'accent n'est pas au début : les mots en -ic sont accentués juste avant le suffixe."] },
      { t: 'mcq', q: '"develop" :', o: ['de-VEL-op', 'DE-velop', 'deve-LOP'], a: 0, why: "**Develop** est accentué sur la 2e syllabe : de**VEL**op.", ow: ['', "La première syllabe _de-_ est faible, presque « di ».", "Réflexe français d'accentuer la fin : en anglais, c'est VEL."] },
      { t: 'listen', say: 'We need to increase our prices because of the increase in costs.', q: 'Le premier « increase » est un verbe, le second un nom. L\'accent est…', o: ['in-CREASE puis IN-crease', 'IN-crease les deux fois', 'in-CREASE les deux fois', 'IN-crease puis in-CREASE'], a: 0, why: "Règle nom / verbe : le **verbe** est accentué à la fin (to in**CREASE**), le **nom** au début (an **IN**crease).", ow: ['', "Le premier est un verbe (_to increase_) : accent sur la 2e syllabe.", "Le second est un nom (_the increase_) : accent sur la 1re syllabe.", "C'est l'inverse : verbe accentué à la fin, nom au début."] },
    ],
  },
];
