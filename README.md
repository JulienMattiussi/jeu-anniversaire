# jeu-merci

Jeu 100% front-end. Un cryptex a 6 molettes trone au centre de l'ecran ;
autour, 6 mini-jeux. Chaque mini-jeu resolu revele la bonne lettre de sa
molette. Composer la bonne combinaison declenche la sequence de fin.

React 19 + TypeScript, Vite, Tailwind CSS v4, Vitest.

## Demarrer

```bash
make install
make start
```

Le serveur de dev tourne sur http://localhost:2026.

## Commandes

| Commande | Effet |
|---|---|
| `make install` | Installe les dependances |
| `make start` | Serveur de dev |
| `make build` | Build de production |
| `make test` | Tests |
| `make check` | build + lint + typecheck + knip + tests |

Voir [AGENTS.md](AGENTS.md) pour la stack, l'arborescence et les conventions.
