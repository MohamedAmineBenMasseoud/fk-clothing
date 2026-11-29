const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/*=============== PRODUCT CATALOG DATA ===============*/
const PRODUCTS = [
  {
    id: "gotland-jacket",
    title: "Veste Gotland noire",
    price: 124.99,
    oldPrice: 149.99,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "-17%",
    badgeType: "sale",
    image: "assets/img/product1.png",
    altImage: "assets/img/new2.png",
    rating: "4.9",
    reviewsCount: 38,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Noir charbon", hex: "#1f1f1f" },
      { name: "Expresso", hex: "#4d352b" },
    ],
    description:
      "Veste urbaine coupe droite en toile déperlante doublée polaire. Finitions zippées et poches intérieures sécurisées.",
  },
  {
    id: "sport-short",
    title: "Short de sport noir",
    price: 34.99,
    oldPrice: null,
    gender: "homme",
    category: "bas",
    categoryLabel: "Bas & Essentiels",
    badge: "Essentiel",
    badgeType: "default",
    image: "assets/img/product2.png",
    altImage: "assets/img/collection1.png",
    rating: "4.7",
    reviewsCount: 21,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Noir mat", hex: "#202020" },
      { name: "Gris pierre", hex: "#7d7771" },
    ],
    description:
      "Short respirant en coton bouclé léger 260g/m², cordon de serrage tressé et poches latérales profondes.",
  },
  {
    id: "knox-puffer",
    title: "Veste matelassée Knox",
    price: 89.99,
    oldPrice: null,
    gender: "femme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Best-seller",
    badgeType: "default",
    image: "assets/img/product3.png",
    altImage: "assets/img/collection2.png",
    rating: "4.9",
    reviewsCount: 54,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Sable chaud", hex: "#cbbba8" },
      { name: "Noir", hex: "#1c1c1c" },
    ],
    description:
      "Doudoune courte légère à col montant enveloppant. Isolation thermique idéale pour la mi-saison et l'hiver.",
  },
  {
    id: "blue-track-pants",
    title: "Pantalon de sport bleu",
    price: 69.99,
    oldPrice: null,
    gender: "femme",
    category: "bas",
    categoryLabel: "Bas & Essentiels",
    badge: "Nouveau",
    badgeType: "default",
    image: "assets/img/product4.png",
    altImage: "assets/img/home2.png",
    rating: "4.8",
    reviewsCount: 29,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Bleu ardoise", hex: "#435972" },
      { name: "Taupe", hex: "#7a6a5e" },
    ],
    description:
      "Pantalon taille haute fluide à plis marqués, tissu doux infroissable pour un porté quotidien chic et décontracté.",
  },
  {
    id: "winter-sweat",
    title: "Sweat & Pull Hiver",
    price: 74.99,
    oldPrice: null,
    gender: "homme",
    category: "sweats",
    categoryLabel: "Sweats & Pulls",
    badge: "380g/m²",
    badgeType: "default",
    image: "assets/img/new1.png",
    altImage: "assets/img/home1.png",
    rating: "4.9",
    reviewsCount: 42,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crème", hex: "#ede4d8" },
      { name: "Cacao", hex: "#4d352b" },
    ],
    description:
      "Molleton épais 100% coton peigné 380g/m², épaules tombantes et bord-côtes renforcés pour une tenue impeccable.",
  },
  {
    id: "cargo-set",
    title: "Ensemble Urbain Cargo",
    price: 109.99,
    oldPrice: 129.99,
    gender: "homme",
    category: "bas",
    categoryLabel: "Bas & Ensembles",
    badge: "-15%",
    badgeType: "sale",
    image: "assets/img/new2.png",
    altImage: "assets/img/product1.png",
    rating: "4.8",
    reviewsCount: 19,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Anthracite", hex: "#353331" },
      { name: "Olive foncé", hex: "#4b4e3f" },
    ],
    description:
      "Coupe utilitaire moderne avec poches plaquées et tissu sergé robuste. Confort structuré pour la ville.",
  },
  {
    id: "classic-long-coat",
    title: "Manteau Long Classique",
    price: 149.99,
    oldPrice: null,
    gender: "femme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Nouveau",
    badgeType: "default",
    image: "assets/img/new3.png",
    altImage: "assets/img/collection2.png",
    rating: "5.0",
    reviewsCount: 17,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Expresso", hex: "#4d352b" },
      { name: "Camel", hex: "#b48c64" },
    ],
    description:
      "Manteau long ceinturé en mélange laine brossée. Revers tailleur structurés et doublure satinée confortable.",
  },
  {
    id: "minimal-tailor-jacket",
    title: "Veste Tailleur Minimaliste",
    price: 119.99,
    oldPrice: null,
    gender: "femme",
    category: "sweats",
    categoryLabel: "Sweats & Mailles",
    badge: "Édition limitée",
    badgeType: "default",
    image: "assets/img/collection2.png",
    altImage: "assets/img/new3.png",
    rating: "4.8",
    reviewsCount: 24,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Écru", hex: "#e6ddd2" },
      { name: "Brun foncé", hex: "#3d2c24" },
    ],
    description:
      "Pièce structurée à la coupe fluide, facile à superposer sur un pull fin ou une chemise pour une allure épurée.",
  },
];

const INFO_CONTENT = {
  legal: {
    title: "Mentions Légales",
    html: `
      <p>Conformément à la loi pour la confiance dans l'économie numérique (LCEN) :</p>
      <p><strong>Éditeur du site :</strong> [Nom de l'entreprise / Auto-entrepreneur] — [Forme juridique, ex : SAS / EI] au capital de [Capital €].</p>
      <p><strong>Immatriculation :</strong> [RCS / SIRET / RC à compléter]</p>
      <p><strong>Siège social / Boutique :</strong> [Adresse complète de l'entreprise]</p>
      <p><strong>Directeur de la publication :</strong> [Nom du responsable]</p>
      <p><strong>Contact :</strong> [contact@votre-domaine.com] • [Numéro de téléphone]</p>
      <p><strong>Hébergement :</strong> GitHub Pages — GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA.</p>
    `,
  },
  privacy: {
    title: "Politique de Confidentialité (RGPD)",
    html: `
      <p>FK Clothing s'engage à protéger la vie privée des utilisateurs conformément au Règlement Général sur la Protection des Données (RGPD).</p>
      <p><strong>Données collectées :</strong> Lors d'une commande ou d'une inscription à la newsletter, nous collectons uniquement votre nom, téléphone, adresse de livraison/ville ou adresse e-mail. <strong>Aucune donnée bancaire n'est collectée</strong> (paiement exclusivement à la réception).</p>
      <p><strong>Finalité :</strong> Préparation, confirmation téléphonique, livraison de votre commande et gestion des échanges/retours.</p>
      <p><strong>Cookies & Stockage local :</strong> Ce site utilise uniquement le stockage local du navigateur (<code>localStorage</code>) pour mémoriser votre panier, vos favoris et votre thème clair/sombre. Aucun cookie publicitaire tiers n'est déposé.</p>
      <p><strong>Vos droits :</strong> Vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition en écrivant à <strong>[contact@votre-domaine.com]</strong>.</p>
    `,
  },
  delivery: {
    title: "Paiement & Livraison",
    html: `
      <p><strong>Aucun paiement en ligne requis :</strong> chez FK Clothing, vous commandez en ligne et réglez uniquement lorsque vous recevez votre colis.</p>
      <p><strong>1. Paiement à la livraison (Espèces) :</strong> Livraison sous 24 à 48h ouvrées. Le livreur vous appelle avant son passage. Tarif : 6,90 € (offert dès 100 € d'achat).</p>
      <p><strong>2. Retrait en boutique (Gratuit) :</strong> Retirez votre commande sous 2h à l'adresse [Adresse de la boutique] (Lun–Sam, 9h–22h) et réglez sur place.</p>
    `,
  },
  returns: {
    title: "Échanges & Retours",
    html: `
      <p><strong>Droit de rétractation légal (14 jours) :</strong> Conformément au Code de la consommation, vous disposez de 14 jours à compter de la réception pour exercer votre droit de rétractation sans motif.</p>
      <p><strong>Échange commercial étendu (30 jours) :</strong> Nous offrons un échange de taille sous 30 jours pour tout article non porté, non lavé et muni de ses étiquettes d'origine.</p>
      <p>Contactez <strong>[contact@votre-domaine.com]</strong> pour organiser un retour ou un échange en boutique.</p>
    `,
  },
  terms: {
    title: "Conditions Générales de Vente (CGV)",
    html: `
      <p><strong>1. Objet :</strong> Les présentes CGV régissent les ventes de vêtements proposées sur FK Clothing par <strong>[Nom de l'entreprise]</strong>.</p>
      <p><strong>2. Prix & Paiement :</strong> Les prix sont indiqués en euros TTC. Aucun paiement en ligne n'est effectué sur le site ; le règlement s'effectue intégralement en espèces à la livraison ou sur place lors du retrait en boutique.</p>
      <p><strong>3. Garanties légales :</strong> Tous nos produits bénéficient de la garantie légale de conformité (art. L.217-3 et suivants du Code de la consommation) et de la garantie contre les vices cachés (art. 1641 du Code civil).</p>
      <p><strong>4. Médiation :</strong> En cas de litige non résolu avec notre service client, le consommateur peut saisir gratuitement le médiateur de la consommation : [Nom & site du médiateur à renseigner].</p>
    `,
  },
};

const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_FEE = 6.9;

const formatPrice = (val) => `${val.toFixed(2).replace(".", ",")} €`;

/*=============== PERSISTENT STATE ===============*/
const state = {
  filter: "all",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("fk_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("fk_wishlist") || "[]"),
  promo: localStorage.getItem("fk_promo") || "",
};

const saveState = () => {
  localStorage.setItem("fk_cart", JSON.stringify(state.cart));
  localStorage.setItem("fk_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("fk_promo", state.promo);
};

/*=============== TOAST NOTIFICATIONS ===============*/
const toastContainer = document.getElementById("toast-container");

const showToast = (message, icon = "ri-check-line") => {
  if (!toastContainer) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
};

/*=============== UNIFIED RAF SCROLL HANDLER ===============*/
const header = document.getElementById("header");
const scrollUpBtn = document.getElementById("scroll-up");
const scrollProgress = document.getElementById("scroll-progress");
const homeImages = document.querySelector(".home__images");
const sections = document.querySelectorAll("section[id]");

let scrollTicking = false;

const updateOnScroll = () => {
  const scrollY = window.scrollY;

  if (header) {
    header.classList.toggle("scroll-header", scrollY >= 40);
  }

  if (scrollUpBtn) {
    scrollUpBtn.classList.toggle("show-scroll", scrollY >= 350);
  }

  if (scrollProgress) {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
  }

  if (homeImages && !prefersReducedMotion && scrollY < window.innerHeight) {
    homeImages.style.setProperty(
      "--parallax-slow",
      `${(scrollY * 0.045).toFixed(2)}px`
    );
    homeImages.style.setProperty(
      "--parallax-fast",
      `${(scrollY * -0.03).toFixed(2)}px`
    );
  }

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 110;
    const sectionId = current.getAttribute("id");
    const navLink = document.querySelector(
      `.nav__menu a[href*="${sectionId}"]`
    );

    if (!navLink) return;
    const isActive =
      scrollY > sectionTop && scrollY <= sectionTop + sectionHeight;
    navLink.classList.toggle("active-link", isActive);
  });

  scrollTicking = false;
};

const onScroll = () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateOnScroll);
    scrollTicking = true;
  }
};

window.addEventListener("scroll", onScroll, { passive: true });
updateOnScroll();

/*=============== RENDER PRODUCTS CATALOG ===============*/
const productsGrid = document.getElementById("products-grid");
const productsCountEl = document.getElementById("products-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("products-sort");

const getFilteredProducts = () => {
  const filtered = PRODUCTS.filter((item) => {
    if (state.filter === "all") return true;
    return item.gender === state.filter || item.category === state.filter;
  });

  if (state.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
};

const renderProducts = () => {
  if (!productsGrid) return;
  const list = getFilteredProducts();

  if (productsCountEl) {
    productsCountEl.textContent = `${list.length} article${list.length > 1 ? "s" : ""
      }`;
  }

  productsGrid.innerHTML = list
    .map((product) => {
      const isWish = state.wishlist.includes(product.id);
      const badgeClass =
        product.badgeType === "sale"
          ? "product-card__badge product-card__badge--sale"
          : "product-card__badge";

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-card__media" data-quickview="${product.id}">
            ${product.badge
          ? `<span class="${badgeClass}">${product.badge}</span>`
          : ""
        }
            <button
              type="button"
              class="product-card__wish ${isWish ? "is-active" : ""}"
              data-wish="${product.id}"
              aria-label="${isWish ? "Retirer des favoris" : "Ajouter aux favoris"
        }">
              <i class="${isWish ? "ri-heart-fill" : "ri-heart-line"}"></i>
            </button>
            <img
              src="${product.image}"
              alt="${product.title}"
              loading="lazy"
              class="product-card__img product-card__img--main" />
            <img
              src="${product.altImage}"
              alt="${product.title} vue alternative"
              loading="lazy"
              class="product-card__img product-card__img--alt" />
            <button
              type="button"
              class="product-card__overlay-btn"
              data-quickview="${product.id}">
              Aperçu rapide & Tailles
            </button>
          </div>
          <div class="product-card__body">
            <span class="product-card__category">${product.categoryLabel}</span>
            <h3 class="product-card__title" data-quickview="${product.id}">
              ${product.title}
            </h3>
            <div class="product-card__swatches">
              ${product.colors
          .map(
            (c) =>
              `<span class="swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`
          )
          .join("")}
            </div>
            <div class="product-card__footer">
              <div class="product-card__prices">
                <span class="product-card__price">${formatPrice(
            product.price
          )}</span>
                ${product.oldPrice
          ? `<span class="product-card__old-price">${formatPrice(
            product.oldPrice
          )}</span>`
          : ""
        }
              </div>
              <button
                type="button"
                class="product-card__add"
                data-quick-add="${product.id}">
                + Panier
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
};

const setFilter = (filterValue) => {
  state.filter = filterValue;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filterValue);
  });
  renderProducts();
};

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });
}

document.querySelectorAll("[data-filter-target]").forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.filterTarget);
  });
});

/*=============== CART & WISHLIST LOGIC ===============*/
const cartCountEl = document.getElementById("cart-count");
const wishlistCountEl = document.getElementById("wishlist-count");

const updateBadges = () => {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) {
    cartCountEl.textContent = totalQty;
    cartCountEl.hidden = totalQty === 0;
  }
  if (wishlistCountEl) {
    wishlistCountEl.textContent = state.wishlist.length;
    wishlistCountEl.hidden = state.wishlist.length === 0;
  }
};

const addToCart = (productId, size, colorName) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenSize = size || product.sizes[1] || product.sizes[0];
  const chosenColor = colorName || product.colors[0].name;

  const existing = state.cart.find(
    (item) =>
      item.id === productId &&
      item.size === chosenSize &&
      item.color === chosenColor
  );

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: productId,
      size: chosenSize,
      color: chosenColor,
      qty: 1,
    });
  }

  saveState();
  updateBadges();
  renderCart();
  showToast(
    `${product.title} (${chosenSize}) ajouté au panier`,
    "ri-shopping-bag-3-line"
  );
};

const toggleWishlist = (productId) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(
      `${product ? product.title : "Article"} retiré des favoris`,
      "ri-heart-line"
    );
  } else {
    state.wishlist.push(productId);
    showToast(
      `${product ? product.title : "Article"} ajouté aux favoris`,
      "ri-heart-fill"
    );
  }
  saveState();
  updateBadges();
  renderProducts();
  renderWishlistModal();
};

/*=============== MODALS HELPERS ===============*/
const openModal = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  document.body.classList.add("no-scroll");
};

const closeModal = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = true;
  if (
    document.querySelectorAll(".modal-backdrop:not([hidden])").length === 0 &&
    document.getElementById("cart-drawer").hidden
  ) {
    document.body.classList.remove("no-scroll");
  }
};

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

/*=============== QUICK VIEW MODAL ===============*/
const quickviewContent = document.getElementById("quickview-content");

const openQuickView = (productId) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !quickviewContent) return;

  let selectedSize = product.sizes[1] || product.sizes[0];
  let selectedColor = product.colors[0].name;
  const isWish = state.wishlist.includes(product.id);

  quickviewContent.innerHTML = `
    <div class="quickview__media">
      <img src="${product.image}" alt="${product.title}" />
    </div>
    <div>
      <span class="quickview__badge">${product.categoryLabel}</span>
      <h3 class="quickview__title">${product.title}</h3>
      <div class="quickview__rating">
        <i class="ri-star-fill"></i> ${product.rating} (${product.reviewsCount} avis vérifiés)
      </div>
      <div class="quickview__price">
        ${formatPrice(product.price)}
        ${product.oldPrice
      ? `<span class="product-card__old-price">${formatPrice(
        product.oldPrice
      )}</span>`
      : ""
    }
      </div>
      <p class="quickview__desc">${product.description}</p>

      <span class="quickview__label">Couleur : <span id="qv-color-label">${selectedColor}</span></span>
      <div class="quickview__options" id="qv-colors">
        ${product.colors
      .map(
        (c, i) => `
          <button type="button" class="color-pill ${i === 0 ? "active" : ""
          }" data-color="${c.name}">
            <span class="swatch-dot" style="background:${c.hex}"></span>
            ${c.name}
          </button>`
      )
      .join("")}
      </div>

      <span class="quickview__label">Taille :</span>
      <div class="quickview__options" id="qv-sizes">
        ${product.sizes
      .map(
        (s) => `
          <button type="button" class="size-pill ${s === selectedSize ? "active" : ""
          }" data-size="${s}">${s}</button>`
      )
      .join("")}
      </div>

      <p class="quickview__stock">
        <i class="ri-checkbox-circle-line"></i> En stock — Expédié sous 24h
      </p>

      <div class="quickview__actions">
        <button type="button" class="button button--primary" id="qv-add-btn">
          Ajouter au panier <i class="ri-shopping-bag-3-line"></i>
        </button>
        <button
          type="button"
          class="button button--outline"
          id="qv-wish-btn"
          aria-label="Ajouter aux favoris">
          <i class="${isWish ? "ri-heart-fill" : "ri-heart-line"}"></i>
        </button>
      </div>

      <div class="cod-notice">
        <i class="ri-hand-coin-line"></i>
        <span>Paiement à la livraison (espèces) ou retrait en boutique — aucun paiement en ligne.</span>
      </div>
    </div>
  `;

  quickviewContent.querySelectorAll("#qv-colors .color-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedColor = btn.dataset.color;
      quickviewContent
        .querySelectorAll("#qv-colors .color-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("qv-color-label").textContent = selectedColor;
    });
  });

  quickviewContent.querySelectorAll("#qv-sizes .size-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSize = btn.dataset.size;
      quickviewContent
        .querySelectorAll("#qv-sizes .size-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.getElementById("qv-add-btn").addEventListener("click", () => {
    addToCart(product.id, selectedSize, selectedColor);
    closeModal("product-modal");
    openCartDrawer();
  });

  const wishBtn = document.getElementById("qv-wish-btn");
  wishBtn.addEventListener("click", () => {
    toggleWishlist(product.id);
    const active = state.wishlist.includes(product.id);
    wishBtn.innerHTML = `<i class="${active ? "ri-heart-fill" : "ri-heart-line"
      }"></i>`;
  });

  openModal("product-modal");
};

/*=============== PRODUCT GRID CLICK DELEGATION ===============*/
if (productsGrid) {
  productsGrid.addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-wish]");
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }

    const addBtn = e.target.closest("[data-quick-add]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.quickAdd);
      return;
    }

    const qvTrigger = e.target.closest("[data-quickview]");
    if (qvTrigger) {
      openQuickView(qvTrigger.dataset.quickview);
    }
  });
}

/*=============== WISHLIST MODAL ===============*/
const wishlistButton = document.getElementById("wishlist-button");
const wishlistList = document.getElementById("wishlist-list");

const renderWishlistModal = () => {
  if (!wishlistList) return;
  if (state.wishlist.length === 0) {
    wishlistList.innerHTML = `<p class="cart-empty">Vous n'avez aucun article dans vos favoris pour le moment.</p>`;
    return;
  }

  wishlistList.innerHTML = state.wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (p) => `
      <div class="mini-item">
        <img src="${p.image}" alt="${p.title}" />
        <div class="mini-item__info">
          <strong>${p.title}</strong>
          <span>${formatPrice(p.price)}</span>
        </div>
        <button type="button" class="button button--primary" data-wish-add="${p.id}">
          + Panier
        </button>
        <button type="button" class="icon-close" data-wish-remove="${p.id}" aria-label="Retirer">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `
    )
    .join("");
};

if (wishlistButton) {
  wishlistButton.addEventListener("click", () => {
    renderWishlistModal();
    openModal("wishlist-modal");
  });
}

if (wishlistList) {
  wishlistList.addEventListener("click", (e) => {
    const add = e.target.closest("[data-wish-add]");
    if (add) {
      addToCart(add.dataset.wishAdd);
      closeModal("wishlist-modal");
      openCartDrawer();
      return;
    }
    const rem = e.target.closest("[data-wish-remove]");
    if (rem) {
      toggleWishlist(rem.dataset.wishRemove);
    }
  });
}

/*=============== SEARCH MODAL ===============*/
const searchButton = document.getElementById("search-button");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

const renderSearchResults = (query = "") => {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.gender.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    searchResults.innerHTML = `<p class="cart-empty">Aucun article trouvé pour « ${query} ».</p>`;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (p) => `
      <div class="mini-item">
        <img src="${p.image}" alt="${p.title}" />
        <div class="mini-item__info">
          <strong>${p.title}</strong>
          <span>${p.categoryLabel} • ${formatPrice(p.price)}</span>
        </div>
        <button type="button" class="button button--outline" data-search-view="${p.id}">
          Voir
        </button>
      </div>
    `
    )
    .join("");
};

if (searchButton) {
  searchButton.addEventListener("click", () => {
    renderSearchResults(searchInput ? searchInput.value : "");
    openModal("search-modal");
    setTimeout(() => searchInput && searchInput.focus(), 60);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) =>
    renderSearchResults(e.target.value)
  );
}

if (searchResults) {
  searchResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-search-view]");
    if (btn) {
      closeModal("search-modal");
      openQuickView(btn.dataset.searchView);
    }
  });
}

/*=============== INFO MODALS ===============*/
const infoModalTitle = document.getElementById("info-modal-title");
const infoModalBody = document.getElementById("info-modal-body");

document.querySelectorAll("[data-info-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const data = INFO_CONTENT[trigger.dataset.infoModal];
    if (!data) return;
    infoModalTitle.textContent = data.title;
    infoModalBody.innerHTML = data.html;
    openModal("info-modal");
  });
});

/*=============== CART DRAWER & COD CHECKOUT ===============*/
const cartButton = document.getElementById("cart-button");
const closeCartBtn = document.getElementById("close-cart");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartDrawer = document.getElementById("cart-drawer");
const cartDrawerTitle = document.getElementById("cart-drawer-title");

const cartView = document.getElementById("cart-view");
const checkoutView = document.getElementById("checkout-view");
const orderSuccessView = document.getElementById("order-success");

const cartItemsEl = document.getElementById("cart-items");
const cartFooterEl = document.getElementById("cart-footer");
const shippingText = document.getElementById("shipping-text");
const shippingFill = document.getElementById("shipping-fill");

const cartSubtotalEl = document.getElementById("cart-subtotal");
const discountRow = document.getElementById("discount-row");
const discountLabel = document.getElementById("discount-label");
const cartDiscountEl = document.getElementById("cart-discount");
const cartShippingEl = document.getElementById("cart-shipping");
const cartTotalEl = document.getElementById("cart-total");

const promoForm = document.getElementById("promo-form");
const promoInput = document.getElementById("promo-input");
const promoStatus = document.getElementById("promo-status");

const proceedCheckoutBtn = document.getElementById("proceed-checkout");
const backToCartBtn = document.getElementById("back-to-cart");
const checkoutForm = document.getElementById("checkout-form");
const checkoutTotalEl = document.getElementById("checkout-total");
const codOptionPriceEl = document.getElementById("cod-option-price");
const addressFields = document.getElementById("address-fields");
const cityField = document.getElementById("city-field");
const orderAddressInput = document.getElementById("order-address");
const orderCityInput = document.getElementById("order-city");

const showDrawerStep = (step) => {
  cartView.hidden = step !== "cart";
  checkoutView.hidden = step !== "checkout";
  orderSuccessView.hidden = step !== "success";
  if (step === "cart") cartDrawerTitle.textContent = "Mon Panier";
  if (step === "checkout")
    cartDrawerTitle.textContent = "Livraison & Confirmation";
  if (step === "success") cartDrawerTitle.textContent = "Commande Confirmée";
};

const openCartDrawer = () => {
  renderCart();
  showDrawerStep("cart");
  cartBackdrop.hidden = false;
  cartDrawer.hidden = false;
  document.body.classList.add("no-scroll");
};

const closeCartDrawer = () => {
  cartBackdrop.hidden = true;
  cartDrawer.hidden = true;
  if (document.querySelectorAll(".modal-backdrop:not([hidden])").length === 0) {
    document.body.classList.remove("no-scroll");
  }
};

if (cartButton) cartButton.addEventListener("click", openCartDrawer);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

const computeTotals = (deliveryMethod = "cod") => {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const discountRate = state.promo.toUpperCase() === "FK10" ? 0.1 : 0;
  const discount = subtotal * discountRate;
  const afterDiscount = Math.max(0, subtotal - discount);

  let shipping = 0;
  if (subtotal > 0 && deliveryMethod !== "pickup") {
    shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  }

  return {
    subtotal,
    discount,
    afterDiscount,
    shipping,
    total: afterDiscount + shipping,
  };
};

const renderCart = () => {
  if (!cartItemsEl) return;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <i class="ri-shopping-bag-3-line"></i>
        <p>Votre panier est vide.</p>
      </div>
    `;
    cartFooterEl.hidden = true;
    shippingText.textContent = `Livraison offerte dès ${formatPrice(
      FREE_SHIPPING_THRESHOLD
    )}`;
    shippingFill.style.width = "0%";
    return;
  }

  cartFooterEl.hidden = false;

  cartItemsEl.innerHTML = state.cart
    .map((item, idx) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.title}" class="cart-item__img" />
          <div class="cart-item__details">
            <div class="cart-item__top">
              <span class="cart-item__title">${p.title}</span>
              <button
                type="button"
                class="cart-item__remove"
                data-remove-idx="${idx}"
                aria-label="Supprimer">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
            <span class="cart-item__meta">Taille ${item.size} • ${item.color}</span>
            <div class="cart-item__bottom">
              <div class="qty-stepper">
                <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Diminuer">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Augmenter">+</button>
              </div>
              <span class="cart-item__price">${formatPrice(p.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const { subtotal, discount, afterDiscount, shipping, total } =
    computeTotals("cod");
  const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  shippingFill.style.width = `${pct}%`;

  if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
    shippingText.textContent = "Livraison gratuite débloquée !";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - afterDiscount;
    shippingText.textContent = `Plus que ${formatPrice(
      remaining
    )} pour la livraison gratuite`;
  }

  cartSubtotalEl.textContent = formatPrice(subtotal);
  if (discount > 0) {
    discountRow.hidden = false;
    discountLabel.textContent = state.promo.toUpperCase();
    cartDiscountEl.textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.hidden = true;
  }

  cartShippingEl.textContent =
    shipping === 0 ? "Gratuite" : formatPrice(shipping);
  cartTotalEl.textContent = formatPrice(total);

  if (promoInput && state.promo) {
    promoInput.value = state.promo;
  }
};

if (cartItemsEl) {
  cartItemsEl.addEventListener("click", (e) => {
    const rem = e.target.closest("[data-remove-idx]");
    if (rem) {
      state.cart.splice(Number(rem.dataset.removeIdx), 1);
      saveState();
      updateBadges();
      renderCart();
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-idx]");
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qtyIdx);
      const delta = Number(qtyBtn.dataset.delta);
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
      }
      saveState();
      updateBadges();
      renderCart();
    }
  });
}

if (promoForm) {
  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase();
    if (code === "FK10") {
      state.promo = "FK10";
      promoStatus.textContent = "Code FK10 appliqué : -10% sur votre commande.";
      promoStatus.className = "promo-status promo-status--ok";
      showToast("Code promo FK10 appliqué (-10%)");
    } else if (code === "") {
      state.promo = "";
      promoStatus.textContent = "";
      promoStatus.className = "promo-status";
    } else {
      promoStatus.textContent = "Code invalide. Essayez FK10.";
      promoStatus.className = "promo-status promo-status--err";
    }
    saveState();
    renderCart();
  });
}

const syncCheckoutSummary = () => {
  const methodInput = checkoutForm.querySelector(
    'input[name="deliveryMethod"]:checked'
  );
  const method = methodInput ? methodInput.value : "cod";
  const isPickup = method === "pickup";

  addressFields.hidden = isPickup;
  cityField.hidden = isPickup;
  orderAddressInput.required = !isPickup;
  orderCityInput.required = !isPickup;

  const codTotals = computeTotals("cod");
  codOptionPriceEl.textContent =
    codTotals.shipping === 0 ? "Gratuit" : formatPrice(codTotals.shipping);

  const activeTotals = computeTotals(method);
  checkoutTotalEl.textContent = formatPrice(activeTotals.total);
};

if (proceedCheckoutBtn) {
  proceedCheckoutBtn.addEventListener("click", () => {
    syncCheckoutSummary();
    showDrawerStep("checkout");
  });
}

if (backToCartBtn) {
  backToCartBtn.addEventListener("click", () => showDrawerStep("cart"));
}

if (checkoutForm) {
  checkoutForm
    .querySelectorAll('input[name="deliveryMethod"]')
    .forEach((radio) => radio.addEventListener("change", syncCheckoutSummary));

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const method = checkoutForm.querySelector(
      'input[name="deliveryMethod"]:checked'
    ).value;
    const name = document.getElementById("order-name").value.trim();
    const phone = document.getElementById("order-phone").value.trim();
    const address = orderAddressInput.value.trim();
    const city = orderCityInput.value.trim();
    const totals = computeTotals(method);
    const ref = `#FK-${Math.floor(10000 + Math.random() * 89999)}`;

    const orderRecord = {
      ref,
      date: new Date().toISOString(),
      name,
      phone,
      method,
      total: totals.total,
      items: [...state.cart],
    };
    const history = JSON.parse(localStorage.getItem("fk_orders") || "[]");
    history.unshift(orderRecord);
    localStorage.setItem("fk_orders", JSON.stringify(history));

    document.getElementById("order-ref").textContent = ref;
    document.getElementById("order-success-desc").textContent =
      method === "pickup"
        ? `Merci ${name} ! Vos articles sont réservés en boutique ([Adresse de la boutique]). Aucun paiement en ligne n'a été effectué.`
        : `Merci ${name} ! Notre livreur vous appellera au ${phone} avant de livrer. Aucun paiement en ligne n'a été effectué.`;

    document.getElementById("order-success-box").innerHTML = `
      <strong>Mode :</strong> ${method === "pickup"
        ? "Retrait & paiement en boutique"
        : "Paiement en espèces à la livraison"
      }<br/>
      ${method === "cod"
        ? `<strong>Adresse :</strong> ${address}, ${city}<br/>`
        : ""
      }
      <strong>Total à régler à la réception :</strong> ${formatPrice(
        totals.total
      )}
    `;

    state.cart = [];
    state.promo = "";
    saveState();
    updateBadges();
    renderCart();
    checkoutForm.reset();
    showDrawerStep("success");
  });
}

const closeAfterOrderBtn = document.getElementById("close-after-order");
if (closeAfterOrderBtn) {
  closeAfterOrderBtn.addEventListener("click", closeCartDrawer);
}

/*=============== NEWSLETTER FORM ===============*/
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletter-email");
    if (input && input.value.trim()) {
      input.value = "";
      showToast("Inscrit ! Utilisez le code FK10 (-10%) dans votre panier.");
    }
  });
}

/*=============== ESCAPE KEY TO CLOSE OVERLAYS ===============*/
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => {
    closeModal(m.id);
  });
  if (cartDrawer && !cartDrawer.hidden) {
    closeCartDrawer();
  }
});

/*=============== SWIPER REVIEWS ===============*/
new Swiper(".reviews__container", {
  spaceBetween: 24,
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  speed: prefersReducedMotion ? 0 : 700,
  keyboard: { enabled: true },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    1024: {
      spaceBetween: 36,
    },
  },
});

/*=============== DARK / LIGHT THEME ===============*/
const themeButton = document.getElementById("theme-button");
const themeIcon = document.getElementById("theme-icon");
const darkTheme = "dark-theme";

const applyTheme = (isDark) => {
  document.body.classList.toggle(darkTheme, isDark);
  if (themeIcon) {
    themeIcon.classList.toggle("ri-sun-line", isDark);
    themeIcon.classList.toggle("ri-moon-line", !isDark);
  }
};

const savedTheme = localStorage.getItem("selected-theme");
if (savedTheme) {
  applyTheme(savedTheme === "dark");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains(darkTheme);
    applyTheme(nextIsDark);
    localStorage.setItem("selected-theme", nextIsDark ? "dark" : "light");
  });
}

/*=============== SCROLL REVEAL ===============*/
if (typeof ScrollReveal === "function" && !prefersReducedMotion) {
  const sr = ScrollReveal({
    origin: "bottom",
    distance: "24px",
    duration: 800,
    delay: 60,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    viewFactor: 0.1,
  });

  sr.reveal(`.home__data`, { origin: "top", delay: 40 });
  sr.reveal(`.home__images`, { origin: "bottom", delay: 120 });
  sr.reveal(`.new__card, .trust__item, .step__card`, { interval: 80 });
  sr.reveal(`.collection__explore`, { interval: 100 });
}

/*=============== INITIAL RENDER ===============*/
renderProducts();
updateBadges();
renderCart();

/*=============== PRELOADER ===============*/
const preloader = document.getElementById("preloader");
const hidePreloader = () => {
  if (!preloader || preloader.classList.contains("is-done")) return;
  preloader.classList.add("is-done");
  document.body.classList.remove("is-loading");
  setTimeout(() => {
    preloader.hidden = true;
  }, 650);
};

if (preloader) {
  if (prefersReducedMotion) {
    hidePreloader();
  } else {
    const minDelay = new Promise((resolve) => setTimeout(resolve, 750));
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", resolve, { once: true });
      }
    });

    Promise.all([minDelay, pageLoaded]).then(hidePreloader);
    setTimeout(hidePreloader, 2200);
  }
}
