# FormaDev

Site e-commerce **fictif** de formations au développement, support du module « Automatisation et agents / workflows IA » (ESGI Reims, Bachelor 3, 2026-2027).

HTML, CSS et JavaScript sans framework ni étape de build.

## Lancer le site

Ouvrir `index.html` dans le navigateur, ou lancer un serveur local :

```bash
npx serve .
```

## Tests

```bash
npm install
npm test
```

Les tests (Vitest, dossier `tests/`) vérifient les fonctions de `js/utils.js` et la cohérence du catalogue. Ils tournent aussi :

- dans GitHub Actions, à chaque push sur `main` ou `develop` et à chaque pull request (`.github/workflows/tests.yml`) ;
- sur Netlify avant chaque déploiement : si un test échoue, rien n'est mis en ligne (`netlify.toml`).

## Déploiement Netlify

`netlify.toml` contient toute la configuration : commande `npm test && npm run build`, dossier publié `dist/`. Dans Netlify, il suffit d'importer le dépôt et de garder `main` comme branche de production.

Une mise en production consomme des crédits du plan gratuit, contrairement aux aperçus de pull request et aux déploiements de branche. Travailler sur `develop` et dans les PR ; fusionner dans `main` seulement pour une livraison.

## Structure

| Chemin | Rôle |
|---|---|
| `index.html` | Accueil : héro, catalogue filtrable, méthode, lettre d'information |
| `formation.html?id=…` | Page produit |
| `css/tokens.css` | Couleurs, polices et espacements du design system |
| `css/styles.css` | Composants et mise en page (mobile d'abord) |
| `js/data.js` | Catalogue de 9 formations |
| `js/utils.js` | Fonctions pures (filtre, tri, formats, e-mail), testables avec Node |
| `js/main.js` | Menu, panier (`localStorage`), notifications |
| `js/home.js`, `js/formation.js` | Logique propre à chaque page |
| `tests/` | Tests Vitest |
| `scripts/build.mjs` | Copie les fichiers publics dans `dist/` |
| `.github/` | Tests GitHub Actions, modèles d'issue et de pull request |
| `automatisations/` | Exports des workflows n8n |

## Pages à créer pendant le cours

Les liens portant l'attribut `data-todo` affichent un message tant que la page n'existe pas. Après création de la page, remplacer `href="#" data-todo="x.html"` par `href="x.html"`.

`a-propos.html`, `faq.html`, `mentions-legales.html`, `cgv.html`, `accessibilite.html`

Le panier est déjà enregistré dans `localStorage`, sous la clé `formadev-panier` (liste d'identifiants de formations).

## Travailler avec Git

Dépôt : <https://github.com/EricReflop/formadev>

- `main` : version de référence
- `develop` : branche de travail

Chaque étudiant travaille sur son **fork** (décocher « copier seulement la branche `main` »), puis active les issues et GitHub Actions dans son fork.

```bash
git clone https://github.com/<votre-compte>/formadev.git
cd formadev
git switch develop
git switch -c feature/ma-page
```

Une modification passe toujours par une branche, puis une pull request vers `develop`.

## Rendu Séance 4

- Site : <https://esgi-formadev-fabio.netlify.app>
- Dépôt : <https://github.com/fabiosoru/esgi-formadev>
- Notion, table des PR : [Pull request](https://app.notion.com/p/42ffc1d6c2888019a297d2539e32421f)
- Notion, comptes rendus : [Comptes rendus PR](https://app.notion.com/p/432fc1d6c28880d78b00f804705da3d4)

Pages ajoutées : panier, contact et connexion, chacune sur sa branche `feature/...` puis fusionnée dans `develop`.

Workflows n8n (fichiers JSON joints au mail, sans clé ni token) :

- **GitHub** : un push sur `develop` ou `feature/...` ouvre une PR.
- **Netlify** : un déploiement terminé ajoute la PR ouverte de la branche dans la table Notion « Pull request ».
- **Compte rendu** : chaque jour à 18 h, un agent résume la table dans une page Notion et l'envoie par mail.

## Crédits

Polices Bricolage Grotesque et Archivo, sous licence SIL Open Font License.
