/* Fonctions pures, sans accès au DOM : testables avec Node. */
(function (root) {
  const normaliser = (texte) => String(texte).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

  const formaterPrix = (prix) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(prix);

  const formaterDuree = (heures) => `${String(heures).replace(".", ",")} h`;

  function filtrerFormations(liste, { categorie = "toutes", recherche = "", tri = "defaut" } = {}) {
    const q = normaliser(recherche);
    const resultat = liste.filter(
      (f) => (categorie === "toutes" || f.categorie === categorie) && normaliser(`${f.titre} ${f.resume}`).includes(q)
    );
    const tris = {
      "prix-asc": (a, b) => a.prix - b.prix,
      "prix-desc": (a, b) => b.prix - a.prix,
      duree: (a, b) => a.heures - b.heures
    };
    return tris[tri] ? resultat.sort(tris[tri]) : resultat;
  }

  const emailValide = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());

  // Panier : retrouve les formations à partir de leurs identifiants (les inconnus sont ignorés).
  const formationsDuPanier = (ids, catalogue) =>
    ids.map((id) => catalogue.find((f) => f.id === id)).filter(Boolean);

  const calculerTotal = (ids, catalogue) =>
    formationsDuPanier(ids, catalogue).reduce((total, f) => total + f.prix, 0);

  // Formulaire de contact : renvoie un message par champ invalide (objet vide si tout est correct).
  function validerContact({ nom = "", email = "", message = "" } = {}) {
    const erreurs = {};
    if (String(nom).trim().length < 2) erreurs.nom = "Indiquez votre nom (2 caractères minimum).";
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide, par exemple prenom@domaine.fr.";
    const longueur = String(message).trim().length;
    if (longueur < 10) erreurs.message = "Votre message doit contenir au moins 10 caractères.";
    else if (longueur > 1000) erreurs.message = "Votre message ne doit pas dépasser 1 000 caractères.";
    return erreurs;
  }

  // Formulaire de connexion : e-mail valide et mot de passe d'au moins 8 caractères.
  function validerConnexion({ email = "", motDePasse = "" } = {}) {
    const erreurs = {};
    if (!emailValide(email)) erreurs.email = "Indiquez une adresse e-mail valide, par exemple prenom@domaine.fr.";
    if (String(motDePasse).length === 0) erreurs.motDePasse = "Indiquez votre mot de passe.";
    else if (String(motDePasse).length < 8) erreurs.motDePasse = "Le mot de passe contient au moins 8 caractères.";
    return erreurs;
  }

  root.Utils = { normaliser, formaterPrix, formaterDuree, filtrerFormations, emailValide, formationsDuPanier, calculerTotal, validerContact, validerConnexion };
  if (typeof module !== "undefined") module.exports = root.Utils;
})(typeof window !== "undefined" ? window : globalThis);
