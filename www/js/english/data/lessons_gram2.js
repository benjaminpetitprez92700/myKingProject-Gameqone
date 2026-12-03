// Leçons de grammaire, deuxième série (B1 → C2), centrées sur les difficultés des francophones.
export const GRAMMAR2 = [
  {
    id: "g2-narrative", cat: "gram", lvl: "B2", sk: "G", title: "Les temps du récit", sub: "past continuous, past perfect, past perfect continuous",
    body: `
Pour raconter une histoire, l'anglais combine quatre temps du passé. Le français utilise l'imparfait, le passé composé et le plus-que-parfait, mais les correspondances ne sont pas automatiques.
## Prétérit : les événements principaux
> I **got up**, **had** a shower and **left** the house. (actions successives)
## Past continuous : le décor, l'action en cours
was / were + V-ing : une action en cours à un moment passé, souvent interrompue par un prétérit.
> I **was driving** home when the phone **rang**. (Je conduisais quand le téléphone a sonné.)
> While she **was cooking**, the kids **were watching** TV.
! L'imparfait français ne devient pas toujours un past continuous : une habitude passée se dit au prétérit ou avec used to (When I was a child, I **played** football every Sunday).
! Les verbes d'état (know, believe, want, own, seem) ne se mettent pas au continu : I **knew** the answer, pas « I was knowing ».
## Past perfect : l'antériorité
had + participe passé : une action terminée AVANT un autre moment du passé.
> When we arrived, the film **had** already **started**. (il avait déjà commencé)
> When we arrived, the film **started**. (il a commencé à notre arrivée)
> It was the first time I **had flown**. (It was the first time + past perfect)
## Past perfect continuous : la durée avant un moment passé
had been + V-ing : une activité qui durait jusqu'à un moment passé (souvent avec for / since).
> She was exhausted because she **had been working** for twelve hours.
> I **had been waiting** for an hour when he finally showed up. (J'attendais depuis une heure quand…)
! « depuis » + imparfait → had been + V-ing + for / since : « J'attendais depuis 20 minutes » = I **had been waiting** for 20 minutes (jamais « I was waiting since 20 minutes »).
## Récapitulatif
|Temps|Forme|Emploi|
|Prétérit|I worked|événements successifs, faits terminés|
|Past continuous|I was working|action en cours, décor, action interrompue|
|Past perfect|I had worked|action antérieure à un autre moment passé|
|Past perfect continuous|I had been working|durée d'une activité jusqu'à un moment passé|
## Les mots du récit
> **While** I was reading, I fell asleep. (while + action longue)
> **By the time** the police arrived, the thieves **had escaped**. (by the time = quand, déjà)
> **As soon as** she had left, I called him.
! Le past perfect n'est pas obligatoire quand l'ordre est évident avec before / after : After he **left** (ou had left), I locked the door.
`,
    ex: [
      { t: "mcq", q: "I ___ a bath when the doorbell rang.", o: ["was having", "had", "had had", "have had"], a: 0, why: "Action **en cours** (le bain) interrompue par une action courte au prétérit (rang) → past continuous.", ow: ["", "« had » : le prétérit indiquerait que j'ai pris mon bain après la sonnerie, comme une suite d'actions.", "« had had » : le past perfect voudrait dire que le bain était terminé avant la sonnerie ; ici, il était en cours.", "« have had » : le present perfect n'est pas compatible avec un récit au passé daté par « rang »."] },
      { t: "mcq", q: "When I got to the station, the train ___, so I had to wait an hour for the next one.", o: ["had already left", "has already left", "would already leave", "already leaves"], a: 0, why: "Le départ du train est **antérieur** à mon arrivée (got) → past perfect : had already left.", ow: ["", "« has already left » : le present perfect se rattache au présent ; dans un récit au passé il faut reculer d'un cran (had).", "« would already leave » : would exprime un futur dans le passé ou une habitude, pas une action déjà terminée.", "« already leaves » : le présent simple est incompatible avec un récit au passé."] },
      { t: "mcq", q: "When I saw her, her eyes were red: she ___ for hours, but she had stopped by then.", o: ["had been crying", "has been crying", "was crying", "cries"], a: 0, why: "Activité qui a **duré** (for hours) jusqu'à un moment passé et dont on voit le résultat (yeux rouges) → past perfect continuous.", ow: ["", "« has been crying » : le present perfect continuous mesure une durée jusqu'à maintenant, pas jusqu'à un moment passé.", "« was crying » : signifierait qu'elle pleurait au moment où je l'ai vue, ce que contredit « she had stopped ».", "« cries » : le présent simple ne convient pas dans un récit au passé."] },
      { t: "gap", q: "While we ___ (walk) in the park, it started to rain.", a: ["were walking"], why: "**while** + action longue en cours, interrompue par « started » → past continuous (were walking)." },
      { t: "gap", q: "I ___ (never / see) such a big crowd before that concert.", a: ["had never seen", "'d never seen"], why: "Expérience jusqu'à un moment passé (before that concert) → past perfect : had never seen." },
      { t: "spot", s: "I was waiting since two hours when the bus finally came.", bad: [1, 3], fix: "I had been waiting for two hours when the bus finally came.", why: "Durée jusqu'à un moment passé → past perfect continuous (had been waiting) ; « depuis + durée » se dit **for**, pas since." },
      { t: "trans", fr: "J'attendais depuis vingt minutes quand elle est arrivée.", a: ["I had been waiting for twenty minutes when she arrived", "I'd been waiting for twenty minutes when she arrived", "I had been waiting for 20 minutes when she arrived", "I'd been waiting for 20 minutes when she arrived", "I had been waiting twenty minutes when she arrived", "I'd been waiting twenty minutes when she arrived"], keys: ["been waiting", "when she arrived"], why: "Imparfait + « depuis » = past perfect continuous + for. L'arrivée, action ponctuelle, est au prétérit." },
      { t: "cloze", q: "Complète le début de l'histoire.", text: "It was a cold night. Snow {1} and the streets were empty. Tom {2} home from work when he noticed a light in his kitchen. He was sure he {3} it off that morning. Someone {4} into the house!", gaps: [
        { o: ["was falling", "has fallen", "is falling", "would fall"], a: 0, why: "Décor de l'histoire, action en cours → past continuous." },
        { o: ["was walking", "walked", "has walked", "had walked"], a: 0, why: "Action en cours (walking home) interrompue par « noticed » → past continuous." },
        { a: ["had switched", "'d switched", "had turned", "'d turned"], why: "Action antérieure à « that night » (le matin) → past perfect : had switched / had turned it off." },
        { o: ["had broken", "broke", "breaks", "has broken"], a: 0, why: "L'effraction a eu lieu avant qu'il remarque la lumière → past perfect." },
      ] },
      { t: "sort", q: "Past continuous ou past perfect ?", cats: ["was / were + V-ing", "had + participe passé"], items: [
        ["At 8 pm yesterday, I ___ (watch) TV.", 0, "Action en cours à un moment précis du passé."],
        ["By the time I arrived, everyone ___ (go) home.", 1, "by the time : l'action était déjà terminée."],
        ["The sun ___ (shine) and the birds were singing.", 0, "Décor de l'histoire."],
        ["She didn't recognise me because I ___ (change) a lot.", 1, "Le changement est antérieur à la rencontre."],
        ["While he ___ (shave), he cut himself.", 0, "while + action longue en cours."],
        ["It was the first time I ___ (fly) in a helicopter.", 1, "It was the first time + past perfect."],
        ["I ___ (sleep) when the alarm went off.", 0, "Action interrompue par l'alarme."],
        ["They ___ (already / eat) when we got there.", 1, "already + antériorité → had already eaten."],
      ], why: "Action en cours / décor → past continuous ; action terminée avant un autre moment passé → past perfect." },
      { t: "fix", s: "When I arrived at the party, Sarah already left.", a: ["When I arrived at the party, Sarah had already left."], why: "Sarah est partie **avant** mon arrivée → past perfect : had already left." },
      { t: "fix", s: "I was knowing the answer, but I didn't say anything.", a: ["I knew the answer, but I didn't say anything.", "I knew the answer but I didn't say anything."], why: "**know** est un verbe d'état : il ne se met jamais à la forme continue → I knew." },
      { t: "find", text: "By the time the firefighters arrived, the flames had spread to the roof and the family had been waiting outside in the cold for almost an hour.", q: "Touche le participe passé qui signifie « s'était propagé ».", w: "spread", why: "« had spread » : past perfect de **spread** (spread – spread – spread), action terminée avant l'arrivée des pompiers." },
    ],
  },
  {
    id: "g2-used-to", cat: "gram", lvl: "B2", sk: "G", title: "Used to, would, be / get used to", sub: "Habitudes passées et « s'habituer à » sans se tromper",
    body: `
Quatre structures très proches à l'oral, mais au sens bien différent.
## used to + base verbale : habitude ou état passé révolu
> I **used to smoke**, but I gave up in 2015. (Avant, je fumais.)
> There **used to be** a cinema here. (Il y avait un cinéma ici autrefois.)
Négation et question : **didn't use to**, **Did you use to…?** (sans -d après did).
> I **didn't use to** like coffee. / **Did** you **use to** live in Paris?
## would + base verbale : action répétée dans le passé (récit, nostalgie)
> Every summer, my grandfather **would take** us fishing.
! would ne s'emploie qu'avec des ACTIONS, jamais avec des états : I **used to have** long hair (pas « I would have long hair »).
## be used to + nom / V-ing : être habitué à
> I**'m used to working** at night. (J'ai l'habitude de travailler la nuit.)
> She **isn't used to** the cold yet.
## get used to + nom / V-ing : s'habituer à (processus)
> You'll soon **get used to driving** on the left.
> It took me months to **get used to** the noise.
! Après be / get used to, **to** est une préposition : il faut un nom ou un V-ing. « I'm used to work » est faux → I'm used to **working**.
## Récapitulatif
|Structure|Sens|Suivi de|
|used to|habitude ou état passé, plus vrai aujourd'hui|base verbale|
|would|action répétée dans le passé (récit)|base verbale|
|be used to|être habitué (état)|nom ou V-ing|
|get used to|s'habituer (changement)|nom ou V-ing|
## Au présent : pas de « use to »
Pour une habitude actuelle, on utilise le présent simple, souvent avec usually :
> I **usually** get up at 7. (pas « I use to get up at 7 »)
! Calque fréquent : « J'ai l'habitude de… » se dit I **usually**… ou I'm **used to**…, jamais « I have the habit to ».
## Prononciation
used to se prononce /ˈjuːstə/ (« youss-te ») : le d ne s'entend pas, d'où la confusion à l'écrit entre used to et use to.
> She**'s getting used to** it. / We **were used to** it. / They**'ll get used to** it. (be / get se conjuguent à tous les temps)
`,
    ex: [
      { t: "mcq", q: "When I was a child, I ___ afraid of the dark.", o: ["used to be", "would be", "was used to be", "use to be"], a: 0, why: "**be afraid** est un état passé révolu → used to + base verbale.", ow: ["", "« would be » : would exprime des actions répétées, pas des états (be afraid).", "« was used to be » : be used to signifie « être habitué à » et se construit avec un nom ou un V-ing.", "« use to be » : à l'affirmatif, il faut le -d : used to."] },
      { t: "mcq", q: "I've lived in Scotland for ten years, so I ___ the rain.", o: ["'m used to", "used to", "use to", "'m used"], a: 0, why: "« Je suis habitué à la pluie » → be used to + nom.", ow: ["", "« used to » : suivi d'une base verbale, il parle d'une habitude passée ; « I used to the rain » n'a pas de verbe.", "« use to » : n'existe pas au présent pour une habitude, et ne se construit pas avec un nom.", "« 'm used » : il manque la préposition to (be used to)."] },
      { t: "mcq", q: "It took me a while to ___ my new glasses.", o: ["get used to", "be used", "use to", "used to"], a: 0, why: "« s'habituer à » (un processus qui prend du temps) → **get used to** + nom.", ow: ["", "« be used » : il manque to, et be used to décrit l'état final, pas le processus (took me a while).", "« use to » : ne signifie pas « s'habituer », et ne s'emploie qu'après did (did you use to…).", "« used to » : exprime une habitude passée, impossible après « to » d'un infinitif."] },
      { t: "gap", q: "___ you use to play an instrument when you were at school?", a: ["Did", "did"], why: "Question sur une habitude passée : **Did** + sujet + use to (sans -d après did)." },
      { t: "gap", q: "I'm not used to ___ (drive) on the left.", a: ["driving"], why: "Après **be used to**, to est une préposition : on met le V-ing (driving)." },
      { t: "spot", s: "I'm used to get up early, so it's not a problem.", bad: [3], fix: "I'm used to getting up early, so it's not a problem.", why: "be used to + **V-ing** : I'm used to getting up early." },
      { t: "trans", fr: "Avant, il y avait une boulangerie au coin de la rue.", a: ["There used to be a bakery on the corner", "There used to be a bakery at the corner", "There used to be a bakery on the corner of the street", "There used to be a bakery at the corner of the street", "There used to be a baker's on the corner", "There used to be a baker's at the corner"], keys: ["there used to be"], why: "Situation passée qui n'existe plus → **there used to be**." },
      { t: "cloze", q: "Complète le souvenir d'enfance.", text: "When I was little, we {1} spend every summer at my grandparents' farm. My grandmother {2} wake us up at six to feed the animals. I hated it at first, but I soon {3} used to it. Now I live in a big city, and I'm still not used to {4} so much noise.", gaps: [
        { o: ["would", "were used to", "got used to", "use"], a: 0, why: "Action répétée dans le passé (récit nostalgique) → would + base verbale." },
        { a: ["would", "used to"], why: "Action répétée dans le passé : would wake ou used to wake." },
        { o: ["got", "am", "would", "used"], a: 0, why: "Processus d'adaptation dans le passé → got used to it." },
        { o: ["living with", "live with", "lived with", "have lived with"], a: 0, why: "be used to + V-ing : I'm not used to living with so much noise." },
      ] },
      { t: "sort", q: "Quelle structure faut-il ?", cats: ["used to + base verbale", "be / get used to + V-ing"], items: [
        ["I ___ (cycle) to school every day as a kid.", 0, "Habitude passée révolue → used to cycle."],
        ["She's finally ___ (work) from home.", 1, "She's finally got used to working…"],
        ["We ___ (live) in a tiny flat before we moved.", 0, "Situation passée → used to live."],
        ["You'll soon ___ (wear) a uniform.", 1, "You'll soon get used to wearing…"],
        ["He ___ (have) a beard, but he shaved it off.", 0, "État passé → used to have."],
        ["I'm not ___ (eat) so late.", 1, "I'm not used to eating…"],
        ["They ___ (argue) all the time, but now they get on well.", 0, "Habitude passée → used to argue."],
        ["Nurses are ___ (deal) with emergencies.", 1, "are used to dealing with…"],
      ], why: "used to + base = habitude passée ; be / get used to + V-ing = être habitué / s'habituer." },
      { t: "fix", s: "I use to go to the gym on Mondays.", a: ["I usually go to the gym on Mondays.", "I go to the gym on Mondays.", "I normally go to the gym on Mondays.", "I used to go to the gym on Mondays."], why: "« use to » n'existe pas pour une habitude présente : **I usually go** (présent) ou **I used to go** (habitude passée)." },
      { t: "fix", s: "When I was young, I would have a dog called Max.", a: ["When I was young, I used to have a dog called Max.", "When I was young, I had a dog called Max."], why: "**have a dog** est un état : would est impossible → used to have ou had." },
      { t: "wordform", q: "Don't worry, you'll soon get ___ to the new software.", root: "USE", a: ["used"], why: "get **used** to + nom = s'habituer à." },
    ],
  },
  {
    id: "g2-quantifiers", cat: "gram", lvl: "B1", sk: "G", title: "Les quantifieurs", sub: "much, many, a few, a little, plenty of, most of…",
    body: `
## Dénombrable ou indénombrable ?
Le choix du quantifieur dépend du nom : dénombrable (books, people, ideas) ou indénombrable (time, money, information, work).
|Sens|Dénombrable pluriel|Indénombrable|
|beaucoup (questions, négations)|many|much|
|beaucoup (affirmations)|a lot of / lots of / plenty of|a lot of / lots of / plenty of|
|quelques / un peu (positif)|a few|a little|
|peu, pas assez (négatif)|few / not many|little / not much|
|presque pas|hardly any|hardly any|
|plus de / moins de|more / fewer|more / less|
## much et many dans les affirmations
À l'oral, much et many s'emploient surtout dans les questions et les négations. Dans une phrase affirmative, on préfère a lot of.
> Do you have **much** time? — No, not **much**. / Yes, I have **a lot of** time.
> We don't have **many** clients in Spain.
On garde much / many après too, so, as : There are **too many** cars. I've got **so much** work.
## plenty of : largement assez
> Don't rush, we've got **plenty of** time. (on a tout le temps)
! plenty of = « beaucoup, plus qu'assez ». On ne dit jamais « a plenty of ».
## a few / a little ≠ few / little
> I've got **a few** ideas. (quelques idées, c'est positif)
> There's **little** hope. (peu d'espoir, presque pas)
## most / most of
most + nom (sans the) = la plupart en général ; most of + the / my / these + nom = la plupart d'un groupe précis.
> **Most people** like music. (les gens en général)
> **Most of the people** at the party were students. (ce groupe-là)
> **Most of them** agreed. (pronom → most of)
! « la plupart des gens » = **most people**, jamais « the most of people » ni « most of people ».
## no / none of / any
> There's **no** milk left. / **None of** my friends came. / Is there **any** coffee?
> There's **hardly any** bread. (Il n'y a presque plus de pain.)
! Indénombrables pièges : work, advice, news, furniture, luggage, equipment, feedback. On dit **a lot of work**, jamais « a lot of works ».
`,
    ex: [
      { t: "mcq", q: "Hurry up! We haven't got ___ time.", o: ["much", "many", "a few", "few"], a: 0, why: "**time** est indénombrable, dans une phrase négative → much.", ow: ["", "« many » : réservé aux dénombrables pluriels (many minutes).", "« a few » : réservé aux dénombrables pluriels (a few minutes).", "« few » : s'emploie avec un pluriel dénombrable, et ne suit pas « haven't got »."] },
      { t: "mcq", q: "___ my colleagues work from home on Fridays.", o: ["Most of", "Most", "The most of", "Most of the"], a: 0, why: "Groupe précis introduit par un possessif (my colleagues) → **most of**.", ow: ["", "« Most » : sans of, most s'emploie devant un nom sans déterminant (most people), pas devant my.", "« The most of » : jamais de the devant most dans le sens de « la plupart ».", "« Most of the » : on ne cumule pas the et my (the my colleagues est impossible)."] },
      { t: "mcq", q: "Relax, there's ___ food for everyone — I made far too much.", o: ["plenty of", "few", "a few", "many"], a: 0, why: "« largement assez » → **plenty of**, qui va avec les indénombrables comme food.", ow: ["", "« few » : s'emploie avec un dénombrable pluriel et signifie « peu », ce qui contredit « far too much ».", "« a few » : réservé aux dénombrables pluriels ; food est indénombrable.", "« many » : réservé aux dénombrables pluriels ; food est indénombrable."] },
      { t: "mcq", q: "The test was so hard that ___ students passed: only 3 out of 40.", o: ["few", "a few", "little", "a little"], a: 0, why: "Sens négatif (presque personne) avec un dénombrable pluriel → **few**.", ow: ["", "« a few » : sens positif (quelques-uns, c'est bien), contraire à l'idée d'échec.", "« little » : réservé aux indénombrables ; students est dénombrable.", "« a little » : réservé aux indénombrables, et de sens positif."] },
      { t: "gap", q: "Could I have ___ milk in my tea, please? Just a drop.", a: ["a little", "some", "a bit of", "a drop of"], why: "milk est indénombrable ; « un peu » → **a little** (ou some, a bit of)." },
      { t: "gap", q: "There were very ___ mistakes in your essay — well done!", a: ["few"], why: "« très peu de fautes » (dénombrable pluriel) → very **few**." },
      { t: "spot", s: "The most of people in my town work in tourism.", bad: [0, 2], fix: "Most people in my town work in tourism.", why: "« la plupart des gens » = **most people** : ni the, ni of devant un nom sans déterminant." },
      { t: "trans", fr: "Il n'y a presque plus de pain.", a: ["There's hardly any bread left", "There is hardly any bread left", "There's almost no bread left", "There is almost no bread left", "There's barely any bread left", "There is barely any bread left", "There's hardly any bread", "There is hardly any bread"], keys: ["bread"], why: "« presque pas / presque plus » = **hardly any** (ou almost no) ; left = qui reste." },
      { t: "sort", q: "Dénombrable ou indénombrable ?", cats: ["Dénombrable (many, a few, fewer)", "Indénombrable (much, a little, less)"], items: [
        ["luggage", 1, "Indénombrable : a piece of luggage."],
        ["suitcases", 0],
        ["advice", 1, "Indénombrable : a piece of advice."],
        ["suggestions", 0],
        ["equipment", 1, "Indénombrable : jamais « equipments »."],
        ["tools", 0],
        ["news", 1, "Indénombrable et singulier malgré le -s : the news is…"],
        ["chairs", 0],
        ["money", 1],
      ], why: "Les noms qu'on peut compter prennent many / a few ; les autres prennent much / a little." },
      { t: "cloze", q: "Complète le message à l'équipe.", text: "Dear team,\nWe've had {1} positive feedback about the new website, but there are still {2} problems to fix. {3} of you have already sent comments — thank you! We don't have {4} time before the launch, so please report any bugs by Friday.", gaps: [
        { o: ["a lot of", "many", "a few", "few"], a: 0, why: "feedback est indénombrable, phrase affirmative → a lot of." },
        { o: ["a few", "a little", "much", "little"], a: 0, why: "problems est un dénombrable pluriel ; « quelques » → a few." },
        { o: ["Most", "Most of the", "The most", "Much"], a: 0, why: "Devant un pronom (you) → Most of you." },
        { o: ["much", "many", "a few", "plenty"], a: 0, why: "time est indénombrable, phrase négative → much." },
      ] },
      { t: "fix", s: "I have a lot of works this week.", a: ["I have a lot of work this week.", "I've got a lot of work this week.", "I have lots of work this week."], why: "**work** (le travail) est indénombrable : pas de -s. « works » = des œuvres ou une usine." },
      { t: "fix", s: "We have much problems with the new software.", a: ["We have a lot of problems with the new software.", "We have many problems with the new software.", "We have lots of problems with the new software.", "We've got a lot of problems with the new software."], why: "problems est dénombrable : **many** ou, plus naturel dans une affirmation, **a lot of**. Jamais much." },
    ],
  },
  {
    id: "g2-comparatives", cat: "gram", lvl: "B2", sk: "G", title: "Comparatifs et superlatifs avancés", sub: "the more… the more, far better, twice as… as",
    body: `
## Rappel express
Adjectif court (1 syllabe, ou 2 syllabes en -y) : -er / the -est (cheaper, the cheapest, easier). Adjectif long : more / the most (more expensive). Irréguliers : good → better → the best ; bad → worse → the worst ; far → further / farther → the furthest.
## Nuancer un comparatif
|Écart|Modificateurs|Exemple|
|grand|much, far, a lot, considerably, way (familier)|This one is far cheaper.|
|petit|a bit, a little, slightly|It's slightly bigger.|
|toujours plus|comparatif + and + comparatif|Prices are getting higher and higher.|
> Lyon is **much bigger than** Annecy. / The new model is **a lot more reliable**.
! « very » ne modifie jamais un comparatif : « very cheaper » est faux → **much** cheaper.
! On ne cumule pas les deux formes : « more cheaper », « more easier » sont faux.
## The more…, the more… (plus…, plus…)
Structure : The + comparatif + sujet + verbe, the + comparatif + sujet + verbe.
> **The more** you practise, **the better** you get.
> **The sooner** we leave, **the less** traffic we'll have.
> **The bigger**, **the better**. (forme courte figée)
! L'ordre des mots ne suit pas le français : « Plus le travail est difficile… » = **The harder the job is**…, pas « The more the job is hard ».
## as… as : égalité et ses variantes
> She's **as tall as** her brother. / It's **not as** (ou not so) **easy as** it looks.
> This flat is **twice as big as** mine. (deux fois plus grand)
> I've got **half as much** money **as** you.
> **just as** good, **nearly as** fast, **nowhere near as** good (loin d'être aussi bon)
! « deux fois plus… que » = **twice as… as**. « two times more… than » existe mais reste maladroit ; « twice bigger » est faux.
## Superlatifs
> It's **by far the best** restaurant in town. (de loin)
> It was **the worst** film I've **ever** seen. (superlatif + present perfect + ever)
> She's **one of the most talented** players **in** the team.
! « le plus… de » : **in** devant un lieu ou un groupe (the tallest building **in** the world), **of** devant une période ou un nombre (the best day **of** my life, the oldest **of** the three).
## Comparer avec un pronom
> He's taller **than me** (courant) / **than I am** (soigné).
! « que » après un comparatif se dit **than**, jamais « that » ni « as ».
`,
    ex: [
      { t: "mcq", q: "The new version is ___ faster than the old one.", o: ["much", "very", "more", "most"], a: 0, why: "Pour renforcer un comparatif, on utilise **much** (far, a lot), jamais very.", ow: ["", "« very » : ne modifie qu'un adjectif simple (very fast), jamais un comparatif.", "« more » : faster est déjà un comparatif ; « more faster » cumule deux marques.", "« most » : marque du superlatif, impossible devant un comparatif suivi de than."] },
      { t: "mcq", q: "___ you start, the sooner you'll finish.", o: ["The earlier", "Earlier", "The more early", "As early"], a: 0, why: "Structure **the + comparatif…, the + comparatif** : The earlier…, the sooner…", ow: ["", "« Earlier » : il manque the, obligatoire dans les deux parties de la structure.", "« The more early » : early (2 syllabes en -y) fait earlier.", "« As early » : as… as exprime l'égalité et demande un second as."] },
      { t: "mcq", q: "Our house is ___ yours: 200 m² against 100 m².", o: ["twice as big as", "twice bigger as", "two times as big than", "twice as bigger than"], a: 0, why: "« deux fois plus grand que » = **twice as big as**.", ow: ["", "« twice bigger as » : twice se construit avec as + adjectif simple + as.", "« two times as big than » : après as… il faut as, pas than.", "« twice as bigger than » : mélange as… as et le comparatif -er… than."] },
      { t: "mcq", q: "It's the most beautiful beach ___ the country.", o: ["in", "of", "from", "at"], a: 0, why: "Superlatif + lieu → **in** (the best… in the world / in the country).", ow: ["", "« of » : s'emploie après un superlatif devant une période ou un nombre (of the year, of the three), pas devant un lieu.", "« from » : n'introduit pas l'ensemble de comparaison d'un superlatif.", "« at » : ne s'emploie pas pour délimiter l'ensemble d'un superlatif."] },
      { t: "gap", q: "This exercise is ___ (easy) than the last one.", a: ["easier"], why: "Adjectif de 2 syllabes en -y → -ier : easier." },
      { t: "gap", q: "The more I read about it, the ___ (confused) I get.", a: ["more confused"], why: "confused est un adjectif long (participe) → the **more confused**." },
      { t: "spot", s: "This phone is more cheaper than the one I bought last year.", bad: [3], fix: "This phone is cheaper than the one I bought last year.", why: "cheaper est déjà un comparatif : on ne le fait pas précéder de more." },
      { t: "trans", fr: "Plus on attend, plus c'est cher.", a: ["The longer we wait, the more expensive it is", "The longer we wait, the more expensive it gets", "The longer you wait, the more expensive it is", "The longer you wait, the more expensive it gets", "The more we wait, the more expensive it is", "The more we wait, the more expensive it gets", "The more you wait, the more expensive it is", "The more you wait, the more expensive it gets", "The longer we wait, the more expensive it becomes", "The longer you wait, the more expensive it becomes"], keys: ["the more expensive"], why: "**The + comparatif + sujet + verbe, the + comparatif + sujet + verbe.** « attendre plus longtemps » se dit naturellement the longer we wait." },
      { t: "wordform", q: "That was by far the ___ meal I've ever had: cold and tasteless.", root: "BAD", a: ["worst"], why: "Superlatif irrégulier de bad : bad → worse → **the worst**." },
      { t: "cloze", q: "Complète l'article de comparatif de prix.", text: "Choosing a laptop? The {1} expensive model isn't always the best. Our tests show that the Zeta X is {2} as fast as the Pro 15, but it costs half {3} much. In fact, it's by {4} the best value for money this year.", gaps: [
        { o: ["most", "more", "much", "very"], a: 0, why: "Superlatif d'un adjectif long : the most expensive." },
        { o: ["just", "very", "much", "more"], a: 0, why: "« tout aussi rapide » = just as fast as." },
        { a: ["as"], why: "« moitié moins cher » = half as much (as the Pro 15)." },
        { o: ["far", "much", "long", "most"], a: 0, why: "« de loin le meilleur » = by far the best." },
      ] },
      { t: "fix", s: "She is more intelligent that her sister.", a: ["She is more intelligent than her sister.", "She's more intelligent than her sister."], why: "Après un comparatif, « que » se dit **than**, jamais that." },
      { t: "sort", q: "Ce mot peut-il modifier « better » ou seulement « good » ?", cats: ["… better (comparatif)", "… good (adjectif simple)"], items: [
        ["much", 0], ["far", 0], ["slightly", 0], ["a lot", 0],
        ["very", 1, "very good, mais jamais very better."], ["extremely", 1], ["quite", 1], ["so", 1, "so good, mais pas so better."],
      ], why: "much, far, a lot, slightly, a bit modifient un comparatif ; very, extremely, quite, so modifient un adjectif simple." },
    ],
  },
  {
    id: "g2-tags-indirect", cat: "gram", lvl: "B2", sk: "G", title: "Question tags et questions indirectes", sub: "…, isn't it ? / Could you tell me where it is ?",
    body: `
## Les question tags : « n'est-ce pas ? »
Le français dit « n'est-ce pas ? » ou « hein ? » partout ; l'anglais reprend l'auxiliaire et le sujet de la phrase.
Règle : phrase affirmative → tag négatif ; phrase négative → tag affirmatif.
> You**'re** French, **aren't you**?
> She **can't** swim, **can she**?
> They **live** in Leeds, **don't they**? (présent simple → do / does)
> He **went** home, **didn't he**? (prétérit → did)
> You**'ve** seen it, **haven't you**?
|Phrase|Tag|
|I'm late,|aren't I? (jamais « amn't I »)|
|Let's go,|shall we?|
|Open the door,|will you? / could you?|
|Nobody called,|did they? (nobody = sens négatif, reprise par they)|
|There's a problem,|isn't there?|
|Everyone's here,|aren't they?|
! Les mots négatifs never, hardly, nobody, nothing rendent la phrase négative : You **never** listen, **do** you?
! Le tag reprend le sujet par un pronom : Your brother lives here, doesn't **he**? (jamais « isn't it » passe-partout)
## L'intonation change le sens
Intonation descendante ↘ : on attend une confirmation (It's a lovely day, isn't it?).
Intonation montante ↗ : vraie question, on n'est pas sûr de la réponse.
## Questions indirectes : plus polies
Après Could you tell me…, Do you know…, I wonder…, I'd like to know…, la question perd son inversion : sujet + verbe, sans do / does / did.
> Where **is the station**? → Could you tell me where **the station is**?
> What time **does** the meeting **start**? → Do you know what time **the meeting starts**?
> **Did** he call? → I wonder **if** (ou **whether**) **he called**.
! Faute classique : « Can you tell me where is the toilet? » → where **the toilet is**.
! Pour une question fermée (oui / non), on ajoute **if** ou **whether**.
## Ponctuation
Le point d'interrogation dépend du début de la phrase : Do you know where he lives**?** / I wonder where he lives**.**
`,
    ex: [
      { t: "mcq", q: "You've met Sarah before, ___?", o: ["haven't you", "didn't you", "aren't you", "isn't it"], a: 0, why: "Auxiliaire **have** ('ve) dans la phrase affirmative → tag négatif haven't you.", ow: ["", "« didn't you » : la phrase est au present perfect (have), pas au prétérit.", "« aren't you » : l'auxiliaire de la phrase est have, pas be.", "« isn't it » : le tag doit reprendre le sujet (you) et l'auxiliaire (have)."] },
      { t: "mcq", q: "I'm right about this, ___?", o: ["aren't I", "am not I", "isn't it", "don't I"], a: 0, why: "Exception : le tag de **I am** est **aren't I**.", ow: ["", "« am not I » : ordre impossible ; la forme contractée « amn't » n'existe pas non plus.", "« isn't it » : le sujet est I, pas it.", "« don't I » : l'auxiliaire de la phrase est be, pas do."] },
      { t: "mcq", q: "Nobody noticed the mistake, ___?", o: ["did they", "didn't they", "did it", "didn't it"], a: 0, why: "**nobody** rend la phrase négative → tag affirmatif, et on le reprend par **they**.", ow: ["", "« didn't they » : la phrase est déjà négative (nobody), le tag doit être affirmatif.", "« did it » : nobody désigne des personnes, repris par they.", "« didn't it » : double erreur : tag négatif et pronom it."] },
      { t: "mcq", q: "Could you tell me ___?", o: ["what time the bank opens", "what time does the bank open", "what time opens the bank", "what time the bank does open"], a: 0, why: "Question indirecte : ordre **sujet + verbe**, sans does.", ow: ["", "« what time does the bank open » : on garde à tort l'ordre de la question directe.", "« what time opens the bank » : inversion sujet-verbe impossible en anglais.", "« what time the bank does open » : does est inutile dans une question indirecte (sauf insistance)."] },
      { t: "gap", q: "She doesn't eat meat, ___ she?", a: ["does"], why: "Phrase négative au présent simple (doesn't) → tag affirmatif : **does** she?" },
      { t: "gap", q: "Let's take a break, ___ we?", a: ["shall"], why: "Après **Let's**, le tag est toujours shall we?" },
      { t: "spot", s: "Do you know where is the nearest pharmacy?", bad: [4], fix: "Do you know where the nearest pharmacy is?", why: "Question indirecte : sujet + verbe → where the nearest pharmacy **is**." },
      { t: "trans", fr: "Je me demande s'il a reçu mon message.", a: ["I wonder if he got my message", "I wonder whether he got my message", "I wonder if he received my message", "I wonder whether he received my message", "I wonder if he's got my message", "I wonder if he has got my message", "I wonder if he has received my message", "I wonder whether he has received my message", "I wonder if he's received my message", "I wonder whether he's received my message", "I'm wondering if he got my message", "I'm wondering whether he got my message", "I'm wondering if he received my message"], keys: ["wonder", "my message"], why: "Question fermée indirecte : wonder + **if / whether** + sujet + verbe, sans did." },
      { t: "cloze", q: "Complète le dialogue.", text: "A: You work at the town hall, {1}?\nB: Yes, I do. Why?\nA: Could you tell me {2} to apply for a parking permit?\nB: Sure. You fill in a form online. You haven't done it yet, {3}?\nA: No. Do you know {4} it costs anything?", gaps: [
        { a: ["don't you"], why: "Présent simple affirmatif (work) → tag négatif don't you." },
        { o: ["how", "what", "that", "if"], a: 0, why: "« comment faire une demande » = how to apply." },
        { a: ["have you"], why: "Phrase négative au present perfect (haven't) → tag affirmatif have you." },
        { o: ["if", "that", "what", "does"], a: 0, why: "Question fermée indirecte → if (ou whether)." },
      ] },
      { t: "sort", q: "Le tag est-il affirmatif ou négatif ?", cats: ["Tag affirmatif (is it? / do you?)", "Tag négatif (isn't it? / don't you?)"], items: [
        ["It's cold today, ___", 1, "Phrase affirmative → isn't it?"],
        ["You never call me, ___", 0, "never rend la phrase négative → do you?"],
        ["She can drive, ___", 1, "can't she?"],
        ["They hardly ever go out, ___", 0, "hardly = presque pas, sens négatif → do they?"],
        ["There's nothing left, ___", 0, "nothing = sens négatif → is there?"],
        ["He's been to Rome, ___", 1, "hasn't he?"],
        ["Nobody called, ___", 0, "did they?"],
        ["You like jazz, ___", 1, "don't you?"],
      ], why: "Phrase affirmative → tag négatif ; phrase négative (not, never, hardly, nobody, nothing) → tag affirmatif." },
      { t: "fix", s: "Can you tell me what does this word mean?", a: ["Can you tell me what this word means?"], why: "Question indirecte : pas de does, ordre sujet + verbe, et le -s revient sur le verbe (means)." },
      { t: "fix", s: "I wonder did she finish the report.", a: ["I wonder if she finished the report.", "I wonder whether she finished the report.", "I wonder if she has finished the report.", "I wonder whether she has finished the report.", "I wonder if she's finished the report.", "I wonder whether she's finished the report."], why: "Question fermée indirecte : **if / whether** + sujet + verbe, sans did." },
    ],
  },
  {
    id: "g2-causative", cat: "gram", lvl: "B2", sk: "G", title: "Faire faire : have / get something done", sub: "Je me suis fait couper les cheveux = I had my hair cut",
    body: `
## Faire faire quelque chose par quelqu'un
Le français dit « je me suis fait couper les cheveux » ou « j'ai fait réparer ma voiture ». L'anglais utilise **have** ou **get** + objet + participe passé.
> I **had my hair cut** yesterday. (Je me suis fait couper les cheveux.)
> We're **getting the kitchen painted** next week.
> You should **have your eyes tested**.
! L'ordre est fixe : have + CHOSE + participe passé. « I had cut my hair » est un past perfect : je les avais coupés moi-même !
## have ou get ?
get est un peu plus familier ; have est plus neutre. get peut aussi suggérer un effort : I finally **got the car fixed**.
## Tous les temps sont possibles (on conjugue have / get)
|Temps|Exemple|
|Présent simple|I have my car serviced every year.|
|Présent continu|She's having her flat redecorated.|
|Prétérit|We had the roof repaired.|
|Present perfect|Have you had your hair done?|
|Futur|I'll get it cleaned.|
|Modal|You must get your passport renewed.|
## Quand il arrive quelque chose de désagréable
La même structure exprime un événement subi :
> He **had his wallet stolen** on the train. (On lui a volé son portefeuille.)
> They **had their flight cancelled**.
## Faire faire par une personne nommée (structure active)
> I **had the mechanic check** the brakes. (have + personne + base verbale)
> I **got the mechanic to check** the brakes. (get + personne + to + base verbale)
> She **made** him **apologise**. (make = obliger)
! have + personne + base, mais get + personne + **to** + base : on ne mélange pas.
! « faire + infinitif » n'est pas toujours causatif : « faire tomber » = drop, « faire voir » = show, « faire savoir » = let someone know.
## Se faire + verbe
> I **got my hair cut**. / He **got himself arrested**. (Il s'est fait arrêter, familier.)
! « Je me suis fait opérer » = I **had an operation**, plus naturel que « I had myself operated ».
## Questions et négations
On les construit sur have / get comme verbes ordinaires : **Did** you **have** it **repaired**? / I **didn't get** it **checked**.
`,
    ex: [
      { t: "mcq", q: "I can't read the board. I need to ___.", o: ["have my eyes tested", "test my eyes have", "have tested my eyes", "have my eyes test"], a: 0, why: "Faire faire : **have + objet + participe passé** (have my eyes tested).", ow: ["", "« test my eyes have » : ordre des mots impossible.", "« have tested my eyes » : c'est un present perfect (j'ai testé mes yeux moi-même).", "« have my eyes test » : il faut le participe passé (tested), pas la base verbale."] },
      { t: "mcq", q: "We ___ a new boiler installed last winter.", o: ["had", "made", "did", "let"], a: 0, why: "Structure causative : **had** + objet + participe passé.", ow: ["", "« made » : make + objet + participe est impossible ici (make someone do = obliger).", "« did » : do n'a pas de sens causatif.", "« let » : let = laisser, et se construit avec une base verbale (let someone install)."] },
      { t: "mcq", q: "She got her assistant ___ the meeting.", o: ["to organise", "organise", "organised", "organising"], a: 0, why: "**get + personne + to + base verbale** : got her assistant to organise.", ow: ["", "« organise » : sans to, c'est la construction de have (had her assistant organise).", "« organised » : le participe passé suit une chose (got the meeting organised), pas une personne.", "« organising » : get + personne + V-ing signifie « mettre en marche », pas « faire faire »."] },
      { t: "mcq", q: "He had his phone ___ while he was asleep on the bus.", o: ["stolen", "stole", "steal", "to steal"], a: 0, why: "Événement subi : have + objet + **participe passé** (stolen).", ow: ["", "« stole » : c'est le prétérit, pas le participe passé.", "« steal » : la base verbale ferait de « his phone » l'auteur du vol.", "« to steal » : have + objet + to + verbe exprime une obligation, pas un événement subi."] },
      { t: "gap", q: "I'm ___ (have) my car serviced tomorrow, so I'll take the bus.", a: ["having"], why: "Rendez-vous prévu → présent continu de have : I'm **having** my car serviced." },
      { t: "gap", q: "You should get that tooth ___ (look) at by a dentist.", a: ["looked"], why: "get + objet + **participe passé** : get that tooth looked at." },
      { t: "spot", s: "I had cut my hair at the hairdresser's on Saturday.", bad: [2, 3, 4], fix: "I had my hair cut at the hairdresser's on Saturday.", why: "Faire faire : have + **objet** + participe passé → I had my hair cut. « I had cut my hair » = je me les étais coupés moi-même." },
      { t: "trans", fr: "Nous avons fait repeindre la maison l'année dernière.", a: ["We had the house repainted last year", "We had the house painted last year", "We got the house repainted last year", "We got the house painted last year", "We had our house repainted last year", "We had our house painted last year", "We got our house repainted last year", "We got our house painted last year"], keys: ["house", "painted", "last year"], why: "« faire + infinitif » (par un professionnel) = had / got + objet + participe passé." },
      { t: "cloze", q: "Complète la liste avant le déménagement.", text: "Moving house checklist:\n– Get the boxes {1} by Friday.\n– Have the electricity {2} before we move in.\n– Get a locksmith {3} change the locks.\n– Have the carpets {4} by professionals.", gaps: [
        { a: ["delivered"], why: "get + objet + participe passé : get the boxes delivered." },
        { a: ["connected", "switched on", "turned on"], why: "have + objet + participe passé : have the electricity connected." },
        { o: ["to", "for", "that", "Ø"], a: 0, why: "get + personne + **to** + base verbale." },
        { o: ["cleaned", "clean", "cleaning", "to clean"], a: 0, why: "have + objet + participe passé : have the carpets cleaned." },
      ] },
      { t: "sort", q: "Qui fait l'action ?", cats: ["Je le fais moi-même", "Quelqu'un le fait pour moi"], items: [
        ["I repaired the bike.", 0],
        ["I had the bike repaired.", 1],
        ["She's cutting her hair.", 0],
        ["She's having her hair cut.", 1],
        ["We painted the fence ourselves.", 0],
        ["We got the fence painted.", 1],
        ["I had cut my finger.", 0, "Past perfect : je me suis coupé moi-même."],
        ["I got my nails done.", 1],
      ], why: "have / get + objet + participe passé = c'est quelqu'un d'autre qui agit." },
      { t: "fix", s: "I must repair my watch at the jeweller's; it's stopped.", a: ["I must have my watch repaired at the jeweller's; it's stopped.", "I must get my watch repaired at the jeweller's; it's stopped.", "I need to have my watch repaired at the jeweller's; it's stopped.", "I need to get my watch repaired at the jeweller's; it's stopped."], why: "C'est le bijoutier qui répare → structure causative : have / get my watch repaired." },
      { t: "wordform", q: "We're having the whole house ___ next month: new wallpaper everywhere.", root: "DECORATE", a: ["redecorated", "decorated"], why: "have + objet + **participe passé** : having the house (re)decorated." },
    ],
  },
  {
    id: "g2-past-modals", cat: "gram", lvl: "C1", sk: "G", title: "Les modaux du passé", sub: "should have, could have, needn't have, must have",
    body: `
modal + have + participe passé : pour juger, regretter ou supposer à propos du passé.
## should have / shouldn't have : reproche, regret
> You **should have told** me! (Tu aurais dû me le dire.)
> I **shouldn't have eaten** so much. (Je n'aurais pas dû…)
> **ought to have** = should have (plus formel).
! « J'aurais dû » ne se traduit jamais mot à mot : → I **should have** + participe passé.
## could have : possibilité non réalisée
> You **could have been** killed! (Tu aurais pu te tuer.)
> We **could have won** if we'd trained harder.
> I **couldn't have done** it without you. (impossible)
! could have ≠ was able to : was able to = j'ai réussi à (c'est arrivé) ; could have = j'aurais pu (ça n'est pas arrivé).
## would have : conséquence imaginaire
> I **would have called** you, but my phone was dead.
## must have / can't have / might have : déduction (rappel)
> The ground is wet: it **must have rained**. / He **can't have finished** already.
## needn't have ou didn't need to ?
|Structure|Sens|Exemple|
|needn't have + pp|on l'a fait, mais c'était inutile|I needn't have cooked: they'd eaten.|
|didn't need to + base|ce n'était pas nécessaire (souvent : on ne l'a pas fait)|I didn't need to cook, so I relaxed.|
|should have + pp|il fallait le faire, on ne l'a pas fait|I should have booked.|
|could have + pp|c'était possible, on ne l'a pas fait|We could have taken a taxi.|
|must have + pp|déduction quasi certaine|She must have forgotten.|
## À l'oral
have se réduit à /əv/ : should've, could've, would've, must've.
! L'écriture « should of » / « could of » est une faute (même chez les natifs) : on écrit **should have** ou **should've**.
## Passif et continu
> The report **should have been sent** yesterday. (passif)
> You **must have been joking**! (continu)
! Après le modal, toujours **have** (jamais has ni had) : She should **have** called.
`,
    ex: [
      { t: "mcq", q: "I'm sorry, I ___ shouted at you. It wasn't your fault.", o: ["shouldn't have", "mustn't have", "couldn't have", "needn't"], a: 0, why: "Regret sur une action passée → **shouldn't have** + participe passé.", ow: ["", "« mustn't have » : mustn't n'a pas de forme passée de ce type ; pour une déduction négative, on dit can't have.", "« couldn't have » : signifierait qu'il était impossible de crier, alors qu'on l'a fait.", "« needn't » : sans have, needn't + participe passé est impossible ; et le sens (inutile) ne convient pas à une excuse."] },
      { t: "mcq", q: "We ___ taken an umbrella: it didn't rain at all.", o: ["needn't have", "shouldn't", "mustn't have", "couldn't have"], a: 0, why: "On a pris le parapluie, mais c'était **inutile** → needn't have taken.", ow: ["", "« shouldn't » : il manque have devant le participe passé.", "« mustn't have » : forme impossible pour parler d'une action passée inutile.", "« couldn't have » : signifierait que c'était impossible de le prendre."] },
      { t: "mcq", q: "Why did you drive so fast? You ___ had an accident!", o: ["could have", "must have", "should have", "would"], a: 0, why: "Possibilité qui ne s'est pas réalisée → **could have** (tu aurais pu avoir un accident).", ow: ["", "« must have » : exprime une déduction (tu as sûrement eu un accident), absurde ici.", "« should have » : voudrait dire qu'il aurait fallu avoir un accident.", "« would » : il manque have, et would have demanderait une condition."] },
      { t: "mcq", q: "Her car isn't in the car park. She ___ left already.", o: ["must have", "should have", "needn't have", "could"], a: 0, why: "Déduction logique à partir d'un indice → **must have** left.", ow: ["", "« should have » : exprime ce qu'elle aurait dû faire, pas une déduction.", "« needn't have » : signifierait que son départ était inutile.", "« could » : il manque have devant le participe passé."] },
      { t: "gap", q: "The exam was really easy: I ___ worried so much. (need)", a: ["needn't have", "need not have"], why: "Je me suis inquiété, mais c'était inutile → **needn't have** + participe passé." },
      { t: "gap", q: "You ___ (should / tell) me you were ill — I'd have come to help.", a: ["should have told", "should've told", "ought to have told"], why: "Reproche sur le passé → should have + participe passé (told)." },
      { t: "spot", s: "You should of asked me before borrowing my car.", bad: [2], fix: "You should have asked me before borrowing my car.", why: "« should of » est une faute d'oreille : on écrit **should have** (ou should've)." },
      { t: "trans", fr: "Tu aurais pu me prévenir !", a: ["You could have warned me", "You could've warned me", "You could have told me", "You could've told me", "You might have warned me", "You might've warned me", "You might have told me", "You could have let me know", "You could've let me know"], keys: ["you"], why: "Reproche sur une possibilité non réalisée → could have (ou might have) + participe passé." },
      { t: "cloze", q: "Complète le récit d'une mauvaise journée.", text: "Last week I {1} have booked my train ticket in advance, but I forgot. When I got to the station, the train was full. I {2} have missed my meeting, but a friend drove me there. In the end, I {3} have worried: the meeting had been postponed! My boss {4} have sent an email the night before, but I hadn't checked.", gaps: [
        { o: ["should", "must", "needn't", "can"], a: 0, why: "Ce que j'aurais dû faire (et que je n'ai pas fait) → should have." },
        { o: ["could", "needn't", "mustn't", "should"], a: 0, why: "Possibilité qui ne s'est pas réalisée (grâce à l'ami) → could have." },
        { o: ["needn't", "mustn't", "couldn't", "can't"], a: 0, why: "Je me suis inquiété inutilement → needn't have worried." },
        { o: ["must", "should", "needn't", "would"], a: 0, why: "Déduction : l'e-mail a sûrement été envoyé → must have." },
      ] },
      { t: "sort", q: "L'action a-t-elle vraiment eu lieu ?", cats: ["Oui, c'est arrivé", "Non, ce n'est pas arrivé"], items: [
        ["I needn't have bought bread.", 0, "needn't have : je l'ai acheté, inutilement."],
        ["I should have bought bread.", 1, "should have : il fallait, mais je ne l'ai pas fait."],
        ["I could have bought bread.", 1],
        ["I was able to buy bread.", 0, "was able to : j'ai réussi."],
        ["I would have bought bread, but the shop was shut.", 1],
        ["I didn't need to buy bread, so I didn't.", 1],
        ["I must have bought bread — there are two loaves.", 0, "Déduction : c'est arrivé."],
        ["I shouldn't have bought so much bread.", 0, "Regret sur quelque chose qu'on a fait."],
      ], why: "needn't have, shouldn't have, must have, was able to → l'action a eu lieu ; should have, could have, would have → non." },
      { t: "fix", s: "I would must call you earlier.", a: ["I should have called you earlier.", "I should've called you earlier.", "I ought to have called you earlier."], why: "« J'aurais dû t'appeler » = **should have** + participe passé." },
      { t: "fix", s: "Don't worry, you couldn't have help it.", a: ["Don't worry, you couldn't have helped it."], why: "Après modal + have, il faut le **participe passé** : couldn't have helped." },
    ],
  },
  {
    id: "g2-participle", cat: "gram", lvl: "C1", sk: "G", title: "Les propositions participiales", sub: "Having finished…, Built in 1890…, Not knowing…",
    body: `
Une proposition participiale remplace une subordonnée (when…, because…, which…) par un participe : le style devient plus dense, typique de l'écrit soigné.
## Participe présent (V-ing) : action simultanée ou cause, sens actif
> **Walking** down the street, I saw an old friend. (= While I was walking…)
> **Not knowing** what to say, she left. (= Because she didn't know…)
## Participe parfait (having + pp) : action antérieure
> **Having finished** the report, he went home. (= After he had finished…)
> **Having lived** in Spain, she speaks fluent Spanish.
## Participe passé : sens passif
> **Built** in 1890, the bridge is still in use. (= which was built…)
> **Asked** about the delay, the minister refused to comment.
> **Having been told** the news, they cancelled the trip. (passif antérieur)
## Réduire une relative
> The man **sitting** next to me was snoring. (= who was sitting)
> Products **made** in China are often cheaper. (= which are made)
|Forme|Sens|Équivaut à|
|Doing…|actif, en même temps ou cause|while / because + sujet + verbe|
|Having done…|actif, avant|after / because + had done|
|Done…|passif|which was done / when it was done|
|Having been done…|passif, avant|after it had been done|
|Not doing / Not having done|négation|because… didn't|
## Le piège n°1 : le même sujet
Le sujet sous-entendu du participe est celui de la proposition principale.
! « Walking into the room, the lights went off » signifie que les lumières marchaient ! → As I walked into the room, the lights went off.
! « Having eaten, the bill arrived » : c'est la note qui aurait mangé. → Having eaten, **we** asked for the bill.
## Avec des conjonctions
> **After / Before / Since / While** + V-ing : **After leaving** school, he joined the army.
> **Once / If / Unless / When** + participe passé : **When heated**, ice melts. / **If stored** correctly, it lasts a year.
## Négation
not se place devant le participe : **Not having** read the book, I couldn't comment.
! Le gérondif français « en arrivant » se traduit par **On arriving**, **When arriving** ou simplement **As I arrived**.
! Ne confondez pas le sens actif et passif : the people **invited** (qu'on a invités) ≠ the people **inviting** (qui invitent).
`,
    ex: [
      { t: "mcq", q: "___ the instructions, I couldn't assemble the furniture.", o: ["Not having read", "Having not reading", "Not read", "Haven't read"], a: 0, why: "Cause antérieure à la négative → **Not having** + participe passé.", ow: ["", "« Having not reading » : après having, il faut le participe passé (read), pas un V-ing.", "« Not read » : le participe passé seul a un sens passif (« non lu »), ce qui ne colle pas avec le sujet I.", "« Haven't read » : un verbe conjugué ne peut pas ouvrir une proposition participiale sans sujet."] },
      { t: "mcq", q: "___ in 1889, the Eiffel Tower was initially criticised.", o: ["Completed", "Completing", "Having completed", "To complete"], a: 0, why: "La tour **a été** achevée → sens passif → participe passé.", ow: ["", "« Completing » : sens actif : la tour aurait achevé quelque chose.", "« Having completed » : sens actif antérieur : la tour aurait terminé quelque chose.", "« To complete » : l'infinitif exprime un but, pas une date de construction."] },
      { t: "mcq", q: "___ all his money, he had to walk home.", o: ["Having spent", "Spent", "Being spent", "Having been spent"], a: 0, why: "Action active **antérieure** qui explique la suite → Having + participe passé.", ow: ["", "« Spent » : sens passif (« dépensé »), mais c'est lui qui a dépensé.", "« Being spent » : passif en cours : c'est lui qui serait dépensé.", "« Having been spent » : passif antérieur, faux puisque le sujet (he) fait l'action."] },
      { t: "mcq", q: "Quelle phrase est correcte ?", o: ["Driving home, I saw a fox cross the road.", "Driving home, a fox crossed the road.", "Driven home, I saw a fox cross the road.", "Having driving home, I saw a fox."], a: 0, why: "Le sujet de la principale (I) est bien celui qui conduit.", ow: ["", "Participe « en suspens » : c'est le renard qui conduirait.", "« Driven » est passif : quelqu'un m'aurait conduit, et le sens devient flou ; on attend Driving.", "« Having driving » : après having il faut un participe passé (driven)."] },
      { t: "gap", q: "___ (live) in Japan for ten years, she knows the culture very well.", a: ["Having lived", "having lived"], why: "Expérience antérieure qui explique le présent → **Having lived**." },
      { t: "gap", q: "The woman ___ (stand) by the door is my new manager.", a: ["standing"], why: "Relative réduite au sens actif (who is standing) → participe présent." },
      { t: "spot", s: "Most of the people inviting to the party didn't come.", bad: [4], fix: "Most of the people invited to the party didn't come.", why: "Les gens **ont été** invités → sens passif → participe passé invited." },
      { t: "trans", fr: "Ayant perdu ses clés, il a dû appeler un serrurier.", a: ["Having lost his keys, he had to call a locksmith", "Having lost his keys he had to call a locksmith", "Having lost his keys, he had to phone a locksmith", "Having lost his keys, he had to call out a locksmith", "Having lost his keys, he had to ring a locksmith"], keys: ["having lost"], why: "« Ayant + participe » = **Having** + participe passé ; même sujet (he) dans les deux parties." },
      { t: "cloze", q: "Complète l'article sur le jardin partagé.", text: "{1} by a team of volunteers, the community garden opened last spring. {2} never grown anything before, most members learned on the job. Now, vegetables {3} in the garden are sold at the local market, and the money {4} goes to the village school.", gaps: [
        { o: ["Created", "Creating", "Having created", "Create"], a: 0, why: "Le jardin a été créé → sens passif → participe passé." },
        { o: ["Having", "Have", "Had", "Being"], a: 0, why: "Action antérieure, sens actif → Having + participe passé (grown)." },
        { o: ["picked", "picking", "pick", "having picked"], a: 0, why: "Les légumes sont cueillis → sens passif → picked." },
        { a: ["raised", "collected", "earned", "made", "generated"], why: "L'argent est récolté → participe passé passif (the money raised)." },
      ] },
      { t: "sort", q: "Correct ou participe « en suspens » ?", cats: ["Correct", "Faux : mauvais sujet"], items: [
        ["Looking out of the window, I saw the sea.", 0],
        ["Looking out of the window, the sea was beautiful.", 1, "C'est la mer qui regarderait par la fenêtre."],
        ["Built in 1900, the hotel has a lot of charm.", 0],
        ["Having arrived late, the meeting had already started.", 1, "C'est la réunion qui serait arrivée en retard."],
        ["Tired after the trip, we went straight to bed.", 0],
        ["Opening the fridge, the milk smelled bad.", 1, "C'est le lait qui ouvrirait le frigo."],
        ["Not wanting to be late, she took a taxi.", 0],
        ["Being a sunny day, we went to the beach.", 1, "Il faut « It being a sunny day » ou « As it was a sunny day »."],
      ], why: "Le sujet implicite du participe doit être le sujet de la proposition principale." },
      { t: "fix", s: "Having finished dinner, the dishes were washed by Tom.", a: ["Having finished dinner, Tom washed the dishes.", "Having finished dinner, Tom did the dishes.", "After finishing dinner, Tom washed the dishes.", "After Tom had finished dinner, the dishes were washed."], why: "Ce sont les assiettes qui auraient fini de dîner : le sujet de la principale doit être **Tom**." },
      { t: "find", text: "Founded in 1850 and having survived two world wars, the shop, run by the same family for five generations, still sells hand-made hats.", q: "Touche le participe passé qui signifie « dirigé, tenu ».", w: "run", why: "« run by the same family » = which has been run by… ; **run** (run – ran – run) = diriger une affaire." },
    ],
  },
  {
    id: "g2-cleft", cat: "gram", lvl: "C1", sk: "G", title: "Phrases clivées et emphase", sub: "What I need is…, It was… that, I do like it!",
    body: `
À l'écrit, l'anglais met rarement un mot en relief par la seule intonation : il réorganise la phrase. Ce sont les phrases clivées (cleft sentences).
## It is / It was … that / who
On isole l'élément important entre It + be et that / who.
> Tom broke the window. → **It was Tom who** broke the window. (C'est Tom qui…)
> **It was** in 2019 **that** we met. (C'est en 2019 que…)
> **It's not** the money **that** worries me, **it's** the time.
! « C'est… qui / que » est très fréquent en français ; en anglais, réservez It is… that à un vrai contraste, sinon la phrase sonne lourde.
## What… is / was (pseudo-clivée)
What + sujet + verbe + be + élément mis en valeur :
> I need a holiday. → **What I need is** a holiday. (Ce dont j'ai besoin, c'est…)
> **What annoys me is** his attitude.
> **What happened was (that)** the server crashed.
> **What we did was (to) call** the police. (verbe d'action : what… did was + base verbale)
## Variantes avec all, the thing, the reason, the place
> **All I want is** a bit of peace. (Tout ce que je veux, c'est…)
> **The thing is**, I don't have time. (Le problème, c'est que…)
> **The reason (why)** I called **is that**… (« is because » est jugé fautif à l'écrit soigné)
> **The place where** we stayed **was** amazing.
! « Ce que je veux, c'est » se dit **What** I want is…, jamais « That I want is ».
! Pas de « it » en plus : What I don't understand **is** why… (pas « it is »).
## do / does / did emphatique
Dans une phrase affirmative, on ajoute do / does / did, accentué, pour insister ou contredire.
> I **do** like your dress! (Il me plaît vraiment !)
> She **does** work hard, whatever you say.
> I **did** send the email — check your spam! (Mais si, je l'ai envoyé !)
> **Do** sit down. (invitation chaleureuse, un peu formelle)
|Structure|Exemple|Traduction|
|It is / was X that / who…|It was Paul who called.|C'est Paul qui a appelé.|
|What + S + V + be X|What I love is the sea.|Ce que j'aime, c'est la mer.|
|All + S + V + be X|All I need is time.|Tout ce dont j'ai besoin, c'est du temps.|
|do / does / did + base|I did lock the door.|J'ai bien fermé la porte.|
! Après do / does / did emphatique, le verbe reste à la base : She **does** know (pas « does knows »).
## À l'oral
On accentue fortement l'auxiliaire ou l'élément isolé : I **DID** tell you! / It was **PAUL** who called.
`,
    ex: [
      { t: "mcq", q: "___ I really need right now is a cup of coffee.", o: ["What", "That", "Which", "It"], a: 0, why: "Pseudo-clivée : **What** + sujet + verbe + is… (Ce dont j'ai besoin, c'est…).", ow: ["", "« That » : that ne peut pas signifier « ce que » en début de phrase.", "« Which » : relatif qui reprend un nom ; il n'y a pas d'antécédent ici.", "« It » : la structure It is… that demande un autre ordre (It's a cup of coffee that I need)."] },
      { t: "mcq", q: "It was my sister ___ told me the news.", o: ["who", "what", "which", "whom"], a: 0, why: "It was + personne + **who** (ou that) + verbe.", ow: ["", "« what » : ne peut pas reprendre un nom (my sister).", "« which » : réservé aux choses, pas aux personnes.", "« whom » : forme complément ; ici le relatif est sujet de told."] },
      { t: "mcq", q: "A: You didn't lock the door. B: I ___ lock it! I remember doing it.", o: ["did", "do", "was", "have"], a: 0, why: "**did** emphatique + base verbale pour contredire au passé.", ow: ["", "« do » : on parle du passé, il faut did.", "« was » : was lock n'existe pas.", "« have » : have + base verbale est impossible (il faudrait have locked, sans valeur d'insistance)."] },
      { t: "sort", q: "Quel type de mise en relief ?", cats: ["It is / was… that / who", "What / All… is"], items: [
        ["It was Anna who won.", 0],
        ["What I hate is waiting.", 1],
        ["It's in July that we leave.", 0],
        ["All you need is love.", 1],
        ["What happened was a power cut.", 1],
        ["It wasn't me who did it.", 0],
      ], why: "It + be + élément + that / who isole un élément ; What / All + proposition + be + élément met la fin de phrase en valeur." },
      { t: "gap", q: "She ___ look tired today, doesn't she? (do)", a: ["does"], why: "Insistance au présent, 3e personne → **does** + base verbale (look)." },
      { t: "gap", q: "It ___ only when I got home that I realised I'd lost my wallet.", a: ["was"], why: "Phrase clivée au passé : **It was** only when… that…" },
      { t: "spot", s: "What I don't understand it is why he left.", bad: [4], fix: "What I don't understand is why he left.", why: "Dans une pseudo-clivée, la proposition en What est le sujet : pas de « it » en plus." },
      { t: "trans", fr: "C'est le prix qui me dérange, pas la qualité.", a: ["It's the price that bothers me, not the quality", "It is the price that bothers me, not the quality", "It's the price which bothers me, not the quality", "What bothers me is the price, not the quality", "It's the price that annoys me, not the quality", "It is the price that annoys me, not the quality", "What annoys me is the price, not the quality", "It's the price that worries me, not the quality", "It is the price that worries me, not the quality"], keys: ["price", "not the quality"], why: "« C'est… qui » contrastif → It's the price that… (ou pseudo-clivée What bothers me is…)." },
      { t: "cloze", q: "Complète le témoignage.", text: "Everyone thinks I moved to Canada for the job. But that's not true. {1} really attracted me was the nature. It {2} the mountains that made me decide. My parents {3} miss me, of course, but {4} they want is for me to be happy.", gaps: [
        { o: ["What", "That", "It", "Which"], a: 0, why: "Pseudo-clivée : What really attracted me was…" },
        { a: ["was"], why: "Phrase clivée au passé : It was the mountains that…" },
        { o: ["do", "does", "are", "have"], a: 0, why: "do emphatique (sujet pluriel, présent) + base verbale : they do miss me." },
        { o: ["all", "what all", "that", "everything what"], a: 0, why: "« tout ce qu'ils veulent, c'est » = all they want is." },
      ] },
      { t: "rewrite", task: "Réécris la phrase en commençant par « What ».", src: "The noise annoys me.", a: ["What annoys me is the noise.", "What annoys me is the noise"], keys: ["what annoys me is"], why: "Pseudo-clivée : What + verbe + is + élément mis en valeur." },
      { t: "fix", s: "The reason I'm calling is because I need your help.", a: ["The reason I'm calling is that I need your help.", "The reason why I'm calling is that I need your help.", "The reason I am calling is that I need your help.", "I'm calling because I need your help."], why: "« The reason… is because » est redondant et jugé fautif à l'écrit : The reason… is **that**…" },
      { t: "fix", s: "He does knows the answer, he's just shy.", a: ["He does know the answer, he's just shy.", "He does know the answer; he's just shy.", "He does know the answer — he's just shy."], why: "Après does emphatique, le verbe est à la base : does **know**." },
    ],
  },
  {
    id: "g2-subjunctive", cat: "gram", lvl: "C1", sk: "G", title: "Subjonctif et structures formelles", sub: "suggest that he be, it's time we left, as if he were",
    body: `
Le subjonctif anglais est discret : il ressemble à la base verbale. On le trouve surtout dans un registre soutenu et en anglais américain.
## Subjonctif présent après les verbes de demande et de recommandation
suggest, recommend, insist, demand, propose, request, require + that + sujet + **base verbale** (sans -s, même à la 3e personne).
> The doctor **suggested that he rest** for a week. (pas « rests »)
> We **insist that she be** present. (be, pas is)
> They **demanded that the report not be** published. (négation : not + base)
Variante britannique courante : **should** + base (I suggest that he **should** rest).
! Après suggest, jamais de complément de personne + to : « suggest him to go » est faux → suggest **that he go** / suggest **(his) going**.
## Après les adjectifs d'importance
It is essential / vital / important / necessary / crucial **that** + sujet + base.
> It is vital that every employee **attend** the training.
## Formules figées
> **God save** the King. / **Long live** the Queen. / **Be that as it may**… (Quoi qu'il en soit) / **Come what may**… (Advienne que pourra) / **So be it**.
## Le passé à sens irréel
Après certaines structures, un verbe au passé exprime un présent imaginaire ou souhaité.
|Structure|Exemple|Sens|
|It's (high / about) time + passé|It's time we left.|Il est temps qu'on parte.|
|would rather + autre sujet + passé|I'd rather you didn't smoke here.|Je préférerais que tu…|
|would rather + base (même sujet)|I'd rather stay in.|Je préfère rester.|
|as if / as though + passé|He talks as if he knew everything.|comme s'il savait (c'est faux)|
|if I / he / she were|If I were you, I'd accept.|À ta place…|
! It's time **to go** (constat général) ≠ It's time **we went** (il est grand temps, nuance de reproche).
! would rather + autre sujet → passé : I'd rather **you came** tomorrow (pas « you come » en anglais soigné).
## as if : réel ou irréel ?
> It looks **as if** it's going to rain. (c'est probable → temps normal)
> She acts **as if** she **were** the boss. (elle ne l'est pas → passé, were en registre soutenu)
## were à toutes les personnes
Dans un registre soigné, on emploie **were** à toutes les personnes après if, as if, wish : If **she were** here… (was est accepté à l'oral).
`,
    ex: [
      { t: "mcq", q: "The committee recommended that the plan ___ postponed.", o: ["be", "is", "was", "being"], a: 0, why: "recommend that + sujet + **base verbale** (subjonctif) : be postponed.", ow: ["", "« is » : l'indicatif n'est pas utilisé après recommend that en registre soigné.", "« was » : le passé n'a pas sa place après les verbes de recommandation.", "« being » : un V-ing ne peut pas être le verbe d'une proposition avec sujet."] },
      { t: "mcq", q: "It's high time you ___ a job.", o: ["got", "get", "will get", "have got"], a: 0, why: "**It's (high) time** + sujet + **passé** (sens présent, nuance de reproche).", ow: ["", "« get » : après It's time + sujet, on emploie le passé, pas le présent.", "« will get » : le futur est impossible dans cette structure.", "« have got » : le present perfect ne s'emploie pas après It's time + sujet."] },
      { t: "mcq", q: "I'd rather you ___ tell anyone about this.", o: ["didn't", "don't", "won't", "not"], a: 0, why: "would rather + **autre sujet** + passé : I'd rather you didn't tell…", ow: ["", "« don't » : le présent n'est pas employé en anglais soigné après would rather + autre sujet.", "« won't » : le futur est impossible dans cette structure.", "« not » : il manque l'auxiliaire did."] },
      { t: "mcq", q: "He spends money as if he ___ a millionaire, but he's actually broke.", o: ["were", "is", "be", "would be"], a: 0, why: "as if + situation **fausse** → passé, **were** en registre soigné.", ow: ["", "« is » : le présent laisse entendre que c'est vrai, ce que contredit « he's actually broke ».", "« be » : la base verbale ne s'emploie pas après as if.", "« would be » : on n'emploie pas would après as if pour un état présent imaginaire."] },
      { t: "gap", q: "The manager insisted that he ___ (apologise) to the client.", a: ["apologise", "apologize", "should apologise", "should apologize"], why: "insist that + sujet + **base verbale** (sans -s) ou should + base." },
      { t: "gap", q: "I'd rather ___ (stay) at home tonight, if you don't mind.", a: ["stay"], why: "would rather + **même sujet** → base verbale sans to." },
      { t: "spot", s: "My lawyer suggested me to sign the contract immediately.", bad: [3, 4], fix: "My lawyer suggested that I sign the contract immediately.", why: "suggest ne se construit pas avec personne + to : suggest **that I sign** (ou suggested signing)." },
      { t: "trans", fr: "Il est temps que nous partions.", a: ["It's time we left", "It is time we left", "It's high time we left", "It is high time we left", "It's about time we left", "It is about time we left", "It's time we went", "It is time we went", "It's high time we went", "It's about time we went", "It's time for us to leave", "It is time for us to leave", "It's time for us to go", "It is time for us to go"], keys: ["time"], why: "It's time + sujet + **passé** (we left / we went), ou It's time for us to + base." },
      { t: "cloze", q: "Complète la note de service.", text: "MEMO\nFollowing the audit, the board has requested that every department {1} its budget by 30 June. It is essential that no expense {2} approved without a signed form. The director would rather we {3} this procedure now than face problems later. It is high time we {4} our spending seriously.", gaps: [
        { o: ["submit", "submits", "submitted", "will submit"], a: 0, why: "request that + sujet + base verbale (subjonctif) : submit, sans -s." },
        { o: ["be", "is", "being", "was"], a: 0, why: "It is essential that + sujet + base : be approved." },
        { o: ["adopted", "adopt", "will adopt", "adopting"], a: 0, why: "would rather + autre sujet + passé : we adopted." },
        { a: ["took"], why: "It is high time + sujet + passé : we took our spending seriously." },
      ] },
      { t: "sort", q: "Base verbale ou passé ?", cats: ["Base verbale (subjonctif)", "Passé (irréel)"], items: [
        ["We recommend that she ___ (see) a specialist.", 0],
        ["It's time you ___ (go) to bed.", 1],
        ["It is vital that he ___ (be) informed.", 0],
        ["I'd rather you ___ (pay) by card.", 1],
        ["The law requires that every driver ___ (carry) a licence.", 0],
        ["He behaves as if he ___ (own) the place.", 1],
        ["They insisted that I ___ (stay) for dinner.", 0],
        ["If I ___ (be) you, I'd say no.", 1],
      ], why: "Verbes et adjectifs de recommandation → base verbale ; It's time, would rather + autre sujet, as if, if I → passé." },
      { t: "fix", s: "It's time that we go home, it's nearly midnight.", a: ["It's time we went home, it's nearly midnight.", "It's time that we went home, it's nearly midnight.", "It's time to go home, it's nearly midnight.", "It's time we went home; it's nearly midnight.", "It's time for us to go home, it's nearly midnight."], why: "It's time + sujet + **passé** (we went), ou It's time to go." },
      { t: "fix", s: "I'd rather you come on Monday instead.", a: ["I'd rather you came on Monday instead.", "I would rather you came on Monday instead."], why: "would rather + autre sujet → **passé** (you came), même si le sens est présent ou futur." },
    ],
  },
  {
    id: "g2-ellipsis", cat: "gram", lvl: "C2", sk: "G", title: "Ellipse et substitution", sub: "I think so, I hope not, the blue one, I'd love to",
    body: `
Un anglophone évite de répéter : il remplace (substitution) ou supprime (ellipse) ce qui est déjà connu. Le français fait pareil, mais avec d'autres outils.
## so / not après les verbes d'opinion
think, hope, expect, suppose, believe, imagine, guess, be afraid + **so** (oui) / **not** (non)
> Is it going to rain? — I **hope not**. (J'espère que non.)
> Will she come? — I **think so**. (Je pense que oui.)
> I **don't think so**. (plus naturel que « I think not », très formel)
> Did he pass? — I'm **afraid not**. (Malheureusement non.)
! Jamais « I think yes » ni « I hope it » : → I think **so**, I hope **so**.
! Avec hope et be afraid, la négation porte sur so : I **hope not** (pas « I don't hope so »).
## Reprendre un verbe : l'auxiliaire seul
> She can swim, but I **can't**. / He said he'd call, and he **did**.
> I've never been to Peru, but my brother **has**.
> So **do** I. / Neither **can** she. / Nor **have** we. (moi aussi / moi non plus)
## do so / do it / do that
do so remplace une action déjà mentionnée (registre soutenu) :
> The minister promised to resign, and he **did so** the next day.
## one / ones : remplacer un nom dénombrable
> I don't like the red shirt; I prefer the blue **one**. (pas « the blue »)
> These shoes are too small. Have you got any bigger **ones**?
! one ne remplace pas un indénombrable : I prefer white wine to red (pas « red one »).
## Ellipse après to
On garde **to** seul pour éviter de répéter le verbe :
> Would you like to come? — I'd **love to**. / I didn't want to, but I **had to**.
! « Oui, avec plaisir » = I'd love to — jamais « I'd love » tout seul.
|Pour éviter de répéter|Outil|Exemple|
|une proposition (that…)|so / not|I hope so. I'm afraid not.|
|un groupe verbal|auxiliaire|She has, but I haven't.|
|une action (formel)|do so|He was asked to leave and did so.|
|un nom dénombrable|one / ones|the big one, the old ones|
|un infinitif|to|I'd love to.|
## Ellipse dans la conversation
> (Have you) Got a minute? / (It) Sounds good. / (I) Told you!
## if so / if not
> Are you free tonight? **If so**, let's meet. **If not**, tomorrow's fine.
! « let » ne prend pas to : My parents didn't **let me** (pas « let me to »).
`,
    ex: [
      { t: "mcq", q: "A: Will the shop be open on Sunday? B: I don't ___.", o: ["think so", "think it", "think yes", "think"], a: 0, why: "Après think, la proposition est reprise par **so** : I don't think so.", ow: ["", "« think it » : it ne remplace pas une proposition après think.", "« think yes » : calque du français « je pense que oui ».", "« think » : il manque so ; « I don't think » seul est incomplet."] },
      { t: "mcq", q: "A: Did we win? B: I'm afraid ___.", o: ["not", "no", "so not", "don't"], a: 0, why: "« Malheureusement non » = I'm afraid **not**.", ow: ["", "« no » : no ne reprend pas une proposition après un verbe d'opinion.", "« so not » : structure familière d'un autre sens (« pas du tout »), impossible ici.", "« don't » : il manque un verbe, et ne reprend pas « we won »."] },
      { t: "mcq", q: "These glasses are dirty. Can you pass me some clean ___?", o: ["ones", "one", "them", "it"], a: 0, why: "Nom dénombrable pluriel déjà mentionné + adjectif → **ones**.", ow: ["", "« one » : singulier, alors que glasses est pluriel (some).", "« them » : désignerait les verres sales eux-mêmes ; et them ne prend pas d'adjectif.", "« it » : pronom singulier, impossible après some clean."] },
      { t: "mcq", q: "A: Would you like to join us for dinner? B: I'd love ___!", o: ["to", "it", "so", "that"], a: 0, why: "Ellipse du verbe : on garde **to** seul (I'd love to).", ow: ["", "« it » : I'd love it signifie « ça me plairait » (une chose), pas une réponse à une invitation à faire quelque chose.", "« so » : so ne s'emploie pas après love.", "« that » : I'd love that existe mais ne reprend pas l'infinitif ; la réponse naturelle est I'd love to."] },
      { t: "gap", q: "I haven't finished the report, but Sarah ___.", a: ["has"], why: "On reprend le verbe par l'auxiliaire seul : Sarah **has** (finished it)." },
      { t: "gap", q: "A: Is he coming? B: I hope ___ — we need him.", a: ["so"], why: "Souhait positif : I hope **so**." },
      { t: "spot", s: "I don't like this jacket; I prefer the black.", bad: [8], fix: "I don't like this jacket; I prefer the black one.", why: "Un adjectif ne peut pas rester seul après the : il faut **one** pour remplacer jacket." },
      { t: "trans", fr: "Je crois que non.", a: ["I don't think so", "I do not think so", "I think not"], keys: ["think"], why: "« Je crois que non » = I **don't think so** (I think not est très formel)." },
      { t: "cloze", q: "Complète le dialogue.", text: "A: Are you coming to the party on Saturday?\nB: I'd like {1}, but I'm not sure I can. Is Mark going?\nA: I think {2}. He said he would.\nB: And Lucy?\nA: I hope {3} — they had a terrible argument last week!\nB: Oh dear. Well, if I can come, I will. If {4}, I'll send you a message.", gaps: [
        { a: ["to"], why: "Ellipse de l'infinitif : I'd like to (come)." },
        { o: ["so", "it", "yes", "that"], a: 0, why: "Réponse positive après think → so." },
        { o: ["not", "no", "so", "it"], a: 0, why: "Souhait négatif (qu'elle ne vienne pas) → I hope not." },
        { o: ["not", "no", "so", "don't"], a: 0, why: "« sinon » = if not." },
      ] },
      { t: "sort", q: "so ou not ?", cats: ["so", "not"], items: [
        ["A: Is it serious? B: I hope ___. (j'espère que non)", 1],
        ["A: Will it be ready? B: I think ___. (je pense que oui)", 0],
        ["A: Can I come? B: I'm afraid ___. (désolé, non)", 1],
        ["A: Has he left? B: I suppose ___. (j'imagine que oui)", 0],
        ["Are you tired? If ___, have a rest.", 0],
        ["Do you want it? If ___, I'll give it away.", 1],
        ["A: Is she right? B: I guess ___.", 0],
        ["A: Will it rain? B: I hope ___ — I've got no umbrella.", 1],
      ], why: "so reprend une proposition affirmative, not une proposition négative." },
      { t: "fix", s: "Yes, I think yes.", a: ["Yes, I think so."], why: "« Je pense que oui » = I think **so**." },
      { t: "fix", s: "I wanted to go, but my parents didn't let me to.", a: ["I wanted to go, but my parents didn't let me.", "I wanted to go but my parents didn't let me.", "I wanted to go, but my parents wouldn't let me.", "I wanted to go, but my parents didn't allow me to."], why: "**let** se construit sans to : didn't let me (go). Avec allow, on garde to : didn't allow me to." },
    ],
  },
  {
    id: "g2-future-past", cat: "gram", lvl: "C1", sk: "G", title: "Futur dans le passé et futur avancé", sub: "was going to, would, will be doing, will have done",
    body: `
## Le futur vu du passé
Quand on raconte au passé ce qui était prévu ou prédit, chaque forme du futur recule d'un cran.
|Futur|Futur dans le passé|
|I'm going to call her.|I was going to call her (but I forgot).|
|It will be fine.|I knew it would be fine.|
|I'm meeting him at 6.|I was meeting him at 6, so I left early.|
|She's about to leave.|She was about to leave when I arrived.|
## was going to : projet non réalisé
> I **was going to** phone you, but I didn't have time. (J'allais t'appeler…)
> We **were going to** buy a house, but prices went up.
## would : prédiction ou destin vu du passé
> I had no idea that one day she **would become** my wife.
> In 1990, nobody thought the internet **would change** everything.
! « Je savais qu'il viendrait » = I knew he **would come** (pas « he will come »).
## was to / was to have done (soutenu)
> He **was to** become president ten years later. (destin)
> The meeting **was to have taken place** in May, but it was cancelled. (prévu mais pas réalisé)
## Futur continu : en cours à un moment futur
will be + V-ing :
> This time next week, I**'ll be lying** on a beach.
> **Will** you **be using** the car tonight? (question polie sur les projets)
## Futur antérieur : terminé avant un moment futur
will have + participe passé, souvent avec by (d'ici, au plus tard) :
> **By** 2030, we**'ll have paid off** the mortgage.
> By the time you get this letter, I**'ll have left**.
## Futur antérieur continu : durée jusqu'à un moment futur
> In June, I**'ll have been working** here for ten years.
! « d'ici vendredi » = **by** Friday, pas « until Friday » (until = jusqu'à, pour une action qui dure).
! Après when, by the time, as soon as, on n'emploie pas will : By the time you **arrive** (pas « will arrive »), I'll have cooked dinner.
## Déduction au futur antérieur
> Don't call now: they**'ll have gone** to bed. (Ils seront sûrement couchés.)
|Forme|Exemple|Sens|
|will be + V-ing|I'll be working at 9.|en cours à 9 h|
|will have + pp|I'll have finished by 9.|terminé avant 9 h|
|will have been + V-ing|I'll have been working for 3 hours by 9.|durée jusqu'à 9 h|
`,
    ex: [
      { t: "mcq", q: "I ___ call you last night, but I fell asleep.", o: ["was going to", "would", "will", "am going to"], a: 0, why: "Projet passé **non réalisé** → was going to.", ow: ["", "« would » : would call exprimerait une habitude ou une condition, pas une intention avortée.", "« will » : le futur ne convient pas pour une intention située dans le passé (last night).", "« am going to » : présent, incompatible avec last night."] },
      { t: "mcq", q: "By the end of the year, we ___ more than 1,000 units.", o: ["will have sold", "will be selling", "are selling", "would sell"], a: 0, why: "**By** + moment futur → action terminée avant ce moment → futur antérieur.", ow: ["", "« will be selling » : décrit une action en cours, pas un total atteint à une date.", "« are selling » : présent continu, il ne dit pas ce qui sera accompli d'ici là.", "« would sell » : conditionnel ou futur dans le passé, sans rapport ici."] },
      { t: "mcq", q: "Don't phone at 8 — we ___ dinner.", o: ["'ll be having", "'ll have had", "were going to have", "would have"], a: 0, why: "Action **en cours** à un moment futur précis → futur continu.", ow: ["", "« 'll have had » : le dîner serait terminé à 8 h, ce qui ne justifie pas de ne pas appeler.", "« were going to have » : futur dans le passé, sans rapport avec ce soir.", "« would have » : conditionnel, il manque une condition."] },
      { t: "mcq", q: "She promised she ___ help me, but she never did.", o: ["would", "will", "was", "is going to"], a: 0, why: "Promesse rapportée au passé : will recule en **would**.", ow: ["", "« will » : après un verbe au passé (promised), will devient would.", "« was » : was help n'est pas une forme verbale.", "« is going to » : présent, incohérent avec promised et never did."] },
      { t: "gap", q: "By the time we get there, the film ___ (start).", a: ["will have started", "'ll have started"], why: "Action terminée avant un moment futur (by the time we get there) → futur antérieur." },
      { t: "gap", q: "In September, I ___ (work) here for twenty years.", a: ["will have been working", "'ll have been working", "will have worked", "'ll have worked"], why: "Durée jusqu'à un moment futur → will have been working (ou will have worked)." },
      { t: "spot", s: "I'll call you as soon as I will arrive at the hotel.", bad: [7], fix: "I'll call you as soon as I arrive at the hotel.", why: "Après **as soon as** (when, before, until…), on emploie le présent, pas will." },
      { t: "trans", fr: "Je savais qu'elle réussirait.", a: ["I knew she would succeed", "I knew she'd succeed", "I knew that she would succeed", "I knew that she'd succeed", "I knew she would pass", "I knew she'd pass", "I knew that she would pass", "I knew she would make it", "I knew she'd make it", "I knew she would do it", "I knew she'd do it"], keys: ["i knew"], why: "Futur vu du passé : le conditionnel français se rend par **would**." },
      { t: "cloze", q: "Complète le témoignage d'expatrié.", text: "When I left for Australia in 2010, I {1} going to stay for six months. I had no idea that I {2} still be here fifteen years later. By next spring, I {3} have lived here longer than in France! And this time next year, I {4} be celebrating my Australian citizenship.", gaps: [
        { a: ["was"], why: "Projet passé non réalisé : I was going to stay." },
        { o: ["would", "will", "was", "am"], a: 0, why: "Futur vu du passé (I had no idea) → would." },
        { o: ["will", "would", "am", "was"], a: 0, why: "By + moment futur → futur antérieur : will have lived." },
        { o: ["will", "would", "was", "had"], a: 0, why: "Action en cours à un moment futur → will be celebrating." },
      ] },
      { t: "sort", q: "Futur continu ou futur antérieur ?", cats: ["will be + V-ing (en cours)", "will have + pp (terminé)"], items: [
        ["At 10 tomorrow, I ___ (sit) my exam.", 0],
        ["By Friday, I ___ (finish) the project.", 1],
        ["This time next month, they ___ (travel) around Asia.", 0],
        ["By 2040, scientists ___ (find) a cure.", 1],
        ["Don't call at 9: we ___ (watch) the match.", 0],
        ["By the time you wake up, I ___ (leave).", 1],
        ["___ you ___ (use) the printer this afternoon?", 0, "Question polie sur les projets → Will you be using…?"],
        ["She ___ (save) enough money by the summer.", 1],
      ], why: "Moment futur où l'action est en cours → will be + V-ing ; by + moment futur → will have + participe passé." },
      { t: "fix", s: "I will finish the report until Friday.", a: ["I will have finished the report by Friday.", "I'll have finished the report by Friday.", "I will finish the report by Friday.", "I'll finish the report by Friday."], why: "« d'ici vendredi » = **by** Friday (until = jusqu'à, pour une action continue)." },
      { t: "find", text: "The new bridge was to have opened last year, but engineers found that the steel would not survive the winter storms, so the work will now be completed in 2027.", q: "Touche le participe passé de l'action prévue mais NON réalisée (structure « was to have… »).", w: "opened", why: "« was to have opened » = devait ouvrir (mais ne l'a pas fait) : structure soutenue du futur dans le passé non réalisé." },
    ],
  },
  {
    id: "g2-too-enough", cat: "gram", lvl: "B1", sk: "G", title: "Too, enough, so, such", sub: "trop, assez, si, tellement : la place des mots",
    body: `
## too + adjectif / adverbe : trop (c'est un problème)
> This coffee is **too hot** (to drink). (trop chaud pour être bu)
> You're driving **too fast**.
too much + indénombrable, too many + dénombrable :
> There's **too much** noise. / There are **too many** people.
! « trop de » devant un nom n'est jamais too seul : **too much** sugar, **too many** cars (pas « too sugar »).
! too ≠ very : The film was **very** long (simple constat) / **too** long (on s'est ennuyé, c'est un problème).
## enough : assez
enough se place APRÈS l'adjectif ou l'adverbe, mais AVANT le nom.
> He isn't **old enough** to vote. (pas « enough old »)
> Have we got **enough chairs**?
> She didn't run **fast enough**.
## too / enough + for + personne + to + verbe
> The box is **too heavy for me to carry**. (sans « it » à la fin)
> The text is **easy enough for children to understand**.
## so / such : si, tellement
so + adjectif / adverbe ; such + (a / an) + (adjectif) + nom.
> It was **so cold**! / She speaks **so quickly**.
> It was **such a cold day**! / They're **such nice people**.
> We had **such fun**. / There was **such a lot of** traffic.
so much / so many + nom : **so many** emails, **so much** work.
## so / such … that : conséquence
> It was **so** hot **that** we stayed inside.
> It was **such** a hot day **that** we stayed inside.
|Mot|Place|Exemple|
|too|+ adjectif / adverbe|too expensive|
|too much / many|+ nom|too much money, too many cars|
|enough|adjectif + enough|big enough|
|enough|enough + nom|enough time|
|so|+ adjectif / adverbe|so tired|
|such|such + a / an + adjectif + nom|such a nice day|
! Pas d'article après such devant un indénombrable ou un pluriel : such **good weather**, such **beautiful flowers** (pas « such a good weather »).
! « un homme si gentil » = **such a** kind man (pas « a so kind man »).
! Pour renforcer too, on emploie **far / much / way** (familier) : far too expensive (pas « very too »).
`,
    ex: [
      { t: "mcq", q: "I can't reach the top shelf. I'm not ___.", o: ["tall enough", "enough tall", "too tall", "so tall"], a: 0, why: "**enough** se place après l'adjectif : tall enough.", ow: ["", "« enough tall » : enough se met après un adjectif, avant un nom.", "« too tall » : « je ne suis pas trop grand » n'explique pas qu'on ne puisse pas atteindre l'étagère.", "« so tall » : « pas si grand » demande une comparaison, et n'exprime pas l'insuffisance."] },
      { t: "mcq", q: "It was ___ that we decided to stay at home.", o: ["such a rainy day", "so rainy day", "such rainy day", "a so rainy day"], a: 0, why: "Devant un nom dénombrable singulier avec adjectif → **such a** + adjectif + nom.", ow: ["", "« so rainy day » : so ne précède pas un groupe nominal ; il faut such a.", "« such rainy day » : il manque l'article a devant un dénombrable singulier.", "« a so rainy day » : calque du français « un si… » ; on dit such a."] },
      { t: "mcq", q: "There were ___ people at the concert that we couldn't see the stage.", o: ["so many", "such", "so much", "too much"], a: 0, why: "Dénombrable pluriel + conséquence (that…) → **so many**.", ow: ["", "« such » : such people serait possible avec un adjectif (such tall people), mais pour la quantité on dit so many.", "« so much » : réservé aux indénombrables.", "« too much » : réservé aux indénombrables, et too ne se combine pas avec that."] },
      { t: "mcq", q: "This suitcase is too heavy for me to ___.", o: ["carry", "carry it", "carrying", "be carried"], a: 0, why: "Après too… for me to + verbe, on ne répète pas l'objet (it).", ow: ["", "« carry it » : le sujet (this suitcase) est déjà l'objet du verbe ; on ne le reprend pas par it.", "« carrying » : après to, il faut la base verbale.", "« be carried » : le passif ne convient pas avec for me (c'est moi qui porte)."] },
      { t: "gap", q: "I'm not going to buy it: it's ___ expensive for my budget.", a: ["too", "far too", "much too", "way too"], why: "Excès qui pose problème → **too** + adjectif." },
      { t: "gap", q: "We had ___ a good time at your party!", a: ["such"], why: "Devant a + adjectif + nom → **such**." },
      { t: "spot", s: "We had such a good weather during our holiday in Greece.", bad: [3], fix: "We had such good weather during our holiday in Greece.", why: "**weather** est indénombrable : pas d'article a après such." },
      { t: "trans", fr: "Il n'y a pas assez de chaises pour tout le monde.", a: ["There aren't enough chairs for everyone", "There are not enough chairs for everyone", "There aren't enough chairs for everybody", "There are not enough chairs for everybody", "There aren't enough seats for everyone", "There aren't enough seats for everybody", "There are not enough seats for everyone"], keys: ["enough"], why: "**enough** se place avant le nom : enough chairs." },
      { t: "cloze", q: "Complète le message.", text: "Hi Jess,\nThe flat is lovely, but the kitchen is {1} small for the four of us. There isn't {2} space to cook together. And the neighbours are {3} noisy that I can't sleep! Still, it's {4} a great location that I don't want to move.\nLove, Kim", gaps: [
        { o: ["too", "enough", "such", "very much"], a: 0, why: "Excès qui pose problème → too small." },
        { a: ["enough"], why: "enough + nom : enough space." },
        { o: ["so", "such", "too", "enough"], a: 0, why: "so + adjectif + that (conséquence)." },
        { o: ["such", "so", "too", "enough"], a: 0, why: "such + a + adjectif + nom + that." },
      ] },
      { t: "sort", q: "so ou such ?", cats: ["so", "such"], items: [
        ["It was ___ a long journey.", 1],
        ["The film was ___ boring.", 0],
        ["They're ___ kind people.", 1],
        ["She drives ___ carefully.", 0],
        ["We had ___ awful weather.", 1],
        ["I've got ___ many things to do.", 0],
        ["It's ___ a pity you can't come.", 1],
        ["Don't speak ___ loudly!", 0],
      ], why: "so + adjectif / adverbe (ou much / many) ; such + (a) + (adjectif) + nom." },
      { t: "fix", s: "This coffee is too much hot.", a: ["This coffee is too hot.", "This coffee is far too hot.", "This coffee is much too hot.", "This coffee is way too hot."], why: "too much s'emploie devant un nom ; devant un adjectif, **too** seul (ou far / much too)." },
      { t: "fix", s: "She is enough old to make her own decisions.", a: ["She is old enough to make her own decisions.", "She's old enough to make her own decisions."], why: "**enough** se place après l'adjectif : old enough." },
    ],
  },
  {
    id: "g2-determiners", cat: "gram", lvl: "B2", sk: "G", title: "All, both, either, neither, each, every", sub: "tous, les deux, l'un ou l'autre, aucun des deux, chacun",
    body: `
## both, either, neither : deux éléments
> **Both** hotels are good. / **Both of** them are good. (les deux)
> You can take **either** road. (l'une ou l'autre, peu importe)
> **Neither** answer is correct. (aucune des deux)
either / neither + nom singulier ; both + nom pluriel ; + of + the / my / these… + pluriel.
> **Neither of** my parents speaks English. (singulier soigné ; « speak » courant à l'oral)
## both… and, either… or, neither… nor
> **Both** Anna **and** Tom came. / You can pay **either** by card **or** in cash.
> **Neither** the manager **nor** his assistant knew. (pas de négation en plus)
! Pas de double négation : « I don't like neither » est faux → I **don't** like **either** (of them) / I like **neither**.
## Moi non plus : neither / nor / either
> I don't eat meat. — **Neither do I.** / **Nor do I.** / **I don't either.** / **Me neither.** (oral)
## each ou every ?
every : tous sans exception, vus comme un ensemble (3 éléments ou plus). each : chacun, pris individuellement (2 ou plus).
> **Every** student passed. / **Each** student received a certificate.
> She has a ring on **each** hand. (2 mains → pas every)
> **Each of** the rooms has a balcony. (« every of » est impossible → every one of)
> We meet **every** Monday / **every** two weeks. (fréquence → every)
Les deux sont suivis d'un nom et d'un verbe au singulier : **Every** room **has** a TV.
## all
> **All** (the) students / **All of** the students / The students **all** passed.
> **all day** (toute la journée) ≠ **every day** (tous les jours)
> **all of us / all of them** (pronom → of obligatoire)
! « Tout le monde » = **everyone / everybody** + verbe au singulier, pas « all the world ».
! « Tous les deux » = **both**, jamais « all the two ».
|Mot|Nombre|Exemple|
|both|2, pluriel|both sisters / both of them|
|either|1 parmi 2, singulier|either day / either of us|
|neither|aucun des 2, singulier|neither option / neither of them|
|each|chacun, singulier|each player / each of the players|
|every|tous (3 et plus), singulier|every player (pas every of)|
|all|tous, pluriel ou indénombrable|all players / all the time|
## Place de both / all / each avec le verbe
Après be et les auxiliaires, avant les autres verbes : They **are both** tired. / We **have all** seen it. / They **both** work here.
`,
    ex: [
      { t: "mcq", q: "I've got two brothers. ___ of them live in Canada.", o: ["Both", "All", "Each", "Every"], a: 0, why: "Deux éléments + verbe pluriel → **Both** of them.", ow: ["", "« All » : s'emploie pour trois éléments ou plus, pas pour deux.", "« Each » : each of them demande un verbe au singulier (lives).", "« Every » : every of est impossible (every one of)."] },
      { t: "mcq", q: "There are shops on ___ side of the street.", o: ["either", "every", "all", "both"], a: 0, why: "Une rue a deux côtés : **either side** = des deux côtés (chacun des deux).", ow: ["", "« every » : réservé à trois éléments ou plus ; une rue n'a que deux côtés.", "« all » : demande un pluriel (all sides) et plus de deux éléments.", "« both » : demande un pluriel : both sides."] },
      { t: "mcq", q: "A: I don't like horror films. B: ___.", o: ["Neither do I", "So do I", "Neither I do", "Me too"], a: 0, why: "« Moi non plus » après une négative → **Neither do I** (inversion).", ow: ["", "« So do I » : sert à approuver une phrase affirmative (moi aussi).", "« Neither I do » : il faut l'inversion auxiliaire + sujet.", "« Me too » : répond à une affirmative ; après une négative, on dit Me neither."] },
      { t: "mcq", q: "We interviewed two candidates, but ___ of them had the right experience.", o: ["neither", "none", "either", "both"], a: 0, why: "Deux éléments, sens négatif → **neither** of them.", ow: ["", "« none » : s'emploie pour trois éléments ou plus.", "« either » : s'emploie dans une phrase négative (didn't have) ou interrogative, pas avec un verbe affirmatif.", "« both » : contredit « but » : les deux avaient l'expérience."] },
      { t: "gap", q: "The museum is open ___ day except Monday.", a: ["every"], why: "Fréquence, tous les jours sans exception → **every** day." },
      { t: "gap", q: "You can come on Saturday or Sunday — ___ day is fine for me.", a: ["either"], why: "L'un ou l'autre de deux éléments, peu importe → **either** day." },
      { t: "spot", s: "Every of the employees received a bonus this year.", bad: [0], fix: "Each of the employees received a bonus this year.", why: "« every of » est impossible : **each of** (ou every one of)." },
      { t: "trans", fr: "Aucun de mes deux frères ne parle allemand.", a: ["Neither of my brothers speaks German", "Neither of my brothers speak German", "Neither of my two brothers speaks German", "Neither of my two brothers speak German", "Neither brother speaks German", "Neither of my brothers can speak German"], keys: ["neither", "german"], why: "« Aucun des deux » = **neither of** + pluriel, sans autre négation." },
      { t: "cloze", q: "Complète la présentation de l'hôtel.", text: "Our hotel has 50 rooms. {1} room has a sea view, and {2} of them have a private balcony. Guests can choose {3} breakfast in their room or a buffet in the restaurant. {4} options are included in the price.", gaps: [
        { o: ["Every", "All", "Both", "Either"], a: 0, why: "Un ensemble de 50 chambres, nom singulier → Every room has." },
        { o: ["all", "every", "each", "both"], a: 0, why: "Pronom pluriel avec verbe pluriel (have) → all of them." },
        { o: ["either", "neither", "both", "each"], a: 0, why: "either… or : l'un ou l'autre." },
        { o: ["Both", "Either", "Each", "Every"], a: 0, why: "Deux options, nom pluriel → Both options are." },
      ] },
      { t: "sort", q: "every ou each ?", cats: ["every", "each"], items: [
        ["on ___ hand (deux mains)", 1, "Deux éléments → each."],
        ["___ Monday", 0, "Fréquence → every."],
        ["___ of the players", 1, "every of est impossible."],
        ["___ three months", 0],
        ["___ single day", 0],
        ["on ___ side of the road", 1],
        ["almost ___ house in the village", 0, "almost / nearly + every."],
        ["The two teams ___ scored a goal.", 1, "Après le sujet : they each scored."],
      ], why: "every : ensemble de 3 et plus, fréquence, almost every ; each : 2 éléments, chacun individuellement, each of, après le sujet." },
      { t: "fix", s: "I don't like neither of these options.", a: ["I don't like either of these options.", "I like neither of these options."], why: "Pas de double négation : **don't… either** ou **neither** seul." },
      { t: "fix", s: "All the two candidates were excellent.", a: ["Both candidates were excellent.", "Both the candidates were excellent.", "Both of the candidates were excellent.", "The two candidates were both excellent."], why: "« Tous les deux » = **both**, jamais « all the two »." },
    ],
  },
];
