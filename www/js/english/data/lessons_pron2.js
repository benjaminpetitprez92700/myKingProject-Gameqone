// Prononciation, orthographe et vocabulaire, deuxième série.
export const MORE2 = [
  // ───────────────────────────── PRONONCIATION ─────────────────────────────
  {
    id: 'm2-connected', cat: 'pron', lvl: 'B2', sk: 'L', title: 'Liaisons et connected speech', sub: 'Pourquoi « turn it off » sonne comme un seul mot',
    body: `
À l'oral, les anglophones ne séparent pas les mots : ils les **enchaînent**, en **avalent** certains sons et en **transforment** d'autres. Ce n'est pas du « mauvais anglais » : c'est la prononciation normale, y compris chez les présentateurs de la BBC. Si tu ne connais pas ces phénomènes, tu comprends les mots isolés mais pas les phrases.
## 1. Linking consonne + voyelle
La consonne finale « glisse » sur la voyelle du mot suivant, comme une liaison française, mais **systématiquement**.
> turn it off → « tur-ni-toff »
> pick it up → « pi-ki-tup » · an apple → « a-napple » · find out → « fain-dout »
## 2. Voyelle + voyelle : on ajoute un petit /j/ ou /w/
Après i, ee, ay, oy → petit **y** ; après oo, o, ow → petit **w**.
> I agree → « aï-yagree » · the end → « thi-yend » · go out → « go-wout » · do it → « dou-wit »
## 3. Le r de liaison (anglais britannique)
Le r final, muet d'habitude en anglais britannique, **réapparaît** devant une voyelle.
> far away → « fa-ra-way » · where is it? → « wai-ri-zit » · law and order → « law-rand-order » (r « intrusif »)
## 4. Élision : t et d disparaissent entre deux consonnes
> next week → « nex week » · last night → « lass night » · I don't know → « I dunno »
> handbag → « hambag » · sandwich → « sanwich » · Christmas, castle, listen : t muet
## 5. Assimilation : un son change sous l'influence du suivant
> ten boys → « tem boys » (n → m devant b, p, m) · good morning → « goob morning »
> that girl → « thag girl » (t → k devant k, g)
> did you → « di-dju » · would you → « wou-dju » · don't you → « don-tchu » · meet you → « mee-tchu »
|Phénomène|Écrit|Ce qu'on entend|
|Linking C + V|pick it up|pi-ki-tup|
|/j/ ou /w/ ajouté|go out|go-wout|
|r de liaison|far away|fa-ra-way|
|Élision|next door|nex door|
|Assimilation|would you|wou-dju|
## Formes très familières
> gonna (going to), wanna (want to), gotta (got to), lemme (let me), whaddya (what do you), kinda (kind of)
! Ces formes s'entendent partout, mais on ne les **écrit** pas dans un texte formel : uniquement dans des messages très familiers ou des dialogues de fiction.
! Pour bien comprendre, écoute les **groupes de mots**, pas les mots isolés. Pour bien parler, lie toi-même : ton anglais paraîtra immédiatement plus naturel.
`,
    ex: [
      { t: 'shadow', sk: 'L', say: 'Pick it up and put it on the table.', tip: "Enchaîne consonne + voyelle : « pi-ki-tup » et « pu-ti-ton ». Le t de _put it_ est très léger, presque un d rapide. Accent sur PICK, UP, TA-ble." },
      { t: 'shadow', sk: 'L', say: 'Would you like a cup of tea?', tip: "_Would you_ → « wou-dju » (d + y fusionnent), _cup of_ → « ca-pə » : le of se réduit à /ə/. L'intonation monte à la fin (question fermée)." },
      { t: 'shadow', sk: 'L', say: "I don't know where it is, but it's not far away.", tip: "« I dunno » ; _where it is_ → « wai-ri-tiz » avec le r de liaison ; _far away_ → « fa-ra-way ». Les t de _but it's not_ sont presque avalés." },
      { t: 'sort', sk: 'L', q: 'Quel phénomène entend-on dans chaque groupe ?', cats: ['Linking C + V', '/j/ ou /w/ ajouté', 'Élision (son disparu)', 'Assimilation (son modifié)'], items: [
        ['pick it up', 0, 'Le k de _pick_ glisse sur _it_ : « pi-kit ».'],
        ['an orange', 0, 'Le n se lie à la voyelle : « a-norange ».'],
        ['go away', 1, 'Après « o », on glisse un petit w : « go-waway ».'],
        ['I agree', 1, 'Après « aï », on glisse un petit y : « aï-yagree ».'],
        ['next door', 2, 'Le t entre x et d disparaît : « nex door ».'],
        ['last chance', 2, 'Le t entre s et ch disparaît : « lass chance ».'],
        ['ten boys', 3, 'Le n devient m devant b : « tem boys ».'],
        ['would you', 3, 'd + y fusionnent en « dj » : « wou-dju ».'],
      ], why: "Linking : la consonne passe au mot suivant. /j/ /w/ : on comble le vide entre deux voyelles. Élision : t ou d entre consonnes disparaît. Assimilation : un son se transforme pour faciliter l'enchaînement." },
      { t: 'mcq', sk: 'L', q: "Dans _next week_, prononcé naturellement, quel son disparaît le plus souvent ?", o: ['Le t de next', 'Le k de week', 'Le son ks de next'], a: 0, why: "Coincé entre deux consonnes (x et w), le **t** tombe : « nex week ». C'est l'élision la plus fréquente de l'anglais.", ow: ['', "Le k final de _week_ reste audible, surtout en fin de groupe.", "Le son ks (le x) reste : c'est seulement le t qui disparaît."] },
      { t: 'mcq', sk: 'L', q: "Comment se prononce le plus naturellement _don't you_ dans _Why don't you come?_", o: ['« don-tchu »', '« don-t you » en séparant bien t et y', '« don-zou »'], a: 0, why: "t + y fusionnent en **tch** (assimilation) : « don-tchu ». De même _meet you_ → « mee-tchu », _last year_ → « lass-tchear ».", ow: ['', "Séparer t et y est possible en parlant très lentement, mais ce n'est pas la prononciation naturelle.", "Le son z n'apparaît pas : t + y donne tch, et d + y donne dj."] },
      { t: 'match', sk: 'V', q: 'Associe la forme orale familière et la forme écrite.', pairs: [['gonna', 'going to'], ['wanna', 'want to'], ['gotta', 'got to'], ['lemme', 'let me'], ['dunno', "don't know"], ['kinda', 'kind of']] },
      { t: 'cloze', sk: 'L', q: 'Rétablis la forme écrite standard de ce que tu entends.', text: '« Whaddya wanna do tonight? » = What do you {1} to do tonight?\n« I dunno. » = I {2} know.\n« Lemme check my diary. » = {3} me check my diary.\n« Sorry, I gotta go. » = Sorry, I have {4} to go.', gaps: [
        { a: ['want'], why: 'wanna = want to.' },
        { a: ["don't", 'do not'], why: "dunno = don't know." },
        { a: ['Let', 'let'], why: 'lemme = let me.' },
        { a: ['got'], why: 'gotta = got to : I have got to go = je dois y aller.' },
      ] },
      { t: 'dict', sk: 'L', say: 'What do you want to do this evening?', gaps: [1, 2, 3, 4], why: "À l'oral rapide, _what do you want to_ devient « whaddya wanna » : quatre mots fondus en deux. Il faut les rétablir à l'écrit : do you want to." },
      { t: 'dict', sk: 'L', say: 'Turn it off and put it away.', gaps: [1, 2, 4, 5], why: "« tur-ni-toff » et « pu-ti-taway » : les consonnes finales se lient aux voyelles suivantes, et _it_ devient presque inaudible. Les mots manquants : it, off, put, it." },
      { t: 'listen', sk: 'L', say: 'Did you get it in the end?', q: 'Que demande la personne ?', o: ["Si l'autre a fini par l'obtenir", "Si l'autre a reçu un coup", "Si l'autre va l'obtenir bientôt"], a: 0, why: "_Did you_ → « di-dju », _get it in_ → « ge-ti-tin ». _In the end_ = finalement. La question porte sur le passé : as-tu fini par l'avoir ?", ow: ['', "On peut confondre _get it_ (« ge-tit ») et _get hit_, mais le h est absent et _in the end_ n'aurait aucun sens.", "_Did_ indique le passé, pas le futur."] },
      { t: 'listen', sk: 'L', say: "Where are you off to? I'm going out for a bit.", q: 'Que fait la deuxième personne ?', o: ['Elle sort un moment', 'Elle part en vacances', 'Elle éteint quelque chose'], a: 0, why: "_Where are you off to?_ = Où vas-tu ? ; _going out for a bit_ (« go-wing-ou-tfo-ra-bit ») = sortir un moment.", ow: ['', "_For a bit_ = pour un petit moment, pas pour des vacances.", "_Off_ ici ne veut pas dire éteindre : _be off to_ = partir pour, aller à."] },
    ],
  },
  {
    id: 'm2-weak-forms', cat: 'pron', lvl: 'B2', sk: 'L', title: 'Les formes faibles', sub: 'can /kən/, to /tə/, of /əv/ : le secret du rythme anglais',
    body: `
Les petits mots grammaticaux (articles, prépositions, auxiliaires, pronoms, conjonctions) ont deux prononciations : une **forme forte**, rare, et une **forme faible**, normale, presque toujours avec la voyelle neutre **/ə/** (le schwa, un « euh » très bref). Le schwa est le son le plus fréquent de l'anglais.
|Mot|Forme forte|Forme faible|Exemple|
|can|/kæn/|/kən/|I **can** swim → « aï kən swim »|
|to|/tuː/|/tə/|I want **to** go → « wan-tə go »|
|of|/ɒv/|/əv/, /ə/|a cup **of** tea → « a ca-pə tea »|
|and|/ænd/|/ən/, /n/|fish **and** chips → « fish-n-chips »|
|for|/fɔː/|/fə/|a present **for** you → « fə you »|
|at|/æt/|/ət/|**at** home → « ət home »|
|from|/frɒm/|/frəm/|I'm **from** Lyon → « frəm »|
|was / were|/wɒz/ /wɜː/|/wəz/ /wə/|It **was** late → « it wəz late »|
|have|/hæv/|/əv/|I should **have** known → « shoulda »|
|some|/sʌm/|/səm/|**some** milk → « səm milk »|
|than / but|/ðæn/ /bʌt/|/ðən/ /bət/|bigger **than** me|
## Quand garder la forme forte ?
> **En fin de phrase** : What are you looking **at**? · Where are you **from**? · I don't want **to**.
> **Dans une réponse courte** : Yes, I **can**. · Yes, it **was**.
> **Pour insister ou contraster** : I said **to** him, not **for** him.
## can ou can't ? Le piège n°1
_can_ affirmatif est faible et non accentué : « I kən come ». _can't_ est toujours **fort**, accentué, avec une voyelle pleine (/kɑːnt/ en britannique, /kænt/ en américain) et le t souvent avalé.
> I **can** come → « aï kən COME » · I **can't** come → « aï KAANT come »
! Le vrai indice n'est pas le t (souvent inaudible), mais la **voyelle** et l'**accent** : faible = can, fort = can't.
## the et a
> **the** = /ðə/ devant consonne, /ði/ devant voyelle : the book, the apple
> **a** = /ə/ : a book (jamais « é book » sauf insistance)
! Erreur typique des francophones : prononcer tous les mots avec la même force. « I CAN GO TO THE BANK » sonne haché et peut même être compris comme une insistance (« si, je PEUX ! »).
`,
    ex: [
      { t: 'listen', sk: 'L', say: "I can come on Monday, but I can't come on Friday.", q: 'Quand la personne peut-elle venir ?', o: ['Lundi seulement', 'Vendredi seulement', 'Lundi et vendredi'], a: 0, why: "Le premier _can_ est faible (/kən/) : elle **peut** lundi. Le second, _can't_, est fort et accentué : elle ne peut **pas** vendredi.", ow: ['', "C'est l'inverse : le _can't_ fort et accentué porte sur vendredi.", "_But_ annonce une opposition : un des deux jours ne convient pas."] },
      { t: 'mcq', sk: 'L', q: "Dans _What are you looking at?_, comment se prononce _at_ ?", o: ['Forme forte /æt/', 'Forme faible /ət/', 'Il est muet'], a: 0, why: "Une préposition en **fin de phrase** garde sa forme forte : « looking AT » avec un vrai /æ/.", ow: ['', "La forme faible s'emploie quand un mot suit la préposition (_at home_), pas en fin de phrase.", "Le mot n'est jamais muet, surtout en position finale."] },
      { t: 'mcq', sk: 'L', q: "Quelle réponse se prononce avec un _can_ **fort** /kæn/ ?", o: ['Yes, I can.', 'I can swim.', 'Can you help me?'], a: 0, why: "Dans une **réponse courte**, le modal est le dernier mot et porte l'information : forme forte.", ow: ['', "Dans _I can swim_, l'information est _swim_ : can est faible (/kən/).", "En début de question, _can_ est normalement faible : « kən you help me »."] },
      { t: 'sort', sk: 'L', q: 'Le mot en gras est-il prononcé avec sa forme faible ou forte ?', cats: ['Forme faible', 'Forme forte'], items: [
        ['I **can** drive.', 0, "Suivi du verbe principal : faible /kən/."],
        ['Yes, I **can**.', 1, 'Réponse courte : forte.'],
        ["I'm **from** Spain.", 0, 'Suivi de son complément : /frəm/.'],
        ['Where are you **from**?', 1, 'Fin de phrase : forte.'],
        ['a cup **of** coffee', 0, 'Au milieu du groupe : /əv/ ou /ə/.'],
        ["What's it made **of**?", 1, 'Fin de phrase : forte /ɒv/.'],
        ['I need **to** leave.', 0, 'Devant un verbe : /tə/.'],
        ["I don't want **to**.", 1, 'Fin de phrase : forte /tuː/.'],
        ['It **was** raining.', 0, 'Auxiliaire au milieu : /wəz/.'],
        ['Yes, it **was**.', 1, 'Réponse courte : forte /wɒz/.'],
      ], why: "Règle générale : forme faible au milieu d'une phrase ; forme forte en fin de phrase, dans les réponses courtes et quand on insiste." },
      { t: 'cloze', sk: 'L', q: 'Choisis la prononciation naturelle.', text: "In « fish and chips », « and » sounds like {1}.\nIn « I can swim », « can » sounds like {2}.\nIn « I can't swim », « can't » has {3}.\nIn « the apple », « the » sounds like {4}.", gaps: [
        { o: ['/n/', '/ænd/', '/and/'], a: 0, why: "_and_ entre deux noms se réduit à un simple /n/ : « fish-n-chips »." },
        { o: ['/kən/', '/kæn/', '/kɑːn/'], a: 0, why: "_can_ affirmatif suivi d'un verbe est faible : /kən/." },
        { o: ['a full, stressed vowel', 'a weak schwa', 'no vowel at all'], a: 0, why: "_can't_ est toujours accentué avec une voyelle pleine : c'est ce qui le distingue de _can_." },
        { o: ['/ði/', '/ðə/', '/de/'], a: 0, why: "Devant une voyelle, _the_ se prononce /ði/ : « thi-yapple »." },
      ] },
      { t: 'gap', sk: 'G', q: "On entend « I shoulda told you ». À l'écrit : I should ___ told you.", a: ['have'], why: "« shoulda » = _should have_ : le _have_ réduit à /əv/, puis /ə/. Écrire « should of » est une faute très courante chez les natifs eux-mêmes." },
      { t: 'dict', sk: 'L', say: 'I need to go to the bank for some money.', gaps: [2, 4, 5, 7, 8], why: "Tous les petits mots sont faibles : « nee-tə go-tə-thə bank fə səm money ». Seuls _need_, _go_, _bank_, _money_ sont accentués." },
      { t: 'dict', sk: 'L', say: 'A lot of people were waiting at the station.', gaps: [0, 2, 4, 6, 7], why: "« ə lo-tə people wə waiting ə-thə station » : a, of, were, at, the sont réduits au schwa /ə/." },
      { t: 'shadow', sk: 'L', say: 'I was going to call you, but I had to go to the doctor.', tip: "Réduis tous les petits mots : « aï wəz gonna CALL you bət aï HAD tə GO tə thə DOC-tor ». Seuls les mots porteurs de sens sont forts." },
      { t: 'shadow', sk: 'L', say: 'What are you looking for?', tip: "_are_ est réduit à /ə/ (« whaddə you »), mais _for_ en fin de phrase garde sa forme forte /fɔː/. L'intonation descend : c'est une question ouverte." },
      { t: 'shadow', sk: 'L', say: "There's a lot of work to do, and not much time.", tip: "« there-zə lo-tə WORK tə DO ən not much TIME ». Le rythme est régulier sur les mots forts : lot, work, do, much, time." },
      { t: 'mcq', sk: 'L', q: "Pourquoi un francophone qui dit « I CAN GO » en accentuant _can_ peut-il surprendre ?", o: ["Ça sonne comme une insistance (« si, je PEUX y aller ! »)", "Ça sonne comme une négation", "Ça n'a aucun effet particulier"], a: 0, why: "Un mot grammatical accentué signale une insistance ou un contraste. Dans une phrase neutre, _can_ doit rester faible.", ow: ['', "La négation se reconnaît à _can't_, pas à l'accent sur _can_.", "L'accent a toujours un sens en anglais : accentuer un mot faible attire l'attention dessus."] },
    ],
  },
  {
    id: 'm2-rhythm', cat: 'pron', lvl: 'C1', sk: 'L', title: 'Accent de phrase et rythme', sub: 'Les mots-clés en relief, le reste compressé',
    body: `
## Deux langues, deux rythmes
Le français donne à chaque syllabe à peu près la même durée, avec un léger accent en fin de groupe. L'anglais est une langue **accentuelle** (stress-timed) : les syllabes accentuées reviennent à intervalles réguliers, et toutes les autres se **compressent** entre elles.
> **CATS** **CHASE** **MICE**.
> The **CATS** have **CHASED** the **MICE**.
> The **CATS** have been **CHAS**ing the **MICE**.
Ces trois phrases prennent presque **le même temps** : trois battements, quel que soit le nombre de syllabes.
## Quels mots accentuer ?
|Accentués (mots de contenu)|Non accentués (mots grammaticaux)|
|noms : car, idea, London|articles : a, an, the|
|verbes principaux : buy, think|auxiliaires : be, have, do, will, can|
|adjectifs, adverbes : red, quickly|prépositions : to, of, at, from|
|négations : not, never, can't|pronoms : I, you, him, them|
|mots interrogatifs : where, why|conjonctions : and, but, or|
## L'accent principal : l'information nouvelle
Dans chaque groupe, une syllabe ressort plus que les autres : par défaut, le **dernier mot de contenu**.
> I've bought a new **CAR**.
Mais si une information est déjà connue, l'accent se déplace sur ce qui est nouveau :
> A: Did you buy a red car? B: No, I bought a **BLUE** car.
## L'accent de contraste change le sens
|Phrase|Sous-entendu|
|**I** didn't say she stole the money.|Quelqu'un d'autre l'a dit.|
|I didn't **SAY** she stole the money.|Je l'ai sous-entendu.|
|I didn't say **SHE** stole the money.|C'est quelqu'un d'autre qui l'a volé.|
|I didn't say she **STOLE** the money.|Elle l'a peut-être emprunté.|
|I didn't say she stole the **MONEY**.|Elle a volé autre chose.|
## Noms composés : l'accent sur le premier élément
> a **GREEN**house (une serre) ≠ a green **HOUSE** (une maison verte)
> a **DARK**room (labo photo) ≠ a dark **ROOM** (une pièce sombre)
> a **BUS** stop, a **TOOTH**brush, a **SWIM**ming pool
! Erreur fréquente des francophones : donner à tous les mots la même force et mettre l'accent en fin de phrase par habitude. Résultat : un anglais « haché », fatigant à écouter, où l'information importante ne ressort pas.
! Astuce : tape le rythme sur la table en ne frappant que les mots de contenu, puis dis la phrase en suivant ce battement.
`,
    ex: [
      { t: 'mcq', sk: 'L', q: "_I didn't say **SHE** stole the money._ Que sous-entend-on ?", o: ["Quelqu'un d'autre a volé l'argent", "Elle a emprunté l'argent, elle ne l'a pas volé", "Je ne l'ai pas dit, je l'ai écrit"], a: 0, why: "L'accent de contraste sur _she_ oppose cette personne à une autre : ce n'est pas elle, c'est quelqu'un d'autre.", ow: ['', "Pour ce sens, il faudrait accentuer _STOLE_.", "Pour ce sens, il faudrait accentuer _SAY_."] },
      { t: 'mcq', sk: 'L', q: "_I didn't say she stole the **MONEY**._ Que sous-entend-on ?", o: ["Elle a volé autre chose", "Quelqu'un d'autre l'a dit", "Elle n'a rien volé du tout"], a: 0, why: "L'accent sur _money_ met en contraste l'objet volé : ce n'est pas l'argent, c'est autre chose.", ow: ['', "Pour ce sens, on accentuerait _I_.", "La phrase ne nie pas le vol, seulement l'objet."] },
      { t: 'mcq', sk: 'L', q: "Dans une phrase neutre, quel mot porte l'accent principal ? _I'm going to London on Friday._", o: ['Friday', 'going', 'on', "I'm"], a: 0, why: "Par défaut, l'accent principal tombe sur le **dernier mot de contenu** du groupe : _FRIday_. _London_ et _going_ sont aussi accentués, mais moins fortement.", ow: ['', "_going_ est accentué, mais ce n'est pas l'accent principal : il est plus tôt dans la phrase.", "_on_ est une préposition : forme faible, jamais accentuée ici.", "Accentuer le pronom sonnerait comme un contraste (« moi, je vais à Londres »)."] },
      { t: 'sort', sk: 'L', q: 'Ces mots sont-ils normalement accentués dans la phrase ?', cats: ['Accentué (contenu)', 'Non accentué (grammatical)'], items: [
        ['tomorrow', 0, 'Adverbe de temps : contenu.'],
        ['quickly', 0, 'Adverbe : contenu.'],
        ['never', 0, 'Les négations sont toujours accentuées.'],
        ['where', 0, 'Les mots interrogatifs sont accentués.'],
        ['beautiful', 0, 'Adjectif : contenu.'],
        ['the', 1, 'Article : /ðə/, faible.'],
        ['would', 1, 'Auxiliaire : faible, souvent réduit à « ’d ».'],
        ['them', 1, 'Pronom complément : faible, /ðəm/ ou /əm/.'],
        ['from', 1, 'Préposition : /frəm/.'],
        ['and', 1, 'Conjonction : /ən/ ou /n/.'],
      ], why: "On accentue les mots qui portent le sens (noms, verbes, adjectifs, adverbes, négations, interrogatifs) ; on réduit les mots grammaticaux." },
      { t: 'find', sk: 'L', text: 'A: Did you buy a red car? B: No, I bought a blue car.', q: 'Touche le mot que B prononce avec le plus de force.', w: 'blue', why: "_car_ est déjà connu (information ancienne) ; ce qui est nouveau et contrasté, c'est la couleur : a **BLUE** car." },
      { t: 'find', sk: 'L', text: "A: Is this your coat? B: No, it's my sister's coat.", q: 'Touche le mot que B accentue le plus fortement.', w: "sister's", why: "_coat_ est déjà mentionné ; l'information nouvelle est le propriétaire : it's my **SISTER'S** coat." },
      { t: 'stress', sk: 'L', say: 'greenhouse', syl: ['green', 'house'], a: 0, ctx: 'a greenhouse (une serre)', why: "Nom composé : accent sur le **premier** élément, **GREEN**house. _A green **HOUSE**_ (accent sur house) serait une maison peinte en vert." },
      { t: 'stress', sk: 'L', say: 'sunglasses', syl: ['sun', 'glass', 'es'], a: 0, why: "Nom composé : **SUN**glasses (Cambridge : /ˈsʌnˌɡlɑːsɪz/). L'accent principal est sur _sun_, _glass_ ne porte qu'un accent secondaire." },
      { t: 'stress', sk: 'L', say: 'understand', syl: ['un', 'der', 'stand'], a: 2, ctx: "I don't understand.", why: "un-der-**STAND** : accent principal sur la dernière syllabe (/ˌʌndəˈstænd/). Les francophones l'accentuent souvent sur _un_, à tort." },
      { t: 'shadow', sk: 'L', say: 'The cats have been chasing the mice.', tip: "Trois battements seulement : the **CATS** have-been **CHAS**ing the **MICE**. Compresse « have been » en « əv-bin » pour garder le rythme régulier." },
      { t: 'shadow', sk: 'L', say: "I'd like a coffee and a piece of chocolate cake.", tip: "Accentue LIKE, COF-fee, PIECE, CHOC-late, CAKE. Les mots _a_, _and_, _of_ deviennent des « ə » minuscules : « ə-pee-səv ». _Chocolate_ n'a que deux syllabes : « CHOK-lət »." },
      { t: 'listen', sk: 'L', say: "No, we're meeting at the station at ten, not at the airport.", q: 'Que corrige la personne ?', o: ['Le lieu du rendez-vous', "L'heure du rendez-vous", 'Le jour du rendez-vous'], a: 0, why: "Elle oppose _station_ et _airport_ : c'est le lieu qui est corrigé, et ces deux mots portent l'accent de contraste.", ow: ['', "L'heure (_at ten_) est confirmée, pas corrigée.", "Le jour n'est pas mentionné."] },
    ],
  },
  {
    id: 'm2-intonation', cat: 'pron', lvl: 'B2', sk: 'L', title: "L'intonation", sub: 'Questions, listes, surprise : la mélodie qui change le sens',
    body: `
L'intonation, c'est la **mélodie** de la phrase : la voix monte (↗) ou descend (↘), surtout sur la dernière syllabe accentuée. En anglais, elle exprime l'attitude du locuteur autant que la grammaire.
## Intonation descendante ↘ : c'est fini, c'est sûr
> Affirmations : I live in **Lyon** ↘.
> Questions ouvertes (wh-) : Where do you **live** ↘? · What time is it ↘?
> Ordres et consignes : Close the **door** ↘, please.
! Piège n°1 des francophones : faire monter les questions en _where / what / how_. En anglais, elles **descendent**. Si tu montes, tu as l'air hésitant, ou tu sembles demander de répéter.
## Intonation montante ↗ : c'est ouvert, ce n'est pas fini
> Questions fermées (yes / no) : Are you **ready** ↗? · Is this seat **free** ↗?
> Surprise, incrédulité : **Really** ↗? · You've **won** ↗?
> Phrase affirmative utilisée comme question : You're leaving al**ready** ↗?
## Les listes et les choix
> Énumération : I bought **apples** ↗, **bananas** ↗, **pears** ↗ and **grapes** ↘. (la descente annonce la fin)
> Choix fermé : Would you like **tea** ↗ or **coffee** ↘? (l'un ou l'autre, rien d'autre)
> Offre ouverte : Would you like tea or coffee ↗? (tout monte : « du thé, du café, autre chose ? »)
## Les question tags
|Intonation du tag|Sens|Exemple|
|descendante ↘|Je suis sûr, je veux ton accord|It's a lovely day, **isn't it** ↘?|
|montante ↗|Je ne suis pas sûr, vraie question|You've got the keys, **haven't you** ↗?|
## La descente-montée ↘↗ : la réserve
On l'emploie pour sous-entendre un « mais » : la phrase n'est pas tout à fait finie.
> The food was **good** ↘↗… (mais le service, lui…)
> I **like** him ↘↗… (mais je ne lui fais pas confiance)
## Les questions d'écho
Pour réagir à une information étonnante ou mal entendue, on répète avec un mot interrogatif **très montant**.
> A: I paid two hundred pounds for it. B: You paid **how much** ↗?
! Une intonation plate n'est pas neutre en anglais : elle sonne ennuyée, voire impolie. N'aie pas peur d'« exagérer » la mélodie : pour une oreille anglophone, elle paraîtra simplement naturelle.
`,
    ex: [
      { t: 'mcq', sk: 'L', q: "Intonation normale à la fin de _Where do you work?_", o: ['Descendante ↘', 'Montante ↗', 'Plate'], a: 0, why: "Les questions ouvertes (where, what, how, why…) **descendent**. Les faire monter est une erreur typique des francophones.", ow: ['', "Monter sur une question en _where_ fait hésitant, ou signifie « tu peux répéter ? ».", "Une intonation plate sonne ennuyée en anglais."] },
      { t: 'mcq', sk: 'L', q: "Intonation normale à la fin de _Have you finished?_", o: ['Montante ↗', 'Descendante ↘', 'Descendante puis montante ↘↗'], a: 0, why: "Question fermée (réponse oui / non) : la voix **monte**.", ow: ['', "La descente s'emploie pour les questions ouvertes, ou pour une question posée avec insistance.", "La descente-montée exprime une réserve, pas une question simple."] },
      { t: 'mcq', sk: 'L', q: "_It's a lovely day, isn't it ↘?_ (tag descendant). Le locuteur…", o: ["est sûr et attend un simple accord", "ne sait pas et pose une vraie question", "est surpris"], a: 0, why: "Tag **descendant** = je suis sûr, confirme-moi. Tag **montant** = vraie question, je ne suis pas sûr.", ow: ['', "Une vraie question demanderait un tag montant ↗.", "La surprise s'exprime par une montée forte, pas par un tag descendant."] },
      { t: 'mcq', sk: 'L', q: "Un serveur dit _Tea ↗ or coffee ↘?_ Cela signifie…", o: ["Choisissez entre ces deux boissons", "Voulez-vous quelque chose à boire, quoi que ce soit ?", "Il n'y a plus de café"], a: 0, why: "Montée sur le premier élément, descente sur le dernier : **choix fermé** entre les deux.", ow: ['', "Pour une offre ouverte, la voix monterait jusqu'au bout (_tea or coffee ↗?_).", "L'intonation ne dit rien du stock : elle indique le type de choix."] },
      { t: 'sort', sk: 'L', q: 'Intonation normale à la fin de chaque phrase ?', cats: ['Montante ↗', 'Descendante ↘'], items: [
        ['Are you hungry?', 0, 'Question fermée.'],
        ['What time is it?', 1, 'Question ouverte (wh-).'],
        ['Close the window, please.', 1, 'Consigne.'],
        ['Really? (surprise)', 0, 'La surprise monte.'],
        ["I'm from Lyon.", 1, 'Affirmation.'],
        ['Is this seat free?', 0, 'Question fermée.'],
        ['How much is it?', 1, 'Question ouverte.'],
        ["You're leaving already?", 0, 'Affirmation employée comme question, avec surprise.'],
        ["It's cold, isn't it? (j'en suis sûr)", 1, 'Tag de confirmation.'],
      ], why: "Descente : affirmations, questions ouvertes, ordres, tags de confirmation. Montée : questions fermées, surprise, phrases déclaratives employées comme questions." },
      { t: 'match', sk: 'L', q: "Associe chaque phrase à l'intonation qui convient.", pairs: [['Where do you work?', 'Descend : question ouverte'], ['Do you work here?', 'Monte : question fermée'], ['Tea, coffee or juice?', 'Monte, monte, descend : choix fermé'], ['You did what?', 'Monte fortement : surprise'], ['Well, the food was good…', 'Descend puis remonte : réserve']] },
      { t: 'listen', sk: 'L', dlg: [{ who: 'A', name: 'Tom', t: "I've just bought a car for fifty pounds." }, { who: 'B', name: 'Amy', t: 'You bought a car for how much?' }], q: 'Que montre la réaction d’Amy ?', o: ['Elle est très surprise par le prix', 'Elle veut connaître le prix, elle ne l’a pas entendu', 'Elle est indifférente'], a: 0, why: "Question d'écho (_for how much?_) avec une forte montée : surprise, incrédulité. Tom a clairement dit le prix.", ow: ['', "Tom a donné le prix ; Amy le répète sous forme de question pour exprimer son étonnement.", "Une question d'écho exprime toujours une réaction forte."] },
      { t: 'listen', sk: 'L', say: 'For the picnic, we need bread, cheese, tomatoes, crisps and some juice.', q: 'Combien de choses faut-il apporter ?', o: ['5', '4', '6'], a: 0, why: "bread ↗, cheese ↗, tomatoes ↗, crisps ↗ and some juice ↘ : la descente sur _juice_ signale la fin de la liste.", ow: ['', "Recompte : bread, cheese, tomatoes, crisps, juice.", "_Some_ n'est pas un élément : il accompagne _juice_."] },
      { t: 'cloze', sk: 'L', q: "Choisis l'intonation.", text: 'In « Where are you going? », the voice {1} at the end.\nIn « Are you coming? », it {2}.\nIn a list, the voice rises on each item and {3} on the last one.\nIn « It was nice… » meaning « but… », we use a {4}.', gaps: [
        { o: ['falls', 'rises', 'stays flat'], a: 0, why: 'Question ouverte (where) : descente.' },
        { o: ['rises', 'falls', 'stops'], a: 0, why: 'Question fermée : montée.' },
        { o: ['falls', 'rises', 'disappears'], a: 0, why: 'La descente finale annonce la fin de la liste.' },
        { o: ['fall-rise', 'flat tone', 'high rise'], a: 0, why: 'La descente-montée sous-entend une réserve (« mais… »).' },
      ] },
      { t: 'shadow', sk: 'L', say: 'Where did you park the car?', tip: "Question ouverte : la voix monte sur **PARK** puis **descend** nettement sur **CAR**. Ne remonte surtout pas à la fin." },
      { t: 'shadow', sk: 'L', say: "You've got your passport, haven't you?", tip: "Ici, tu n'es pas sûr : fais **monter** le tag _haven't you ↗_. Pour simplement demander confirmation, tu le ferais descendre." },
      { t: 'shadow', sk: 'L', say: 'We visited Rome, Florence, Venice and Milan.', tip: "Monte sur ROME ↗, FLO-rence ↗, VE-nice ↗, puis descends sur mi-LAN ↘ (accent sur la 2e syllabe) pour fermer la liste." },
    ],
  },
  {
    id: 'm2-sounds', cat: 'pron', lvl: 'B1', sk: 'L', title: 'TH, H aspiré, voyelles longues et courtes', sub: 'three / tree, heat / eat, bit / beat',
    body: `
Trois familles de sons créent la majorité des malentendus entre francophones et anglophones. Bonne nouvelle : ce sont des gestes physiques simples, qui s'entraînent.
## Le TH : deux sons, un seul geste
Le bout de la langue se place **entre les dents** (ou juste derrière les dents du haut), et l'air passe dessus.
|Son|Comment|Exemples|Ce qu'il ne faut pas dire|
|/θ/ sourd|on souffle, sans vibration|**th**ree, **th**ank, mon**th**, bir**th**day, brea**th**|« free », « sank », « tree »|
|/ð/ sonore|la gorge vibre|**th**ey, **th**ose, mo**th**er, wea**th**er, brea**th**e|« zey », « day », « muzzer »|
> three /θ/ ≠ tree /t/ ≠ free /f/ · they /ð/ ≠ day /d/ · breath (nom, /θ/) ≠ breathe (verbe, /ð/)
! Astuce : dis « s » puis avance la langue entre les dents sans t'arrêter de souffler : tu obtiens /θ/. Fais pareil avec « z » pour /ð/.
## Le H aspiré : un souffle audible
Le h se prononce comme une buée sur une vitre : **h**eat, **h**air, **h**old, **h**arm, **h**ouse.
> heat ≠ eat · hair ≠ air · hold ≠ old · harm ≠ arm · hall ≠ all
Le h est muet dans quelques mots seulement : **hour, honest, honour, heir** (et leurs dérivés : an hour, an honest man). En américain, **herb** aussi.
! Double piège : oublier le h (« I 'ave an 'ouse ») et l'ajouter là où il n'existe pas (« I'm hold » au lieu de _I'm old_), par hypercorrection.
## Voyelles courtes et longues
En anglais, la longueur d'une voyelle change le mot. Les voyelles longues (notées ː) sont aussi plus **tendues** ; les courtes sont **relâchées**, presque paresseuses.
|Courte (relâchée)|Longue (tendue)|
|bit /ɪ/|beat /iː/|
|pull /ʊ/|pool /uː/|
|pot /ɒ/|port /ɔː/|
|cut /ʌ/|cart /ɑː/|
|hill /ɪ/|heel /iː/|
! Le /ɪ/ court est entre le « i » et le « é » français. Si tu fais un « i » français bien net, tu dis _beat_ et non _bit_.
## Méthode
Entraîne-toi d'abord sur des paires de mots isolés, puis dans des phrases : _I think these three things are thin_ ; _He hit the heel of his heavy shoe_.
Enregistre-toi et compare avec le modèle : on entend beaucoup mieux ses propres erreurs en se réécoutant qu'en parlant.
! Un th mal prononcé reste souvent compréhensible grâce au contexte ; une voyelle de la mauvaise longueur, en revanche, peut produire un autre mot, parfois gênant (sheet, beach, piece…).
`,
    ex: [
      { t: 'pairs', sk: 'L', w: ['three', 'tree'], a: 0, why: "_Three_ (trois) commence par /θ/ : langue entre les dents, on souffle. _Tree_ (arbre) commence par un t ordinaire, langue derrière les dents." },
      { t: 'pairs', sk: 'L', w: ['they', 'day'], a: 0, why: "_They_ commence par /ð/ (langue entre les dents, gorge qui vibre). _Day_ commence par un d, sans souffle." },
      { t: 'pairs', sk: 'L', w: ['heat', 'eat'], a: 1, why: "_Eat_ (manger) commence directement par la voyelle. _Heat_ (chaleur) commence par un **h aspiré**, un souffle audible." },
      { t: 'pairs', sk: 'L', w: ['hair', 'air'], a: 0, why: "_Hair_ (cheveux) a un h aspiré au début ; _air_ commence directement par la voyelle « è »." },
      { t: 'pairs', sk: 'L', w: ['bit', 'beat'], a: 1, why: "_Beat_ (battre) a un i **long** et tendu /iː/ ; _bit_ (un peu, morceau) a un i **court** et relâché /ɪ/, proche de « é »." },
      { t: 'pairs', sk: 'L', w: ['pot', 'port'], a: 1, why: "_Port_ a un o **long** et arrondi /ɔː/ (le r est muet en britannique) ; _pot_ a un o **court** /ɒ/, bouche plus ouverte." },
      { t: 'sort', sk: 'L', q: 'TH sourd /θ/ (comme _think_) ou sonore /ð/ (comme _this_) ?', cats: ['/θ/ sourd', '/ð/ sonore'], items: [
        ['thank', 0], ['month', 0], ['birthday', 0], ['healthy', 0], ['breath', 0, 'Le nom _breath_ (souffle) : /θ/.'],
        ['mother', 1], ['those', 1], ['weather', 1], ['breathe', 1, 'Le verbe _breathe_ (respirer) : /ð/, avec un e final.'],
      ], why: "/ð/ dans les mots grammaticaux (the, they, those, then) et souvent entre deux voyelles (mother, weather) ; /θ/ dans la plupart des autres mots (think, month, health)." },
      { t: 'sort', sk: 'L', q: 'Voyelle courte ou longue ?', cats: ['Courte', 'Longue'], items: [
        ['hill', 0, '/ɪ/ court.'], ['heel', 1, '/iː/ long (talon).'], ['good', 0, '/ʊ/ court.'], ['food', 1, '/uː/ long.'],
        ['hot', 0, '/ɒ/ court.'], ['horse', 1, '/ɔː/ long.'], ['cut', 0, '/ʌ/ court.'], ['cart', 1, '/ɑː/ long.'],
      ], why: "Les doubles voyelles (ee, oo) et les voyelles suivies d'un r muet (or, ar) donnent souvent des sons longs. Mais attention : _good_ et _book_ ont un oo court." },
      { t: 'find', sk: 'L', text: 'We waited an hour at the hotel, then had a hot meal at the harbour.', q: 'Touche le mot dont le h est muet.', w: 'hour', why: "_Hour_ se prononce comme _our_ : h muet (d'où _an hour_). Dans _hotel_, _hot_, _had_ et _harbour_, le h est aspiré." },
      { t: 'dict', sk: 'L', say: 'Her brother thought the theatre was three hours away.', gaps: [0, 2, 4, 6, 7], why: "Her : h aspiré ; thought, theatre, three : /θ/ sourd ; hours : h muet (comme _ours_). Brother contient un /ð/ sonore." },
      { t: 'shadow', sk: 'L', say: 'Thank you for the three things you did this month.', tip: "Langue entre les dents pour chaque th : /θ/ soufflé dans THANK, THREE, THINGS, MONTH ; /ð/ vibré dans _the_ et _this_. Ne dis pas « sank you » ni « tree »." },
      { t: 'shadow', sk: 'L', say: "He's happy at home, but his house is a bit hot.", tip: "Souffle bien le h des mots accentués : HAP-py, HOME, HOUSE, HOT. Dans les petits mots non accentués (_he's_, _his_), le h est plus léger, mais ne le supprime pas. Garde le i de _bit_ court et relâché." },
    ],
  },
  {
    id: 'm2-s-endings', cat: 'pron', lvl: 'B1', sk: 'L', title: 'Terminaisons -s et lettres muettes', sub: 'cats /s/, dogs /z/, buses /ɪz/ · knife, doubt, calm',
    body: `
## La terminaison -s : trois prononciations
La même règle vaut pour le **pluriel** (cats), la **3e personne** du présent (he works) et le **génitif** (Tom's). Tout dépend du **dernier son** du mot (pas de la dernière lettre).
|Dernier son|Prononciation de -s|Exemples|
|s, z, sh, ch, j, ʒ (sifflantes)|/ɪz/ : une syllabe en plus|buses, roses, washes, watches, changes, garages, George's|
|p, t, k, f, θ (sourdes)|/s/|maps, cats, books, laughs, months, Pete's|
|tout le reste (voyelles, b, d, g, l, m, n, v, r…)|/z/|dogs, plays, calls, lives, trees, Tom's|
> She **watches** /ɪz/ TV, **reads** /z/ books /s/ and **fixes** /ɪz/ bikes /s/.
! Le /z/ est le cas le plus fréquent, et les francophones l'oublient : _dogs_ se termine par un vrai « z » vibré, _eyes_ se dit « aïz », jamais « aïss ».
## Cas particuliers
> **says** /sez/ (pas « saïz ») · **does** /dʌz/ · **houses** /ˈhaʊzɪz/ (le s de house devient z au pluriel)
> **clothes** /kləʊðz/, souvent simplement « klohz » · **months** /mʌnθs/, souvent « munts » à l'oral
## Rappel : -ed suit la même logique
/ɪd/ après t et d (ended) · /t/ après un son sourd (asked) · /d/ ailleurs (cleaned).
## Les lettres muettes
Héritées de l'ancien anglais ou de mots latins, elles ne se prononcent plus, mais s'écrivent toujours.
|Lettre muette|Contexte|Exemples|
|k|kn- en début de mot|**k**nife, **k**now, **k**nee, **k**nock, **k**nowledge|
|w|wr- et quelques mots|**w**rite, **w**rong, **w**rist, ans**w**er, s**w**ord, **w**ho|
|b|mb final, bt|clim**b**, thum**b**, com**b**, dou**b**t, de**b**t, plum**b**er|
|l|alk, alf, alm, ould|wa**l**k, ha**l**f, ca**l**m, sa**l**mon, cou**l**d, shou**l**d|
|t|stle, sten|cas**t**le, lis**t**en, whis**t**le, fas**t**en, Chris**t**mas|
|h|quelques mots|**h**our, **h**onest, **h**onour, g**h**ost, w**h**at (US parfois aspiré)|
|g|gn|si**g**n, forei**g**n, desi**g**n, **g**nome|
|p|ps-, pn-, pt|**p**sychology, **p**neumonia, recei**p**t|
|n|mn final|autum**n**, colum**n**, dam**n**|
|d / s|cas isolés|We**d**nesday, han**d**some, i**s**land, ai**s**le|
! Le g muet de _sign_ revient dans les dérivés : si**g**nature, desi**g**nate. De même, le n de _autumn_ s'entend dans autu**mn**al. Connaître le mot de la même famille aide à l'orthographe.
! _Often_ se dit le plus souvent sans t (« offen »), mais la prononciation avec t existe aussi : les deux sont correctes.
`,
    ex: [
      { t: 'sort', sk: 'L', q: 'Comment se prononce le -s final ?', cats: ['/s/', '/z/', '/ɪz/'], items: [
        ['books', 0, 'Après k (sourd).'], ['laughs', 0, 'Après le son f (sourd), même si on écrit gh.'], ['months', 0, 'Après /θ/ (sourd).'],
        ['dogs', 1, 'Après g (sonore).'], ['plays', 1, 'Après une voyelle.'], ['calls', 1, 'Après l (sonore).'],
        ['buses', 2, 'Après s : syllabe en plus.'], ['watches', 2, 'Après tch.'], ['changes', 2, 'Après dj.'], ['garages', 2, 'Après ʒ.'],
      ], why: "/ɪz/ après les sifflantes (s, z, sh, ch, j) ; /s/ après les sons sourds (p, t, k, f, θ) ; /z/ dans tous les autres cas." },
      { t: 'sort', sk: 'L', q: 'Rappel : comment se prononce -ed ?', cats: ['/t/', '/d/', '/ɪd/'], items: [
        ['asked', 0, 'Après k (sourd).'], ['fixed', 0, 'Après ks (sourd).'], ['hoped', 0, 'Après p (sourd).'],
        ['cleaned', 1, 'Après n (sonore).'], ['arrived', 1, 'Après v (sonore).'], ['enjoyed', 1, 'Après une voyelle.'],
        ['ended', 2, 'Après d : syllabe en plus.'], ['invited', 2, 'Après t : syllabe en plus.'], ['added', 2, 'Après d.'],
      ], why: "Même logique que -s : la terminaison s'adapte au dernier son du verbe. /ɪd/ seulement après t et d." },
      { t: 'sort', sk: 'R', q: 'Quelle lettre est muette dans chaque mot ?', cats: ['k', 'b', 'l', 'w'], items: [
        ['knee', 0], ['knowledge', 0], ['doubt', 1], ['thumb', 1], ['calm', 2], ['salmon', 2, 'Saumon : « sammon ».'], ['wrist', 3], ['answer', 3, '« aan-ser ».'],
      ], why: "kn- → k muet ; mb et bt → b muet ; alm, alk, ould → l muet ; wr- et answer, sword → w muet." },
      { t: 'mcq', sk: 'L', q: 'Comment se prononce _says_ (he says) ?', o: ['/sez/, comme « sèz »', '/seɪz/, comme « saïz »', '/seɪs/'], a: 0, why: "_Says_ et _said_ ont une voyelle courte /e/ : « sèz », « sèd ». C'est une exception à retenir.", ow: ['', "C'est l'erreur la plus courante : on applique la prononciation de _say_ /seɪ/, mais la voyelle change.", "La voyelle change ET le s final se prononce /z/ (après une voyelle)."] },
      { t: 'mcq', sk: 'L', q: 'Comment se prononce le pluriel _houses_ ?', o: ['/ˈhaʊzɪz/ « haou-ziz »', '/ˈhaʊsɪz/ « haou-siz »', '/haʊs/ comme le singulier'], a: 0, why: "Au pluriel, le s de _house_ se sonorise en /z/, puis on ajoute /ɪz/ : « HAOU-ziz ».", ow: ['', "Logique, mais faux : le s du radical devient z au pluriel.", "Après une sifflante, le pluriel ajoute toujours une syllabe /ɪz/."] },
      { t: 'mcq', sk: 'R', q: 'Dans quel mot le t est-il muet ?', o: ['castle', 'hostel', 'captain', 'hotel'], a: 0, why: "Dans la terminaison _-stle_, le t est muet : « CAA-sl ». Idem pour whistle, wrestle, listen, fasten.", ow: ['', "_Hostel_ (auberge) : le t se prononce, « HOS-tl ».", "_Captain_ : le t se prononce, « CAP-tin ».", "_Hotel_ : le t se prononce, et l'accent est sur la 2e syllabe."] },
      { t: 'find', sk: 'R', text: 'I doubt the electrician will come before Wednesday.', q: 'Touche le mot dans lequel un d est muet.', w: 'Wednesday', why: "_Wednesday_ se prononce « WENZ-dei » : le premier d est muet, et le e du milieu aussi. Dans _doubt_, c'est le b qui est muet." },
      { t: 'listen', sk: 'L', say: 'She watches the news, fixes old bikes and teaches maths.', q: 'Combien de mots se terminent par une syllabe /ɪz/ ?', o: ['3', '2', '4'], a: 0, why: "watches, fixes, teaches : après tch et ks, -es ajoute /ɪz/. _News_ finit par /z/ sans syllabe ajoutée, _bikes_ et _maths_ par /s/.", ow: ['', "Tu en as oublié un : watches, fixes et teaches.", "_News_, _bikes_ et _maths_ n'ajoutent pas de syllabe."] },
      { t: 'pairs', sk: 'L', w: ['ice', 'eyes'], a: 1, why: "_Eyes_ se termine par un **z** vibré /aɪz/ (pluriel après voyelle) ; _ice_ se termine par un s sourd /aɪs/." },
      { t: 'dict', sk: 'L', say: 'The knight climbed the castle walls in the autumn.', gaps: [1, 2, 4, 5], why: "knight : k et gh muets (« naït ») ; climbed : b muet (« klaïmd ») ; castle : t muet (« kaa-sl ») ; walls : -s prononcé /z/." },
      { t: 'shadow', sk: 'L', say: 'She washes the dishes, then catches the bus.', tip: "Chaque -es ajoute une syllabe /ɪz/ : WASH-iz, DISH-iz, CATCH-iz. Mais _bus_ reste d'une seule syllabe." },
      { t: 'shadow', sk: 'L', say: "Honestly, I know the answer, but I can't explain it.", tip: "h muet dans _honestly_ (« ON-ist-li »), k muet dans _know_ (« no »), w muet dans _answer_ (« AAN-sə »)." },
    ],
  },
  // ───────────────────────────── ORTHOGRAPHE ─────────────────────────────
  {
    id: 'm2-punctuation', cat: 'spell', lvl: 'B2', sk: 'W', title: 'Ponctuation et majuscules', sub: 'Monday, French, “quotes” : ce qui change par rapport au français',
    body: `
## Les majuscules : beaucoup plus qu'en français
|Catégorie|Anglais|Français|
|Jours, mois|**M**onday, **J**anuary|lundi, janvier|
|Nationalités, langues (noms ET adjectifs)|a **F**rench car, she speaks **E**nglish|une voiture française, l'anglais|
|Le pronom « je »|**I** think…|je pense…|
|Fêtes, religions|**C**hristmas, **E**aster, **M**uslim, **C**atholic|Noël, musulman|
|Titres d'œuvres (souvent)|_The Lord of the Rings_|_Le Seigneur des anneaux_|
|Titres + nom|**P**resident Macron, **D**octor Jones, **A**unt Mary|le président Macron|
> Mais pas de majuscule pour les **saisons** (in summer), les **directions** (go north) ni les noms de parenté précédés d'un possessif (my mum, my uncle).
! _Mum_ prend une majuscule quand il sert de prénom : _Can I go out, **M**um?_
## Les espaces : jamais avant la ponctuation
En anglais, **pas d'espace** avant ? ! : ; ni avant %.
> Are you ready? · Warning! · Note: · 50%
## Les guillemets
On utilise “ ” (ou ' ' en britannique), jamais « ». La virgule précède la citation.
> He said, “I'm tired.” · “I'm tired,” he said.
! En américain, le point et la virgule se placent toujours **à l'intérieur** des guillemets ; en britannique, souvent à l'extérieur si la citation n'est pas une phrase complète.
## La virgule : pièges des francophones
**1. Pas de virgule pour relier deux phrases complètes** (comma splice). Le français tolère « Il est tard, je rentre » ; l'anglais non.
> ✗ It's late, I'm going home. → ✓ It's late**.** I'm going home. / It's late**;** I'm going home. / It's late**, so** I'm going home.
**2. However en milieu de phrase** : point-virgule ou point avant, virgule après.
> The plan is good**; however,** it is expensive.
**3. Pas de virgule avant _that_** (relatif ou complétive) : _He said **that** he was ill._
**4. Virgule après une introduction** : _In 2020, sales fell._ · _Unfortunately, …_
**5. Virgule d'Oxford** (avant _and_ dans une liste) : facultative, fréquente en américain : _red, white, and blue_.
## Les nombres : point et virgule inversés
|Anglais|Français|
|3**.**5 (three point five)|3**,**5|
|1**,**000,000|1 000 000|
|£20 · $5 (symbole devant)|20 £ · 5 $|
! Dates : _3 May 2026_ (UK) ou _May 3, 2026_ (US). Attention, 03/05 = 3 mai en UK mais 5 mars en US.
`,
    ex: [
      { t: 'spot', sk: 'W', s: 'I will see you on monday in january.', bad: [5, 7], fix: 'I will see you on Monday in January.', why: "Les jours et les mois prennent toujours une majuscule en anglais : **M**onday, **J**anuary." },
      { t: 'spot', sk: 'W', s: 'She speaks english and french, but i speak spanish.', bad: [2, 4, 6, 8], fix: 'She speaks English and French, but I speak Spanish.', why: "Les langues prennent une majuscule (English, French, Spanish), et le pronom **I** est toujours en majuscule." },
      { t: 'fix', sk: 'W', s: 'Are you coming tonight ?', a: ['Are you coming tonight?'], why: "Pas d'espace avant le point d'interrogation en anglais (ni avant ! : ; %)." },
      { t: 'fix', sk: 'W', s: "It's late, I'm going home.", a: ["It's late. I'm going home.", "It's late; I'm going home.", "It's late, so I'm going home.", "It's late so I'm going home.", "As it's late, I'm going home.", "Since it's late, I'm going home.", "It's late - I'm going home.", "It's late – I'm going home.", "It's late, and I'm going home."], why: "Deux phrases complètes ne peuvent pas être reliées par une simple virgule (_comma splice_). Point, point-virgule, ou un connecteur (so, as)." },
      { t: 'fix', sk: 'W', s: 'Prices rose by 3,5 % last year.', a: ['Prices rose by 3.5% last year.', 'Prices rose by 3.5 per cent last year.', 'Prices rose by 3.5 percent last year.'], why: "En anglais, la décimale s'écrit avec un **point** (3.5, _three point five_) et le signe % se colle au nombre." },
      { t: 'mcq', sk: 'W', q: 'Quelle phrase est correctement écrite ?', o: ['We met last spring, on a Tuesday.', 'We met last Spring, on a Tuesday.', 'We met last spring, on a tuesday.'], a: 0, why: "Les saisons s'écrivent en minuscule, les jours de la semaine en majuscule.", ow: ['', "Les saisons n'ont pas de majuscule en anglais (sauf en début de phrase).", "Les jours de la semaine prennent toujours une majuscule."] },
      { t: 'mcq', sk: 'W', q: 'Quelle ponctuation est correcte en anglais ?', o: ['He said, “I’m tired.”', 'He said : « I’m tired. »', 'He said: « I’m tired ».'], a: 0, why: "Guillemets anglais “ ”, virgule avant la citation, pas d'espace avant la ponctuation.", ow: ['', "Les guillemets « » et l'espace avant les deux-points sont des usages français.", "Les guillemets « » n'existent pas en anglais."] },
      { t: 'sort', sk: 'W', q: 'Majuscule ou minuscule en anglais (hors début de phrase) ?', cats: ['Majuscule', 'Minuscule'], items: [
        ['friday', 0], ['august', 0], ['italian (adjectif : an ___ restaurant)', 0, 'Les adjectifs de nationalité prennent une majuscule.'], ['i (pronom)', 0], ['christmas', 0],
        ['winter', 1, 'Pas de majuscule pour les saisons.'], ['north (go ___ for ten miles)', 1, 'Direction : minuscule. Mais _the North_ (région) peut en prendre une.'], ['mum (dans « my ___ »)', 1, 'Après un possessif, nom commun : minuscule.'], ['doctor (dans « she is a ___ »)', 1, 'Nom de métier : minuscule.'],
      ], why: "Majuscule : jours, mois, nationalités, langues, I, fêtes. Minuscule : saisons, directions, métiers et liens de parenté employés comme noms communs." },
      { t: 'cloze', sk: 'W', q: 'Complète cet e-mail avec la bonne ponctuation ou la bonne forme.', text: 'Dear Mr Smith{1}\nThank you for your message. Unfortunately{2} the meeting has been moved to {3}. {4} it will still take place in Room 4.', gaps: [
        { o: [',', ' :', '!'], a: 0, why: "Après la formule d'appel, l'anglais britannique met une virgule (l'américain d'affaires, deux-points sans espace : _Dear Mr. Smith:_)." },
        { o: [',', ';', ' :'], a: 0, why: "Un adverbe d'introduction est suivi d'une virgule." },
        { o: ['Thursday', 'thursday', 'jeudi'], a: 0, why: 'Jour de la semaine : majuscule.' },
        { o: ['However,', 'However', 'however,'], a: 0, why: "_However_ en début de phrase : majuscule et virgule après." },
      ] },
      { t: 'find', sk: 'W', text: 'Last Summer, we visited Paris, London and the French Alps.', q: 'Touche le mot qui ne devrait PAS avoir de majuscule.', w: 'Summer', why: "Les saisons s'écrivent en minuscule : _last summer_. Paris, London, French et Alps sont des noms propres ou des adjectifs de nationalité." },
      { t: 'rewrite', sk: 'W', task: 'Ajoute la ponctuation et les majuscules nécessaires (deux phrases).', src: 'my brother lives in new york he works for a japanese bank', a: ['My brother lives in New York. He works for a Japanese bank.', 'My brother lives in New York; he works for a Japanese bank.', 'My brother lives in New York, and he works for a Japanese bank.', 'My brother lives in New York and he works for a Japanese bank.', 'My brother lives in New York, where he works for a Japanese bank.'], keys: ['My brother', 'New York', 'Japanese bank'], why: "Majuscules : début de phrase, ville (**N**ew **Y**ork), nationalité (**J**apanese). Et pas de simple virgule entre les deux propositions." },
      { t: 'gap', sk: 'W', q: 'Écris « deux millions cinq cent mille » en chiffres, à l’anglaise : ___', a: ['2,500,000', '2.5 million'], why: "En anglais, les milliers sont séparés par des **virgules** (2,500,000) et la décimale par un point (2.5 million)." },
    ],
  },
  {
    id: 'm2-apostrophe', cat: 'spell', lvl: 'B1', sk: 'W', title: "L'apostrophe", sub: "it's ou its, the boys' ou the boy's, 1990s sans apostrophe",
    body: `
L'apostrophe n'a que **deux** emplois en anglais : marquer une **contraction** (une lettre supprimée) ou un **possessif**. Elle ne sert **jamais** à former un pluriel.
## 1. La contraction
> it's = it is / it has · who's = who is / who has · they're = they are · let's = let us · o'clock (of the clock)
## 2. Le possessif (génitif)
|Possesseur|Règle|Exemple|
|singulier|+ **'s**|the boy**'s** bike (un garçon)|
|pluriel en -s|+ **'** seulement|the boys**'** bikes (plusieurs garçons)|
|pluriel irrégulier|+ **'s**|the children**'s** toys, women**'s** rights, people**'s** ideas|
|nom finissant par s|**'s** (ou ' seul)|James**'s** car / James**'** car|
|nom composé|'s sur le dernier mot|my sister-in-law**'s** flat|
|possession commune|'s sur le dernier seulement|Tom and Anna**'s** house (une maison)|
|possession séparée|'s sur chacun|Tom**'s** and Anna**'s** phones (deux téléphones)|
## 3. Les expressions de temps
> today**'s** newspaper · a week**'s** holiday · two weeks**'** notice · in ten years**'** time
## Le grand piège : its / it's
|its|it's|
|possessif : son, sa, ses (pour une chose ou un animal)|it is / it has|
|The company changed **its** logo.|**It's** raining. **It's** been a long day.|
! Test infaillible : remplace par _it is_. Si la phrase a du sens, écris _it's_ ; sinon, _its_.
## Les possessifs n'ont jamais d'apostrophe
> yours, hers, ours, theirs, its, whose
> ✗ The book is her's. → ✓ The book is **hers**.
## Pas d'apostrophe pour le pluriel
> ✗ apple's £1 → ✓ apples £1 (l'erreur s'appelle _the greengrocer's apostrophe_)
> ✗ the 1990's → ✓ the **1990s** · ✗ CD's → ✓ **CDs** · ✗ the Smith's live here → ✓ the **Smiths** live here
! _Who's_ (who is) ≠ _whose_ (à qui, dont) : **Whose** bag is this? / **Who's** coming?
## Le possessif ou « of » ?
On emploie 's surtout avec les **personnes**, les animaux, les pays, les organisations et le temps ; _of_ avec les **choses** : _the end **of** the film_ (pas « the film's end » dans un usage neutre), _the roof **of** the house_.
`,
    ex: [
      { t: 'mcq', sk: 'W', q: 'The company has changed ___ logo.', o: ['its', "it's", "its'"], a: 0, why: "Possessif (son logo) : **its**, sans apostrophe, comme his, hers, ours.", ow: ['', "_it's_ = it is / it has : « the company has changed it is logo » n'a pas de sens.", "_its'_ n'existe pas en anglais."] },
      { t: 'mcq', sk: 'W', q: "___ been raining all day.", o: ["It's", 'Its'], a: 0, why: "_It's_ = **it has** ici (present perfect continu : it has been raining).", ow: ['', "_Its_ est un possessif et ne peut pas être suivi de _been_."] },
      { t: 'gap', sk: 'W', q: 'This is my ___ bedroom. (la chambre de mes parents)', a: ["parents'", 'parents’'], why: "Pluriel régulier en -s : on ajoute seulement l'apostrophe, **parents'**." },
      { t: 'gap', sk: 'W', q: "The ___ toys were all over the floor. (les jouets des enfants)", a: ["children's", 'children’s'], why: "_Children_ est un pluriel irrégulier (sans -s) : on ajoute **'s**, comme pour un singulier." },
      { t: 'spot', sk: 'W', s: "Apple's £1 a kilo and banana's 80p.", bad: [0, 5], fix: 'Apples £1 a kilo and bananas 80p.', why: "Simples pluriels : **pas d'apostrophe**. Cette faute s'appelle l'« apostrophe du marchand de légumes »." },
      { t: 'spot', sk: 'W', s: "Whose coming to the party? It's at Jame's house.", bad: [0, 7], fix: "Who's coming to the party? It's at James's house.", why: "_Who's_ = who is. Le prénom est _James_ : on ajoute 's (ou ' seul) → **James's** / **James'**, jamais « Jame's »." },
      { t: 'fix', sk: 'W', s: "I need two week's holiday.", a: ["I need two weeks' holiday.", "I need two weeks’ holiday.", 'I need a two-week holiday.'], why: "_Two weeks_ est un pluriel en -s : l'apostrophe vient **après** le s, **weeks'**. (Ou adjectif composé, sans s : _a two-week holiday_.)" },
      { t: 'fix', sk: 'W', s: "The book is her's, not your's.", a: ['The book is hers, not yours.'], why: "Les pronoms possessifs (hers, yours, ours, theirs) n'ont **jamais** d'apostrophe." },
      { t: 'fix', sk: 'W', s: "She was born in the 1990's.", a: ['She was born in the 1990s.', "She was born in the '90s.", 'She was born in the ’90s.', 'She was born in the nineties.'], why: "Les décennies sont de simples pluriels : **1990s**. Une apostrophe n'est possible qu'à la place des chiffres supprimés : _the '90s_." },
      { t: 'sort', sk: 'W', q: "it's ou its ?", cats: ["it's", 'its'], items: [
        ['___ raining again.', 0, 'it is raining.'], ['The dog wagged ___ tail.', 1, 'sa queue : possessif.'], ['___ been a long week.', 0, 'it has been.'], ['The firm and ___ employees', 1, 'ses employés.'],
        ['I think ___ too late.', 0, 'it is too late.'], ['Every country has ___ own flag.', 1, 'son propre drapeau.'], ["___ got four legs.", 0, 'it has got.'], ['The tree lost ___ leaves.', 1, 'ses feuilles.'],
      ], why: "Remplace par _it is_ / _it has_ : si ça marche, _it's_ ; sinon, c'est le possessif _its_." },
      { t: 'cloze', sk: 'W', q: "Écris la forme correcte, avec ou sans apostrophe.", text: "Last week I stayed at my {1} house (= la maison de mes grands-parents). {2} a lovely place, and the garden is at {3} best in May. My {4} car (= la voiture de mon oncle) was parked outside.", gaps: [
        { a: ["grandparents'", 'grandparents’'], why: "Pluriel régulier : apostrophe après le s." },
        { a: ["It's", 'It is', 'It’s'], why: "it is a lovely place → It's." },
        { a: ['its'], why: "Possessif du jardin : its, sans apostrophe." },
        { a: ["uncle's", 'uncle’s'], why: "Un seul oncle : 's." },
      ] },
      { t: 'trans', sk: 'W', fr: 'la maison de Tom et Anna (ils vivent ensemble)', a: ["Tom and Anna's house", 'Tom and Anna’s house'], keys: ['house'], why: "Possession commune : 's seulement sur le **dernier** nom. _Tom's and Anna's houses_ voudrait dire deux maisons différentes." },
    ],
  },
  {
    id: 'm2-plurals', cat: 'spell', lvl: 'C1', sk: 'W', title: 'Pluriels irréguliers et savants', sub: 'knives, potatoes, criteria, phenomena, crises',
    body: `
## Les -f / -fe qui deviennent -ves
> knife → kni**ves** · wife → wi**ves** · leaf → lea**ves** · half → hal**ves** · shelf → shel**ves** · wolf → wol**ves** · thief → thie**ves** · life → li**ves**
Mais : roof**s**, chief**s**, belief**s**, cliff**s**, proof**s**, safe**s**. (scarf, dwarf, hoof : -s ou -ves)
## Les -o : -es ou -s ?
> potato**es**, tomato**es**, hero**es**, echo**es**, veto**es**
> photo**s**, piano**s**, radio**s**, video**s**, kilo**s**, zoo**s** (mots abrégés, ou voyelle avant le o)
## Changement de voyelle et pluriels anciens
> man → men · woman → women /ˈwɪmɪn/ · foot → feet · tooth → teeth · goose → geese · mouse → mice · child → children · ox → oxen · person → people
## Pluriel identique au singulier
> sheep, fish (fishes : espèces), deer, aircraft, species, series, means, crossroads
! _A means of transport_, _two means of transport_ ; _a TV series_, _three TV series_.
## Mots d'origine latine et grecque
Très fréquents à l'écrit universitaire et professionnel. Ils gardent souvent leur pluriel d'origine.
|Singulier|Pluriel|Règle|
|criteri**on**, phenomen**on**|criteri**a**, phenomen**a**|grec -on → -a|
|analys**is**, cris**is**, thes**is**, hypothes**is**, bas**is**, diagnos**is**|analys**es**, cris**es**, thes**es**, hypothes**es**, bas**es**, diagnos**es**|grec -is → -es (prononcé /iːz/)|
|bacteri**um**, curricul**um**, medi**um**, dat**um**|bacteri**a**, curricul**a**, medi**a**, dat**a**|latin -um → -a|
|stimul**us**, nucle**us**, fung**us**, cact**us**|stimul**i**, nucle**i**, fung**i**, cact**i** (ou cactuses)|latin -us → -i|
|formul**a**, antenn**a**, vertebr**a**|formul**ae** (ou formulas), antenn**ae** (insectes) / antennas (radio), vertebr**ae**|latin -a → -ae|
|append**ix**, ind**ex**|append**ices** / appendixes, ind**ices** / indexes|-ix, -ex → -ices|
! Erreurs fréquentes : « a criteria », « this phenomena », « a bacteria ». Au singulier : **a criterion**, **this phenomenon**, **a bacterium**.
! _Data_ est aujourd'hui le plus souvent traité comme indénombrable singulier (_the data **is** reliable_) ; _the data **are**_ reste courant en sciences. _Media_ suit la même évolution.
## Prononciation
> crises /ˈkraɪsiːz/ · analyses /əˈnæləsiːz/ · theses /ˈθiːsiːz/ : la terminaison -es se dit « iiz ».
> nuclei /ˈnjuːkliaɪ/ · cacti /ˈkæktaɪ/ : le -i final se dit « aï ».
`,
    ex: [
      { t: 'wordform', sk: 'W', q: 'The committee uses three ___ to select candidates.', root: 'CRITERION', a: ['criteria'], why: "Pluriel grec : criteri**on** → criteri**a**. « Criterias » n'existe pas." },
      { t: 'wordform', sk: 'W', q: 'The northern lights are among the most spectacular natural ___.', root: 'PHENOMENON', a: ['phenomena'], why: "phenomen**on** → phenomen**a** (comme criterion → criteria)." },
      { t: 'wordform', sk: 'W', q: 'The scientists tested both ___ in the lab.', root: 'HYPOTHESIS', a: ['hypotheses'], why: "-is → **-es** : hypothes**is** → hypothes**es**, prononcé « haï-PO-thə-siiz »." },
      { t: 'wordform', sk: 'W', q: 'The country has been through several economic ___ since 2000.', root: 'CRISIS', a: ['crises'], why: "cris**is** → cris**es**, prononcé /ˈkraɪsiːz/." },
      { t: 'gap', sk: 'W', q: 'Be careful: these ___ (knife) are very sharp.', a: ['knives'], why: "-fe → **-ves** : knife → knives (et le k reste muet)." },
      { t: 'gap', sk: 'W', q: 'There were dozens of ___ (sheep) in the field.', a: ['sheep'], why: "_Sheep_ est invariable : one sheep, two sheep. Idem pour deer, fish, aircraft." },
      { t: 'fix', sk: 'W', s: 'This criteria is not relevant.', a: ['This criterion is not relevant.', 'These criteria are not relevant.', 'These criteria aren’t relevant.', "These criteria aren't relevant.", "This criterion isn't relevant.", 'This criterion isn’t relevant.'], why: "_Criteria_ est un **pluriel** : au singulier, _this criterion_ ; au pluriel, _these criteria are_." },
      { t: 'fix', sk: 'W', s: 'We need more tomatos and potatos.', a: ['We need more tomatoes and potatoes.'], why: "Tomato et potato font leur pluriel en **-oes** (comme hero, echo). Les mots abrégés (photos, pianos) prennent un simple -s." },
      { t: 'sort', sk: 'W', q: 'Quel pluriel ?', cats: ['-ves', '-s simple', '-i', '-a'], items: [
        ['leaf', 0, 'leaves'], ['wolf', 0, 'wolves'], ['roof', 1, 'roofs'], ['belief', 1, 'beliefs'],
        ['stimulus', 2, 'stimuli'], ['nucleus', 2, 'nuclei'], ['bacterium', 3, 'bacteria'], ['phenomenon', 3, 'phenomena'],
      ], why: "Certains -f font -ves (leaf, wolf, knife), d'autres un simple -s (roof, belief, chief). Latin -us → -i ; latin -um et grec -on → -a." },
      { t: 'mcq', sk: 'W', q: 'Quel est le pluriel de _analysis_ ?', o: ['analyses', 'analysises', 'analysis'], a: 0, why: "Grec -is → **-es** : analysis → analyses (prononcé « ə-NA-lə-siiz »).", ow: ['', "On n'ajoute pas -es au mot entier : c'est la terminaison -is qui devient -es.", "_Analysis_ n'est pas invariable."] },
      { t: 'mcq', sk: 'L', q: 'Comment se prononce _crises_ ?', o: ['« KRAÏ-siiz »', '« KRAÏ-siz », comme crisis', '« kraïz »'], a: 0, why: "Les pluriels grecs en -es se terminent par /iːz/, un « iiz » long : crises, theses, analyses.", ow: ['', "C'est la prononciation du singulier _crisis_ /ˈkraɪsɪs/ ; le pluriel se distingue par son « iiz » long.", "Le mot garde ses deux syllabes."] },
      { t: 'match', sk: 'W', q: 'Associe chaque singulier à son pluriel.', pairs: [['mouse', 'mice'], ['goose', 'geese'], ['ox', 'oxen'], ['tooth', 'teeth'], ['thesis', 'theses'], ['curriculum', 'curricula']] },
    ],
  },
  // ───────────────────────────── VOCABULAIRE ─────────────────────────────
  {
    id: 'm2-affixes', cat: 'vocab', lvl: 'C1', sk: 'V', title: 'Préfixes et suffixes (série 2)', sub: 'rebuild, outnumber, widen, simplify, leadership, waterproof',
    body: `
Connaître une vingtaine d'affixes permet de deviner le sens de milliers de mots et d'en fabriquer de nouveaux. Cette série complète la leçon « Formation des mots » (un-, dis-, -ness, -ity…).
## Préfixes de sens
|Préfixe|Sens|Exemples|
|re-|de nouveau|**re**build, **re**consider, **re**open|
|pre- / post-|avant / après|**pre**-war, **pre**view · **post**graduate, **post**-war|
|anti- / counter-|contre|**anti**biotic, **anti**-social · **counter**attack, **counter**productive|
|pro-|en faveur de|**pro**-European, **pro**-choice|
|co-|avec, ensemble|**co**-author, **co**operate, **co**-worker|
|ex-|ancien|**ex**-wife, **ex**-colleague|
|inter-|entre|**inter**national, **inter**act|
|sub- / super-|sous / au-dessus|**sub**title, **sub**way · **super**market, **super**natural|
|semi- / multi-|à moitié / plusieurs|**semi**-final · **multi**national, **multi**cultural|
|out-|plus que, dépasser|**out**number, **out**perform, **out**live, **out**grow|
|de-|enlever, inverser|**de**forestation, **de**centralise, **de**value|
## Fabriquer des verbes
> -en : wide → wid**en**, short → short**en**, strength → strength**en**, threat → threat**en**
> en- : **en**able, **en**large, **en**courage, **en**danger
> -ify : simple → simpl**ify**, clear → clar**ify**, just → just**ify**, class → class**ify**
> -ise (UK) / -ize (US) : modern → modern**ise**, critic → critic**ise**, real → real**ise**
## Fabriquer des noms
> -hood : child**hood**, neighbour**hood**, parent**hood** · -ship : friend**ship**, leader**ship**, owner**ship**
> -dom : free**dom**, bore**dom**, king**dom**, wis**dom** · -ism : tour**ism**, real**ism**
> -er / -ee : employ**er** (qui emploie) / employ**ee** (qui est employé), train**er** / train**ee**, interview**er** / interview**ee**
## Suffixes « adjectifs composés »
> -proof (résistant à) : water**proof**, bullet**proof**, child**proof**
> -free (sans) : sugar-**free**, tax-**free**, hands-**free**
> -friendly (adapté à, respectueux de) : user-**friendly**, eco-**friendly**, child-**friendly**
> -ish (plus ou moins, vers) : redd**ish**, thirty**ish**, child**ish** (péjoratif : puéril)
> -wide (dans tout) : nation**wide**, world**wide**, company-**wide**
! Faux amis : _sympathetic_ = compatissant (pas sympathique) ; _childish_ = puéril, mais _childlike_ = d'une innocence enfantine (positif).
! « Modernisate », « simplificate » n'existent pas : les verbes en -ise / -ify sont courts. C'est le nom qui s'allonge : modernis**ation**, simplific**ation**.
`,
    ex: [
      { t: 'wordform', sk: 'V', q: 'The new law aims to ___ the tax system.', root: 'SIMPLE', a: ['simplify'], why: "Après _to_, il faut un verbe : simple + **-ify** = _simplify_ (le e final tombe)." },
      { t: 'wordform', sk: 'V', q: 'They plan to ___ the road to reduce traffic jams.', root: 'WIDE', a: ['widen'], why: "Adjectif + **-en** = verbe : wide → _widen_ (élargir), comme short → shorten." },
      { t: 'wordform', sk: 'V', q: 'She spent her ___ in a small village in Wales.', root: 'CHILD', a: ['childhood'], why: "**-hood** désigne une période ou un état : _childhood_ (l'enfance), _adulthood_, _parenthood_." },
      { t: 'wordform', sk: 'V', q: 'Each ___ will receive a certificate at the end of the programme; the trainers will not.', root: 'TRAIN', a: ['trainee'], why: "**-ee** désigne la personne qui subit l'action (celle qu'on forme) ; **-er** celle qui la fait (_trainer_)." },
      { t: 'wordform', sk: 'V', q: 'Everyone praised her ___ during the crisis.', root: 'LEAD', a: ['leadership'], why: "**-ship** forme des noms d'état ou de qualité : _leadership_ (le leadership, la capacité à diriger)." },
      { t: 'wordform', sk: 'V', q: 'At this university, female students now ___ male students by two to one.', root: 'NUMBER', a: ['outnumber'], why: "**out-** = dépasser : _outnumber_ = être plus nombreux que. Idem _outperform_, _outlive_." },
      { t: 'sort', sk: 'V', q: 'Quel est le sens du préfixe ?', cats: ['de nouveau', 'avant', 'après', 'contre'], items: [
        ['rebuild', 0], ['reconsider', 0], ['pre-war', 1], ['preview', 1], ['postgraduate', 2, 'après la licence'], ['post-war', 2], ['antibiotic', 3], ['counterattack', 3],
      ], why: "re- = de nouveau ; pre- = avant ; post- = après ; anti- / counter- = contre." },
      { t: 'match', sk: 'V', q: 'Associe le suffixe à son sens.', pairs: [['-proof (waterproof)', 'résistant à'], ['-free (sugar-free)', 'sans'], ['-ish (reddish)', 'plus ou moins'], ['-friendly (user-friendly)', 'adapté à, bon pour'], ['-wide (nationwide)', 'dans tout le / toute la'], ['-dom (freedom)', 'état, condition']] },
      { t: 'mcq', sk: 'V', q: 'An **ex-colleague** is…', o: ['un ancien collègue', 'un excellent collègue', 'un collègue étranger'], a: 0, why: "**ex-** + nom = ancien : ex-wife, ex-boss, ex-president.", ow: ['', "_ex-_ n'a rien à voir avec _excellent_.", "Un collègue étranger serait _a foreign colleague_."] },
      { t: 'mcq', sk: 'V', q: 'A **counterproductive** measure…', o: ["produit l'effet inverse de celui recherché", 'augmente beaucoup la production', 'est prise par un concurrent'], a: 0, why: "**counter-** = contre : une mesure _counterproductive_ va à l'encontre de son propre objectif.", ow: ['', "Le préfixe counter- indique l'opposition, pas l'augmentation.", "Un concurrent se dit _a competitor_ ; counter- ne renvoie pas à une personne."] },
      { t: 'find', sk: 'V', text: 'The new phone is waterproof, user-friendly and surprisingly affordable.', q: 'Touche le mot qui signifie « étanche, résistant à l’eau ».', w: 'waterproof', why: "**-proof** = qui résiste à : _waterproof_ (étanche), _shockproof_, _bulletproof_." },
      { t: 'fix', sk: 'V', s: 'We need to modernisate our equipment.', a: ['We need to modernise our equipment.', 'We need to modernize our equipment.', 'We need to update our equipment.', 'We need to upgrade our equipment.'], why: "Le verbe est _modernise_ (UK) / _modernize_ (US). Le nom est _modernisation_ ; « modernisate » n'existe pas." },
    ],
  },
  {
    id: 'm2-synonyms', cat: 'vocab', lvl: 'B2', sk: 'V', title: 'Nuances de synonymes', sub: 'look / see / watch, say / tell / speak / talk, rob / steal',
    body: `
Le français dit « regarder », « dire », « voler » ; l'anglais choisit entre plusieurs verbes selon l'intention, la durée ou la construction.
## Voir, regarder
|Verbe|Sens|Construction|
|see|voir (perception involontaire)|I **saw** a fox in the garden.|
|look|regarder (diriger les yeux, volontairement)|**Look at** this! (look + **at** devant un complément)|
|watch|regarder (quelque chose qui bouge, qui dure)|**watch** TV, a match, a film, the children|
> Je regarde une photo → I'm **looking at** a photo. · Je regarde un film → I'm **watching** a film.
! On dit _see a film_ au cinéma (« aller voir »), mais _watch a film_ chez soi.
## Entendre, écouter
> **hear** (percevoir) : Did you **hear** that noise? · **listen to** (prêter attention) : **Listen to** me!
! ✗ Listen me → ✓ **Listen to** me. Sans complément : _Listen!_
## Dire, parler
|Verbe|Construction|Exemples|
|say|say something (to sb)|She **said** (that) she was tired. · **say** hello, sorry, goodbye|
|tell|tell **somebody** something|She **told me** (that) she was tired. · **tell** a story, a joke, the truth, a lie, the time|
|speak|plus formel, langues, discours|**speak** English · **speak** to the manager · public **speaking**|
|talk|conversation, échange|**talk** to a friend · **talk** about the weather · small **talk**|
! ✗ She said me → ✓ She **told** me / She **said to** me. _Tell_ a toujours un destinataire (sauf tell a story / the truth / a lie).
## Voler
|Verbe|Complément|Exemple|
|steal|l'**objet** volé|They **stole** my wallet. (steal, stole, stolen)|
|rob|la **personne** ou le **lieu**|They **robbed** a bank / an old man (**of** his savings).|
|burgle (UK) / burglarize (US)|un **logement**|Our flat was **burgled**.|
|mug|une personne dans la rue, avec violence|He was **mugged** on his way home.|
|shoplift|dans un magasin|She was caught **shoplifting**.|
! ✗ They stole the bank → ✓ They **robbed** the bank. ✗ My bike was robbed → ✓ My bike was **stolen**.
## Gagner
> **win** (un match, un prix) · **earn** (de l'argent en travaillant) · **gain** (du poids, de l'expérience, du temps)
## Voyage
> **travel** (verbe, ou nom général : _air travel_) · **trip** (un aller-retour, court) · **journey** (le trajet) · **voyage** (long voyage en mer ou dans l'espace)
`,
    ex: [
      { t: 'mcq', sk: 'V', q: 'Did you ___ the match last night?', o: ['watch', 'look', 'look at'], a: 0, why: "Un match est un événement qui dure et bouge : on le **watch**.", ow: ['', "_Look_ ne prend pas de complément direct, et ne convient pas pour un événement qui dure.", "_Look at_ s'emploie pour une chose immobile ou un regard bref (look at this photo)."] },
      { t: 'mcq', sk: 'V', q: 'Excuse me, can you ___ me the way to the station?', o: ['tell', 'say', 'speak'], a: 0, why: "**tell** + personne + chose : _tell me the way_.", ow: ['', "_Say_ ne prend pas de personne en complément direct : « say me » est faux.", "_Speak_ ne s'emploie pas avec un complément d'information comme _the way_."] },
      { t: 'mcq', sk: 'V', q: 'Two armed men ___ a jewellery shop in the city centre.', o: ['robbed', 'stole', 'burgled'], a: 0, why: "On **rob** un lieu ou une personne : _rob a shop, a bank_.", ow: ['', "_Steal_ porte sur l'objet volé (steal jewels), pas sur le lieu.", "_Burgle_ s'emploie pour un logement cambriolé, en général en l'absence des occupants, pas pour un braquage à main armée."] },
      { t: 'gap', sk: 'V', q: 'Oh no! Someone has ___ my bike!', a: ['stolen', 'nicked', 'taken'], why: "L'objet volé → **steal** : present perfect, participe passé _stolen_ (familier UK : _nicked_)." },
      { t: 'gap', sk: 'V', q: 'She ___ me that she would be late. (say ou tell, au passé)', a: ['told'], why: "Avec un destinataire direct (_me_), on emploie **tell** : _she told me_. Avec _say_, il faudrait _she said to me_ ou _she said that…_" },
      { t: 'sort', sk: 'V', q: '**say** ou **tell** ?', cats: ['say', 'tell'], items: [
        ['___ hello', 0], ['___ sorry', 0], ['___ goodbye', 0], ['___ something', 0], ['___ a prayer', 0],
        ['___ a story', 1], ['___ the truth', 1], ['___ a lie', 1], ['___ a joke', 1], ['___ the time (lire l’heure)', 1],
      ], why: "_say_ : des mots, des formules (hello, sorry, something). _tell_ : un contenu, une information, une histoire (story, truth, lie, joke)." },
      { t: 'sort', sk: 'V', q: '**speak** ou **talk** ?', cats: ['speak', 'talk'], items: [
        ['___ French fluently', 0, 'Langues : speak.'], ['___ your mind (dire franchement ce qu’on pense)', 0], ['public ___ing', 0, 'Prise de parole en public.'],
        ['___ nonsense', 1, 'Dire des bêtises.'], ['small ___', 1, 'Bavardage poli.'], ['___ shop (parler boulot)', 1], ['___ business', 1, 'Parler affaires.'],
      ], why: "_speak_ : langues, discours, contexte plus formel. _talk_ : conversation, échange, nombreuses expressions figées." },
      { t: 'fix', sk: 'V', s: 'I was looking a film when you called.', a: ['I was watching a film when you called.'], why: "Un film se **watch** (quelque chose qui bouge et qui dure). _Look_ demanderait _at_ et ne convient pas ici." },
      { t: 'fix', sk: 'V', s: 'He said me the truth.', a: ['He told me the truth.'], why: "_Tell the truth_ est une collocation, et _say_ ne prend jamais de personne en complément direct." },
      { t: 'spot', sk: 'V', s: 'Listen me! I have something important to say you.', bad: [0, 7], fix: 'Listen to me! I have something important to tell you.', why: "**Listen to** + complément ; et avec un destinataire direct, **tell you** (pas « say you »)." },
      { t: 'cloze', sk: 'V', q: 'Choisis le bon verbe.', text: "Last night I {1} a strange noise outside, so I {2} carefully for a minute. Then I {3} out of the window and {4} two men trying to {5} my neighbour's car.", gaps: [
        { o: ['heard', 'listened', 'listened to'], a: 0, why: 'Perception involontaire : hear.' },
        { o: ['listened', 'heard', 'listened to'], a: 0, why: "Attention volontaire, sans complément : listen (sans to)." },
        { o: ['looked', 'saw', 'watched'], a: 0, why: "Diriger son regard volontairement : look (out of the window)." },
        { o: ['saw', 'looked', 'looked at'], a: 0, why: "Perception : see (saw) + complément direct." },
        { o: ['steal', 'rob', 'burgle'], a: 0, why: "L'objet volé (la voiture) : steal." },
      ] },
      { t: 'match', sk: 'V', q: 'Associe chaque verbe à ce qu’on vole ou à qui.', pairs: [['steal', 'un objet (my wallet)'], ['rob', 'une personne ou un lieu (a bank)'], ['burgle', 'un logement (cambrioler)'], ['mug', 'une personne dans la rue, avec violence'], ['shoplift', 'des articles dans un magasin']] },
    ],
  },
  {
    id: 'm2-precise-verbs', cat: 'vocab', lvl: 'C1', sk: 'V', title: 'Verbes précis : bouger, regarder, parler', sub: 'stroll, stagger, glance, stare, mutter, whisper',
    body: `
À partir du niveau C1, on remplace _walk quickly_, _look for a long time_ ou _say quietly_ par **un seul verbe précis**. C'est ce qui rend un récit vivant, et c'est très présent dans les romans, la presse et les séries.
## Se déplacer
|Verbe|Sens|
|stroll|flâner, se promener tranquillement|
|wander|errer, se balader sans but|
|stride|marcher à grandes enjambées, d'un pas décidé (strode, stridden)|
|march|marcher au pas, d'un pas militaire ou furieux|
|rush / dash|se précipiter|
|storm (into / out of)|entrer / sortir comme une furie|
|stagger|tituber|
|limp|boiter|
|tiptoe|marcher sur la pointe des pieds|
|creep|avancer doucement, discrètement (crept)|
|crawl|ramper, avancer à quatre pattes ; avancer au pas (trafic)|
## Regarder
|Verbe|Sens|
|glance (at)|jeter un coup d'œil|
|catch a glimpse (of)|apercevoir brièvement|
|stare (at)|fixer du regard (souvent avec insistance, surprise)|
|gaze (at)|contempler longuement (admiration, rêverie)|
|peer (at)|scruter, regarder en plissant les yeux (on voit mal)|
|glare (at)|lancer un regard furieux|
|squint|plisser les yeux (soleil, mauvaise vue)|
## Parler
|Verbe|Sens|
|whisper|chuchoter|
|mutter / mumble|marmonner (mutter : souvent mécontent ; mumble : de façon inaudible)|
|yell / shout|crier, hurler (pour se faire entendre ou de colère)|
|scream / shriek|crier d'une voix aiguë (peur, douleur, excitation)|
|stammer / stutter|bégayer|
|snap|répondre sèchement|
|sigh|soupirer|
|grumble|ronchonner, se plaindre|
## Constructions
> She **glanced at** her watch. · He **stared at** me. · I **caught a glimpse of** the singer.
> He **muttered something about** the weather. · She **whispered to** me that…
! _Glimpse_ (nom ou verbe) = voir brièvement, sans le vouloir ; _glance_ = regarder brièvement, volontairement.
! Ces verbes intègrent déjà la manière : inutile d'ajouter un adverbe redondant (« whispered quietly », « stared for a long time »).
`,
    ex: [
      { t: 'match', sk: 'V', q: 'Associe chaque verbe de mouvement à son sens.', pairs: [['stroll', 'flâner'], ['stagger', 'tituber'], ['limp', 'boiter'], ['tiptoe', 'marcher sur la pointe des pieds'], ['stride', 'marcher à grandes enjambées'], ['crawl', 'ramper']] },
      { t: 'match', sk: 'V', q: 'Associe chaque verbe de regard à son sens.', pairs: [['glance', "jeter un coup d'œil"], ['stare', 'fixer du regard'], ['gaze', 'contempler'], ['peer', 'scruter (on voit mal)'], ['glare', 'lancer un regard furieux'], ['squint', 'plisser les yeux']] },
      { t: 'mcq', sk: 'V', q: 'He ___ at his watch and hurried out of the room.', o: ['glanced', 'gazed', 'stared'], a: 0, why: "Regarder **rapidement** sa montre avant de partir : _glance at_.", ow: ['', "_Gaze_ = contempler longuement : incompatible avec _hurried out_.", "_Stare_ = fixer longtemps : là encore, ce n'est pas cohérent avec la hâte."] },
      { t: 'mcq', sk: 'V', q: 'After twisting her ankle, she ___ back to the car.', o: ['limped', 'strolled', 'tiptoed'], a: 0, why: "Une cheville foulée fait **boiter** : _limp_.", ow: ['', "_Stroll_ = flâner tranquillement : pas avec une cheville blessée.", "_Tiptoe_ = marcher sur la pointe des pieds pour ne pas faire de bruit : rien à voir avec une blessure."] },
      { t: 'gap', sk: 'V', q: 'We ___ along the beach, enjoying the sunset. (flâner, prétérit)', a: ['strolled', 'wandered', 'ambled', 'sauntered'], why: "Marcher lentement, pour le plaisir : _stroll_ (ou _wander_, _amble_, _saunter_), au prétérit." },
      { t: 'gap', sk: 'V', q: "Don't ___ at people like that, it's rude!", a: ['stare'], why: "Fixer quelqu'un avec insistance : _stare at_. C'est précisément ce qui est jugé impoli." },
      { t: 'sort', sk: 'V', q: 'Classe ces verbes.', cats: ['Se déplacer', 'Regarder', 'Parler'], items: [
        ['stride', 0], ['stagger', 0], ['tiptoe', 0], ['peer', 1], ['glare', 1], ['squint', 1], ['mutter', 2], ['whisper', 2], ['yell', 2],
      ], why: "Mouvement : stride, stagger, tiptoe. Regard : peer, glare, squint. Parole : mutter, whisper, yell." },
      { t: 'find', sk: 'R', text: "She tiptoed past the baby's room, glanced at the clock and whispered goodnight.", q: 'Touche le mot qui signifie « marcher sur la pointe des pieds ».', w: 'tiptoed', why: "_tiptoe_ (de _tip_, bout, et _toe_, orteil) : marcher sur la pointe des pieds." },
      { t: 'find', sk: 'R', text: 'The old man peered at the letter, sighed deeply and muttered something about taxes.', q: 'Touche le mot qui signifie « marmonner (en ronchonnant) ».', w: 'muttered', why: "_mutter_ = marmonner, souvent avec mécontentement. _Sighed_ = soupira ; _peered_ = scruta." },
      { t: 'cloze', sk: 'R', q: 'Choisis le verbe le plus précis.', text: "The boss {1} into the office, {2} at everyone and {3}: « Who did this? » Nobody answered. Finally, Jake {4} an apology, staring at his shoes.", gaps: [
        { o: ['stormed', 'strolled', 'tiptoed'], a: 0, why: "Entrer comme une furie : _storm into_ (cohérent avec la colère)." },
        { o: ['glared', 'glanced', 'gazed'], a: 0, why: "Regard furieux : _glare at_." },
        { o: ['yelled', 'whispered', 'sighed'], a: 0, why: "Crier de colère : _yell_." },
        { o: ['mumbled', 'yelled', 'snapped'], a: 0, why: "Jake est gêné et regarde ses pieds : il _mumble_ (marmonne de façon peu audible)." },
      ] },
      { t: 'fix', sk: 'V', s: 'I only had a glimpse to her face in the crowd.', a: ['I only caught a glimpse of her face in the crowd.', 'I only got a glimpse of her face in the crowd.', 'I only had a glimpse of her face in the crowd.', 'I only glimpsed her face in the crowd.'], why: "On dit _catch / get a glimpse **of**_ quelque chose (ou le verbe _glimpse_ + complément direct)." },
      { t: 'trans', sk: 'W', fr: "Il a jeté un coup d'œil à son téléphone.", a: ['He glanced at his phone.', 'He had a quick look at his phone.', 'He took a quick look at his phone.', 'He glanced down at his phone.', 'He shot a glance at his phone.', 'He cast a glance at his phone.'], keys: ['his phone'], why: "« Jeter un coup d'œil » = **glance at** (ou _have a quick look at_)." },
    ],
  },
  {
    id: 'm2-formal-vocab', cat: 'vocab', lvl: 'C2', sk: 'W', title: 'Vocabulaire soutenu pour écrire', sub: 'hence, thereby, whereby, albeit, notwithstanding…',
    body: `
Ces mots appartiennent à l'écrit soutenu : rapports, articles, essais, documents juridiques. Bien employés, ils donnent de la concision et de la précision ; mal construits, ils trahissent immédiatement le non-natif.
|Mot|Sens|Construction|Exemple|
|hence|d'où, c'est pourquoi|+ **nom** (ou en début de phrase)|Costs rose; **hence** the price increase.|
|thus|ainsi, par conséquent|+ proposition|Sales fell; **thus**, we cut costs.|
|thereby|par là même, ce faisant|+ **-ing**|They cut prices, **thereby** increasing demand.|
|whereby|par lequel, selon lequel|relatif + proposition|a scheme **whereby** staff can buy shares|
|albeit|quoique, bien que|+ **adjectif / adverbe / groupe**, jamais sujet + verbe|a small, **albeit** significant, change|
|notwithstanding|malgré, nonobstant|+ nom (avant ou après)|**Notwithstanding** the risks, … / the risks **notwithstanding**|
|nonetheless / nevertheless|néanmoins|adverbe de phrase|It was costly. **Nonetheless**, it was worth it.|
|insofar as|dans la mesure où|+ proposition|**Insofar as** I know, it is legal.|
|hitherto|jusqu'à présent, jusque-là|adverbe|a **hitherto** unknown species|
|henceforth|désormais, dorénavant|adverbe|**Henceforth**, all staff must wear badges.|
|namely|à savoir|+ précision|two problems, **namely** cost and time|
|notably|notamment|+ exemple remarquable|several countries, **notably** Japan|
|provided (that)|à condition que|+ proposition|**Provided that** funds are available, …|
|given (that)|étant donné (que)|+ nom ou proposition|**Given** the circumstances, …|
## Les erreurs typiques
! ✗ Albeit it was late, we continued. → ✓ **Although** it was late… / We continued, **albeit** slowly.
! ✗ They cut prices, thereby they increased demand. → ✓ …, **thereby increasing** demand.
! _Hence_ est surtout suivi d'un nom : _hence the delay_. Pour une proposition complète, préfère _therefore_ ou _thus_.
! _Notably_ ≠ « notamment » dans tous les cas : il met en avant un exemple **remarquable**. Pour « par exemple », utilise _for instance_, _such as_, _including_.
## Registre
Ces mots sont rares à l'oral et peuvent sembler pompeux dans un e-mail amical. Dose-les : un ou deux par paragraphe suffisent dans un essai.
|Courant|Soutenu|
|so|thus, hence|
|although|albeit (+ adjectif)|
|despite|notwithstanding|
|from now on|henceforth|
|until now|hitherto|
|that is|namely|
`,
    ex: [
      { t: 'mcq', sk: 'W', q: 'The project was a success, ___ slightly over budget.', o: ['albeit', 'despite', 'whereby'], a: 0, why: "**albeit** + adjectif / groupe (sans sujet ni verbe) : _albeit slightly over budget_ = bien que légèrement au-dessus du budget.", ow: ['', "_Despite_ doit être suivi d'un nom ou d'un -ing (despite being…).", "_Whereby_ introduit une proposition relative (par lequel) : il faudrait un sujet et un verbe."] },
      { t: 'mcq', sk: 'W', q: 'Raw material costs doubled last year; ___ the sharp rise in prices.', o: ['hence', 'thereby', 'whereby'], a: 0, why: "**hence** + nom : _hence the rise_ = d'où la hausse.", ow: ['', "_Thereby_ est suivi d'un verbe en -ing (thereby causing…).", "_Whereby_ est un relatif qui introduit une proposition complète."] },
      { t: 'mcq', sk: 'W', q: 'The company cut its prices, ___ increasing its market share.', o: ['thereby', 'whereby', 'hence'], a: 0, why: "**thereby** + -ing : la conséquence directe de l'action (ce faisant, elle a augmenté sa part de marché).", ow: ['', "_Whereby_ introduit une relative (par lequel) et ne se combine pas avec un -ing ici.", "_Hence_ se construit avec un nom (hence an increase), pas avec un -ing."] },
      { t: 'mcq', sk: 'W', q: 'The firm introduced a scheme ___ employees can work from home two days a week.', o: ['whereby', 'thereby', 'notwithstanding'], a: 0, why: "**whereby** = par lequel / selon lequel : il introduit une proposition relative complète.", ow: ['', "_Thereby_ exprime une conséquence (+ -ing), pas une relative.", "_Notwithstanding_ signifie « malgré » et se construit avec un nom."] },
      { t: 'gap', sk: 'W', q: '___ the bad weather, the ceremony went ahead as planned. (malgré, très soutenu, un mot)', a: ['Notwithstanding'], hint: 'Commence par N.', why: "**Notwithstanding** + nom = malgré, en dépit de (registre juridique ou très soutenu)." },
      { t: 'gap', sk: 'W', q: 'The results were disappointing. ___, the team remains optimistic.', a: ['Nonetheless', 'Nevertheless', 'However', 'Still', 'Even so', 'Yet', 'All the same'], why: "Adverbe de concession en début de phrase, suivi d'une virgule : _Nonetheless_ / _Nevertheless_ (soutenus), _However_, _Even so_." },
      { t: 'fix', sk: 'W', s: 'Albeit it was raining, we continued the survey.', a: ['Although it was raining, we continued the survey.', 'Though it was raining, we continued the survey.', 'Even though it was raining, we continued the survey.', 'We continued the survey, albeit in the rain.', 'Despite the rain, we continued the survey.', 'In spite of the rain, we continued the survey.'], why: "**albeit** ne peut pas introduire une proposition avec sujet + verbe. Ici, _although_ ou _though_." },
      { t: 'fix', sk: 'W', s: 'The rule applies in so far that it is relevant.', a: ['The rule applies insofar as it is relevant.', 'The rule applies in so far as it is relevant.'], why: "L'expression est **insofar as** (UK aussi : _in so far as_), jamais « so far that »." },
      { t: 'sort', sk: 'W', q: 'Quelle relation logique exprime chaque mot ?', cats: ['Conséquence', 'Concession', 'Moyen / manière'], items: [
        ['hence', 0], ['thus', 0], ['consequently', 0], ['albeit', 1], ['notwithstanding', 1], ['nonetheless', 1], ['whereby', 2, 'par lequel'], ['by means of', 2, 'au moyen de'],
      ], why: "Conséquence : hence, thus, consequently. Concession : albeit, notwithstanding, nonetheless. Moyen : whereby, by means of." },
      { t: 'find', sk: 'R', text: 'The proposal, albeit ambitious, was approved; hence the need for additional funding.', q: 'Touche le mot qui signifie « bien que (ce soit) ».', w: 'albeit', why: "_albeit ambitious_ = bien qu'ambitieuse. _Hence_ signifie « d'où »." },
      { t: 'rewrite', sk: 'W', task: 'Réécris en style soutenu avec **thereby**.', src: 'The firm closed two factories, and so it reduced its costs by 20%.', a: ['The firm closed two factories, thereby reducing its costs by 20%.', 'The firm closed two factories, thereby reducing its costs by 20 per cent.', 'The firm closed two factories, thereby reducing costs by 20%.'], keys: ['thereby reducing'], why: "**thereby** + **-ing** remplace _and so it…_ : la deuxième action est la conséquence directe de la première." },
      { t: 'match', sk: 'V', q: 'Associe chaque mot à sa traduction.', pairs: [['namely', 'à savoir'], ['notably', 'notamment (exemple marquant)'], ['henceforth', 'désormais'], ['hitherto', "jusqu'à présent"], ['insofar as', 'dans la mesure où'], ['provided that', 'à condition que']] },
    ],
  },
  {
    id: 'm2-compounds', cat: 'vocab', lvl: 'B2', sk: 'V', title: 'Noms et adjectifs composés', sub: 'a bus stop, a ten-minute walk, a five-year-old girl',
    body: `
## Les noms composés : le premier nom joue le rôle d'adjectif
Là où le français dit « une brosse **à** dents », « un arrêt **de** bus », l'anglais colle deux noms : le **second** est le nom principal, le **premier** le précise.
> a **toothbrush** · a **bus stop** · a **car park** · a **coffee cup** · a **shoe shop** · a **football match**
! L'ordre est l'inverse du français : _a **wine glass**_ = un verre à vin ; _a **glass of wine**_ = un verre de vin (rempli).
## Le premier nom reste au singulier
> a **shoe** shop (pas « shoes shop ») · a **ticket** office · a **toothbrush** · a **tomato** sauce
Exceptions : les noms toujours pluriels → a **clothes** shop, a **sports** car, the **arms** trade, a **savings** account.
## Écriture : un mot, deux mots ou un trait d'union ?
Il n'y a pas de règle absolue : vérifie dans un dictionnaire. Tendance : les composés très courants finissent par s'écrire en un mot.
> toothbrush, bedroom, website · bus stop, credit card, swimming pool · mother-in-law, passer-by
## L'accent : sur le premier élément
> a **BUS** stop · a **TOOTH**brush · a **SWIM**ming pool · a **CREDIT** card
## Les adjectifs composés
|Structure|Exemples|
|nombre + nom (au singulier !)|a **ten-minute** walk, a **two-hour** meeting, a **five-star** hotel, a **ten-pound** note|
|nombre + year + old|a **five-year-old** girl (une fillette de cinq ans)|
|adjectif / adverbe + participe passé|**well-known**, **well-paid**, **badly-behaved**, **old-fashioned**|
|adjectif + nom + -ed|**blue-eyed**, **open-minded**, **left-handed**, **short-sleeved**|
|nom + participe présent|**time-consuming**, **record-breaking**, **eye-catching**, **English-speaking**|
|nom + adjectif|**world-famous**, **duty-free**, **user-friendly**|
! Pas de -s dans un adjectif composé, même avec un nombre : ✗ a ten-minutes walk → ✓ a **ten-minute** walk. (Autre tournure : _ten minutes' walk_.)
! ✗ a five years old girl → ✓ a **five-year-old** girl ; mais : the girl is **five years old** (pas de trait d'union après le verbe).
## Trait d'union : devant le nom seulement
> a **well-known** actor → the actor is **well known**
> an **up-to-date** list → the list is **up to date**
> a **long-term** plan → in the **long term**
## L'accent des adjectifs composés : souvent sur le second élément
> well-**KNOWN**, old-**FASH**ioned, open-**MIND**ed, bad-**TEM**pered
`,
    ex: [
      { t: 'fix', sk: 'V', s: "It's a ten-minutes walk from here.", a: ["It's a ten-minute walk from here.", 'It is a ten-minute walk from here.', "It's ten minutes' walk from here.", 'It is ten minutes’ walk from here.', "It is ten minutes' walk from here.", 'It’s ten minutes’ walk from here.'], why: "Un adjectif composé ne prend jamais de -s : _a ten-**minute** walk_. Variante : _ten minutes' walk_ (génitif)." },
      { t: 'fix', sk: 'V', s: 'She has a five years old daughter.', a: ['She has a five-year-old daughter.', 'She has a daughter who is five years old.', 'She has a daughter aged five.', 'She has a daughter of five.'], why: "Devant le nom : _a five-**year**-old daughter_ (traits d'union, pas de s). Après le verbe : _she is five years old_." },
      { t: 'fix', sk: 'V', s: 'We went to a clothes shop and then to a shoes shop.', a: ['We went to a clothes shop and then to a shoe shop.'], why: "Le premier nom d'un composé reste au **singulier** : _a shoe shop_. _Clothes_ est une exception, car il n'a pas de singulier." },
      { t: 'gap', sk: 'V', q: 'It was a ___ meeting and everyone was exhausted. (de deux heures)', a: ['two-hour', '2-hour'], why: "Nombre + nom au singulier, avec trait d'union : _a two-hour meeting_." },
      { t: 'gap', sk: 'V', q: 'Can you pass me that empty ___, please? (tasse à café, le récipient)', a: ['coffee cup', 'coffee mug', 'coffee-cup'], why: "Le récipient : nom composé _a coffee cup_. _A cup of coffee_ désignerait une tasse **remplie** de café." },
      { t: 'mcq', sk: 'V', q: 'Que désigne _a wine glass_ ?', o: ['Un verre à vin (le récipient)', 'Un verre de vin (rempli)', 'Du vin en bouteille de verre'], a: 0, why: "Dans un nom composé, le premier nom précise le second : un verre **pour** le vin.", ow: ['', "Un verre rempli de vin se dit _a glass of wine_.", "Le nom principal est _glass_ (le verre), et il s'agit d'un verre à boire."] },
      { t: 'mcq', sk: 'W', q: 'Quelle phrase est correcte ?', o: ['He is a well-known actor.', 'He is a well-knowns actor.', 'He is a well known-actor.'], a: 0, why: "Devant un nom, l'adjectif composé prend un trait d'union entre ses deux éléments : _a well-known actor_.", ow: ['', "Un adjectif ne prend jamais de -s en anglais.", "Le trait d'union relie _well_ et _known_, pas _known_ et _actor_."] },
      { t: 'sort', sk: 'W', q: "Trait d'union ou non ?", cats: ["Avec trait d'union", "Sans trait d'union"], items: [
        ['a well known writer', 0, 'Devant le nom : well-known.'], ['the writer is well known', 1, 'Après le verbe : pas de trait d’union.'],
        ['a three star hotel', 0, 'three-star hotel.'], ['the hotel has three stars', 1, 'Simple groupe nominal.'],
        ['a long term plan', 0, 'long-term plan.'], ['in the long term', 1, 'Locution : pas de trait d’union.'],
        ['an up to date list', 0, 'up-to-date list.'], ['the list is up to date', 1, 'Après le verbe.'],
      ], why: "Les adjectifs composés prennent des traits d'union **devant** le nom ; après le verbe ou dans une locution, on les écrit sans." },
      { t: 'stress', sk: 'L', say: 'toothbrush', syl: ['tooth', 'brush'], a: 0, why: "Nom composé : accent sur le **premier** élément, **TOOTH**brush (/ˈtuːθbrʌʃ/)." },
      { t: 'stress', sk: 'L', say: 'well-known', syl: ['well-', 'known'], a: 1, ctx: 'a well-known actor', why: "Adjectif composé : accent principal sur le **second** élément, well-**KNOWN** (/ˌwelˈnəʊn/)." },
      { t: 'wordform', sk: 'V', q: "He's very ___; he's happy to listen to every point of view.", root: 'MIND', a: ['open-minded', 'broad-minded'], why: "Adjectif + nom + **-ed** : _open-minded_ (ouvert d'esprit), comme blue-eyed, left-handed." },
      { t: 'trans', sk: 'W', fr: 'une promenade de dix minutes', a: ['a ten-minute walk', 'a 10-minute walk', "ten minutes' walk", 'ten minutes’ walk', 'a ten-minute stroll'], keys: ['minute'], why: "Nombre + nom **singulier** avec trait d'union : _a ten-minute walk_." },
    ],
  },
];
