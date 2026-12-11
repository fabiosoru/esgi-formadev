/* Page contact : validation du formulaire (aucun envoi réel, site fictif). */
(function () {
  // Compteur de caractères du message (1 000 au maximum).
  const message = document.querySelector("#message");
  const compteur = document.querySelector("#message-compteur");
  const majCompteur = () => {
    compteur.textContent = `${message.value.length.toLocaleString("fr-FR")} / 1 000 caractères`;
  };
  message.addEventListener("input", majCompteur);
  document.querySelector("#contact").addEventListener("reset", () => setTimeout(majCompteur));

  window.Formulaire.brancher(
    document.querySelector("#contact"),
    window.Utils.validerContact,
    ({ nom }) => `Merci ${nom.trim()}, votre message a bien été pris en compte. Nous vous répondrons sous 48 h (site fictif : aucun e-mail n'est envoyé).`
  );
})();
