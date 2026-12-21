# Brancher le site à Firebase

Le site a besoin d'un endroit pour stocker les comptes, les missives, les rapports, les ordres et les dossiers. On utilise **Firebase** (Google), gratuit pour un groupe de cette taille. Compte environ 15 minutes, à faire une seule fois.

## Comment fonctionne l'accès

Toutes les pages passent d'abord par la **page d'accès** (`connexion.html`), qui propose deux choix :

| Choix | Pour qui | Ce qu'il voit |
|---|---|---|
| **Compte Brigade Spéciale** | Les membres, avec l'identifiant et le mot de passe donnés par le staff | Toute la documentation + l'Espace membres |
| **Compte Civil** | Tous les autres, en invité, sans mot de passe | La documentation (accueil, hiérarchie, structure, équipements, registre) |

L'onglet **✦ Staff** (gestion des comptes) n'apparaît que pour **toi, le gérant du site**, et pour les **modérateurs** que tu nommes. Ton compte est déjà prévu : identifiant **`gerant`**. Tu choisiras ton mot de passe à ta première connexion (étape 8).

> ✅ **Déjà fait pour toi** : le projet Firebase `brigades-speciales` est créé, les étapes 1 à 6 ci-dessous sont terminées et `firebase-config.js` est rempli. Il te reste les étapes **7** (mettre en ligne) et **8** (activer ton compte gérant).

---

## 1. Créer le projet

1. Va sur https://console.firebase.google.com et connecte-toi avec ton compte Google.
2. **Créer un projet** → nom : `brigades-speciales` → tu peux désactiver Google Analytics → **Créer**.

## 2. Activer les deux modes de connexion

1. Menu de gauche : **Créer › Authentication** → **Commencer**.
2. Onglet **Mode de connexion** :
   - **E-mail/Mot de passe** → active le premier interrupteur → **Enregistrer** (comptes Brigade Spéciale).
   - **Ajouter un fournisseur** → **Anonyme** → active → **Enregistrer** (comptes civils).

## 3. Créer la base de données

1. Menu de gauche : **Créer › Firestore Database** → **Créer une base de données**.
2. Emplacement : **europe-west** (par ex. `europe-west9 (Paris)`).
3. Choisis **Démarrer en mode production** → **Créer**.

## 4. Coller les règles de sécurité

1. Dans Firestore Database, onglet **Règles**.
2. Efface tout, colle le contenu du fichier `firestore.rules`, puis **Publier**.

Ces règles garantissent que :
- **seul le gérant** crée, désactive ou modifie des comptes (même le Commandement ne peut pas) ;
- les civils invités ne peuvent rien lire de l'Espace membres ;
- chacun ne voit **que les missives dont il fait partie** ;
- un **rapport** n'est visible que par son auteur et le Commandement ;
- un **ordre de mission** n'est visible que par les membres assignés et le Commandement, et seul le Commandement en émet ;
- les **dossiers** sont lisibles par tous les membres ; seul leur auteur ou le Commandement peut les modifier.

> Si tu avais déjà collé une ancienne version des règles, recolle celle-ci et clique **Publier**.

## 5. Récupérer la configuration du site

1. Roue dentée en haut à gauche → **Paramètres du projet**.
2. En bas, **Vos applications** → icône **`</>`** (Web) → nom : `site` → **Enregistrer l'application** (pas besoin de Firebase Hosting).
3. Firebase affiche un bloc `const firebaseConfig = { apiKey: "...", ... }`.
4. Ouvre `firebase-config.js` et remplace les `A_REMPLACER` par ces valeurs.

Ces valeurs ne sont pas des mots de passe : elles sont faites pour être publiques. La sécurité vient des règles de l'étape 4.

## 6. Autoriser ton site GitHub

1. **Authentication › Paramètres › Domaines autorisés** → **Ajouter un domaine**.
2. Ajoute : `jetebzfdpnegre.github.io`

## 7. Mettre le site en ligne

Envoie tous les fichiers du dossier sur GitHub comme d'habitude (page **Add file › Upload files** du dépôt), y compris `firebase-config.js` rempli.

## 8. Activer TON compte gérant (une seule fois)

Fais-le **dès que le site est en ligne** :

1. Ouvre `https://jetebzfdpnegre.github.io/Brigade-Sp-ciale/` : tu arrives sur la page d'accès.
2. Dans la carte **Compte Brigade Spéciale**, tape l'identifiant **`gerant`** (laisse le mot de passe vide) et clique **Se connecter**.
3. Le site affiche **« Active ton compte gérant »** : choisis le nom affiché, ton grade et ton mot de passe.
4. Tu arrives directement sur l'onglet **✦ Staff**.

Ensuite, tu te connectes comme tout le monde : identifiant `gerant` + ton mot de passe.

## 9. Créer les comptes des membres

1. Onglet **✦ Staff** → **Créer un compte Brigade Spéciale**.
2. Pour chaque membre : identifiant, nom affiché, grade, rôle (**Membre** ou **Commandement**), puis **Générer** un mot de passe provisoire → **Créer le compte**.
3. Clique **Copier** et envoie le bloc (site, identifiant, mot de passe provisoire) au membre en privé.
4. À sa première connexion, le membre choisit son propre mot de passe.

Dans la liste des comptes, le bouton **Modifier** permet de changer le **nom affiché**, le **grade** et le **rôle**. Tu peux aussi **désactiver** / **réactiver** un compte, ou le **supprimer** (bouton rouge, avec confirmation). Un compte supprimé ne peut plus se connecter ; son identifiant reste réservé tant que tu ne supprimes pas aussi l'utilisateur dans Firebase › Authentication › Utilisateurs. L'**identifiant de connexion** ne peut pas être modifié depuis le site : crée un nouveau compte et supprime l'ancien.

### Les rôles

**Mandats d'arrêt** : émis par le Gouvernement, la Royauté, les Sous-Officiers ou toi. Tous les membres des Brigades les voient et peuvent les marquer « exécuté » ; l'émetteur peut les annuler, les réactiver ou les supprimer.


| Rôle | Ce qu'il peut faire |
|---|---|
| **Membre** | Espace membres : missives, ses rapports, les ordres qui lui sont assignés, dossiers |
| **Sous-Officiers** | Comme Membre + lit et annote tous les rapports, émet les ordres de mission |
| **Superviseur** | Comme Membre + voit l'onglet Staff et **ajoute** des comptes Membre (ne modifie, ne désactive, ne supprime rien) |
| **Gouvernement** | Onglet **Gouvernement** : missives avec les Brigades, ordres de mission, mandats d'arrêt. Pas de rapports ni de dossiers |
| **Modérateur** | Comme Sous-Officiers + gère tous les comptes dans Staff |
| **Royauté** | Comme Modérateur + onglet Gouvernement |
| **Gérant (toi)** | Tout. Toi seul peux nommer ou modifier un Modérateur ou un membre de la Royauté |

---

## Qui peut faire quoi

| | Civil (invité) | Membre | Commandement | Modérateur | Gérant (toi) |
|---|---|---|---|---|---|
| Documentation (accueil, hiérarchie, structure, équipements, registre) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Missives | | ✓ | ✓ | ✓ | ✓ |
| Rapports | | Les siens | Tous, + notes | Tous, + notes | Tous, + notes |
| Ordres de mission | | Ceux qui lui sont assignés | Émet et gère | Émet et gère | Émet et gère |
| Dossiers | | Lit, crée, modifie les siens | Modifie et supprime tout | Modifie et supprime tout | Modifie et supprime tout |
| Onglet ✦ Staff (comptes) | | | | ✓ (sauf modérateurs et gérant) | ✓ |

## Questions fréquentes

**Un membre a oublié son mot de passe ?**
Firebase ne permet pas de le changer depuis le site. Dans Firebase › Authentication › Utilisateurs, supprime son compte (menu ⋮). Dans Firestore › Données › `membres`, supprime sa fiche. Puis recrée-le depuis l'onglet Staff avec un nouveau mot de passe provisoire.

**Tu as oublié TON mot de passe de gérant ?**
Dans Firebase › Authentication › Utilisateurs, supprime `gerant@brigade-speciale.fr`. Dans Firestore › Données, supprime le document `config/site` et ta fiche dans `membres`. Puis refais l'étape 8.

**Quelqu'un d'autre a activé le compte gérant avant toi ?**
C'est très peu probable si tu fais l'étape 8 tout de suite. Si ça arrive, fais exactement comme pour un mot de passe oublié (ci-dessus), puis refais l'étape 8.

**Les pages sont-elles vraiment cachées ?**
Les missives, rapports, ordres, dossiers et comptes sont **réellement protégés** : ils sont chez Firebase, derrière les règles de sécurité. Les pages de documentation, elles, sont masquées par le site tant qu'on n'est pas connecté, mais leur texte reste lisible dans ton dépôt GitHub public. N'y mets rien de secret.

**Combien ça coûte ?**
Rien pour un groupe RP : le forfait gratuit (Spark) permet des dizaines de milliers de lectures par jour.
