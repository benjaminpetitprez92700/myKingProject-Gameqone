// Leçons de grammaire (niveau B2 → C2), centrées sur les difficultés des francophones.
export const GRAMMAR = [
  {
    id: 'pp-past', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Present perfect ou prétérit ?', sub: 'I have done / I did : la faute n°1 des francophones',
    body: `
Le français dit « j'ai fait » dans les deux cas ; l'anglais distingue deux idées.
## Prétérit (past simple) : un moment passé terminé
Dès qu'il y a un repère de temps passé (yesterday, last year, in 2019, ago, when I was…), on utilise le prétérit.
> I **saw** her yesterday. (Je l'ai vue hier.)
> We **moved** to London three years ago.
## Present perfect : un lien avec le présent
On l'utilise pour une expérience (sans date), un résultat visible maintenant, ou une action qui dure jusqu'à aujourd'hui.
> I **have been** to Japan twice. (expérience, quand ? peu importe)
> She**'s lost** her keys. (résultat : elle ne peut pas rentrer)
> They **have lived** here **since** 2015 / **for** ten years. (ça dure encore)
! « I have seen him yesterday » est faux : yesterday impose le prétérit.
## Les mots-signaux
|Prétérit|Present perfect|
|yesterday, ago, last…|ever, never, yet, already, just|
|in 2010, when…|since, for (jusqu'à maintenant), so far, recently|
## Present perfect continuous
Pour insister sur la durée ou l'activité : **I've been working** on this report all morning (et je suis fatigué).
`,
    ex: [
      { t: 'gap', q: 'I ___ (finish) the report yesterday evening.', a: ['finished'], why: 'yesterday evening = moment passé précis → prétérit.' },
      { t: 'gap', q: 'She ___ (work) here since 2018.', a: ['has worked', "'s worked", 'has been working', "'s been working"], why: 'since + point de départ, ça dure encore → present perfect.' },
      { t: 'mcq', q: '___ you ever ___ sushi?', o: ['Have / eaten', 'Did / eat', 'Have / ate', 'Do / eat'], a: 0, why: 'ever = expérience de vie → present perfect.' },
      { t: 'spot', s: 'I have met him two weeks ago at the conference.', bad: [1, 2], fix: 'I met him two weeks ago at the conference.', why: '« ago » impose le prétérit.' },
      { t: 'mcq', q: "Look! Someone ___ my car.", o: ['has scratched', 'scratched', 'is scratching', 'had scratched'], a: 0, why: 'Résultat visible maintenant → present perfect.' },
      { t: 'trans', fr: "J'habite à Lyon depuis cinq ans.", a: ["I've lived in Lyon for five years", 'I have lived in Lyon for five years', "I've been living in Lyon for five years", 'I have been living in Lyon for five years'], keys: ['lived', 'for five years'], why: '« depuis + durée » = present perfect + for. Jamais « I live here since ».' },
      { t: 'gap', q: "I'm exhausted: I ___ (run) for an hour.", a: ['have been running', "'ve been running"], why: 'Insistance sur la durée de l\'activité → present perfect continuous.' },
      { t: 'mcq', q: 'When ___ the company?', o: ['did you join', 'have you joined', 'you joined', 'have you join'], a: 0, why: 'Une question avec « when » porte sur un moment précis → prétérit.' },
      { t: 'spot', s: 'We have not decided yet which candidate to hire.', bad: [], fix: 'La phrase est correcte.', why: '« yet » va avec le present perfect : correct.' },
    ],
  },
  {
    id: 'since-for', cat: 'gram', lvl: 'B1', sk: 'G', title: 'Since, for, ago, during', sub: 'Exprimer la durée sans calquer « depuis »',
    body: `
## for + durée
> I've known her **for** ten years.
## since + point de départ
> I've known her **since** 2014 / **since** we were kids.
## ago : il y a (avec le prétérit)
> I met her ten years **ago**.
## during + nom : pendant (au cours de)
> He fell asleep **during** the meeting.
! « depuis » ne se traduit jamais par « since + durée » : on dit for three years, pas since three years.
## How long… ?
> **How long have you been** waiting? (Depuis combien de temps attends-tu ?)
`,
    ex: [
      { t: 'mcq', q: "I've been waiting ___ 20 minutes.", o: ['for', 'since', 'during', 'ago'], a: 0 },
      { t: 'mcq', q: 'They have been married ___ 1999.', o: ['since', 'for', 'ago', 'from'], a: 0 },
      { t: 'mcq', q: 'She called me two hours ___.', o: ['ago', 'before', 'since', 'for'], a: 0 },
      { t: 'mcq', q: 'Nobody spoke ___ the film.', o: ['during', 'for', 'while', 'since'], a: 0, why: 'during + nom ; while + proposition (while the film was playing).' },
      { t: 'trans', fr: 'Depuis combien de temps apprends-tu le piano ?', a: ['How long have you been learning the piano', 'How long have you been learning piano', 'How long have you learnt the piano', 'How long have you learned the piano'], keys: ['how long have you'], why: 'How long + present perfect (continuous).' },
      { t: 'spot', s: 'I work in this company since three years.', bad: [1, 5, 6], fix: "I've worked in this company for three years.", why: 'Durée qui continue → present perfect + for.' },
      { t: 'gap', q: "We haven't seen each other ___ last summer.", a: ['since'], why: 'last summer = point de départ.' },
    ],
  },
  {
    id: 'future', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Exprimer le futur', sub: 'will, going to, présent continu, futur continu et antérieur',
    body: `
## will : décision sur le moment, prédiction, promesse
> The phone's ringing — I**'ll get** it.
> I think it **will rain** tomorrow.
## be going to : intention déjà décidée, ou prédiction avec indice
> I'm **going to** change jobs this year.
> Look at those clouds: it's **going to** rain.
## Présent continu : rendez-vous organisé
> I**'m meeting** the client on Monday at 10.
## Présent simple : horaires, programmes
> The train **leaves** at 6.45.
## Futur continu et futur antérieur
> This time tomorrow I**'ll be flying** to Tokyo. (en cours à ce moment)
> By Friday I**'ll have finished** the report. (terminé avant ce moment)
! Après when, as soon as, until, before, after… on n'utilise pas will : **When I arrive**, I'll call you (pas « when I will arrive »).
`,
    ex: [
      { t: 'mcq', q: 'A: "We\'ve run out of milk." B: "Oh, I ___ some on my way home."', o: ["'ll buy", "'m going to buy", 'buy', "'m buying"], a: 0, why: 'Décision prise sur le moment → will.' },
      { t: 'mcq', q: "I ___ my dentist at 4 tomorrow; it's in my diary.", o: ["'m seeing", "'ll see", 'see', 'will be see'], a: 0, why: 'Rendez-vous organisé → présent continu.' },
      { t: 'gap', q: "I'll call you as soon as I ___ (land).", a: ['land'], why: 'Après as soon as : présent, pas will.' },
      { t: 'gap', q: 'By the end of the year, we ___ (open) five new stores.', a: ['will have opened', "'ll have opened"], why: 'By + moment futur → futur antérieur.' },
      { t: 'mcq', q: "Don't call at 8 — we ___ dinner.", o: ['will be having', 'will have had', 'have', 'are going to have had'], a: 0, why: 'Action en cours à un moment futur → futur continu.' },
      { t: 'spot', s: 'I will tell him the news when he will come back.', bad: [8, 9], fix: 'I will tell him the news when he comes back.', why: 'Pas de will après when.' },
      { t: 'mcq', q: 'The conference ___ at 9 a.m. on Thursday (official schedule).', o: ['starts', 'is starting', "'ll start", 'is going to starting'], a: 0 },
      { t: 'trans', fr: "D'ici lundi, j'aurai lu tout le dossier.", a: ["By Monday I'll have read the whole file", 'By Monday I will have read the whole file', "By Monday I'll have read the entire file", 'By Monday I will have read the entire file'], keys: ['by monday', 'have read'], why: 'Futur antérieur : will have + participe passé.' },
    ],
  },
  {
    id: 'cond', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Les conditionnels (0, 1, 2, 3)', sub: 'If… : réel, possible, imaginaire, passé',
    body: `
|Type|Structure|Sens|
|0|If + présent, présent|vérité générale|
|1|If + présent, will|futur probable|
|2|If + prétérit, would|présent / futur imaginaire|
|3|If + past perfect, would have + PP|passé imaginaire (regret)|
> If you heat ice, it **melts**.
> If it **rains**, we**'ll stay** in.
> If I **had** more time, I**'d learn** Japanese.
> If we **had left** earlier, we **wouldn't have missed** the train.
! Jamais de would dans la proposition en if : « If I would know » est faux → If I **knew**.
## If I were…
Au type 2, on emploie were à toutes les personnes dans un registre soutenu : **If I were you**, I'd accept.
## Unless, provided, as long as
> **Unless** you hurry (= if you don't hurry), you'll be late.
> You can borrow it **as long as / provided (that)** you bring it back.
`,
    ex: [
      { t: 'gap', q: 'If I ___ (know) the answer, I would tell you.', a: ['knew'], why: 'Type 2 : if + prétérit.' },
      { t: 'gap', q: "If she had studied harder, she ___ (pass) the exam.", a: ['would have passed', "'d have passed"], why: 'Type 3 : would have + participe passé.' },
      { t: 'mcq', q: 'If you ___ water to 100°C, it boils.', o: ['heat', 'will heat', 'heated', 'would heat'], a: 0 },
      { t: 'spot', s: 'If I would have more money, I would travel more.', bad: [2, 3], fix: 'If I had more money, I would travel more.', why: 'Pas de would après if.' },
      { t: 'mcq', q: "We'll miss the bus ___ we leave now.", o: ['unless', 'if', 'provided', 'as long as'], a: 0, why: 'unless = if not.' },
      { t: 'trans', fr: "Si j'étais toi, j'accepterais l'offre.", a: ["If I were you I'd accept the offer", 'If I were you I would accept the offer', "If I was you I'd accept the offer", 'If I was you I would accept the offer'], keys: ['if i were you', 'accept'] },
      { t: 'gap', q: 'You can use my car ___ long as you fill up the tank.', a: ['as'] },
      { t: 'mcq', q: "If it ___ tomorrow, the match will be cancelled.", o: ['rains', 'will rain', 'rained', 'would rain'], a: 0 },
    ],
  },
  {
    id: 'mixed-cond', cat: 'gram', lvl: 'C1', sk: 'G', title: 'Conditionnels mixtes et inversions', sub: 'Mélanger passé et présent, « Had I known… »',
    body: `
## Passé → conséquence présente
> If I **had taken** that job, I **would be** rich now.
## Présent → conséquence passée
> If I **weren't** so shy, I **would have spoken** to her yesterday.
## Inversion (registre soutenu, sans « if »)
> **Had I known**, I would have come. (= If I had known)
> **Were** the company to fail, thousands would lose their jobs. (= If the company were to fail)
> **Should** you need anything, call me. (= If you need anything)
## But for / Otherwise
> **But for** your help, we would have failed. (sans ton aide)
> Leave now; **otherwise** you'll miss it.
`,
    ex: [
      { t: 'gap', q: "If I hadn't missed the flight, I ___ (be) in Rome right now.", a: ['would be', "'d be"], why: 'Passé imaginaire → conséquence présente.' },
      { t: 'rewrite', task: 'Réécris en commençant par « Had ».', src: 'If I had known about the strike, I would have taken a taxi.', a: ['Had I known about the strike I would have taken a taxi', "Had I known about the strike I'd have taken a taxi"], keys: ['had i known'], sk: 'W' },
      { t: 'rewrite', task: 'Réécris en commençant par « Should ».', src: 'If you have any questions, do not hesitate to contact us.', a: ['Should you have any questions do not hesitate to contact us', "Should you have any questions don't hesitate to contact us"], keys: ['should you have'], sk: 'W' },
      { t: 'mcq', q: '___ the weather, the event would have been a success.', o: ['But for', 'Unless', 'Otherwise', 'Provided'], a: 0 },
      { t: 'mcq', q: "If he were more organised, he ___ the deadline last week.", o: ["wouldn't have missed", "wouldn't miss", "won't miss", "hadn't missed"], a: 0, why: 'Trait permanent (présent) → conséquence passée.' },
      { t: 'mcq', q: '___ the government to raise taxes, consumption would drop.', o: ['Were', 'Had', 'Should', 'If'], a: 0 },
      { t: 'spot', s: 'Had she listened to me, she would not be in trouble now.', bad: [], fix: 'La phrase est correcte.', why: 'Conditionnel mixte avec inversion : correct.' },
    ],
  },
  {
    id: 'wish', cat: 'gram', lvl: 'C1', sk: 'G', title: 'Wish, if only, would rather, it\'s time', sub: 'Regrets et souhaits : un temps « en arrière »',
    body: `
## Regret sur le présent → prétérit
> I **wish** I **spoke** Spanish. / **If only** I **had** more time!
## Regret sur le passé → past perfect
> I **wish** I **had listened** to you.
## Agacement, souhait de changement → would
> I **wish** you **would stop** interrupting me.
## Would rather / It's (high) time
> I'd rather you **didn't** smoke here. (sujet différent → prétérit)
> I'd rather **stay** home. (même sujet → base verbale)
> **It's high time** we **left**.
`,
    ex: [
      { t: 'gap', q: 'I wish I ___ (be) taller.', a: ['were', 'was'], why: 'Regret présent → prétérit (were en registre soutenu).' },
      { t: 'gap', q: "I wish I ___ (not / say) that to her yesterday.", a: ["hadn't said", 'had not said'], why: 'Regret passé → past perfect.' },
      { t: 'mcq', q: "I wish my neighbours ___ so much noise every night.", o: ["wouldn't make", "don't make", "hadn't made", "won't make"], a: 0, why: 'Agacement face à un comportement → would.' },
      { t: 'mcq', q: "I'd rather you ___ anyone about this.", o: ["didn't tell", "don't tell", "won't tell", "not tell"], a: 0 },
      { t: 'mcq', q: "It's high time the government ___ something.", o: ['did', 'does', 'will do', 'has done'], a: 0 },
      { t: 'trans', fr: "Si seulement j'avais acheté ces actions !", a: ['If only I had bought those shares', "If only I'd bought those shares", 'If only I had bought those stocks', "If only I'd bought those stocks"], keys: ['if only', 'bought'] },
      { t: 'spot', s: "I'd rather to stay at home tonight.", bad: [2], fix: "I'd rather stay at home tonight.", why: 'would rather + base verbale sans to.' },
    ],
  },
  {
    id: 'modals-ded', cat: 'gram', lvl: 'C1', sk: 'G', title: 'Modaux de déduction', sub: 'must, can\'t, might… have done',
    body: `
## Déduction sur le présent
> He **must** be tired. (j'en suis presque sûr)
> She **can't** be serious! (impossible)
> They **might / may / could** be stuck in traffic. (possible)
## Déduction sur le passé : modal + have + participe passé
> You **must have** left your phone at the office.
> He **can't have** seen us; he was in Paris.
> She **might have** missed the email.
## Reproche ou regret
> You **should have** told me! (tu aurais dû)
> We **needn't have** hurried: the meeting was postponed. (inutile, mais on l'a fait)
! « mustn't » n'est pas le contraire de « must » en déduction : pour l'impossibilité, on dit **can't**.
`,
    ex: [
      { t: 'mcq', q: "The lights are off. They ___ be at home.", o: ["can't", "mustn't", "shouldn't", "needn't"], a: 0 },
      { t: 'gap', q: "I can't find my keys. I ___ (must / drop) them in the taxi.", a: ['must have dropped', "must've dropped"] },
      { t: 'mcq', q: "She ___ the message: she replied within minutes.", o: ['must have read', "can't have read", 'should have read', 'needn\'t have read'], a: 0 },
      { t: 'mcq', q: 'You ___ me you were coming — I would have cooked!', o: ['should have told', 'must have told', 'could tell', 'might tell'], a: 0 },
      { t: 'spot', s: "He mustn't be the thief: he was with me all evening.", bad: [1], fix: "He can't be the thief: he was with me all evening.", why: 'Impossibilité logique → can\'t.' },
      { t: 'trans', fr: "Il a peut-être oublié la réunion.", a: ['He may have forgotten the meeting', 'He might have forgotten the meeting', 'He could have forgotten the meeting'], keys: ['have forgotten'] },
      { t: 'mcq', q: "We ___ brought so much food — half of the guests cancelled.", o: ["needn't have", "mustn't have", "can't have", "shouldn't"], a: 0 },
    ],
  },
  {
    id: 'passive', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Passif et forme causative', sub: 'is done, have something done, it is said that…',
    body: `
## Le passif : be + participe passé
> The bridge **was built** in 1890. / The results **will be published** next week.
> The report **is being reviewed**. (en cours)
## Le passif avec « on »
Le « on » français se traduit souvent par un passif : **English is spoken** here.
## Passif impersonnel
> **It is said that** he is a millionaire. = He **is said to be** a millionaire.
> She **is believed to have left** the country.
## Faire faire : have / get something done
> I **had my car repaired**. (je l'ai fait réparer)
> You should **get your eyes tested**.
! « I repaired my car » signifie que tu l'as réparée toi-même.
`,
    ex: [
      { t: 'gap', q: 'The new hospital ___ (build) at the moment.', a: ['is being built'] },
      { t: 'rewrite', task: 'Mets au passif.', src: 'Someone stole my bike last night.', a: ['My bike was stolen last night'], keys: ['was stolen'], sk: 'W' },
      { t: 'trans', fr: "Je me suis fait couper les cheveux hier.", a: ['I had my hair cut yesterday', 'I got my hair cut yesterday'], keys: ['my hair cut'], why: 'have / get + objet + participe passé.' },
      { t: 'rewrite', task: 'Réécris en commençant par « He is… ».', src: 'People say that he is the best surgeon in the country.', a: ['He is said to be the best surgeon in the country'], keys: ['is said to be'], sk: 'W' },
      { t: 'mcq', q: 'The suspect is thought ___ the country last week.', o: ['to have left', 'to leave', 'leaving', 'that he left'], a: 0 },
      { t: 'mcq', q: 'We need to ___ the roof repaired before winter.', o: ['get', 'make', 'do', 'let'], a: 0 },
      { t: 'spot', s: 'The meeting has been postponed because the CEO was fell ill.', bad: [8], fix: 'The meeting has been postponed because the CEO fell ill.', why: 'fall ill n\'est pas une action subie : pas de passif.' },
    ],
  },
  {
    id: 'reported', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Le discours indirect', sub: 'He said that… / She asked if… / verbes introducteurs',
    body: `
## Concordance des temps (après un verbe au passé)
|Direct|Indirect|
|present|past|
|present perfect / past|past perfect|
|will|would|
|can / may|could / might|
> "I'm tired." → She said (that) she **was** tired.
> "I've finished." → He said he **had finished**.
## Questions indirectes : ordre sujet + verbe, sans do
> "Where do you live?" → She asked me where I **lived**. (pas « where did I live »)
> "Are you coming?" → He asked **if / whether** I was coming.
## Ordres et demandes
> She told me **to wait**. / He asked us **not to** smoke.
## Verbes plus précis que « say »
admit, deny, suggest, warn, insist, refuse, promise, complain, remind
> He **denied stealing** the money. / She **suggested taking** a break.
! say et tell : on **tell** quelqu'un (told me), on **say** quelque chose (said that…).
`,
    ex: [
      { t: 'gap', q: '"I will help you." → She promised she ___ help me.', a: ['would'] },
      { t: 'rewrite', task: 'Mets au discours indirect : « She asked me… »', src: '"Where do you work?"', a: ['She asked me where I worked'], keys: ['where i worked'], sk: 'W' },
      { t: 'spot', s: 'He asked me where did I buy my jacket.', bad: [4], fix: 'He asked me where I bought my jacket.', why: 'Question indirecte : pas d\'inversion ni de did.' },
      { t: 'mcq', q: 'She ___ me that the meeting had been cancelled.', o: ['told', 'said', 'spoke', 'talked'], a: 0 },
      { t: 'mcq', q: 'He denied ___ the documents.', o: ['leaking', 'to leak', 'that leak', 'leak'], a: 0 },
      { t: 'mcq', q: 'My boss suggested ___ the presentation until Monday.', o: ['postponing', 'to postpone', 'us to postpone', 'postpone'], a: 0, why: 'suggest + -ing (ou suggest that we postpone).' },
      { t: 'trans', fr: "Il m'a demandé de ne pas en parler.", a: ['He asked me not to talk about it', 'He asked me not to mention it', 'He told me not to talk about it', 'He told me not to mention it'], keys: ['not to'] },
    ],
  },
  {
    id: 'relative', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Les propositions relatives', sub: 'who, which, that, whose, where, what',
    body: `
## Relative déterminative (sans virgules) : indispensable au sens
> The man **who / that** called you is my uncle.
> The book **(that)** I'm reading is great. (that peut disparaître s'il est complément)
## Relative explicative (avec virgules) : information en plus
> My brother, **who** lives in Boston, is a doctor. (that interdit)
## whose, where, when, why
> The woman **whose** car was stolen… / The town **where** I grew up…
## what = ce que / ce qui
> **What** I need is a holiday. (pas « that I need »)
## which pour reprendre toute une phrase
> He passed the exam, **which** surprised everyone.
! « The people which » est faux pour des personnes : who / that.
`,
    ex: [
      { t: 'mcq', q: "That's the colleague ___ husband works at Google.", o: ['whose', 'who', "who's", 'which'], a: 0 },
      { t: 'mcq', q: '___ surprised me most was his reaction.', o: ['What', 'That', 'Which', 'It'], a: 0 },
      { t: 'mcq', q: 'She lost her job, ___ was a real shock.', o: ['which', 'what', 'that', 'who'], a: 0 },
      { t: 'spot', s: 'My sister, that lives in Dublin, is coming next week.', bad: [2], fix: 'My sister, who lives in Dublin, is coming next week.', why: 'Après une virgule (explicative), pas de « that ».' },
      { t: 'gap', q: "I'll never forget the day ___ we first met.", a: ['when', 'that'] },
      { t: 'trans', fr: "C'est exactement ce que je voulais dire.", a: ["That's exactly what I meant", 'That is exactly what I meant', "That's exactly what I wanted to say", 'This is exactly what I meant'], keys: ['what i'] },
      { t: 'spot', s: 'The people which work here are very friendly.', bad: [2], fix: 'The people who work here are very friendly.' },
    ],
  },
  {
    id: 'articles', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Les articles a, an, the, Ø', sub: 'Quand ne PAS mettre « the »',
    body: `
## Généralités : pas d'article
> **Life** is short. / **Dogs** are loyal. / I love **music**.
(En français : « la vie », « les chiens », « la musique ».)
## the : quelque chose de précis, connu des deux
> **The** music in this film is beautiful.
## a / an : un parmi d'autres, et les métiers
> She's **an** engineer. (pas « she is engineer »)
> an hour, an MBA (son voyelle) / a university, a European (son « you »)
## Cas sans article
> go to **bed / school / work / church**, by **car**, at **home**, **next** week, **last** year
> Institutions et repas : **lunch** is ready, he's in **hospital** (UK).
## Noms propres
Pas d'article avec la plupart des pays, lacs, montagnes isolées : France, Lake Geneva, Mount Everest. Mais : **the** UK, **the** USA, **the** Alps, **the** Thames.
`,
    ex: [
      { t: 'mcq', q: '___ unemployment is a major issue in many countries.', o: ['Ø (rien)', 'The', 'An', 'A'], a: 0, why: 'Généralité → pas d\'article.' },
      { t: 'spot', s: 'My father is engineer in a big company.', bad: [3], fix: 'My father is an engineer in a big company.', why: 'Métier → a / an.' },
      { t: 'mcq', q: "It took ___ hour to get there.", o: ['an', 'a', 'the', 'Ø'], a: 0 },
      { t: 'mcq', q: 'She studied at ___ university in Spain.', o: ['a', 'an', 'the', 'Ø'], a: 0, why: 'university commence par le son « you » → a.' },
      { t: 'spot', s: 'I usually go to the work by the bus.', bad: [4, 7], fix: 'I usually go to work by bus.' },
      { t: 'trans', fr: "La patience est une qualité rare.", a: ['Patience is a rare quality', 'Patience is a rare virtue'], keys: ['patience is a rare'], why: 'Notion générale → pas de « the ».' },
      { t: 'mcq', q: 'We spent a week in ___ Netherlands.', o: ['the', 'Ø', 'a', 'an'], a: 0 },
    ],
  },
  {
    id: 'countable', cat: 'gram', lvl: 'B1', sk: 'G', title: 'Dénombrables, indénombrables et quantité', sub: 'information, advice, much / many, few / a few',
    body: `
## Indénombrables pièges (jamais de -s, jamais « a »)
information, advice, news, furniture, luggage, equipment, research, evidence, feedback, knowledge, progress, homework, software, accommodation
> Can you give me **some advice** / **a piece of advice**?
> **The news is** good. (singulier !)
## much / many, little / few
> **much** time, **many** people / **little** money, **few** friends
## few ≠ a few
> **Few** people came. (peu, c'est décevant) / **A few** people came. (quelques-uns, c'est bien)
## less / fewer
> **fewer** mistakes (dénombrable), **less** stress (indénombrable)
`,
    ex: [
      { t: 'spot', s: 'Thank you for all the informations you sent me.', bad: [5], fix: 'Thank you for all the information you sent me.' },
      { t: 'mcq', q: 'Could you give me ___ advice?', o: ['some', 'an', 'many', 'a few'], a: 0 },
      { t: 'mcq', q: 'The news ___ really encouraging.', o: ['is', 'are', 'were', 'have been'], a: 0 },
      { t: 'mcq', q: "There were ___ mistakes in this version than in the last one.", o: ['fewer', 'less', 'little', 'few'], a: 0 },
      { t: 'mcq', q: "Luckily, ___ colleagues offered to help — we finished on time.", o: ['a few', 'few', 'little', 'a little'], a: 0 },
      { t: 'spot', s: 'We bought new furnitures for the office.', bad: [3], fix: 'We bought new furniture for the office.' },
      { t: 'trans', fr: "Nous avons fait beaucoup de progrès.", a: ["We've made a lot of progress", 'We have made a lot of progress', 'We made a lot of progress', "We've made much progress", "We've made great progress"], keys: ['made', 'progress'], why: 'progress est indénombrable et se construit avec « make ».' },
    ],
  },
  {
    id: 'gerund-inf', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Verbe + -ing ou to + verbe ?', sub: 'enjoy doing, decide to do, stop doing / stop to do',
    body: `
## Verbes + -ing
enjoy, avoid, mind, consider, suggest, finish, keep, risk, admit, deny, look forward to, be used to, can't stand
> I'm **looking forward to meeting** you. (to est une préposition ici)
## Verbes + to
decide, want, hope, plan, agree, refuse, manage, afford, offer, promise, tend, seem
> We **managed to finish** on time.
## Le sens change
> I **stopped smoking**. (j'ai arrêté de fumer) / I **stopped to smoke**. (je me suis arrêté pour fumer)
> **Remember to call** him. (n'oublie pas) / I **remember calling** him. (je me souviens l'avoir fait)
> I **tried to open** it. (essayer, effort) / **Try restarting** it. (essayer comme solution)
## used to / be used to
> I **used to live** in Paris. (avant, plus maintenant)
> I'**m used to working** late. (j'ai l'habitude)
`,
    ex: [
      { t: 'mcq', q: "I look forward to ___ from you.", o: ['hearing', 'hear', 'to hear', 'heard'], a: 0 },
      { t: 'mcq', q: 'They finally managed ___ an agreement.', o: ['to reach', 'reaching', 'reach', 'to reaching'], a: 0 },
      { t: 'mcq', q: "Would you mind ___ the window?", o: ['closing', 'to close', 'close', 'that you close'], a: 0 },
      { t: 'mcq', q: "On the way home, we stopped ___ some petrol.", o: ['to buy', 'buying', 'buy', 'bought'], a: 0 },
      { t: 'gap', q: "I'm not used to ___ (get) up so early.", a: ['getting'] },
      { t: 'spot', s: 'She avoided to answer the question directly.', bad: [2], fix: 'She avoided answering the question directly.' },
      { t: 'mcq', q: "Don't forget ___ the lights when you leave.", o: ['to switch off', 'switching off', 'switch off', 'to switching off'], a: 0 },
      { t: 'trans', fr: "Je me souviens d'avoir fermé la porte.", a: ['I remember closing the door', 'I remember locking the door', 'I remember having closed the door'], keys: ['remember', 'the door'] },
    ],
  },
  {
    id: 'inversion', cat: 'gram', lvl: 'C2', sk: 'G', title: 'Inversion et mise en relief', sub: 'Never have I…, Not only…, It was… that, What I need is…',
    body: `
## Inversion après un adverbe négatif (registre soutenu)
> **Never have I seen** such chaos.
> **Not only did she** win, **but** she also broke the record.
> **Rarely / Seldom do we** get such an opportunity.
> **No sooner had** we arrived **than** it started to rain.
> **Hardly had** I sat down **when** the phone rang.
> **Under no circumstances should** you open this door.
> **Only then did I** realise my mistake.
## Phrases clivées : insister sur un élément
> **It was** Sarah **who** found the solution. (pas moi)
> **What** we need **is** more time.
> **All** I want **is** a quiet evening.
`,
    ex: [
      { t: 'rewrite', task: 'Commence par « Never… »', src: 'I have never been so embarrassed.', a: ['Never have I been so embarrassed'], keys: ['never have i been'], sk: 'W' },
      { t: 'rewrite', task: 'Commence par « Not only… »', src: 'He forgot the meeting and he also lost the files.', a: ['Not only did he forget the meeting but he also lost the files', 'Not only did he forget the meeting he also lost the files'], keys: ['not only did he forget'], sk: 'W' },
      { t: 'mcq', q: 'No sooner ___ the door than the alarm went off.', o: ['had I opened', 'I had opened', 'did I open', 'have I opened'], a: 0 },
      { t: 'mcq', q: 'Under no circumstances ___ leave the building.', o: ['should you', 'you should', 'you must', 'must not you'], a: 0 },
      { t: 'rewrite', task: 'Mets en relief le sujet : « It was… who… »', src: 'Tom broke the window, not Jack.', a: ['It was Tom who broke the window not Jack', 'It was Tom that broke the window not Jack', 'It was Tom who broke the window'], keys: ['it was tom who', 'broke the window'], sk: 'W' },
      { t: 'mcq', q: 'Only after the meeting ___ how serious the problem was.', o: ['did I realise', 'I realised', 'I did realise', 'had realised I'], a: 0 },
      { t: 'spot', s: 'Rarely we see such dedication in young employees.', bad: [1], fix: 'Rarely do we see such dedication in young employees.' },
    ],
  },
  {
    id: 'prepositions', cat: 'gram', lvl: 'B2', sk: 'G', title: 'Prépositions qui trahissent un francophone', sub: 'depend on, interested in, married to, on time / in time',
    body: `
## Verbes + préposition
|depend **on**|insist **on**|consist **of**|
|apologise **for**|wait **for**|listen **to**|
|explain something **to** someone|arrive **at** / **in** (jamais « arrive to »)|
## Adjectifs + préposition
|interested **in**|good **at**|responsible **for**|
|married **to**|different **from**|keen **on**|aware **of**|
## Expressions de temps
> **on** time (à l'heure) / **in** time (à temps)
> **at** the weekend (UK) / **on** the weekend (US)
> **in** the morning, **on** Monday morning, **at** night
! Pas de préposition : discuss something (pas « discuss about »), enter a room, call someone, answer an email.
`,
    ex: [
      { t: 'mcq', q: 'It depends ___ the weather.', o: ['on', 'of', 'from', 'to'], a: 0 },
      { t: 'spot', s: 'We need to discuss about the budget tomorrow.', bad: [4], fix: 'We need to discuss the budget tomorrow.' },
      { t: 'mcq', q: 'She is married ___ a diplomat.', o: ['to', 'with', 'by', 'at'], a: 0 },
      { t: 'mcq', q: 'We arrived ___ the airport at 6.', o: ['at', 'to', 'in', 'on'], a: 0 },
      { t: 'spot', s: 'Can you explain me how this works?', bad: [2, 3], fix: 'Can you explain to me how this works?' },
      { t: 'mcq', q: 'The team consists ___ five engineers.', o: ['of', 'in', 'on', 'with'], a: 0 },
      { t: 'mcq', q: "The train was ___ time for once — it left at 8.00 exactly.", o: ['on', 'in', 'at', 'by'], a: 0 },
      { t: 'mcq', q: "He's really good ___ negotiating.", o: ['at', 'in', 'on', 'for'], a: 0 },
    ],
  },
];
