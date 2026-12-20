// ============================================================
//  CONFIGURATION FIREBASE — projet « brigades-speciales » (déjà rempli)
//  Ces valeurs ne sont pas secrètes : elles sont faites pour être dans le site.
// ============================================================
export const firebaseConfig = {
  apiKey: "AIzaSyBgW4rj1dXKTXb9u10b_WliUq2MlSv2GTY",
  authDomain: "brigades-speciales.firebaseapp.com",
  projectId: "brigades-speciales",
  storageBucket: "brigades-speciales.firebasestorage.app",
  messagingSenderId: "972760981376",
  appId: "1:972760981376:web:1a54f5a3d5da41c4a6ab65"
};

// Domaine ajouté automatiquement derrière les identifiants.
// Exemple : l'identifiant « kruger » devient « kruger@brigade-speciale.fr ».
// Aucun email n'est jamais envoyé à cette adresse.
export const DOMAINE = "brigade-speciale.fr";

// Identifiant réservé au gérant du site (toi). Il s'active à ta première connexion.
// Si tu le changes, change aussi l'adresse « gerant@brigade-speciale.fr » dans firestore.rules.
export const GERANT = "gerant";
