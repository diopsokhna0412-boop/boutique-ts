# boutique-ts

Mini-boutique en HTML et TypeScript, sans bibliothèque : un catalogue de produits, une recherche, un filtre par catégorie, un tri et un panier avec total, avec des prix affichés en francs CFA.

Projet réalisé dans le cadre de l'atelier 1 du cours « Développement front React avec TypeScript » (chapitre 1, Du JavaScript au TypeScript), en deux parties.

## Partie 1 : la mini-boutique (étapes 0 à 10)

- Projet Vite TypeScript, structure HTML de la page (en-tête, filtres, grille de produits, panier)
- Types `Categorie` (union), `Produit` (avec `id` en lecture seule) et `LignePanier`
- Catalogue de six produits, typé
- Prix formatés en francs CFA avec `Intl.NumberFormat` (par exemple `25 000 F CFA`)
- Récupération sûre des éléments de la page, sans risque de `null`
- Affichage du catalogue sous forme de cartes (nom, prix, bouton)
- Produit épuisé : bouton « Épuisé » désactivé
- Logique du panier dans `panier.ts` : ajouter, retirer, nombre d'articles et total, sans jamais modifier le panier reçu
- Panier relié à la page : ajouter, retirer, total et compteur mis à jour
- Recherche par nom, sans tenir compte des majuscules ni des espaces autour
- Filtre par catégorie (vêtements, chaussures, accessoires, maison)
- Recherche et filtre combinables, sans vider le panier

Version rendue : tag `atelier-1`.

## Partie 2 : boutique enrichie (étapes 11 à 17)

- **Panier vide** : un message « Votre panier est vide. » et un bouton « Vider le panier » avec confirmation
- **Respect du stock** : impossible de mettre plus d'exemplaires qu'il n'y en a en stock, ni depuis la carte, ni avec le bouton +
- **Ligne de stock sur chaque carte** : « Rupture de stock », « Tout le stock est dans votre panier », « Plus que 2 disponible(s) » ou « En stock : 8 »
- **Quantités modifiables** : boutons + et - sur chaque ligne du panier ; une ligne à 0 disparaît
- **Tri du catalogue** : ordre du catalogue, prix croissant, prix décroissant, nom (A à Z), combinable avec la recherche et la catégorie
- **Livraison et code promo** : résumé de commande avec sous-total, remise, livraison et total
- **Panier gardé après rechargement** : enregistré dans `localStorage`, avec vérification de tout ce qui est relu

### Règles de la boutique

- Livraison : 2 000 F CFA, offerte si le montant après remise atteint 30 000 F CFA, et 0 F CFA si le panier est vide
- **Code promo à tester : `TERANGA10`** donne 10 % de remise sur le sous-total, arrondie au franc (accepté en minuscules et avec des espaces autour)

Version rendue : tag `atelier-1-partie-2`.

## Technologies

- [TypeScript](https://www.typescriptlang.org/), en mode strict et sans `any`
- [Vite](https://vite.dev/) (modèle `vanilla-ts`)
- HTML et CSS

## Prérequis

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

## Installation et lancement

```bash
npm create vite@latest boutique-ts -- --template vanilla-ts
cd boutique-ts
npm install
npm run dev
```

## Commandes

| Commande        | Rôle                                                  |
| --------------- | ----------------------------------------------------- |
| `npm install`   | Installe les dépendances                              |
| `npm run dev`   | Lance le serveur de développement                     |
| `npm run build` | Vérifie les types et construit le projet dans `dist/` |

## Structure du projet

```text
boutique-ts/
├── public/
│   └── favicon.svg       Icône de la page
├── src/
│   ├── catalogue.ts      Les six produits de la boutique
│   ├── main.ts           Affichage et événements (catalogue, panier, filtres, promo)
│   ├── outils.ts         formatPrix, tri des produits, sauvegarde du panier
│   ├── panier.ts         Logique du panier et de la commande (sans toucher à la page)
│   ├── style.css         Styles de la page
│   └── types.ts          Types Categorie, Produit, LignePanier, Tri et Resume
├── .gitignore            Fichiers non envoyés sur GitHub (node_modules, dist)
├── index.html            Structure de la page
├── package.json          Dépendances et commandes npm
├── package-lock.json     Versions exactes des dépendances
├── tsconfig.json         Configuration de TypeScript
└── README.md
```

Les dossiers `node_modules/` (dépendances installées par `npm install`) et `dist/` (résultat de `npm run build`) sont générés en local et ne sont pas envoyés sur GitHub.

## Principe de fonctionnement

Le panier est un tableau de lignes qui n'est jamais modifié directement. Les fonctions de `panier.ts` renvoient toujours un nouveau tableau, un nombre ou un résumé. Aucune fonction de `panier.ts` ou `outils.ts` n'utilise `document` : toute la logique est séparée de l'affichage.

Le programme suit le même cycle à chaque action : un événement (clic, saisie), le calcul du nouvel état (`panier = ...`), puis le réaffichage de la page.

## Auteur

Djibril Diallo, 2026
