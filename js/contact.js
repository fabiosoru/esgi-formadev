/* Page contact : validation du formulaire (aucun envoi réel, site fictif). */
(function () {
  window.Formulaire.brancher(
    document.querySelector("#contact"),
    window.Utils.validerContact,
    ({ nom }) => `Merci ${nom.trim()}, votre message a bien été pris en compte. Nous vous répondrons sous 48 h (site fictif : aucun e-mail n'est envoyé).`
  );
})();
