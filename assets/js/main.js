const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/*=============== ORDER NOTIFICATION CONFIG ===============*/
// Remplissez vos informations ci-dessous pour recevoir chaque commande sur les 3 canaux en même temps :
const ORDER_CONFIG = {
  // 1. Numéro WhatsApp (format international sans "+" ni espaces, ex: "21612345678")
  whatsappNumber: "21696077084",
  // 2. Clé d'accès gratuite Web3Forms (https://web3forms.com/) pour recevoir les commandes par e-mail
  web3formsKey: "c6f0ed01-dbe7-436d-bd9d-d379eb916fa8",
  // 3. URL du Web App Google Apps Script pour enregistrer chaque commande dans Google Sheets
  googleSheetsUrl:
    "https://script.google.com/macros/s/AKfycbzNpZXbjoJoc3CCtA1CpEelQ5OoCD9XArEAIF9molCburKJXyFKdeKJ7U1eAuAWowWB/exec",
};

/*=============== PRODUCT CATALOG DATA ===============*/
// NOTE : Modifiez facilement les prix ("price" et "oldPrice") ci-dessous selon vos tarifs réels (en DT).
const PRODUCTS = [
  /* === VESTES THE PURSUIT & DOUDOUNES === */
  {
    id: "pursuit-wool-brown",
    title: 'Veste "THE PURSUIT" Lainage Marron',
    price: 279,
    oldPrice: 329,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Nouveau",
    badgeType: "default",
    image: "THE PURSUIT/901ddd04-71fe-4a25-a805-9ce2eaa74ca1.webp",
    altImage: "THE PURSUIT/07465499-c661-4efc-9dbc-0192ff0b99d0.webp",
    rating: "4.9",
    reviewsCount: 34,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Marron terre", hex: "#5c4033" },
      { name: "Noir", hex: "#1c1c1c" },
      { name: "Écru", hex: "#e8dfd1" },
    ],
    description:
      "Veste workwear en drap de laine lourd et texturé, col doublé sherpa écru, languette « MODERN! » et patch brodé « THE PURSUIT ».",
  },
  {
    id: "pursuit-wool-black",
    title: 'Veste "THE PURSUIT" Lainage Noir',
    price: 279,
    oldPrice: null,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Best-seller",
    badgeType: "default",
    image: "THE PURSUIT/bb2d5ebe-0c1c-45b5-a90a-f291e2662bed.webp",
    altImage: "THE PURSUIT/2a019e56-4d44-4c30-90ff-252ad0aa5906.webp",
    rating: "4.9",
    reviewsCount: 41,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Noir profond", hex: "#1a1a1a" },
      { name: "Marron terre", hex: "#5c4033" },
    ],
    description:
      "Version noire sobre et urbaine en laine mélangée, doublure col sherpa contrastée et finitions bord-côte ton sur ton.",
  },
  {
    id: "pursuit-wool-ecru",
    title: 'Veste "THE PURSUIT" Lainage Écru',
    price: 279,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Nouveau",
    badgeType: "default",
    image: "THE PURSUIT/0d673d67-51f0-48ae-be49-acd113be04ec.webp",
    altImage: "THE PURSUIT/5ae0d434-a2e8-4f1b-9e83-887856359101.webp",
    rating: "4.8",
    reviewsCount: 27,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Écru / Crème", hex: "#eae2d3" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    description:
      "Drap de laine mélangée écru lumineux, coupe ample confortable avec col doublé sherpa naturel et patch « THE PURSUIT ».",
  },
  {
    id: "sherpa-puffer-black",
    title: "Veste Matelassée Noire Col Sherpa",
    price: 319,
    oldPrice: 369,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "-14%",
    badgeType: "sale",
    image: "THE PURSUIT/9c94678e-c769-4648-bce3-1a24622a69e1.webp",
    altImage: "THE PURSUIT/17aba092-b3e5-4607-b76b-9f2b74b02b78.webp",
    rating: "4.9",
    reviewsCount: 39,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir mat & Sherpa écru", hex: "#1f1f1f" }],
    description:
      "Veste d'hiver matelassée en toile technique mate, imposant col en sherpa écru et poche poitrine à rabat avec badge métallique.",
  },
  {
    id: "sherpa-puffer-speckled",
    title: "Veste Matelassée Tachetée Col Sherpa",
    price: 319,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Édition limitée",
    badgeType: "default",
    image: "THE PURSUIT/e34cfda9-256e-492c-8b6d-b036c0c31919.webp",
    altImage: "THE PURSUIT/51cc25cd-9657-486a-be3b-63837f397833.webp",
    rating: "4.9",
    reviewsCount: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Gris clair tacheté & Noir", hex: "#d6d6d2" }],
    description:
      "Doudoune texturée gris clair tacheté avec col sherpa crème, zips noirs contrastés et bord-côtes noirs.",
  },
  {
    id: "tnf-puffer-black",
    title: "Doudoune The North Face Noire",
    price: 329,
    oldPrice: 379,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Best-seller",
    badgeType: "default",
    image: "THE PURSUIT/912e5ffa-4f15-43c1-adb4-f97fd05b8e1e.webp",
    altImage: "THE PURSUIT/f03918a9-8bf5-4742-94d5-9a682c1e928a.webp",
    rating: "5.0",
    reviewsCount: 63,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir", hex: "#161616" }],
    description:
      "Doudoune matelassée chaude à col montant et poches zippées. Isolation thermique optimale pour l'hiver.",
  },
  {
    id: "light-hooded-puffer-black",
    title: "Doudoune Légère à Capuche Noire",
    price: 229,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes & Manteaux",
    badge: "Essentiel",
    badgeType: "default",
    image: "THE PURSUIT/70e97f0b-e85c-406b-8ba1-9c745cda788e.webp",
    altImage: "THE PURSUIT/9ac77f1c-4763-4fc3-9f98-0215befcdcf0.webp",
    rating: "4.8",
    reviewsCount: 31,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir", hex: "#1c1c1c" }],
    description:
      "Doudoune matelassée légère à capuche intégrée et fermeture zippée intégrale. Idéale pour le quotidien.",
  },

  /* === VESTES UNIVERSITAIRES (VARSITY JACKETS) === */
  {
    id: "varsity-lv-mint",
    title: "Veste Universitaire LV Pastel Menthe",
    price: 369,
    oldPrice: 429,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Créateur",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/2ebc88a8-d06c-4943-9475-0dba53fc5a1f.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/56d16739-ca8a-44e6-8b5a-25e23754e466.webp",
    rating: "5.0",
    reviewsCount: 28,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Vert d'eau & Blanc", hex: "#b8d0c4" },
      { name: "Rouge & Blanc", hex: "#b82328" },
      { name: "Noir & Blanc", hex: "#1c1c1c" },
    ],
    description:
      "Varsity jacket de créateur en laine mélangée vert d'eau et manches en cuir blanc cassé, ornée de patchs et broderies en relief.",
  },
  {
    id: "varsity-lv-red",
    title: "Veste Universitaire LV Rouge & Blanc",
    price: 369,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Nouveau",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/f8e50f89-fd01-48d3-8dcf-1ae14a835010.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/c0946ac0-0c70-4c9b-bb18-dbd18b59ae44.webp",
    rating: "4.9",
    reviewsCount: 19,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Rouge vif & Blanc", hex: "#c02026" }],
    description:
      "Veste universitaire rouge à manches blanches contrastées, écussons chenille brodés et bord-côtes rayés.",
  },
  {
    id: "varsity-lv-black",
    title: "Veste Universitaire LV Noir & Blanc",
    price: 369,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Best-seller",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/98ffed6a-c4c7-4856-97e4-36f72dba2624.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/53bf9cfc-ce35-429d-98cf-1df40760cfcc.webp",
    rating: "4.9",
    reviewsCount: 35,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir & Blanc", hex: "#1a1a1a" }],
    description:
      "Varsity jacket noire à manches blanches, doublure satinée rouge et patchs graphiques brodés dos et manches.",
  },
  {
    id: "varsity-amiri-brown",
    title: "Veste Universitaire Amiri 76 Marron",
    price: 389,
    oldPrice: 449,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "-13%",
    badgeType: "sale",
    image:
      "Veste Universitaire (Varsity Jacket)/c8e0f36f-d7f3-45fd-9835-2223412add4c.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/f4798a17-975c-4782-bf74-c5182ae32b04.webp",
    rating: "5.0",
    reviewsCount: 24,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Marron chocolat & Camel", hex: "#59331d" }],
    description:
      "Veste college marron avec manches cuir camel, grand aigle brodé au dos « AMIRI 76 CA. LA. » et finitions bord-côte rayées.",
  },
  {
    id: "varsity-amiri-black",
    title: "Veste Universitaire Amiri 76 Noire",
    price: 389,
    oldPrice: null,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Nouveau",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/220fa243-e194-461e-803f-13a66f69a0b6.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/6925d8d9-d79e-4a9f-8ac4-f199b6d99ef6.webp",
    rating: "4.9",
    reviewsCount: 31,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir intégral", hex: "#171717" }],
    description:
      "Veste universitaire noire à manches en cuir noir, broderies poitrine « Arts District » et grand motif aigle doré au dos.",
  },
  {
    id: "varsity-offwhite-cream",
    title: "Veste Universitaire Off-White Milan Écru",
    price: 359,
    oldPrice: null,
    gender: "unisexe",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Édition limitée",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/a837b72a-c2ba-4090-85aa-efac36b0397c.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/d19f81bf-17e5-40d8-9206-eab9eee9552b.webp",
    rating: "4.9",
    reviewsCount: 18,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Écru & Rouge bordeaux", hex: "#ede6d6" }],
    description:
      "Varsity jacket écru avec lettrage chenille rouge bordeaux « Off-White Milan » et grand patch graphique au dos.",
  },
  {
    id: "varsity-hestar-red-black",
    title: "Veste Universitaire Hestar Étoile",
    price: 349,
    oldPrice: null,
    gender: "homme",
    category: "vestes",
    categoryLabel: "Vestes Universitaires",
    badge: "Nouveau",
    badgeType: "default",
    image:
      "Veste Universitaire (Varsity Jacket)/f8e3786e-3c7d-4e7e-8b19-64e51fa1b2ea.webp",
    altImage:
      "Veste Universitaire (Varsity Jacket)/1a10b067-cea8-406e-a62d-14b95cdf9fe2.webp",
    rating: "4.8",
    reviewsCount: 15,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir, Rouge & Crème", hex: "#8e2424" }],
    description:
      "Veste universitaire bicolore à col cuir rouge, manches bi-matière et grand motif étoile enflammée en chenille dans le dos.",
  },

  /* === SACOCHES === */
  {
    id: "bag-goyard-blue",
    title: "Sacoche Goyard Monogram Bleue",
    price: 159,
    oldPrice: 189,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Best-seller",
    badgeType: "default",
    image: "bags/050adf9f-ab30-4559-9932-da1359b0a12d.webp",
    altImage: "bags/050adf9f-ab30-4559-9932-da1359b0a12d.webp",
    rating: "4.9",
    reviewsCount: 44,
    sizes: ["Taille unique"],
    colors: [{ name: "Bleu royal & Noir", hex: "#1f5a99" }],
    description:
      "Sacoche bandoulière compacte à motif géométrique bleu, bordures en cuir noir et compartiment principal zippé.",
  },
  {
    id: "bag-lv-damier-black",
    title: "Sacoche LV Damier Graphite Noire",
    price: 149,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Nouveau",
    badgeType: "default",
    image: "bags/10fd356d-130a-4c25-be78-7b21158897a0.webp",
    altImage: "bags/10fd356d-130a-4c25-be78-7b21158897a0.webp",
    rating: "4.9",
    reviewsCount: 38,
    sizes: ["Taille unique"],
    colors: [{ name: "Gris anthracite & Noir", hex: "#2c2d30" }],
    description:
      "Sacoche verticale en toile damier gris foncé avec bande en cuir lisse noir, logo embossé et sangle réglable.",
  },
  {
    id: "bag-lv-eclipse",
    title: "Sacoche LV Monogram Eclipse",
    price: 149,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Populaire",
    badgeType: "default",
    image: "bags/23b55dc1-dd23-4b85-972a-b980dfffd005.webp",
    altImage: "bags/23b55dc1-dd23-4b85-972a-b980dfffd005.webp",
    rating: "4.8",
    reviewsCount: 29,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir & Gris", hex: "#262628" }],
    description:
      "Sacoche rectangulaire en toile monogram noir et gris avec empiècement supérieur en cuir noir et bandoulière en toile.",
  },
  {
    id: "bag-lv-damier-brown",
    title: "Sacoche LV Damier Ébène Marron",
    price: 149,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/f35e5d95-dfee-42a9-93c3-574c6b2d195d.webp",
    altImage: "bags/f35e5d95-dfee-42a9-93c3-574c6b2d195d.webp",
    rating: "4.8",
    reviewsCount: 25,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron ébène", hex: "#4d3627" }],
    description:
      "Sacoche messager en toile damier marron et chocolat, renforts d'angles en cuir et poche avant plate.",
  },
  {
    id: "bag-lv-monogram-brown",
    title: "Sacoche LV Monogram Marron & Camel",
    price: 149,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/dccbe242-551e-4456-8316-f6a90227412c.webp",
    altImage: "bags/dccbe242-551e-4456-8316-f6a90227412c.webp",
    rating: "4.7",
    reviewsCount: 19,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron & Cuir camel", hex: "#6a422b" }],
    description:
      "Sacoche zippée à motif monogram doré sur fond marron, rehaussée d'un rabat supérieur en cuir camel.",
  },
  {
    id: "bag-lv-duo-grey",
    title: "Sacoche LV Duo Pochette Grise",
    price: 169,
    oldPrice: 199,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "-15%",
    badgeType: "sale",
    image: "bags/f866680c-0264-47b1-a307-f1a17bcf4f44.webp",
    altImage: "bags/f866680c-0264-47b1-a307-f1a17bcf4f44.webp",
    rating: "4.9",
    reviewsCount: 33,
    sizes: ["Taille unique"],
    colors: [{ name: "Gris souris & Noir", hex: "#76797d" }],
    description:
      "Double sacoche à pochette frontale zippée détachable, finitions dorées et bandoulière ajustable.",
  },
  {
    id: "bag-gucci-grey",
    title: "Sacoche Gucci GG Toile Grise",
    price: 145,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Nouveau",
    badgeType: "default",
    image: "bags/24d43a58-46df-4469-ac5c-f06bb620cce5.webp",
    altImage: "bags/24d43a58-46df-4469-ac5c-f06bb620cce5.webp",
    rating: "4.8",
    reviewsCount: 26,
    sizes: ["Taille unique"],
    colors: [{ name: "Gris GG & Noir", hex: "#949699" }],
    description:
      "Sacoche verticale en toile GG grise bordée de cuir noir avec mousquetons métal foncé.",
  },
  {
    id: "bag-gucci-beige-leather",
    title: "Sacoche Gucci GG Beige Bande Cuir",
    price: 155,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Populaire",
    badgeType: "default",
    image: "bags/2a7bfabc-4a26-4d3a-abe0-eb2c06cd08a0.webp",
    altImage: "bags/2a7bfabc-4a26-4d3a-abe0-eb2c06cd08a0.webp",
    rating: "4.9",
    reviewsCount: 31,
    sizes: ["Taille unique"],
    colors: [{ name: "Beige & Marron", hex: "#b3997c" }],
    description:
      "Sacoche compacte GG beige ornée d'une bande verticale en cuir marron embossé et logo métallique.",
  },
  {
    id: "bag-gucci-grey-leather",
    title: "Sacoche Gucci GG Grise Bande Noire",
    price: 155,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/7ab03ec3-cc7e-4bfe-a92e-862cae5ed9f5.webp",
    altImage: "bags/7ab03ec3-cc7e-4bfe-a92e-862cae5ed9f5.webp",
    rating: "4.8",
    reviewsCount: 21,
    sizes: ["Taille unique"],
    colors: [{ name: "Gris & Cuir noir", hex: "#85888a" }],
    description:
      "Sacoche verticale GG grise avec bande verticale en cuir noir mat et double logo métallique.",
  },
  {
    id: "bag-gucci-cream-tiger",
    title: "Sacoche Gucci GG Crème Tête de Tigre",
    price: 159,
    oldPrice: null,
    gender: "femme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Édition limitée",
    badgeType: "default",
    image: "bags/a2d2e9ff-0060-4373-9bc6-8c70274e1a54.webp",
    altImage: "bags/a2d2e9ff-0060-4373-9bc6-8c70274e1a54.webp",
    rating: "4.9",
    reviewsCount: 28,
    sizes: ["Taille unique"],
    colors: [{ name: "Crème & Sangle Web", hex: "#dfd8cc" }],
    description:
      "Sacoche caméra en toile GG crème avec plaque ovale tête de tigre et bandoulière Web vert et rouge.",
  },
  {
    id: "bag-fendi-red",
    title: "Sacoche Fendi Diagonale Noire & Rouge",
    price: 159,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Nouveau",
    badgeType: "default",
    image: "bags/17412387-8fe2-4ed4-98d3-472319b3827f.webp",
    altImage: "bags/17412387-8fe2-4ed4-98d3-472319b3827f.webp",
    rating: "4.9",
    reviewsCount: 24,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir, Gris & Rouge", hex: "#b5282c" }],
    description:
      "Sacoche au design biseauté FF gris et cuir noir, séparée par une bande diagonale rouge signature.",
  },
  {
    id: "bag-fendi-brown",
    title: "Sacoche Fendi Diagonale Marron",
    price: 159,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/99a59bed-8a29-47b0-a759-11cd6fe8eb14.webp",
    altImage: "bags/99a59bed-8a29-47b0-a759-11cd6fe8eb14.webp",
    rating: "4.8",
    reviewsCount: 17,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron tabac & Noir", hex: "#5a4232" }],
    description:
      "Sacoche en toile FF marron et cuir noir avec bande diagonale marron et bandoulière jacquard.",
  },
  {
    id: "bag-burberry-brown",
    title: "Sacoche Burberry Check Marron",
    price: 149,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/8a9e2580-242c-450b-b4f3-008de58fafa8.webp",
    altImage: "bags/8a9e2580-242c-450b-b4f3-008de58fafa8.webp",
    rating: "4.8",
    reviewsCount: 20,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron tartan", hex: "#5a3d2e" }],
    description:
      "Sacoche à carreaux marron avec empiècement supérieur en cuir noir et écusson métallique.",
  },
  {
    id: "bag-burberry-beige",
    title: "Sacoche Burberry Check Beige",
    price: 149,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Populaire",
    badgeType: "default",
    image: "bags/c51bccae-f645-4b7c-b3d9-24a84734d180.webp",
    altImage: "bags/c51bccae-f645-4b7c-b3d9-24a84734d180.webp",
    rating: "4.9",
    reviewsCount: 29,
    sizes: ["Taille unique"],
    colors: [{ name: "Beige Vintage Check", hex: "#bfa382" }],
    description:
      "Sacoche caméra à motif tartan beige emblématique, bande frontale noire embossée BURBERRY et tirette tressée.",
  },
  {
    id: "bag-prada-brown",
    title: "Sacoche Prada Cuir Marron Triangle",
    price: 165,
    oldPrice: null,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Nouveau",
    badgeType: "default",
    image: "bags/a5bfc111-d08d-4a1d-827b-215a011d676a.webp",
    altImage: "bags/a5bfc111-d08d-4a1d-827b-215a011d676a.webp",
    rating: "4.9",
    reviewsCount: 22,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron cognac", hex: "#5c3b28" }],
    description:
      "Sacoche verticale en cuir grainé marron avec poche rabat frontale et plaque triangulaire émaillée.",
  },
  {
    id: "bag-prada-nylon-black",
    title: "Sacoche Prada Nylon Noir Boucles",
    price: 165,
    oldPrice: 195,
    gender: "unisexe",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "-15%",
    badgeType: "sale",
    image: "bags/e8aa0eb1-e77d-42a5-9c64-27fdfe2d7cff.webp",
    altImage: "bags/e8aa0eb1-e77d-42a5-9c64-27fdfe2d7cff.webp",
    rating: "5.0",
    reviewsCount: 37,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir nylon", hex: "#161616" }],
    description:
      "Sacoche besace en nylon technique noir avec rabat à double boucle métal argenté et logo triangle.",
  },
  {
    id: "bag-lacoste-emerald",
    title: "Sacoche Lacoste Verticale Vert Émeraude",
    price: 129,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Essentiel",
    badgeType: "default",
    image: "bags/d26551af-1e74-40d0-abfc-c2c2f1e747f3.webp",
    altImage: "bags/d26551af-1e74-40d0-abfc-c2c2f1e747f3.webp",
    rating: "4.8",
    reviewsCount: 33,
    sizes: ["Taille unique"],
    colors: [
      { name: "Vert émeraude", hex: "#2a573e" },
      { name: "Noir", hex: "#1c1c1c" },
      { name: "Kaki olive", hex: "#4d593d" },
    ],
    description:
      "Sacoche verticale texturée vert émeraude avec crocodile métallique et bande latérale embossée Lacoste.",
  },
  {
    id: "bag-lacoste-black",
    title: "Sacoche Lacoste Verticale Noire",
    price: 129,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Best-seller",
    badgeType: "default",
    image: "bags/e16a022d-3e83-46bb-aa83-de492e8d92fc.webp",
    altImage: "bags/e16a022d-3e83-46bb-aa83-de492e8d92fc.webp",
    rating: "4.9",
    reviewsCount: 46,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir", hex: "#1c1c1c" }],
    description:
      "Sacoche bandoulière verticale noire avec crocodile tonal, double fermeture zippée et sangle confortable.",
  },
  {
    id: "bag-lacoste-khaki",
    title: "Sacoche Lacoste Verticale Kaki",
    price: 129,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: null,
    badgeType: "default",
    image: "bags/eb11bcfe-f1bb-468b-9868-dd47d7d3256e.webp",
    altImage: "bags/eb11bcfe-f1bb-468b-9868-dd47d7d3256e.webp",
    rating: "4.8",
    reviewsCount: 21,
    sizes: ["Taille unique"],
    colors: [{ name: "Kaki olive", hex: "#4d593d" }],
    description:
      "Sacoche verticale en toile piquée kaki olive avec bande lisse embossée et logo crocodile métal.",
  },
  {
    id: "bag-lacoste-horizontal-black",
    title: "Sacoche Lacoste Horizontale Noire",
    price: 135,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Nouveau",
    badgeType: "default",
    image: "bags/f52324ca-4001-4630-a29e-18b4f4802ece.webp",
    altImage: "bags/f52324ca-4001-4630-a29e-18b4f4802ece.webp",
    rating: "4.8",
    reviewsCount: 19,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir", hex: "#1f1f1f" }],
    description:
      "Format caméra horizontal noir en toile technique résistante avec empiècement cuir frontal et crocodile noir.",
  },
  {
    id: "bag-celion-black",
    title: "Sacoche Sport Celion Kail Noire",
    price: 119,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Utilitaire",
    badgeType: "default",
    image: "bags/f099f861-7d89-449f-aa3a-cf75a590480a.webp",
    altImage: "bags/f099f861-7d89-449f-aa3a-cf75a590480a.webp",
    rating: "4.7",
    reviewsCount: 27,
    sizes: ["Taille unique"],
    colors: [
      { name: "Noir mat", hex: "#1c1c1c" },
      { name: "Bleu marine", hex: "#21405f" },
    ],
    description:
      "Sacoche street en nylon déperlant noir avec poignée supérieure renforcée, zip vertical frontal et multiples poches.",
  },
  {
    id: "bag-celion-navy",
    title: "Sacoche Sport Celion Kail Bleu Marine",
    price: 119,
    oldPrice: null,
    gender: "homme",
    category: "sacoches",
    categoryLabel: "Sacoches",
    badge: "Utilitaire",
    badgeType: "default",
    image: "bags/feff7c58-f373-4d80-ae6f-420c6bdfcf90.webp",
    altImage: "bags/feff7c58-f373-4d80-ae6f-420c6bdfcf90.webp",
    rating: "4.7",
    reviewsCount: 18,
    sizes: ["Taille unique"],
    colors: [{ name: "Bleu marine", hex: "#21405f" }],
    description:
      "Sacoche nylon bleu marine avec poignée ergonomique sur le dessus et poche frontale zippée à accès rapide.",
  },

  /* === PORTEFEUILLES === */
  {
    id: "wallet-leather-camel",
    title: "Portefeuille Cuir Grainé Marron",
    price: 89,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Cuir",
    badgeType: "default",
    image: "porte feuille/13fcc573-dab4-4048-8979-18076d7bd3d1.webp",
    altImage: "porte feuille/13fcc573-dab4-4048-8979-18076d7bd3d1.webp",
    rating: "4.8",
    reviewsCount: 23,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron cognac", hex: "#7a492b" }],
    description:
      "Portefeuille pliant en cuir texturé marron cognac avec double surpiqûre et plaque métallique discrète.",
  },
  {
    id: "wallet-leather-dark-brown",
    title: "Portefeuille Cuir Marron Foncé Tricolore",
    price: 89,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Cuir",
    badgeType: "default",
    image: "porte feuille/1f3393d0-8ba2-4013-94f3-0de8627571c5.webp",
    altImage: "porte feuille/1f3393d0-8ba2-4013-94f3-0de8627571c5.webp",
    rating: "4.9",
    reviewsCount: 30,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron foncé", hex: "#4a3629" }],
    description:
      "Portefeuille compact en cuir grainé marron foncé rehaussé d'un détail brodé tricolore et emplacements cartes.",
  },
  {
    id: "wallet-lv-damier-black",
    title: "Portefeuille LV Damier Graphite Noir",
    price: 95,
    oldPrice: 115,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Best-seller",
    badgeType: "default",
    image: "porte feuille/37bef051-4e8f-4257-a1a3-957458668571.webp",
    altImage: "porte feuille/37bef051-4e8f-4257-a1a3-957458668571.webp",
    rating: "4.9",
    reviewsCount: 42,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir & Gris anthracite", hex: "#222326" }],
    description:
      "Portefeuille classique en toile damier graphite noire avec logo LV métallique argenté.",
  },
  {
    id: "wallet-lv-damier-brown",
    title: "Portefeuille LV Damier Ébène Marron",
    price: 95,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: null,
    badgeType: "default",
    image: "porte feuille/dcfbcb45-1d67-4ff5-8f36-3024b9130fed.webp",
    altImage: "porte feuille/dcfbcb45-1d67-4ff5-8f36-3024b9130fed.webp",
    rating: "4.8",
    reviewsCount: 28,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron ébène", hex: "#473428" }],
    description:
      "Portefeuille en toile damier marron ébène, finitions soignées et logo métallique argenté.",
  },
  {
    id: "wallet-tommy-black",
    title: "Portefeuille Tommy Hilfiger Embossé Noir",
    price: 85,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Nouveau",
    badgeType: "default",
    image: "porte feuille/e2955ea6-a093-4283-9f84-bd95965504ea.webp",
    altImage: "porte feuille/e2955ea6-a093-4283-9f84-bd95965504ea.webp",
    rating: "4.8",
    reviewsCount: 26,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir mat", hex: "#1b1b1b" }],
    description:
      "Portefeuille noir en cuir grainé avec grand logo Tommy Hilfiger embossé en relief et compartiments billets/cartes.",
  },
  {
    id: "wallet-ck-cardholder-black",
    title: "Porte-cartes Calvin Klein Embossé Noir",
    price: 95,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Nouveau",
    badgeType: "default",
    image: "porte feuille copy/064ecd4d-5c1a-4304-bcf4-854cb3b281ee.webp",
    altImage: "porte feuille copy/064ecd4d-5c1a-4304-bcf4-854cb3b281ee.webp",
    rating: "4.9",
    reviewsCount: 31,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir embossé", hex: "#202022" }],
    description:
      "Porte-cartes compact Calvin Klein en cuir grainé embossé avec boîtier métallique anti-RFID à éjection rapide.",
  },
  {
    id: "wallet-boweisie-brown",
    title: "Portefeuille Cuir Marron Boweisie",
    price: 85,
    oldPrice: null,
    gender: "homme",
    category: "portefeuilles",
    categoryLabel: "Portefeuilles",
    badge: "Cuir",
    badgeType: "default",
    image: "porte feuille copy/1ca63ea4-373d-4389-b476-dc7748b8ec23.webp",
    altImage: "porte feuille copy/1ca63ea4-373d-4389-b476-dc7748b8ec23.webp",
    rating: "4.8",
    reviewsCount: 19,
    sizes: ["Taille unique"],
    colors: [{ name: "Marron cognac", hex: "#744c33" }],
    description:
      "Portefeuille classique en cuir marron bicolore avec bande contrastée, plaque métallique et multiples rangements.",
  },

  /* === BONNETS === */
  {
    id: "bonnet-ny-ecru",
    title: "Bonnet NY Yankees Écru",
    price: 45,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Best-seller",
    badgeType: "default",
    image: "bonnets/119c5a34-8625-4c47-98e7-43f41a50a3ab.webp",
    altImage: "bonnets/dd8b109d-6fb8-4c26-8cbe-5d2a80d2a1ae.webp",
    rating: "4.9",
    reviewsCount: 38,
    sizes: ["Taille unique"],
    colors: [
      { name: "Écru / Crème", hex: "#eae4d7" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    description:
      "Bonnet en maille côtelée épaisse coloris écru avec revers et logo NY brodé noir.",
  },
  {
    id: "bonnet-ny-black",
    title: "Bonnet NY Yankees Noir",
    price: 45,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Essentiel",
    badgeType: "default",
    image: "bonnets/b334421a-b4b3-461f-9086-e07b8dbdcb2a.webp",
    altImage: "bonnets/b334421a-b4b3-461f-9086-e07b8dbdcb2a.webp",
    rating: "4.9",
    reviewsCount: 44,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir tonal", hex: "#171717" }],
    description:
      "Bonnet en maille douce noire avec revers côtelé et broderie NY ton sur ton.",
  },
  {
    id: "bonnet-nike-black",
    title: "Bonnet Nike Swoosh Noir",
    price: 45,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Populaire",
    badgeType: "default",
    image: "bonnets/4ac0d040-cbc6-4e7c-bc5b-ac26ec1ebd49.webp",
    altImage: "bonnets/d59706e7-2036-4b41-b551-3cef0d5d04de.webp",
    rating: "4.9",
    reviewsCount: 52,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir & Blanc", hex: "#1c1c1c" }],
    description:
      "Bonnet côtelé chaud noir avec revers et virgule Nike blanche brodée.",
  },
  {
    id: "bonnet-ami-ecru",
    title: "Bonnet Ami Paris Cœur Écru",
    price: 55,
    oldPrice: 65,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Nouveau",
    badgeType: "default",
    image: "bonnets/75325838-ebb6-4c71-9458-494ace882a50.webp",
    altImage: "bonnets/75325838-ebb6-4c71-9458-494ace882a50.webp",
    rating: "5.0",
    reviewsCount: 29,
    sizes: ["Taille unique"],
    colors: [{ name: "Écru & Rouge", hex: "#ebe4d8" }],
    description:
      "Bonnet en laine côtelée écru orné du logo cœur Ami de Cœur brodé rouge.",
  },
  {
    id: "bonnet-classic-navy",
    title: "Bonnet Côtelé Bleu Marine",
    price: 39,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Essentiel",
    badgeType: "default",
    image: "bonnets/636d6a35-e5ac-45be-bb15-363922cd79f0.webp",
    altImage: "bonnets/636d6a35-e5ac-45be-bb15-363922cd79f0.webp",
    rating: "4.8",
    reviewsCount: 21,
    sizes: ["Taille unique"],
    colors: [{ name: "Bleu marine", hex: "#1d2c4f" }],
    description:
      "Bonnet d'hiver en maille côtelée bleu marine avec étiquette tissée sur le revers.",
  },
  {
    id: "bonnet-buckle-black",
    title: "Bonnet Noir Boucle Tactique",
    price: 49,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Streetwear",
    badgeType: "default",
    image: "bonnets/fbd38fe0-ec85-40d9-a7e4-2c6faa0fcd76.webp",
    altImage: "bonnets/fbd38fe0-ec85-40d9-a7e4-2c6faa0fcd76.webp",
    rating: "4.8",
    reviewsCount: 24,
    sizes: ["Taille unique"],
    colors: [{ name: "Noir", hex: "#181818" }],
    description:
      "Bonnet côtelé noir au style techwear urbain avec boucle clip latérale sur le revers.",
  },
  {
    id: "docker-ny-khaki",
    title: "Bonnet Docker NY Kaki Olive",
    price: 49,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Nouveau",
    badgeType: "default",
    image: "bonnets/d6118df1-e092-40f6-ab05-0a375ddb745e.webp",
    altImage: "bonnets/d6118df1-e092-40f6-ab05-0a375ddb745e.webp",
    rating: "4.9",
    reviewsCount: 26,
    sizes: ["Taille unique"],
    colors: [{ name: "Kaki olive", hex: "#8e8d71" }],
    description:
      "Bonnet docker / miki en toile texturée kaki olive avec revers ajusté et logo NY brodé blanc.",
  },
  {
    id: "docker-adidas-grey",
    title: "Bonnet Docker Adidas Gris Clair",
    price: 49,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Nouveau",
    badgeType: "default",
    image: "bonnets/79a04d7a-4837-464a-b38f-53b9d6235ef4.webp",
    altImage: "bonnets/79a04d7a-4837-464a-b38f-53b9d6235ef4.webp",
    rating: "4.8",
    reviewsCount: 22,
    sizes: ["Taille unique"],
    colors: [
      { name: "Gris clair", hex: "#b9c0c4" },
      { name: "Bleu", hex: "#406187" },
    ],
    description:
      "Bonnet docker structuré gris clair en maille technique respirante avec logo Adidas en relief.",
  },
  {
    id: "docker-adidas-blue",
    title: "Bonnet Docker Adidas Bleu",
    price: 49,
    oldPrice: null,
    gender: "unisexe",
    category: "bonnets",
    categoryLabel: "Bonnets",
    badge: "Nouveau",
    badgeType: "default",
    image: "bonnets/e7901c24-0537-475c-958f-daa8f4de5689.webp",
    altImage: "bonnets/e7901c24-0537-475c-958f-daa8f4de5689.webp",
    rating: "4.8",
    reviewsCount: 19,
    sizes: ["Taille unique"],
    colors: [{ name: "Bleu acier", hex: "#406187" }],
    description:
      "Bonnet docker bleu acier avec revers structuré, sangle arrière réglable et logo Adidas.",
  },

  /* === COLLECTION EXISTANTE === */
  {
    id: "gotland-jacket",
    title: "Veste Gotland noire",
    price: 249,
    oldPrice: 299,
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
    price: 69,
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
    price: 189,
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
    price: 139,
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
    price: 149,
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
    price: 219,
    oldPrice: 259,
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
    price: 299,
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
    price: 239,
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
      <p><strong>Éditeur du site :</strong> [Nom de l'entreprise / Patente] — [Forme juridique, ex : SUARL / SARL / Auto-entrepreneur] au capital de [Capital DT].</p>
      <p><strong>Immatriculation :</strong> [Matricule fiscal / RNE à compléter]</p>
      <p><strong>Siège social / Boutique :</strong> [Adresse complète de l'entreprise]</p>
      <p><strong>Directeur de la publication :</strong> [Nom du responsable]</p>
      <p><strong>Contact :</strong> [contact@votre-domaine.tn] • [Numéro de téléphone]</p>
      <p><strong>Hébergement :</strong> GitHub Pages — GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA.</p>
    `,
  },
  privacy: {
    title: "Politique de Confidentialité",
    html: `
      <p>FK Clothing s'engage à protéger vos données personnelles conformément à la réglementation applicable (Loi organique tunisienne n°2004-63 et principes RGPD).</p>
      <p><strong>Données collectées :</strong> Lors d'une commande ou d'une inscription à la newsletter, nous collectons uniquement votre nom, téléphone, adresse de livraison/ville ou adresse e-mail. <strong>Aucune donnée bancaire n'est collectée</strong> (paiement exclusivement à la réception).</p>
      <p><strong>Finalité :</strong> Préparation, confirmation téléphonique, livraison de votre commande et gestion des échanges/retours.</p>
      <p><strong>Cookies & Stockage local :</strong> Ce site utilise uniquement le stockage local du navigateur (<code>localStorage</code>) pour mémoriser votre panier, vos favoris et votre thème clair/sombre. Aucun cookie publicitaire tiers n'est déposé.</p>
      <p><strong>Vos droits :</strong> Vous disposez d'un droit d'accès, de rectification et de suppression en écrivant à <strong>[contact@votre-domaine.tn]</strong>.</p>
    `,
  },
  delivery: {
    title: "Paiement & Livraison",
    html: `
      <p><strong>Aucun paiement en ligne requis :</strong> chez FK Clothing, vous commandez en ligne et réglez uniquement lorsque vous recevez votre colis.</p>
      <p><strong>1. Paiement à la livraison (Espèces) :</strong> Livraison partout en Tunisie sous 24 à 48h ouvrées. Le livreur vous appelle avant son passage. Tarif : 8 DT (offert dès 200 DT d'achat).</p>
      <p><strong>2. Retrait en boutique (Gratuit) :</strong> Retirez votre commande sous 2h à l'adresse [Adresse de la boutique] (Lun–Sam, 9h–22h) et réglez sur place.</p>
    `,
  },
  returns: {
    title: "Échanges & Retours",
    html: `
      <p><strong>Droit de rétractation & retour (14 jours) :</strong> Vous disposez de 14 jours à compter de la réception pour demander un retour sur article non porté avec ses étiquettes d'origine.</p>
      <p><strong>Échange commercial étendu (30 jours) :</strong> Nous offrons un échange de taille sous 30 jours pour tout article neuf non lavé et muni de ses étiquettes.</p>
      <p>Contactez <strong>[contact@votre-domaine.tn]</strong> pour organiser un retour ou un échange en boutique.</p>
    `,
  },
  terms: {
    title: "Conditions Générales de Vente (CGV)",
    html: `
      <p><strong>1. Objet :</strong> Les présentes CGV régissent les ventes de vêtements proposées sur FK Clothing par <strong>[Nom de l'entreprise]</strong>.</p>
      <p><strong>2. Prix & Paiement :</strong> Les prix sont indiqués en Dinars Tunisiens (DT) TTC. Aucun paiement en ligne n'est effectué sur le site ; le règlement s'effectue intégralement en espèces à la livraison ou sur place lors du retrait en boutique.</p>
      <p><strong>3. Garanties :</strong> Tous nos produits bénéficient des garanties légales applicables contre les défauts de conformité et vices cachés.</p>
      <p><strong>4. Réclamations :</strong> Pour toute réclamation ou résolution amiable, contactez notre service client à <strong>[contact@votre-domaine.tn]</strong>.</p>
    `,
  },
};

const FREE_SHIPPING_THRESHOLD = 200;
const SHIPPING_FEE = 8;

const formatPrice = (val) => {
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded)
    ? `${rounded} DT`
    : `${rounded.toFixed(2).replace(".", ",")} DT`;
};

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
    if (
      item.gender === "unisexe" &&
      (state.filter === "homme" || state.filter === "femme")
    ) {
      return true;
    }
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

const formatOrderItemsSummary = (cartItems) =>
  cartItems
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      const title = p ? p.title : item.id;
      const unitPrice = p ? formatPrice(p.price) : "";
      return `• ${title} (${item.color}, Taille ${item.size}) x${item.qty}${unitPrice ? ` — ${unitPrice}` : ""}`;
    })
    .join("\n");

const buildWhatsAppOrderUrl = (orderRecord, itemsSummary) => {
  const cleanNumber = (ORDER_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!cleanNumber) return "";

  const deliveryText =
    orderRecord.method === "pickup"
      ? "Retrait & paiement en boutique"
      : `Paiement à la livraison — ${orderRecord.address}, ${orderRecord.city}`;

  const message = [
    `Nouvelle commande FK Clothing ${orderRecord.ref}`,
    `Client : ${orderRecord.name}`,
    `Téléphone : ${orderRecord.phone}`,
    `Mode : ${deliveryText}`,
    "",
    "Articles :",
    itemsSummary,
    "",
    `Total à régler : ${formatPrice(orderRecord.total)}`,
  ].join("\n");

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

const sendOrderToChannels = async (orderRecord, itemsSummary) => {
  const tasks = [];
  const deliveryLabel =
    orderRecord.method === "pickup"
      ? "Retrait en boutique"
      : `Livraison (${orderRecord.address}, ${orderRecord.city})`;

  // 1. Envoi par e-mail via Web3Forms
  if (ORDER_CONFIG.web3formsKey) {
    tasks.push(
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ORDER_CONFIG.web3formsKey,
          subject: `Nouvelle commande ${orderRecord.ref} — ${orderRecord.name}`,
          from_name: "FK Clothing Boutique",
          reference: orderRecord.ref,
          client: orderRecord.name,
          telephone: orderRecord.phone,
          mode_livraison: deliveryLabel,
          articles: itemsSummary,
          total: formatPrice(orderRecord.total),
        }),
      })
    );
  }

  // 2. Enregistrement automatique dans Google Sheets (Apps Script)
  if (ORDER_CONFIG.googleSheetsUrl) {
    tasks.push(
      fetch(ORDER_CONFIG.googleSheetsUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ref: orderRecord.ref,
          date: orderRecord.date,
          name: orderRecord.name,
          phone: orderRecord.phone,
          method: deliveryLabel,
          address: orderRecord.address || "",
          city: orderRecord.city || "",
          items: itemsSummary,
          total: formatPrice(orderRecord.total),
        }),
      })
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
};

if (checkoutForm) {
  checkoutForm
    .querySelectorAll('input[name="deliveryMethod"]')
    .forEach((radio) => radio.addEventListener("change", syncCheckoutSummary));

  checkoutForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("checkout-submit-btn");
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
      address,
      city,
      total: totals.total,
      items: [...state.cart],
    };
    const itemsSummary = formatOrderItemsSummary(state.cart);
    const whatsappUrl = buildWhatsAppOrderUrl(orderRecord, itemsSummary);

    // 3. Ouverture immédiate de WhatsApp (synchrone pour éviter le blocage popup)
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        'Envoi en cours... <i class="ri-loader-4-line"></i>';
    }

    try {
      await sendOrderToChannels(orderRecord, itemsSummary);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          'Confirmer ma commande <i class="ri-check-line"></i>';
      }
    }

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

    const whatsappLinkEl = document.getElementById("order-whatsapp-link");
    if (whatsappLinkEl) {
      if (whatsappUrl) {
        whatsappLinkEl.href = whatsappUrl;
        whatsappLinkEl.hidden = false;
      } else {
        whatsappLinkEl.hidden = true;
      }
    }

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
