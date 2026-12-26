import "./style.css";
import { catalogue } from "./catalogue.ts"; 
import { estTri, formatPrix, trierProduits, panierVersTexte, texteVersPanier } from "./outils.ts";
import type { LignePanier, Produit, Tri } from "./types.ts";
import { ajouterAuPanier, retirerDuPanier, changerQuantite, nombreArticles, quantiteDans, codeValide, resumeCommande, CODE_PROMO, POURCENTAGE_REMISE } from "./panier.ts";


function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
  }
  return element;
}
const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const messageVide = trouver<HTMLParagraphElement>("#panier-vide");
const boutonVider = trouver<HTMLButtonElement>("#vider-panier");
const choixTri = trouver<HTMLSelectElement>("#tri");
const formPromo = trouver<HTMLFormElement>("#form-promo");
const champCode = trouver<HTMLInputElement>("#code-promo");
const messagePromo = trouver<HTMLParagraphElement>("#message-promo");
const zoneSousTotal = trouver<HTMLSpanElement>("#sous-total");
const zoneRemise = trouver<HTMLSpanElement>("#remise");
const zoneLivraison = trouver<HTMLSpanElement>("#livraison");

let codePromo = "";
let tri: Tri = "aucun";
const CLE_PANIER = "boutique-panier";

function chargerPanier(): LignePanier[] {
  try {
    return texteVersPanier(localStorage.getItem(CLE_PANIER), catalogue);
  } catch {
    return [];
  }
}

function sauvegarderPanier(): void {
  try {
    localStorage.setItem(CLE_PANIER, panierVersTexte(panier));
  } catch {
    // stockage indisponible : on continue sans sauvegarde
  }
}

let panier: LignePanier[] = chargerPanier();

function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formatPrix(produit.prix);

  const reste = produit.stock - quantiteDans(panier, produit.id);

  const stock = document.createElement("p");
  stock.className = "stock";

  const bouton = document.createElement("button");
  bouton.type = "button";

  if (produit.stock === 0) {
    stock.textContent = "Rupture de stock";
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  } else if (reste === 0) {
    stock.textContent = "Tout le stock est dans votre panier";
    bouton.textContent = "Stock atteint";
    bouton.disabled = true;
  } else if (reste <= 3) {
    stock.textContent = `Plus que ${reste} disponible(s)`;
    bouton.textContent = "Ajouter au panier";
  } else {
    stock.textContent = `En stock : ${reste}`;
    bouton.textContent = "Ajouter au panier";
  }

  bouton.addEventListener("click", () => {
    panier = ajouterAuPanier(panier, produit);
    rafraichir();
  });

  carte.append(titre, prix, stock, bouton);
  return carte;
}
function produitsAffiches(): Produit[] {
  const categorie = filtreCategorie.value;
  const texte = champRecherche.value.trim().toLowerCase();

  const filtres = catalogue.filter((produit) => {
    const bonneCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const bonNom = produit.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return trierProduits(filtres, tri);
}
function afficherCatalogue(): void {
  const produits = produitsAffiches();

  if (produits.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...produits.map(creerCarte));
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");

  const moins = document.createElement("button");
  moins.type = "button";
  moins.textContent = "-";
  moins.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, -1);
    rafraichir();
  });

  const quantite = document.createElement("span");
  quantite.textContent = ` ${ligne.quantite} `;

  const plus = document.createElement("button");
  plus.type = "button";
  plus.textContent = "+";
  plus.disabled = ligne.quantite >= ligne.produit.stock;
  plus.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, 1);
    rafraichir();
  });

  const detail = document.createElement("span");
  detail.textContent = ` ${ligne.produit.nom} : ${formatPrix(
    ligne.produit.prix * ligne.quantite
  )} `;

  const retirer = document.createElement("button");
  retirer.type = "button";
  retirer.textContent = "Retirer";
  retirer.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    rafraichir();
  });

  li.append(moins, quantite, plus, detail, retirer);
  return li;
}

function afficherPanier(): void {
  listePanier.replaceChildren(...panier.map(creerLignePanier));
  compteur.textContent = String(nombreArticles(panier));

  const resume = resumeCommande(panier, codePromo);
  zoneSousTotal.textContent = formatPrix(resume.sousTotal);
  zoneRemise.textContent = formatPrix(resume.remise);
  zoneLivraison.textContent =
    resume.livraison === 0 ? "Offerte" : formatPrix(resume.livraison);
  zoneTotal.textContent = formatPrix(resume.total);

  const vide = panier.length === 0;
  messageVide.hidden = !vide;
  boutonVider.disabled = vide;
  sauvegarderPanier();
}

function rafraichir(): void {
  afficherCatalogue();
  afficherPanier();
}
boutonVider.addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment vider le panier ?")) {
    panier = [];
    rafraichir(); 
  }
});
champRecherche.addEventListener("input", afficherCatalogue);
filtreCategorie.addEventListener("change", afficherCatalogue);
choixTri.addEventListener("change", () => {
  if (estTri(choixTri.value)) {
    tri = choixTri.value;
    afficherCatalogue();
  }
});
formPromo.addEventListener("submit", (evenement) => {
  evenement.preventDefault();

  if (codeValide(champCode.value)) {
    codePromo = champCode.value;
    messagePromo.textContent = `Code ${CODE_PROMO} appliqué : ${POURCENTAGE_REMISE} % de remise.`;
  } else {
    codePromo = "";
    messagePromo.textContent = "Code inconnu.";
  }
  afficherPanier();
});
rafraichir(); 