// Brigades Spéciales — accès au site et espace membres : fonctions communes
import { firebaseConfig, DOMAINE, GERANT } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
export const configOK = !String(firebaseConfig.apiKey).startsWith("A_REMPLACER");

// Firebase n'est chargé que si le site est branché (firebase-config.js rempli).
let fb = null;
export let app = null, auth = null, db = null;
if (configOK) {
  const [a, au, fs] = await Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-auth.js"), import(SDK + "firebase-firestore.js")]);
  app = a.initializeApp(firebaseConfig);
  auth = au.getAuth(app);
  db = fs.getFirestore(app);
  fb = { onAuthStateChanged: au.onAuthStateChanged, signOut: au.signOut, doc: fs.doc, getDoc: fs.getDoc, collection: fs.collection, getDocs: fs.getDocs };
}

export function idVersEmail(id) {
  id = String(id || "").trim().toLowerCase();
  return id.includes("@") ? id : `${id}@${DOMAINE}`;
}

export function emailVersId(email) {
  email = String(email || "");
  return email.endsWith("@" + DOMAINE) ? email.slice(0, -(DOMAINE.length + 1)) : email;
}

// Le compte du gérant du site : réservé d'avance, activé à sa première connexion.
export const ID_GERANT = String(GERANT || "gerant").trim().toLowerCase();
export const EMAIL_GERANT = idVersEmail(ID_GERANT);

export const PAGES_CIVIL = ["index.html", "hierarchie.html", "structure.html", "equipements.html", "registre.html"];

// ---------------------------------------------------------------- session
// Renvoie qui est connecté :
//   null                         → personne
//   { inactif: true }            → compte désactivé ou sans fiche
//   { invite: true, type: "civil", … }  → civil entré en invité
//   { profil, bs, commandement, gerant, … } → compte créé par le staff
let enCours = null;

export function session() {
  if (!configOK) return Promise.resolve(null);
  if (!enCours) {
    enCours = new Promise((resolve) => {
      const stop = fb.onAuthStateChanged(auth, async (user) => { stop(); resolve(await lireSession(user)); });
    });
  }
  return enCours;
}

export function oublierSession() { enCours = null; }

async function lireSession(user) {
  if (!user) return null;
  if (user.isAnonymous) {
    const nom = user.displayName || "";
    return { user, invite: true, type: "civil", role: "civil", bs: false, gouv: false, acteur: false, commandement: false, gerant: false, staff: false, accesStaff: false, moderateur: false, superviseur: false, nom,
      libelle: nom ? `Civil — ${nom}` : "Civil (invité)" };
  }
  let profil = null, gerantUid = null;
  try {
    const [p, c] = await Promise.all([fb.getDoc(fb.doc(db, "membres", user.uid)), fb.getDoc(fb.doc(db, "config", "site"))]);
    profil = p.exists() ? p.data() : null;
    gerantUid = c.exists() ? c.data().gerant : null;
  } catch (e) { profil = null; }
  if (!profil || profil.actif !== true) return { user, inactif: true };
  const gerant = gerantUid === user.uid;
  const type = profil.type || "bs";
  const role = profil.role || "membre";
  const bs = type === "bs" && role !== "gouvernement";          // accès à l'Espace membres
  const moderateur = !gerant && bs && (role === "moderateur" || role === "royaute");
  const superviseur = !gerant && bs && role === "superviseur";
  const gouv = gerant || role === "gouvernement" || role === "royaute";   // onglet Gouvernement
  return { user, profil, invite: false, type, role, bs, gouv, acteur: bs || gouv, gerant, moderateur, superviseur, gerantUid,
    staff: gerant || moderateur,                    // gère tous les comptes
    accesStaff: gerant || moderateur || superviseur, // voit l'onglet Staff
    commandement: gerant || moderateur || role === "commandement", nom: profil.nom || "",
    libelle: `${profil.grade ? profil.grade + " " : ""}${profil.nom || ""}`.trim() };
}

export function ouvrirPage() { document.documentElement.classList.remove("verrou", "verrou-echec"); }

function rediriger(vers) { location.replace(vers); return new Promise(() => {}); }

// Garde d'accès d'une page. niveau : "civil" (tout le monde connecté), "bs" (membres), "staff" (gérant, modérateurs, royauté, superviseurs).
// Ne rend la main que si l'accès est accordé ; sinon envoie vers la bonne page.
export async function garder(niveau = "civil") {
  if (!configOK) { ouvrirPage(); return null; }
  const s = await session();
  const page = location.pathname.split("/").pop() || "index.html";
  const retour = encodeURIComponent(page);
  if (!s) return rediriger(`connexion.html?retour=${retour}`);
  if (s.inactif) { await fb.signOut(auth).catch(() => {}); return rediriger("connexion.html?inactif=1"); }
  if (s.profil && s.profil.doitChangerMdp) return rediriger(`connexion.html?retour=${retour}`);
  if (niveau === "bs" && !s.bs) return rediriger(s.gouv ? "gouvernement.html" : "index.html");
  if (niveau === "acteur" && !s.acteur) return rediriger("index.html");
  if (niveau === "gouv" && !s.gouv) return rediriger(s.bs ? "missives.html" : "index.html");
  if (niveau === "staff" && !s.accesStaff) return rediriger(s.bs ? "missives.html" : "index.html");
  ouvrirPage();
  return s;
}

export async function deconnexion() {
  if (configOK) await fb.signOut(auth).catch(() => {});
  location.href = "connexion.html";
}

// ---------------------------------------------------------------- outils
export function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return n;
}

export function afficherErreurConfig(cible) {
  cible.replaceChildren(el("div", { class: "panel" },
    el("h2", {}, "Espace pas encore branché"),
    el("p", {}, "Le fichier firebase-config.js n’est pas encore rempli. Suis le guide GUIDE-FIREBASE.md pour brancher le site à Firebase.")));
}

export function dateCourte(ts) {
  if (!ts || !ts.toDate) return "à l’instant";
  const d = ts.toDate();
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }) + " " +
         d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export function dateJour(s) {
  if (!s) return "—";
  const [a, m, j] = String(s).split("-");
  return j ? `${j}/${m}/${a}` : s;
}

// Charge toutes les fiches membres : { uid: fiche }
export async function chargerMembres() {
  const m = {};
  (await fb.getDocs(fb.collection(db, "membres"))).forEach((d) => { m[d.id] = d.data(); });
  return m;
}

export const ROLES = { membre: "Membre", commandement: "Sous-Officiers", superviseur: "Superviseur",
  gouvernement: "Gouvernement", moderateur: "Modérateur", royaute: "Royauté" };

export function nomDe(membres, uid) {
  const m = membres[uid];
  return m ? `${m.grade ? m.grade + " " : ""}${m.nom}` : "Membre inconnu";
}

// Gère une rangée d'onglets internes : boutons .onglet[data-vue]
export function onglets(conteneur, surChangement) {
  const boutons = [...conteneur.querySelectorAll(".onglet")];
  const choisir = (v) => {
    boutons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.vue === v)));
    surChangement(v);
  };
  boutons.forEach((b) => b.addEventListener("click", () => choisir(b.dataset.vue)));
  return choisir;
}
