// Garde d'accès présente sur chaque page : vérifie la connexion, puis adapte le menu.
// (Les données sensibles — missives, rapports, ordres, dossiers, comptes — sont protégées
//  par les règles Firestore ; ce script décide seulement de ce que la page affiche.)
import { configOK, garder, deconnexion, el, ROLES } from "./bs-membres.js";

const montrer = (sel, oui) => document.querySelectorAll(sel).forEach((x) => { x.hidden = !oui; });
const s = await garder(document.documentElement.dataset.acces || "civil");

if (!configOK) {
  montrer("[data-bs]", true); // site pas encore branché : menu complet, sans verrou
} else if (s) {
  montrer("[data-bs]", s.bs);
  montrer("[data-gouv]", s.gouv);
  montrer("[data-gerant]", s.accesStaff);
  const zone = document.getElementById("session");
  if (zone) {
    const role = s.gerant ? "Gérant" : s.invite ? "Civil" : (ROLES[s.role] || "Brigade Spéciale");
    zone.replaceChildren(
      el("span", { class: "session-qui" }, "Connecté : ", el("strong", {}, s.libelle)),
      el("span", { class: `puce ${s.bs ? "bs" : "civil"}` }, role),
      el("button", { type: "button", onclick: deconnexion }, s.invite ? "Changer de compte" : "Déconnexion"));
    zone.hidden = false;
  }
}
