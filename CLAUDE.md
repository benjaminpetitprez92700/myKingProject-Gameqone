# Consignes pour Claude — The King Game Arena

Ce fichier est lu automatiquement au début de chaque session. Il résume tout ce qu'il faut savoir sur le projet
et sur la façon de travailler avec Benjamin.

## Règles de travail

- **Toujours répondre en français**, simplement (Benjamin écrit souvent vite depuis son téléphone, avec des fautes de frappe : comprendre l'intention).
- À la fin de chaque tâche : **commit + push**, attendre la fin des builds, puis donner les deux liens :
  - Web : https://benjaminpetitprez92700.github.io/myKingProject-Gameqone/
  - APK : `https://github.com/benjaminpetitprez92700/myKingProject-Gameqone/releases/download/build-N/KingGameArena.apk`
    (N = numéro du run « Appli Android (APK) » ; les releases `ios-N` sont celles de l'iPhone).
- **Ne jamais commiter de secret.** La clé API Claude des joueurs reste dans le `localStorage` de l'appareil
  (`kga.claudeKey`), jamais dans le code.
- La sécurisation du keystore Android (`android/app/kinggamearena.keystore`, commité exprès pour que chaque APK
  s'installe par-dessus la précédente) est **reportée par Benjamin** : ne pas la changer sans qu'il le demande.
- Jeux : créer des jeux originaux ou « inspirés de » ; pas de copie d'un jeu, d'une boîte ou d'une marque précise
  (ex. le jeu de briques ne s'appelle pas « LEGO », ses modèles sont « inspirés des gammes du marché »).
- Avant de publier, tester dans un vrai navigateur (Playwright est préinstallé ; servir `www/` avec
  `python3 -m http.server 8766` lancé en arrière-plan, contexte `serviceWorkers: 'block'`,
  options Chromium `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` pour la 3D).
- À chaque modification de fichiers de `www/`, **incrémenter `CACHE` dans `www/sw.js`** (et ajouter les nouveaux
  fichiers à sa liste `FILES`), sinon les téléphones gardent l'ancienne version.

## Builds automatiques (GitHub Actions, sans aucun secret)

Chaque push déclenche :

| Workflow | Fichier | Résultat |
| --- | --- | --- |
| Appli Android (APK) | `.github/workflows/android.yml` | Release `build-N` avec `KingGameArena.apk` |
| Appli iPhone (IPA) | `.github/workflows/ios.yml` | Release `ios-N` (IPA non signée, à installer avec Sideloadly/AltStore) |
| Version web (GitHub Pages) | `.github/workflows/pages.yml` | Site publié ; **ne se lance que sur la branche listée dans `branches:`** |

Si aucun workflow ne démarre après un push :
`gh api -X POST repos/benjaminpetitprez92700/myKingProject-Gameqone/actions/workflows/{android,pages,ios}.yml/dispatches -f ref=<branche>`

Suivre un build : `gh api "repos/benjaminpetitprez92700/myKingProject-Gameqone/actions/runs?head_sha=<sha>"`.
Attention : la liste des releases n'est pas triée par numéro, prendre le `run_number` du run Android.

## Technique

- Appli web en JavaScript « vanilla » (modules ES, pas de framework, pas d'étape de build) dans `www/`,
  emballée pour Android et iPhone avec **Capacitor** (`capacitor.config.json`, dossiers `android/` et `ios/`).
- 3D : Three.js r170 vendorisé dans `www/vendor/`. SDK Claude vendorisé : `www/vendor/anthropic-sdk.js`.
- Profils et sauvegardes : `localStorage` (`calot.save.v1`), voir `www/js/storage.js`.
- Menu et navigation : `www/js/app.js`. Chaque jeu a son dossier dans `www/js/<jeu>/`.
- Appels à Claude depuis l'appli : modèle économique `claude-sonnet-5-6` par défaut, `claude-opus-5-6` en option
  « précis » ; sorties structurées (`output_config.format` JSON schema) et `fallbacks: 'default'`.
- `npm run verify` doit passer (il est lancé par le build Android).

## Créer une NOUVELLE appli à partir de celle-ci

Recette qui a fait ses preuves (tout fonctionne sans secret ni compte payant) :

1. Nouveau dépôt GitHub (Benjamin le crée depuis le formulaire proposé par Claude), puis nouvelle session avec ce
   dépôt sélectionné. Si besoin, attacher aussi `benjaminpetitprez92700/myKingProject-Gameqone` pour copier les modèles.
2. Copier : `package.json` (adapter le nom et le script `verify`), `capacitor.config.json` (nouvel `appId`
   et `appName`), les trois workflows de `.github/workflows/`, puis générer `android/` et `ios/` avec
   `npx cap add android` / `npx cap add ios` (ou copier ceux-ci en renommant l'identifiant).
3. Adapter les workflows : nom du fichier APK, nom des releases, et la **branche** dans `pages.yml`.
4. Activer GitHub Pages en mode « GitHub Actions » dans les réglages du nouveau dépôt (Settings → Pages),
   à faire par Benjamin si l'API le refuse.
5. Créer une nouvelle clé de signature Android pour la nouvelle appli (ne pas réutiliser celle-ci).
