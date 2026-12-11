/* Page panier : liste des formations ajoutées, total et retrait. */
(function () {
  const { FORMATIONS } = window.CATALOGUE;
  const { formaterPrix, formaterDuree, formationsDuPanier, calculerTotal } = window.Utils;
  const { lire, retirer, vider, notifier } = window.Panier;
  const $ = (s) => document.querySelector(s);
  const echapper = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const ligne = (f) => `
    <li class="cart-item" data-testid="article-panier">
      <div class="cover cover--${f.couleur} cart-item__cover" aria-hidden="true">${echapper(f.sigle)}</div>
      <div class="cart-item__body">
        <h3><a href="formation.html?id=${f.id}">${f.titre}</a></h3>
        <p>${f.niveau} · ${formaterDuree(f.heures)}</p>
      </div>
      <span class="price">${formaterPrix(f.prix)}</span>
      <button class="btn btn--plain btn--sm" type="button" data-remove="${f.id}">Retirer<span class="sr-only"> ${f.titre} du panier</span></button>
    </li>`;

  function afficher() {
    const ids = lire();
    const formations = formationsDuPanier(ids, FORMATIONS);
    $("#panier-vide").hidden = formations.length > 0;
    $("#panier-plein").hidden = formations.length === 0;
    $("#articles").innerHTML = formations.map(ligne).join("");
    $("#nombre").textContent = formations.length;
    $("#duree").textContent = formaterDuree(formations.reduce((h, f) => h + f.heures, 0));
    $("#total").textContent = formaterPrix(calculerTotal(ids, FORMATIONS));
  }

  $("#articles").addEventListener("click", (e) => {
    const bouton = e.target.closest("[data-remove]");
    if (!bouton) return;
    const formation = FORMATIONS.find((f) => f.id === bouton.dataset.remove);
    retirer(bouton.dataset.remove);
    afficher();
    notifier(`« ${formation ? formation.titre : "Formation"} » retirée du panier.`);
    // Garde le focus dans la page après la suppression de la ligne.
    const suivant = document.querySelector("[data-remove]") || document.querySelector("#panier-vide .btn");
    if (suivant) suivant.focus();
  });

  $("#vider").addEventListener("click", () => {
    if (!window.confirm("Retirer toutes les formations du panier ?")) return;
    vider();
    afficher();
    notifier("Le panier a été vidé.");
    $("#panier-vide .btn").focus();
  });

  $("#commander").addEventListener("click", () =>
    notifier("Site fictif : aucune commande n'est réellement passée."));

  window.addEventListener("storage", afficher);
  afficher();
})();
