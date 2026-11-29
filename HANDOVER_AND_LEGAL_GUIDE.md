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
Actuellement, le site est 100 % statique (hébergeable gratuitement sur GitHub Pages) : le formulaire de commande enregistre la référence localement (`localStorage`) pour démonstration.
Pour recevoir les vraies commandes des clients avant livraison, connectez `checkoutForm` dans `assets/js/main.js` à l'une de ces solutions gratuites ou simples :
- **Formspree / Web3Forms / EmailJS** : envoie chaque commande par e-mail au vendeur.
- **Message WhatsApp pré-rempli** : redirige ou propose un bouton vers `https://wa.me/VOTRENUMERO?text=...` avec le récapitulatif de commande.
- **Backend / Google Sheets webhook** : enregistre chaque commande dans un tableau de suivi.

## 4. Aperçu du logo lors du partage du lien par message (WhatsApp / Instagram / iMessage)
WhatsApp, Instagram, Telegram et iMessage exigent **une URL absolue `https://...`** pour `og:image` et `og:url`.
Une fois votre site déployé sur GitHub Pages (ex. `https://VOTRE-USER.github.io/VOTRE-REPO/`), mettez à jour dans `index.html` :
- `<meta property="og:url" content="https://VOTRE-USER.github.io/VOTRE-REPO/" />`
- `<meta property="og:image" content="https://VOTRE-USER.github.io/VOTRE-REPO/assets/img/og-logo.png" />`
- `<meta name="twitter:image" content="https://VOTRE-USER.github.io/VOTRE-REPO/assets/img/og-logo.png" />`
