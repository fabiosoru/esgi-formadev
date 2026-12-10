import { describe, it, expect } from "vitest";
import Utils from "../js/utils.js";
import Catalogue from "../js/data.js";

const { filtrerFormations, formaterPrix, formaterDuree, emailValide, normaliser, formationsDuPanier, calculerTotal, validerContact, validerConnexion } = Utils;
const { FORMATIONS, CATEGORIES } = Catalogue;

describe("normaliser", () => {
  it("retire les accents et met en minuscules", () => {
    expect(normaliser("  Éléphant ")).toBe("elephant");
  });
});

describe("formaterPrix", () => {
  it("affiche des euros sans décimales", () => {
    expect(formaterPrix(690).replace(/\s/g, " ")).toBe("690 €");
  });
});

describe("formaterDuree", () => {
  it("utilise la virgule décimale", () => {
    expect(formaterDuree(3.5)).toBe("3,5 h");
  });
});

describe("emailValide", () => {
  it.each(["prenom@domaine.fr", " a.b@ecole.edu "])("accepte %s", (email) => {
    expect(emailValide(email)).toBe(true);
  });
  it.each(["", "prenom", "prenom@domaine", "a b@domaine.fr", "prenom@domaine.f"])("refuse « %s »", (email) => {
    expect(emailValide(email)).toBe(false);
  });
});

describe("filtrerFormations", () => {
  it("renvoie tout le catalogue sans filtre", () => {
    expect(filtrerFormations(FORMATIONS)).toHaveLength(FORMATIONS.length);
  });
  it("filtre par catégorie", () => {
    const front = filtrerFormations(FORMATIONS, { categorie: "front" });
    expect(front.length).toBeGreaterThan(0);
    expect(front.every((f) => f.categorie === "front")).toBe(true);
  });
  it("cherche sans tenir compte des accents ni de la casse", () => {
    const res = filtrerFormations(FORMATIONS, { recherche: "MODELISATION" });
    expect(res.map((f) => f.id)).toContain("sql");
  });
  it("trie par prix croissant", () => {
    const prix = filtrerFormations(FORMATIONS, { tri: "prix-asc" }).map((f) => f.prix);
    expect(prix).toEqual([...prix].sort((a, b) => a - b));
  });
  it("ne modifie pas le catalogue d'origine", () => {
    const avant = FORMATIONS.map((f) => f.id);
    filtrerFormations(FORMATIONS, { tri: "prix-desc" });
    expect(FORMATIONS.map((f) => f.id)).toEqual(avant);
  });
});

describe("cohérence du catalogue", () => {
  it("a des identifiants uniques", () => {
    const ids = FORMATIONS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it.each(FORMATIONS.map((f) => [f.id, f]))("%s : catégorie connue, prix positif, durée = somme des modules", (_, f) => {
    expect(CATEGORIES).toHaveProperty(f.categorie);
    expect(f.prix).toBeGreaterThan(0);
    expect(f.programme.reduce((t, m) => t + m.heures, 0)).toBe(f.heures);
  });
});

describe("panier", () => {
  it("retrouve les formations du panier dans l'ordre d'ajout et ignore les identifiants inconnus", () => {
    const liste = formationsDuPanier(["react", "inconnue", "javascript-moderne"], FORMATIONS);
    expect(liste.map((f) => f.id)).toEqual(["react", "javascript-moderne"]);
  });
  it("calcule le total des formations ajoutées", () => {
    expect(calculerTotal(["javascript-moderne", "react"], FORMATIONS)).toBe(690 + 990);
  });
  it("vaut 0 pour un panier vide", () => {
    expect(calculerTotal([], FORMATIONS)).toBe(0);
  });
});

describe("validerContact", () => {
  const valide = { nom: "Ada Lovelace", email: "ada@exemple.fr", message: "Bonjour, une question sur React." };
  it("accepte un formulaire complet", () => {
    expect(validerContact(valide)).toEqual({});
  });
  it("signale chaque champ vide", () => {
    expect(Object.keys(validerContact({}))).toEqual(["nom", "email", "message"]);
  });
  it("refuse une adresse e-mail invalide", () => {
    expect(validerContact({ ...valide, email: "ada@exemple" })).toHaveProperty("email");
  });
  it("refuse un message trop court", () => {
    expect(validerContact({ ...valide, message: "Salut" })).toHaveProperty("message");
  });
});

describe("validerConnexion", () => {
  it("accepte un e-mail valide et un mot de passe de 8 caractères", () => {
    expect(validerConnexion({ email: "ada@exemple.fr", motDePasse: "12345678" })).toEqual({});
  });
  it("signale les deux champs vides", () => {
    expect(Object.keys(validerConnexion({}))).toEqual(["email", "motDePasse"]);
  });
  it("refuse un mot de passe trop court", () => {
    expect(validerConnexion({ email: "ada@exemple.fr", motDePasse: "1234567" })).toHaveProperty("motDePasse");
  });
});
