# Guide de Mise en Production & Conformité Légale — FK Clothing

> **Avertissement important :** Ce document fournit les bonnes pratiques techniques et de conformité e-commerce (LCEN, RGPD, Code de la consommation), mais ne remplace pas les conseils d'un juriste ou avocat avant le lancement commercial.

## 1. Informations légales obligatoires à compléter avant vente/lancement
Ouvrez `index.html` et `assets/js/main.js` et remplacez tous les champs entre crochets `[...]` par les vraies informations de l'entreprise acheteuse :

- **Mentions Légales (`INFO_CONTENT.legal` dans `assets/js/main.js`)** :
  - `[Nom de l'entreprise / Auto-entrepreneur]` & forme juridique (SAS, SARL, EI…)
  - `[RCS / SIRET / RC à compléter]`
  - `[Adresse complète de l'entreprise]` (à mettre aussi dans `index.html` pour le retrait en boutique et le footer)
  - `[Nom du responsable]` (Directeur de publication)
  - `[contact@votre-domaine.com]` et `[Numéro de téléphone]`
- **CGV (`INFO_CONTENT.terms` dans `assets/js/main.js`)** :
  - `[Nom & site du médiateur à renseigner]` (médiateur de la consommation obligatoire en B2C en France/UE)
- **Politique de Confidentialité (`INFO_CONTENT.privacy`)** :
  - Email de contact pour les demandes RGPD (accès / suppression des données).
- **Réseaux sociaux (`footer` dans `index.html`)** :
  - Remplacez les liens génériques Facebook / Instagram / WhatsApp par les vrais comptes de la boutique.

## 2. Droits d'auteur, marques et photos produits (Protection juridique)
- Les logos de marques tierces (`assets/img/logo1.png` à `logo4.png`) ont déjà été retirés de la page d'accueil pour éviter tout risque de contrefaçon ou d'association non autorisée.
- **Photos de démonstration** : les images `home1-2.png`, `new1-3.png`, `collection1-2.png` et `product1-4.png` proviennent du modèle initial de démonstration. **Avant toute exploitation commerciale**, remplacez-les par vos propres photos produits ou des visuels sous licence commerciale.
- Vérifiez également le dépôt/disponibilité du nom commercial **FK Clothing** dans votre pays d'exploitation (ex. INPI en France / OMPIC au Maroc).

## 3. Réception réelle des commandes (Paiement à la livraison)
Le formulaire `checkoutForm` dans `assets/js/main.js` est déjà connecté aux **3 canaux** via `ORDER_CONFIG` :
- **WhatsApp** : ouvre un message pré-rempli vers `ORDER_CONFIG.whatsappNumber` (`21696077084`).
- **E-mail (Web3Forms)** : envoie chaque commande par e-mail via `ORDER_CONFIG.web3formsKey`.
- **Google Sheets (Apps Script)** : enregistre chaque commande dans votre Google Sheet via `ORDER_CONFIG.googleSheetsUrl`.
- L'historique local (`localStorage` → `fk_orders`) est également conservé côté client.

## 4. Aperçu du logo lors du partage du lien par message (WhatsApp / Instagram / iMessage)
Les balises Open Graph (`og:url`, `og:image`, `twitter:image`) dans `index.html` sont déjà configurées sur `https://mohamedaminebenmasseoud.github.io/fk-clothing/`. Si vous passez sur un nom de domaine personnalisé, pensez à mettre à jour ces 3 balises avec votre nouveau domaine `https://...`.
