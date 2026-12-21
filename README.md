# Brigades Spéciales

Documentation officielle des Brigades Spéciales (commandant Hermann Von Heydrich, version non canon), style « Forêt de nuit ».

## Accès
Tout le site passe par la page d'accès `connexion.html` :
- **Compte Brigade Spéciale** : identifiant + mot de passe créés par le gérant → documentation + Espace membres ;
- **Compte Civil** : entrée en invité, sans mot de passe → documentation seulement.

L'onglet **✦ Staff** (`admin.html`) n'est visible que par le gérant du site (identifiant réservé `gerant`).
Pour brancher le site à Firebase et activer le compte gérant : **GUIDE-FIREBASE.md**.

## Pages
- `connexion.html` : page d'accès (choix Brigade Spéciale / Civil)
- `index.html`, `hierarchie.html`, `structure.html`, `equipements.html`, `registre.html` : documentation (civils et membres)
- `missives.html`, `rapports.html`, `ordres.html`, `mandats.html`, `dossiers.html` : Espace membres
- `gouvernement.html` : onglet Gouvernement (Gouvernement, Royauté, gérant)
- `admin.html` : onglet Staff, gestion des comptes (gérant uniquement)

## Fichiers techniques
- `firebase-config.js` : configuration Firebase à remplir
- `bs-membres.js`, `bs-nav.js`, `bs-membres.css` : code commun (connexion, garde d'accès, styles)
- `firestore.rules` : règles de sécurité à coller dans Firebase

## Mettre à jour le site sur GitHub
1. Ouvre la page d'envoi de fichiers de ton dépôt (`Add file › Upload files`).
2. Glisse tous les fichiers de ce dossier (pages `.html`, fichiers `.js` / `.css` et logos `.png`).
3. Clique sur **Commit changes**. Le site se met à jour en 1 à 2 minutes.

## Logos
Les 8 fichiers `logo-*.png` sont les versions de couleur de l'emblème (or & vert = emblème officiel).
