<p align="center">
  <img src="public/og-image.png" alt="jeu-anniversaire : cinq cachets de cire et un cryptex" width="720" />
</p>

<h1 align="center">jeu-anniversaire</h1>

<p align="center">
  <em>Cinq enigmes a resoudre pour ouvrir le cryptex.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/100%25-front--end-f59e0b" alt="100% front-end" />
</p>

---

## Le pitch

Un **cryptex** medieval trone au centre de la table de bois. Autour de lui, cinq
**parchemins** poses a la va-vite, chacun scelle d'un cachet de cire. Chaque
parchemin cache une petite epreuve. La resoudre revele **une lettre**. A vous
de composer la bonne combinaison sur les molettes du cryptex : quand le mot
secret s'aligne, le compartiment s'ouvre et livre son message.

Aucun serveur, aucune installation cote joueur : tout tourne dans le navigateur.

**En ligne :** [jeu-anniversaire.vercel.app](https://jeu-anniversaire.vercel.app)

---

## Les cinq epreuves

| Sceau | Epreuve | Ce qu'il faut faire |
|:---:|---|---|
| 🔵 | **Morse** | Decoder un signal en points et traits. |
| 🟠 | **Picross** | Un nonogramme dont la solution dessine une lettre. |
| 🔴 | **Devinette** | Une enigme a la reponse malicieuse. |
| 🟣 | **Taquin** | Un taquin glissant a reconstituer pour reveler une lettre gravee. |
| 🟢 | **Comptage** | Retrouver la lettre trahie par sa frequence dans un texte. |

Chaque victoire depose un **cachet de cire** frappe d'un baton d'epee et de
bouclier, puis une grosse coche vert-tracee-main valide le parchemin.

---

## L'ambiance

- **Cryptex physique** en laiton, molettes qui defilent, lettres gothiques.
- **Parchemins vieillis** aux bords irreguliers, poses avec de legeres
  rotations comme sur une vraie table.
- **Cachets de cire** en relief, couleur propre a chaque epreuve.
- **Sequence de fin** : le codex s'ouvre, un parchemin se deplie, les cotillons
  pleuvent.
- Polices **Cloister Black** (titres, cryptex) et **Deuxieme Rang** (indices
  manuscrits), embarquees localement.

---

## Demarrer

```bash
make install   # installe les dependances
make start     # serveur de dev sur http://localhost:2026
```

## Commandes

| Commande | Effet |
|---|---|
| `make install` | Installe les dependances |
| `make start` | Serveur de dev (http://localhost:2026) |
| `make build` | Build de production |
| `make preview` | Previsualise le build |
| `make test` | Tests unitaires et composants |
| `make lint` | ESLint |
| `make typecheck` | Verification des types |
| `make knip` | Fichiers / exports / dependances inutilises |
| `make fix` | Format + lint |
| `make check` | build + lint + typecheck + knip + tests |

---

## Stack technique

React 19 + TypeScript (strict) - Vite 8 - Tailwind CSS v4 - Vitest + Testing
Library - ESLint / Prettier / Knip. Logique pure entierement testee dans
`src/lib/`, mini-jeux autonomes dans `src/games/`.

Voir [AGENTS.md](AGENTS.md) pour l'arborescence detaillee et les conventions.

---

## Deploiement

Le projet est un SPA statique : `make build` produit `dist/`, servi tel quel par
[Vercel](https://vercel.com). Le nom public volontairement neutre
(`jeu-anniversaire`) evite de trahir le mot cache dans l'onglet ou l'apercu de
lien.

---

## Credits

- Police **Cloister Black** (blackletter) et **Deuxieme Rang** by Youssef
  Habchi, embarquees dans `public/fonts/`.
- Textures bois et parchemin generees en SVG procedural (`feTurbulence`).

Fait avec soin. 🗝️
