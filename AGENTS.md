# jeu-anniversaire

Jeu **100% front-end**, offert pour **remercier les personnes qui ont fait un
cadeau d'anniversaire**. Un **cryptex vertical** trone au centre ; autour de lui,
**cinq parchemins** poses sur une table de bois, chacun scelle d'un cachet de
cire. Chaque parchemin cache un mini-jeu ; le resoudre **revele une lettre**. En
composant la bonne combinaison sur les molettes, le joueur ouvre le cryptex et
declenche la sequence de fin.

> **Le mot secret est `MERCI`.** Le nom public du projet est volontairement
> `jeu-anniversaire` (et non `jeu-merci`) pour ne pas trahir le mot dans l'onglet
> du navigateur ni dans l'apercu de lien (Open Graph). **Ne jamais exposer
> « merci » dans les meta publiques, le titre, l'OG ou la description.** Le dossier
> local peut s'appeler `jeu-merci` ; tout ce qui est public dit `jeu-anniversaire`.

Interface en **francais**. Stack et conventions partagees avec `hidden-word` /
`mix-my-names`.

---

## Stack technique

| Outil | Usage |
|---|---|
| React 19 + TypeScript | UI |
| Vite | Build / dev server (port **2026**) |
| Tailwind CSS v4 | Styles (via `@tailwindcss/vite`, pas de config JS) |
| Vitest + Testing Library | Tests unitaires et composants |
| Prettier | Formatage |
| ESLint (typescript-eslint) | Linting |
| Knip | Detection des fichiers / exports / dependances inutilises |

---

## Arborescence

```
src/
├── lib/                      # Logique pure, zero React (entierement testee)
│   ├── secret.ts             # ALPHABET, SECRET (M E R C I), cycleLetter, isSolved
│   ├── morse.ts              # MORSE, normalizeLetter, toMorse
│   └── picross.ts            # PICROSS_SOLUTION (la lettre E), clues, gridsEqual...
├── games/                    # Les 5 mini-jeux (un fichier par jeu) + GameProps
│   ├── types.ts              # GameProps { solved, onSolve }
│   ├── Morse.tsx             # revele M : decoder le morse d'AMITIE, 2e lettre
│   ├── Picross.tsx           # revele E : nonogramme dessinant un E
│   ├── Devinette.tsx         # revele R : enigme homophone (aire / ere / erre)
│   ├── Taquin.tsx            # revele C : taquin 3x3, image = C gothique + angelots
│   └── Comptage.tsx          # revele I : lettre apparaissant 13 fois dans un texte
├── Emblem.tsx                # Embleme epee + bouclier (cachets, cryptex, favicon)
├── Wheel.tsx                 # Une molette du cryptex (bande horizontale)
├── Cryptex.tsx               # Barillet vertical + rails + compartiment
├── Encart.tsx                # Cadre parchemin d'un jeu (cachet, coche, tilt)
├── Ending.tsx                # Sequence de fin (voile, parchemin deplie, cotillons)
├── App.tsx                   # Composition, etat global, cablage jeux <-> molettes
├── main.tsx                  # Point d'entree
├── index.css                 # Tailwind + polices + textures + animations
└── vite-env.d.ts
public/
├── favicon.svg               # Embleme epee + bouclier
├── wood.svg                  # Texture bois procedurale (feTurbulence)
├── parchment.svg             # Texture parchemin procedurale
├── og.html                   # Source de la carte Open Graph (a rendre en PNG)
├── og-image.png              # Carte OG 1200x630 (sans spoiler)
└── fonts/                    # CloisterBlack.ttf, Deuxieme_Rang(.otf/_Italic), LearningCurve.ttf
tests/
├── setup.ts
├── unit/                     # secret, morse, picross
└── component/                # App (affichage + parcours gagnant)
```

---

## Le concept, en detail

- **Mot secret** (`src/lib/secret.ts`) : `SECRET = ['M','E','R','C','I']`,
  5 molettes. `isSolved` compare la combinaison au secret ; `cycleLetter` fait
  tourner une molette d'un cran (A-Z cyclique).
- **Molettes** (`src/Wheel.tsx`, `src/Cryptex.tsx`) : le cryptex est **vertical**
  (axe vertical). Chaque anneau est une **bande horizontale** ; les lettres
  defilent lateralement (voisines a gauche / droite), la courbure du cylindre est
  horizontale. Capuchons en haut / bas, rails a gauche / droite portant les points
  de couleur (un par jeu), et un **compartiment** en bas dont le couvercle s'ouvre
  a la resolution. Lettres en police **Cloister Black**.
- **Mini-jeux** (`src/games/`) : chacun recoit `GameProps` (`onSolve`, `solved`)
  et appelle `onSolve()` une fois gagne. Les jeux a saisie valident une lettre
  via `normalizeLetter`. Mapping index -> lettre revelee = `SECRET[i]` :
  Morse=M, Picross=E, Devinette=R, Taquin=C, Comptage=I.
- **Encart** (`src/Encart.tsx`) : parchemin (fond texture + bords irreguliers via
  filtre SVG `#jm-rough`), cachet de cire numerote remplace par l'**embleme**
  (`Emblem`), titre en Cloister, texte d'indice en **Deuxieme Rang** italique.
  A la resolution : un **cachet de cire avec la lettre** est **tamponne** (anim
  d'impact) et une **grosse coche verte tracee main** recouvre le parchemin. Le
  contour du parchemin ne change pas. Chaque encart a une legere rotation / un
  decalage fixes (aspect « pose a la va-vite »).
- **Placement** (`src/App.tsx`) : deux colonnes flex centrees verticalement de
  part et d'autre du cryptex (`LEFT`, `RIGHT` referencent les index de jeux). En
  mobile, le cryptex passe en premier (`order-first`).
- **Fin** (`src/Ending.tsx`) : des que `isSolved` est vrai, un voile s'assombrit
  sur le codex ouvert, un parchemin **se deplie** (`jm-unroll`) avec le message
  « Merci a vous. » (Cloister) et « Je vous adore trop. » (Deuxieme Rang), pendant
  que les **cotillons** tombent. Bouton Rejouer.

---

## Assets & polices

- **Polices embarquees** (`public/fonts/`, chargees via `@font-face` dans
  `index.css`) : **Cloister Black** (titres, lettres du cryptex, boutons Ok),
  **Deuxieme Rang** (textes d'indice, italique dispo). `LearningCurve.ttf` reste
  present (essai precedent, non utilise par defaut).
- **Textures** bois et parchemin generees en SVG procedural (`feTurbulence`),
  servies depuis `public/`. Aucune dependance reseau : 100% local.
- **Embleme** epee + bouclier : composant `Emblem` (React) partage par les
  cachets et le cryptex, et duplique en statique dans `favicon.svg` / `og.html`.
- **Carte OG** : `public/og.html` est la source ; on la rend en PNG 1200x630
  (`public/og-image.png`) via Chrome headless. Elle ne montre **pas** les lettres
  (cachets a l'embleme) pour ne rien divulguer.

---

## Contraintes techniques

- **100% front-end** : aucun appel serveur, pas de backend.
- **Pas de SSR** : Vite SPA. Ne pas introduire Next.js ou Remix.
- **Alias `@/`** pointe vers `src/`. Toujours l'utiliser pour les imports
  internes, jamais de chemins relatifs `../../`.
- **Tailwind v4** : `@import 'tailwindcss'` dans le CSS, pas de
  `tailwind.config.js`.
- **TypeScript strict** : `noUnusedLocals`, `noUnusedParameters`,
  `noUncheckedIndexedAccess` actives. Ne pas les desactiver.
- `Math.random` uniquement dans des fonctions **au niveau module** (regle de
  purete react-hooks : pas d'appel impur dans le corps d'un composant).

---

## Regles de developpement

### Structure
- `src/lib/` : logique pure, zero import React.
- `src/games/` : un mini-jeu autonome par fichier.
- **Taille des fichiers** : viser < ~300 lignes ; au-dela, decouper.

### Qualite du code
- **Factoriser, ne pas dupliquer** : extraire les helpers reutilisables.
- **Pas de code mort** : tout export doit etre utilise ou teste. `make knip`
  doit rester vert.
- **Pas de commentaires de decoration** : expliquer le pourquoi / le non-evident
  uniquement. (Un hook signale tout commentaire ajoute dans `src/`.)

### Tests
- **Logique pure entierement testee** (`src/lib/`).
- **Tests de composants** sur les interactions cles via Testing Library.

### Accessibilite
- Tout cliquable est un bouton / lien avec libelle accessible ; champs avec label
  ou `aria-label` ; ne jamais coder l'information par la seule couleur.

### Qualite (avant de considerer une tache terminee)
- `make check` doit passer (build + lint + typecheck + knip + tests).

---

## Commandes (Makefile)

| Commande | Effet |
|---|---|
| `make install` | Installe les dependances |
| `make start` | Serveur de dev (http://localhost:2026) |
| `make build` | Build de production |
| `make preview` | Previsualise le build |
| `make lint` | ESLint |
| `make knip` | Detecte fichiers / exports / dependances inutilises |
| `make format` | Formate avec Prettier |
| `make typecheck` | Verifie les types |
| `make test` | Tests unitaires et composants |
| `make fix` | Format + lint |
| `make check` | build + lint + typecheck + knip + tests |

### Regenerer la carte OG

```bash
make start
# dans un autre terminal :
google-chrome --headless --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,630 --screenshot=/tmp/og2x.png http://localhost:2026/og.html
convert /tmp/og2x.png -resize 1200x630 public/og-image.png
```

---

## Conventions globales du depot

- **Code en anglais** : commentaires, identifiants, noms de variables et de
  fonctions. Seules les valeurs affichees a l'utilisateur sont en francais.
- **Commits** : pas de trailer `Co-Authored-By`. Auteur = le compte git de
  YavaDeus uniquement. Vaut aussi pour les descriptions de pull request.
- **Typographie** : ne jamais introduire de tiret long (em-dash ou en-dash) dans
  le code, les chaines, les commentaires ou la doc. Utiliser un tiret ASCII `-`,
  deux-points, parentheses, ou reformuler.
