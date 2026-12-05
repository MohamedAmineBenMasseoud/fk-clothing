<div align="center">
  <a href="https://mohamedaminebenmasseoud.github.io/fk-clothing/" target="_blank">
    <img src="assets/img/og-logo.png" alt="FK Clothing" width="420" />
  </a>
  <br />
  <br />
  <h3 align="center">FK Clothing — Boutique Urbaine & Paiement à la livraison</h3>
  <p align="center">
    Site vitrine e-commerce statique en Dinar Tunisien (DT), déployé sur GitHub Pages.
    <br />
    <a href="https://mohamedaminebenmasseoud.github.io/fk-clothing/" target="_blank"><strong>Voir le site en ligne →</strong></a>
  </p>
</div>

---

## Sommaire

- [Présentation](#présentation)
- [Fonctionnalités](#fonctionnalités)
- [Catégories & Catalogue](#catégories--catalogue)
- [Réception des commandes (3 canaux)](#réception-des-commandes-3-canaux)
- [Modifier les prix ou produits](#modifier-les-prix-ou-produits)
- [Technologies & Structure](#technologies--structure)
- [Installation & Déploiement](#installation--déploiement)

---

## Présentation

**FK Clothing** est une boutique en ligne responsive dédiée au vestiaire urbain et aux accessoires, fonctionnant **100 % sans backend** (HTML/CSS/JS) avec **paiement à la livraison (espèces)** ou **retrait en boutique**.

## Fonctionnalités

- **Catalogue interactif (60 articles)** avec aperçu rapide, sélection de couleur et taille, et vue alternative au survol (recto/verso pour les vestes)
- **Filtres & Tri** : par genre (`Homme`, `Femme`), par catégorie (`Vestes & Manteaux`, `Sacoches`, `Portefeuilles`, `Bonnets`, `Sweats`, `Bas`), et tri par prix (`Croissant` / `Décroissant`)
- **Recherche instantanée** dans tout le catalogue
- **Panier & Favoris** persistants via `localStorage`
- **Code promo `FK10`** (-10% sur la commande) et **livraison offerte dès 200 DT** (sinon 7 DT)
- **Commande en 1 clic sur 3 canaux** : WhatsApp + Email (Web3Forms) + Google Sheets
- **Thème clair / sombre** mémorisé localement
- **Modales légales & informatives** (Mentions légales, Confidentialité, Livraison, Échanges & Retours, CGV)

## Catégories & Catalogue

| Dossier / Source | Contenu |
| :--- | :--- |
| `THE PURSUIT/` | Vestes en lainage doublées sherpa & doudounes d'hiver |
| `Veste Universitaire (Varsity Jacket)/` | Vestes universitaires brodées (LV, Amiri 76, Off-White, Hestar) |
| `bags/` | Sacoches bandoulière urbaines |
| `porte feuille/` & `porte feuille copy/` | Portefeuilles & porte-cartes en cuir et toile |
| `bonnets/` | Bonnets côtelés & bonnets docker |
| `assets/img/` | Collection de base, sweats, bas et visuels du site |

## Réception des commandes (3 canaux)

Lorsqu'un client clique sur **« Confirmer ma commande »**, `checkoutForm` dans `assets/js/main.js` déclenche automatiquement :

1. **WhatsApp** : ouvre un message pré-rempli vers `+216 96 077 084` (`ORDER_CONFIG.whatsappNumber`) + bouton de secours sur l'écran de confirmation.
2. **Email (Web3Forms)** : envoie le récapitulatif complet par e-mail via `ORDER_CONFIG.web3formsKey`.
3. **Google Sheets** : ajoute une ligne automatique dans la feuille de suivi via `ORDER_CONFIG.googleSheetsUrl` (Google Apps Script).

Pour modifier ces paramètres, éditez `ORDER_CONFIG` tout en haut de `assets/js/main.js`.

## Modifier les prix ou produits

Ouvrez `assets/js/main.js` et modifiez les champs `price` (et `oldPrice` optionnel) dans le tableau `PRODUCTS`. Chaque catégorie est regroupée sous un commentaire (`/* === VESTES ... === */`, `/* === SACOCHES === */`, `/* === PORTEFEUILLES === */`, `/* === BONNETS === */`).

## Technologies & Structure

- HTML5 sémantique, CSS3 (variables, thème sombre, responsive mobile-first), JavaScript ES6
- [Swiper.js](https://swiperjs.com/) (carrousel FAQ), [ScrollReveal](https://scrollrevealjs.org/), [Remix Icons](https://remixicon.com/)
- Déploiement continu sur GitHub Pages via `.github/workflows/deploy-pages.yml`

```text
fk-clothing/
├── .github/workflows/deploy-pages.yml
├── assets/
│   ├── css/styles.css
│   ├── img/
│   └── js/main.js
├── bags/
├── bonnets/
├── porte feuille/
├── porte feuille copy/
├── THE PURSUIT/
├── Veste Universitaire (Varsity Jacket)/
├── HANDOVER_AND_LEGAL_GUIDE.md
├── index.html
└── README.md
```

## Installation & Déploiement

```bash
git clone https://github.com/MohamedAmineBenMasseoud/fk-clothing.git
cd fk-clothing
```

Ouvrez `index.html` dans un navigateur (ou via **Live Server** sur VS Code). Tout `git push` sur la branche `main` déclenche automatiquement le workflow **Deploy FK Clothing to GitHub Pages**.
