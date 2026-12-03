# Guide de rédaction du contenu « The King's English »

Public : francophones qui parlent déjà anglais (B1 → C2) et veulent progresser.
Toutes les explications (`why`, `ow`, `sub`, consignes, corps des leçons) sont **en français**, claires et concrètes.
L'anglais doit être **naturel, correct, idiomatique** (britannique par défaut, signaler les variantes US).
Aucune IA dans l'appli : tout est corrigé localement, donc les réponses acceptées doivent être exhaustives.

## Mise en forme (dans `q`, `why`, `body`…)
- `**gras**`, `_italique_`, `___` (3 soulignés ou plus) = un blanc affiché.
- Dans `body` (leçons) : `## Titre`, `> exemple anglais (traduction facultative entre parenthèses)`, `! piège à retenir`, tableaux `|col|col|` (une ligne = une rangée, la 1re rangée = en-tête), paragraphes simples.

## Leçon
```js
{ id: 'unique-id', cat: 'gram'|'vocab'|'spell'|'pron'|'pro'|'conv', lvl: 'B1'|'B2'|'C1'|'C2', sk: 'G'|'V'|'L'|'R'|'W',
  title: 'Titre FR court', sub: 'Sous-titre accrocheur', body: `…cours complet…`, ex: [ …10 à 14 exercices… ] }
```
Le corps doit être un **vrai cours** (règles, exemples, pièges des francophones, tableau récapitulatif) : 25 à 45 lignes.

## Types d'exercices (champs obligatoires)
Champs communs facultatifs : `sk` (compétence G grammaire, V vocabulaire, L écoute, R lecture, W écriture), `lvl`.
**Tout exercice noté a un `why`** (explication de la bonne réponse). Les `mcq`/`listen` ont aussi `ow` :
tableau de même longueur que `o`, `''` à l'index de la bonne réponse, et pour chaque mauvaise option une phrase
qui explique **pourquoi elle est fausse**.

| type | champs |
|---|---|
| `mcq` | `q`, `o` (2–4 options, distinctes), `a` (index), `why`, `ow` |
| `gap` | `q` avec `___`, `a` (tableau de toutes les réponses acceptées), `why`, `hint` facultatif |
| `spot` | `s` (phrase), `bad` (indices des mots fautifs, découpage par espaces, 0 = premier mot ; `[]` si correcte), `fix`, `why` |
| `order` | `q`, `o` (éléments dans le BON ordre), `why` |
| `match` | `q`, `pairs` ([[gauche, droite], …] au moins 4) |
| `listen` | `say` (texte lu par la synthèse vocale) ou `dlg` ([{who:'A'|'B', name, t}]), `q`, `o`, `a`, `why`, `ow` |
| `dict` | `say`, `gaps` (indices des mots à compléter), `why` |
| `pairs` | `w` (2–3 mots proches à l'oral), `a` (index du mot prononcé), `why` |
| `trans` | `fr`, `a` (traductions acceptées), `keys` (mots-clés présents dans TOUTES les réponses), `why` |
| `rewrite` | `task`, `src`, `a`, `keys`, `why` |
| `write` | `prompt`, `min`, `max`, `must` (expressions présentes dans le modèle), `model` |
| **`cloze`** | `q` (consigne), `text` avec `{1}`, `{2}`… (dans l'ordre, `\n` = paragraphe), `gaps`: [{ `o`, `a`(index), `why` } (liste) ou { `a`: [réponses tapées], `why` }] |
| **`wordform`** | `q` avec `___`, `root` (mot de base en MAJUSCULES), `a` (formes acceptées), `why` |
| **`sort`** | `q`, `cats` (2–4 catégories), `items`: [[texte, indexCatégorie, why facultatif], …] (6 à 10, distincts), `why` |
| **`stress`** | `say` (mot), `syl` (syllabes écrites, concaténées = le mot), `a` (index de la syllabe accentuée), `why`, `ctx` facultatif |
| **`fix`** | `s` (phrase fautive), `a` (corrections acceptées, toutes différentes de `s`), `keys` facultatif, `why` |
| **`find`** | `text` (court texte), `q` (« Touche le mot qui signifie… »), `w` (mot exact tel qu'écrit dans le texte, ou tableau), `why` |
| **`shadow`** | `say` (phrase à répéter), `tip` (conseil de prononciation : liaisons, accent, intonation) |
| **`retell`** | `say` (ou `dlg`), `keys` : [[variantes d'une idée clé], …] (3–5 idées), `model` (résumé modèle), `why`, `q` facultatif |
| Vrai/Faux/Non mentionné | `mcq` avec `o: ['True', 'False', 'Not given']` |

Groupes (dans les thèmes) : `read` {title, text, src?, qs:[…]}, `listenset` {say|dlg, intro?, qs:[listen sans say]}.

## Qualité exigée
- Variété : chaque leçon mélange au moins 5 types différents, dont au moins 2 des nouveaux types (en gras ci-dessus).
- Pièges réels des francophones (faux amis, calques, prépositions, temps…).
- Distracteurs plausibles ; une seule bonne réponse indiscutable.
- `gap` / `wordform` / `trans` / `fix` : lister TOUTES les variantes correctes (contractions, synonymes, ordre).
- `spot`/`find` : la phrase est découpée par espaces, la ponctuation reste collée au mot.
- `stress` : vérifier l'accentuation dans un dictionnaire de référence (Cambridge/Oxford).

## Vérification (obligatoire avant de rendre)
`node tools/check-english.mjs` → doit afficher « Aucune erreur de structure ».
`node tools/check-english.mjs <nom_du_fichier> --list` → doit afficher « Explications manquantes : 0 » pour ton fichier.
`node -e "import('./www/js/english/data/<fichier>.js').then(m=>console.log(Object.keys(m)))"` doit marcher (syntaxe JS valide).
Ne modifie AUCUN autre fichier que celui qui t'est attribué. Ne fais ni commit ni push.
