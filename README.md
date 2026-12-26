# boutique-ts

Mini-boutique en HTML et TypeScript, sans bibliothèque : un catalogue de produits, une recherche, un filtre par catégorie et un panier avec total, avec des prix affichés en francs CFA.

Projet réalisé dans le cadre de l'atelier 1 du cours « Développement front React avec TypeScript » (chapitre 1, Du JavaScript au TypeScript).

## Fonctionnalités

- Affichage du catalogue sous forme de cartes (nom, prix, bouton)
- Prix formatés en francs CFA (par exemple `25 000 F CFA`)
- Produit épuisé : bouton « Épuisé » désactivé
- Panier : ajouter un produit, le retirer, voir le total et le nombre d'articles
- Recherche par nom, sans tenir compte des majuscules ni des espaces autour
- Filtre par catégorie (vêtements, chaussures, accessoires, maison)
- Recherche et filtre combinables, sans vider le panier

## Technologies

- [TypeScript](https://www.typescriptlang.org/), en mode strict et sans `any`
- [Vite](https://vite.dev/) (modèle `vanilla-ts`)
- HTML et CSS

## Prérequis

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

## Installation et lancement

```bash
git clone https://github.com/<votre-compte>/boutique-ts.git
cd boutique-ts
npm install
npm run dev
```

Ouvrez ensuite l'adresse affichée dans le terminal (par exemple `http://localhost:5173/`).

## Commandes

| Commande        | Rôle                                                  |
| --------------- | ----------------------------------------------------- |
| `npm install`   | Installe les dépendances                              |
| `npm run dev`   | Lance le serveur de développement                     |
| `npm run build` | Vérifie les types et construit le projet dans `dist/` |

## Principe de fonctionnement

Le panier est un tableau de lignes qui n'est jamais modifié directement. Les fonctions de `panier.ts` (`ajouterAuPanier`, `retirerDuPanier`, `nombreArticles`, `totalPanier`) renvoient toujours un nouveau tableau ou un nombre.

Le programme suit le même cycle à chaque action : un événement (clic, saisie), le calcul du nouvel état (`panier = ...`), puis le réaffichage de la page.

## Auteur

Djibril Diallo, 2026
