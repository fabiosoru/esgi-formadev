/* Validation des formulaires (contact, connexion) : affiche les erreurs champ par champ. */
(function () {
  // valider(donnees) renvoie { champ: "message d'erreur" } ; onSucces est appelé si l'objet est vide.
  function brancherFormulaire(form, valider, onSucces) {
    const champs = [...form.querySelectorAll("[name]")];
    const statut = form.querySelector(".form-msg");

    function afficherErreurs(erreurs, seulement) {
      champs.forEach((champ) => {
        if (seulement && champ !== seulement) return;
        const erreur = erreurs[champ.name];
        const zone = form.querySelector(`#${champ.id}-erreur`);
        champ.setAttribute("aria-invalid", String(Boolean(erreur)));
        if (zone) zone.textContent = erreur || "";
      });
    }

    const donnees = () => Object.fromEntries(champs.map((c) => [c.name, c.value]));

    // Après une première erreur, le champ se revalide à chaque frappe.
    champs.forEach((champ) => champ.addEventListener("input", () => {
      if (champ.getAttribute("aria-invalid") === "true") afficherErreurs(valider(donnees()), champ);
    }));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const erreurs = valider(donnees());
      afficherErreurs(erreurs);
      const premier = champs.find((c) => erreurs[c.name]);
      if (premier) {
        statut.className = "form-msg is-error";
        statut.textContent = "Le formulaire contient des erreurs : corrigez les champs signalés.";
        premier.focus();
        return;
      }
      statut.className = "form-msg is-ok";
      statut.textContent = onSucces(donnees());
      form.reset();
      champs.forEach((c) => c.removeAttribute("aria-invalid"));
    });
  }

  window.Formulaire = { brancher: brancherFormulaire };
})();
