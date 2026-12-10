/* Page connexion : validation du formulaire et affichage du mot de passe (connexion simulée, site fictif). */
(function () {
  const motDePasse = document.querySelector("#motDePasse");
  const bascule = document.querySelector("#afficher-mdp");
  bascule.addEventListener("click", () => {
    const visible = motDePasse.type === "text";
    motDePasse.type = visible ? "password" : "text";
    bascule.setAttribute("aria-pressed", String(!visible));
    bascule.textContent = visible ? "Afficher" : "Masquer";
  });

  window.Formulaire.brancher(
    document.querySelector("#connexion"),
    window.Utils.validerConnexion,
    ({ email }) => `Connexion simulée pour ${email.trim()} : aucun compte n'existe réellement sur ce site fictif.`
  );
})();
