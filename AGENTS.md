# jeu-merci

Jeu **100% front-end**. Un **cryptex a 6 molettes** trone au centre de l'ecran.
Autour de lui, **6 mini-jeux** en encarts. Chaque mini-jeu resolu **revele la
bonne lettre** de la molette qui lui est associee. Quand les 6 molettes affichent
la bonne combinaison, une **sequence de fin** se declenche (le mot secret par
defaut est `CADEAU`). Interface en **francais**. Partage la stack et les
conventions de `hidden-word` / `mix-my-names`.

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
│   └── secret.ts             # ALPHABET, SECRET, cycleLetter, isSolved
├── games/                    # Les 6 mini-jeux (un fichier par jeu)
│   ├── types.ts              # GameProps commun
│   ├── Reflexe.tsx           # Molette 1 : timing de reaction
│   ├── Memoire.tsx           # Molette 2 : sequence facon Simon
│   ├── Devinette.tsx         # Molette 3 : plus haut / plus bas
│   ├── Equilibre.tsx         # Molette 4 : curseur chaud / froid
│   ├── Chifoumi.tsx          # Molette 5 : pierre-feuille-ciseaux
│   └── Cible.tsx             # Molette 6 : cliquer la cible
├── Wheel.tsx                 # Une molette du cryptex
├── Cryptex.tsx               # Les 6 molettes + verrou
├── Encart.tsx                # Cadre d'un mini-jeu (titre, indice de lettre)
├── Ending.tsx                # Sequence de fin (confettis + message)
├── App.tsx                   # Composition, etat global, cablage jeux <-> molettes
├── main.tsx                  # Point d'entree
├── index.css                 # Import Tailwind + animations
└── vite-env.d.ts             # Types Vite
public/
└── favicon.svg               # Favicon
tests/
├── setup.ts                  # Setup Testing Library (jest-dom)
├── unit/                     # Vitest - logique pure (secret)
└── component/                # Vitest + Testing Library (jeux, App)
```

---

## Le concept, en detail

- **Mot secret** (`src/lib/secret.ts`) : `SECRET` est un tableau de 6 lettres.
  `isSolved` compare la combinaison courante au secret ; `cycleLetter` fait
  tourner une molette d'un cran (A-Z, cyclique).
- **Molettes** (`src/Wheel.tsx`, `src/Cryptex.tsx`) : chaque molette affiche une
  lettre et deux boutons (haut / bas). Les 6 molettes forment le cryptex.
- **Mini-jeux** (`src/games/`) : chacun recoit `GameProps` (`onSolve`, `solved`).
  Quand il est gagne, il appelle `onSolve()` une seule fois. L'encart associe
  affiche alors la lettre attendue comme **indice**.
- **Cablage** (`src/App.tsx`) : chaque mini-jeu est associe a une molette. Gagner
  le jeu i revele la lettre `SECRET[i]`. Le joueur compose ensuite la combinaison
  a la main. Resoudre un jeu n'ecrit pas la lettre a la place du joueur.
- **Fin** (`src/Ending.tsx`) : declenchee des que `isSolved` devient vrai.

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
  uniquement ; ne jamais paraphraser le code. (Un hook signale tout commentaire
  ajoute dans `src/`.)

### Tests
- **Logique pure entierement testee** (`src/lib/`).
- **Tests de composants** sur les interactions cles via Testing Library.

### Accessibilite
- Tout cliquable est un bouton/lien avec libelle accessible ; champs avec label
  ou `aria-label` ; focus clavier visible ; ne jamais coder l'information par la
  seule couleur.

### Qualite (avant de considerer une tache terminee)
- `make check` doit passer (build + lint + typecheck + knip + tests).

---

## Commandes (Makefile)

| Commande | Effet |
|---|---|
| `make install` | Installe les dependances |
| `make start` | Serveur de dev (http://localhost:2026) |
| `make build` | Build de production |
| `make lint` | ESLint |
| `make knip` | Detecte fichiers / exports / dependances inutilises |
| `make format` | Formate avec Prettier |
| `make typecheck` | Verifie les types |
| `make test` | Tests unitaires et composants |
| `make fix` | Format + lint |
| `make check` | build + lint + typecheck + knip + tests |

---

## Conventions globales du depot

- **Code en anglais** : commentaires, identifiants, noms de variables et de
  fonctions. Seules les valeurs affichees a l'utilisateur sont en francais.
- **Commits** : pas de trailer `Co-Authored-By`. Auteur = le compte git de
  YavaDeus uniquement. Vaut aussi pour les descriptions de pull request.
- **Typographie** : ne jamais introduire de tiret long (em-dash ou en-dash) dans
  le code, les chaines, les commentaires ou la doc. Utiliser un tiret ASCII `-`,
  deux-points, parentheses, ou reformuler.
