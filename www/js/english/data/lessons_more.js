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
      { t: 'mcq', q: '"Actuellement, je travaille à Londres."', o: ['Currently, I work in London.', 'Actually, I work in London.', 'Eventually, I work in London.', 'Presently I am working at London.'], a: 0 },
      { t: 'mcq', q: 'She was very ___ about the criticism; she cried.', o: ['sensitive', 'sensible', 'sensational', 'sentimental'], a: 0 },
      { t: 'mcq', q: 'I bought this novel at a small ___ near the station.', o: ['bookshop', 'library', 'librairy', 'bookcase'], a: 0 },
      { t: 'mcq', q: 'What a ___! The concert was cancelled.', o: ['disappointment', 'deception', 'delusion', 'deceit'], a: 0 },
      { t: 'mcq', q: 'Over 200 people ___ the conference.', o: ['attended', 'assisted', 'waited', 'attended to'], a: 0 },
      { t: 'mcq', q: '"Je pourrais éventuellement venir lundi."', o: ['I could possibly come on Monday.', 'I could eventually come on Monday.', 'I could actually come on Monday.', 'I could finally come on Monday.'], a: 0 },
      { t: 'mcq', q: "What's on the ___ for today's meeting?", o: ['agenda', 'diary', 'calendar', 'planning'], a: 0 },
      { t: 'mcq', q: 'He ___ to be asleep when his mum came in.', o: ['pretended', 'claimed', 'pretexted', 'attended'], a: 0 },
      { t: 'mcq', q: 'After years of effort, she finally ___ her goal.', o: ['achieved', 'achieved to', 'finished', 'ended'], a: 0 },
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
      { t: 'mcq', q: "We've ___ coffee. Can you buy some?", o: ['run out of', 'run over', 'run into', 'run up'], a: 0 },
      { t: 'mcq', q: "The meeting has been ___ until next week.", o: ['put off', 'put out', 'put up', 'put down'], a: 0 },
      { t: 'mcq', q: 'She ___ the job offer because the salary was too low.', o: ['turned down', 'turned up', 'turned out', 'turned over'], a: 0 },
      { t: 'mcq', q: 'I ___ an old photo of us while cleaning the attic.', o: ['came across', 'came up', 'came over', 'came out'], a: 0 },
      { t: 'mcq', q: "It took him months to ___ the break-up.", o: ['get over', 'get by', 'get off', 'get away'], a: 0 },
      { t: 'mcq', q: 'Can you ___ why the server keeps crashing?', o: ['figure out', 'figure in', 'figure up', 'figure on'], a: 0 },
      { t: 'mcq', q: 'Only five people ___ for the training session.', o: ['showed up', 'showed off', 'showed out', 'showed in'], a: 0 },
      { t: 'gap', q: "I'll ___ up on this with the client tomorrow (relancer).", a: ['follow'] },
      { t: 'gap', q: "We need to come up ___ a solution by Friday.", a: ['with'] },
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
      { t: 'mcq', q: "I think you've ___ a mistake.", o: ['made', 'done', 'taken', 'had'], a: 0 },
      { t: 'mcq', q: 'Could you ___ me a favour?', o: ['do', 'make', 'take', 'give'], a: 0 },
      { t: 'mcq', q: "The ceremony will ___ place in the town hall.", o: ['take', 'make', 'have', 'do'], a: 0 },
      { t: 'mcq', q: "Let's ___ a short break.", o: ['take', 'do', 'make', 'get'], a: 0 },
      { t: 'mcq', q: "There was ___ traffic on the motorway.", o: ['heavy', 'strong', 'big', 'thick'], a: 0 },
      { t: 'mcq', q: 'It is ___ unlikely that he will come.', o: ['highly', 'strongly', 'heavily', 'deeply'], a: 0 },
      { t: 'mcq', q: "We've ___ a lot of progress this year.", o: ['made', 'done', 'taken', 'got'], a: 0 },
      { t: 'mcq', q: 'The storm ___ a lot of damage.', o: ['did', 'made', 'took', 'had'], a: 0 },
      { t: 'spot', s: 'I need to do a decision before Friday.', bad: [3], fix: 'I need to make a decision before Friday.' },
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
      { t: 'mcq', q: "It's late and we're all tired. Let's ___.", o: ['call it a day', 'break the ice', 'hit the road', 'cut corners'], a: 0 },
      { t: 'mcq', q: "I'm not joking! Well… OK, I was ___.", o: ['pulling your leg', 'beating around the bush', 'breaking the ice', 'on the same page'], a: 0 },
      { t: 'mcq', q: "We've made our offer. Now the ball is ___.", o: ['in your court', 'on your side', 'in your hands', 'at your feet'], a: 0 },
      { t: 'mcq', q: 'She only visits once ___.', o: ['in a blue moon', 'upon a time', 'in a lifetime', 'and for all'], a: 0 },
      { t: 'mcq', q: "I'm feeling a bit ___ today; I think I'm getting a cold.", o: ['under the weather', 'over the moon', 'out of the blue', 'on cloud nine'], a: 0 },
      { t: 'mcq', q: "That's exactly the problem — you've ___.", o: ['hit the nail on the head', 'let the cat out of the bag', 'cut corners', 'bitten off more than you can chew'], a: 0 },
      { t: 'match', q: 'Associe chaque expression à son équivalent français.', pairs: [['cost an arm and a leg', 'coûter les yeux de la tête'], ['let the cat out of the bag', 'vendre la mèche'], ['a piece of cake', 'du gâteau'], ['cut corners', 'bâcler'], ['get the hang of it', 'prendre le coup de main'], ['a blessing in disguise', 'un mal pour un bien']] },
      { t: 'trans', fr: "Arrête de tourner autour du pot !", a: ['Stop beating around the bush', 'Stop beating about the bush'], keys: ['beating', 'the bush'] },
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
      { t: 'mcq', q: '___ the bad weather, the match went ahead.', o: ['Despite', 'Although', 'However', 'Despite of'], a: 0 },
      { t: 'mcq', q: '___ he worked hard, he failed the exam.', o: ['Although', 'Despite', 'In spite of', 'However'], a: 0 },
      { t: 'mcq', q: 'Sales fell sharply. ___, the company had to cut costs.', o: ['As a result', 'Whereas', 'Although', 'Despite this fact that'], a: 0 },
      { t: 'mcq', q: 'My brother is outgoing, ___ I am rather shy.', o: ['whereas', 'despite', 'therefore', 'moreover'], a: 0 },
      { t: 'spot', s: 'In spite of it was late, they continued working.', bad: [0, 1, 2], fix: 'Although it was late, they continued working. (ou : In spite of the late hour, …)' },
      { t: 'mcq', q: "___ though she's rich, she lives very simply.", o: ['Even', 'Even if', 'Despite', 'Although even'], a: 0 },
      { t: 'rewrite', task: 'Relie avec « Despite… ».', src: 'It was very cold. They went swimming.', a: ['Despite the cold they went swimming', 'Despite the cold weather they went swimming', 'Despite it being very cold they went swimming', 'Despite the fact that it was very cold they went swimming'], keys: ['despite', 'went swimming'] },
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
      { t: 'mcq', q: 'Formal version: "We need more information."', o: ['Further information is required.', 'We wanna know more.', 'Gimme more info.', 'More info needed, pls.'], a: 0 },
      { t: 'mcq', q: 'Best opening for a formal email:', o: ['I am writing with regard to your order.', "Hey, it's about your order.", 'So, your order…', 'Yo, quick one about your order.'], a: 0 },
      { t: 'rewrite', task: 'Rends la phrase plus formelle.', src: "Sorry we're late sending the documents.", a: ['We apologise for the delay in sending the documents', 'We apologize for the delay in sending the documents', 'We apologise for the late delivery of the documents'], keys: ['apologi', 'delay'], sk: 'W' },
      { t: 'rewrite', task: 'Rends la phrase plus formelle.', src: 'Can you send me the report ASAP?', a: ['Could you send me the report at your earliest convenience', 'I would be grateful if you could send me the report at your earliest convenience', 'Could you please send me the report at your earliest convenience'], keys: ['earliest convenience'], sk: 'W' },
      { t: 'match', q: 'Associe le mot familier à son équivalent formel.', pairs: [['buy', 'purchase'], ['help', 'assist'], ['need', 'require'], ['ask for', 'request'], ['about', 'regarding'], ['tell', 'inform']] },
      { t: 'mcq', q: 'Best closing line:', o: ['I look forward to hearing from you.', 'I look forward to hear from you.', 'I wait your answer.', 'Waiting for your return.'], a: 0, why: '« Waiting for your return » est un calque du français.' },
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
      { t: 'mcq', q: 'The new law will ___ thousands of families.', o: ['affect', 'effect', 'infect', 'afflict'], a: 0 },
      { t: 'mcq', q: 'The company ___ salaries by 3%.', o: ['raised', 'rose', 'risen', 'arose'], a: 0 },
      { t: 'mcq', q: 'Could you ___ me £20 until Friday?', o: ['lend', 'borrow', 'loan to', 'rent'], a: 0 },
      { t: 'mcq', q: "This car is very ___: it uses little fuel.", o: ['economical', 'economic', 'economics', 'economy'], a: 0 },
      { t: 'mcq', q: "It was a ___ moment: the first woman president.", o: ['historic', 'historical', 'historian', 'history'], a: 0 },
      { t: 'mcq', q: 'Please ___ me to send the invoice.', o: ['remind', 'remember', 'recall', 'memorise'], a: 0 },
      { t: 'spot', s: 'Unemployment has raised sharply this year.', bad: [2], fix: 'Unemployment has risen sharply this year.' },
      { t: 'mcq', q: "I'm going to ___ down for a while; I've got a headache.", o: ['lie', 'lay', 'lain', 'laid'], a: 0 },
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
      { t: 'gap', q: 'The ___ (rely) of this car is impressive.', a: ['reliability'] },
      { t: 'gap', q: 'That decision was totally ___ (responsible).', a: ['irresponsible'] },
      { t: 'gap', q: 'Thanks for your ___ (help) advice.', a: ['helpful'] },
      { t: 'gap', q: "It's ___ (likely) that they will win; they're far behind.", a: ['unlikely'] },
      { t: 'gap', q: 'We need to raise ___ (aware) of climate change.', a: ['awareness'] },
      { t: 'gap', q: 'Smoking is ___ (legal) in most public places.', a: ['illegal'] },
      { t: 'gap', q: 'Her ___ (perform) in the final was outstanding.', a: ['performance'] },
      { t: 'gap', q: 'I think you ___ (understand) me; that is not what I said.', a: ['misunderstood'] },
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
      { t: 'gap', q: 'The meeting was ___ (cancel, UK spelling).', a: ['cancelled'], strict: true },
      { t: 'gap', q: "It's only the ___ (begin) of the project.", a: ['beginning'], strict: true },
      { t: 'gap', q: 'He ___ (prefer) the other option.', a: ['preferred'], strict: true },
      { t: 'gap', q: 'They ___ (offer) me a job.', a: ['offered'], strict: true },
      { t: 'gap', q: 'She ___ (stop) at the red light.', a: ['stopped'], strict: true },
      { t: 'gap', q: "I'm ___ (write) a novel.", a: ['writing'], strict: true },
      { t: 'gap', q: 'An error has ___ (occur).', a: ['occurred'], strict: true },
      { t: 'gap', q: "We're ___ (plan) a trip to Scotland.", a: ['planning'], strict: true },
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
      { t: 'mcq', q: 'US spelling:', o: ['color', 'colour', 'coulor', 'collor'], a: 0 },
      { t: 'mcq', q: 'UK spelling:', o: ['centre', 'center', 'centr', 'senter'], a: 0 },
      { t: 'mcq', q: 'In the US, you put ___ in your car.', o: ['gas', 'petrol', 'fuel oil', 'essence'], a: 0 },
      { t: 'mcq', q: 'In the UK, you wait in a ___.', o: ['queue', 'line', 'row', 'file'], a: 0 },
      { t: 'match', q: 'Associe le mot britannique au mot américain.', pairs: [['flat', 'apartment'], ['lift', 'elevator'], ['lorry', 'truck'], ['holiday', 'vacation'], ['motorway', 'freeway'], ['autumn', 'fall']] },
      { t: 'mcq', q: 'An American on the "first floor" is…', o: ['at street level', 'one floor up', 'in the basement', 'on the roof'], a: 0 },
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
      { t: 'mcq', q: "The company lost ___ biggest client.", o: ['its', "it's", 'it is', "its'"], a: 0 },
      { t: 'mcq', q: "___ going to be late again.", o: ["They're", 'Their', 'There', 'Theyr'], a: 0 },
      { t: 'mcq', q: 'She is taller ___ her brother.', o: ['than', 'then', 'that', 'as'], a: 0 },
      { t: 'mcq', q: "I don't know ___ to accept the offer.", o: ['whether', 'weather', 'wether', 'wheather'], a: 0 },
      { t: 'mcq', q: "___ the person in charge here?", o: ["Who's", 'Whose', 'Who', 'Whom'], a: 0 },
      { t: 'spot', s: "Your going to love it's new design.", bad: [0, 4], fix: "You're going to love its new design." },
      { t: 'mcq', q: 'Everyone came ___ Paul.', o: ['except', 'accept', 'expect', 'excepted'], a: 0 },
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
      { t: 'mcq', q: 'Correct spelling:', o: ['accommodation', 'accomodation', 'acommodation', 'accommodasion'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['definitely', 'definately', 'definitly', 'defenitely'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['separate', 'seperate', 'separete', 'seprate'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['address', 'adress', 'addres', 'adres'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['independent', 'independant', 'indépendent', 'independint'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['receive', 'recieve', 'receeve', 'recive'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['necessary', 'neccessary', 'necesary', 'neccesary'], a: 0 },
      { t: 'mcq', q: 'Correct spelling:', o: ['recommend', 'reccomend', 'recomend', 'reccommend'], a: 0 },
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
      { t: 'mcq', q: '"wanted" se prononce…', o: ['/ɪd/ — want-id', '/t/ — wantt', '/d/ — wantd'], a: 0 },
      { t: 'mcq', q: '"worked" se prononce…', o: ['/t/ — workt', '/ɪd/ — work-id', '/d/ — workd'], a: 0 },
      { t: 'mcq', q: '"played" se prononce…', o: ['/d/ — playd', '/ɪd/ — play-id', '/t/ — playt'], a: 0 },
      { t: 'mcq', q: 'Lequel a une syllabe de plus avec -ed ?', o: ['decided', 'stopped', 'called', 'washed'], a: 0 },
      { t: 'listen', say: 'She decided to stop and she walked home.', q: 'Combien de mots finissent par le son /ɪd/ ?', o: ['1', '0', '2', '3'], a: 0, why: 'Seul « decided » ; « walked » se prononce /t/.' },
      { t: 'mcq', q: '"laughed" se prononce…', o: ['/t/ — laft', '/ɪd/ — laff-id', '/d/ — lafd'], a: 0 },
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
      { t: 'pairs', w: ['ship', 'sheep'], a: 1 },
      { t: 'pairs', w: ['live', 'leave'], a: 0 },
      { t: 'pairs', w: ['think', 'sink'], a: 0 },
      { t: 'pairs', w: ['walk', 'work'], a: 1 },
      { t: 'pairs', w: ['hungry', 'angry'], a: 0 },
      { t: 'pairs', w: ['full', 'fool'], a: 1 },
      { t: 'pairs', w: ['cat', 'cut'], a: 1 },
      { t: 'pairs', w: ['thirteen', 'thirty'], a: 0 },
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
      { t: 'mcq', q: 'Où est l\'accent dans "photographer" ?', o: ['pho-TO-grapher', 'PHO-tographer', 'photo-GRA-pher', 'photogra-PHER'], a: 0 },
      { t: 'mcq', q: '"to record" (verbe) :', o: ['re-CORD', 'RE-cord'], a: 0 },
      { t: 'mcq', q: '"a present" (un cadeau) :', o: ['PRE-sent', 'pre-SENT'], a: 0 },
      { t: 'mcq', q: '"comfortable" :', o: ['COM-fortable', 'com-FOR-table', 'comfor-TA-ble'], a: 0 },
      { t: 'mcq', q: '"economic" :', o: ['eco-NO-mic', 'e-CO-nomic', 'ECO-nomic'], a: 0 },
      { t: 'mcq', q: '"develop" :', o: ['de-VEL-op', 'DE-velop', 'deve-LOP'], a: 0 },
      { t: 'listen', say: 'We need to increase our prices because of the increase in costs.', q: 'Le premier « increase » est un verbe, le second un nom. L\'accent est…', o: ['in-CREASE puis IN-crease', 'IN-crease les deux fois', 'in-CREASE les deux fois', 'IN-crease puis in-CREASE'], a: 0 },
    ],
  },
];
