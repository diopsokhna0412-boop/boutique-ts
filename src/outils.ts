import type { LignePanier, Produit, Tri } from "./types.ts";
const formateur = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}
export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
    case "aucun":
      return [...produits];
  }
}

export function estTri(valeur: string): valeur is Tri {
  return (
    valeur === "aucun" ||
    valeur === "prix-croissant" ||
    valeur === "prix-decroissant" ||
    valeur === "nom"
  );
}
export function panierVersTexte(panier: LignePanier[]): string {
  return JSON.stringify(
    panier.map((ligne) => ({ id: ligne.produit.id, quantite: ligne.quantite }))
  );
}

function estObjet(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === "object" && valeur !== null;
}

export function texteVersPanier(
  texte: string | null,
  catalogue: Produit[]
): LignePanier[] {
  if (texte === null) {
    return [];
  }

  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return [];
  }

  if (!Array.isArray(donnees)) {
    return [];
  }

  const elements: unknown[] = donnees;
  const panier: LignePanier[] = [];

  for (const element of elements) {
    if (!estObjet(element)) {
      continue;
    }
    const id = element["id"];
    const quantite = element["quantite"];
    if (typeof id !== "number" || typeof quantite !== "number") {
      continue;
    }
    if (!Number.isInteger(quantite) || quantite <= 0) {
      continue;
    }

    const produit = catalogue.find((p) => p.id === id);
    if (!produit || produit.stock === 0) {
      continue;
    }
    if (panier.some((ligne) => ligne.produit.id === id)) {
      continue;
    }

    panier.push({ produit, quantite: Math.min(quantite, produit.stock) });
  }

  return panier;
}