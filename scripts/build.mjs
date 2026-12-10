// Copie les fichiers publics dans dist/ : seul ce dossier est publié par Netlify.
// Toutes les pages .html de la racine sont publiées : une nouvelle page n'a pas besoin d'être ajoutée ici.
import { cpSync, rmSync, mkdirSync, readdirSync } from "node:fs";

const pages = readdirSync(".").filter((fichier) => fichier.endsWith(".html"));
const publics = [...pages, "css", "js", "assets"];
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const chemin of publics) cpSync(chemin, `dist/${chemin}`, { recursive: true });
console.log(`dist/ prêt : ${publics.join(", ")}`);
