/* ============================================================
   GOTHELLICA — product catalogue
   Product data lives here, separate from any UI code.
   To add a product: push an object into PRODUCTS.
   ============================================================ */

export const CONFIG = {
  freeShippingThreshold: 75,
  standardShipping: 6,
  expressShipping: 14,
  currency: "$",
};

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "clothing", label: "Clothing" },
  { id: "jewelry", label: "Jewelry" },
  { id: "accessories", label: "Accessories" },
];

export const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
export const RING_SIZES = ["6", "7", "8", "9", "10", "11"];

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const PRODUCTS = [
  {
    id: "requiem-tee",
    name: '"REQUIEM" Personalized Tee',
    shortName: "Requiem Tee",
    category: "clothing",
    price: 42,
    compareAt: 55,
    personalized: true,
    featured: true,
    badge: "new",
    addedAt: "2026-11-28",
    sku: "GH-CL-001",
    sizes: CLOTHING_SIZES,
    customizationLabel: "Your name / word / date — printed front & back",
    customizationPlaceholder: "e.g. ‘MORGUE’ across the chest, ‘est. forever’ at the back…",
    images: [img("1503341504253-dff4815485f1"), img("1576566588028-4147f3842f27"), img("1521572163474-6864f9cf17ab")],
    description:
      "Our defining piece. A heavyweight black tee carrying the Requiem print — then made yours. Add a name, a word, a date. Printed to order in our studio, never mass-produced.",
    details: [
      "240gsm heavyweight cotton, garment-dyed black",
      "Chest & back print — your text in the Requiem typeface",
      "Oversized, dropped-shoulder fit",
      "Printed to order — ships in 3–5 days",
    ],
  },
  {
    id: "black-mass-hoodie",
    name: '"BLACK MASS" Hoodie',
    shortName: "Black Mass Hoodie",
    category: "clothing",
    price: 68,
    compareAt: null,
    personalized: false,
    featured: true,
    badge: null,
    addedAt: "2026-10-14",
    sku: "GH-CL-002",
    sizes: CLOTHING_SIZES,
    images: [img("1556821840-3a63f95609a7"), img("1520975954732-35dd22299614")],
    description:
      "A sanctuary you can wear. Brushed fleece interior, double-lined hood, and a tonal sigil embroidered where only you will see it. Built for cold nights and colder rooms.",
    details: [
      "400gsm brushed fleece, 85% cotton / 15% polyester",
      "Tonal chest embroidery, kangaroo pocket",
      "Relaxed unisex fit",
    ],
  },
  {
    id: "velvet-requiem-longsleeve",
    name: '"VELVET REQUIEM" Longsleeve',
    shortName: "Velvet Requiem",
    category: "clothing",
    price: 48,
    compareAt: 60,
    personalized: false,
    featured: true,
    badge: "limited",
    addedAt: "2026-11-05",
    sku: "GH-CL-003",
    sizes: CLOTHING_SIZES,
    images: [img("1529139574466-a303027c1d8b"), img("1515886657613-9f3515b0c78f")],
    description:
      "Sleeve prints that read like liner notes. The Velvet Requiem longsleeve carries the full ritual text down both arms — a photocopied hymn you never take off.",
    details: [
      "220gsm midweight cotton jersey",
      "Full sleeve screen prints, water-based inks",
      "Slim-regular fit — size up for oversized",
      "Limited run of 200. Numbered inside the hem.",
    ],
  },
  {
    id: "midnight-riding-jacket",
    name: '"MIDNIGHT RIDING" Leather Jacket',
    shortName: "Midnight Jacket",
    category: "clothing",
    price: 145,
    compareAt: 180,
    personalized: false,
    featured: false,
    badge: "limited",
    addedAt: "2026-09-19",
    sku: "GH-CL-004",
    sizes: CLOTHING_SIZES,
    images: [img("1551028719-00167b16eac5"), img("1520975954732-35dd22299614")],
    description:
      "Vegetable-tanned leather, matte black hardware, a lining printed with the first GOTHELLICA manifesto. It breaks in like a record you play too loud, too often.",
    details: [
      "Full-grain lambskin leather, vegetable tanned",
      "Quilted lining with manifesto print",
      "YKK matte-black zips, interior phone pocket",
      "Made in a run of 80. When they’re gone, they’re gone.",
    ],
  },
  {
    id: "dirge-tank",
    name: '"DIRGE" Distressed Tank',
    shortName: "Dirge Tank",
    category: "clothing",
    price: 34,
    compareAt: null,
    personalized: false,
    featured: false,
    badge: null,
    soldOut: true,
    addedAt: "2026-08-02",
    sku: "GH-CL-005",
    sizes: CLOTHING_SIZES,
    images: [img("1552374196-c4e7ffc6e126"), img("1521572163474-6864f9cf17ab")],
    description:
      "Cut loose, worn hard. Each Dirge tank is distressed by hand — no two fray the same way. A dirge for every ordinary day you refused to live.",
    details: [
      "180gsm slub cotton, raw-cut armholes",
      "Hand-distressed — every piece unique",
      "Boxy, cropped-at-waist length",
    ],
  },
  {
    id: "thorn-cross-necklace",
    name: '"THORN CROSS" Necklace',
    shortName: "Thorn Cross",
    category: "jewelry",
    price: 38,
    compareAt: 46,
    personalized: false,
    featured: true,
    badge: null,
    addedAt: "2026-11-18",
    sku: "GH-JW-001",
    sizes: ["45cm", "50cm", "55cm"],
    images: [img("1599643478518-a784e5dc4c8f"), img("1535632066927-ab7c9ab60908")],
    description:
      "Cast, darkened, then polished only where your hands will. The Thorn Cross hangs from a blackened steel chain — heavy enough to mean something.",
    details: [
      "Pendant: recycled stainless steel, blackened finish",
      "Chain lengths 45 / 50 / 55cm — choose your ritual",
      "Nickel-free, tarnish resistant",
    ],
  },
  {
    id: "sigil-signet-ring",
    name: '"SIGIL" Signet Ring',
    shortName: "Sigil Ring",
    category: "jewelry",
    price: 54,
    compareAt: null,
    personalized: false,
    featured: true,
    badge: "new",
    addedAt: "2026-12-01",
    sku: "GH-JW-002",
    sizes: RING_SIZES,
    images: [img("1605100804763-247f67b3557e"), img("1599643478518-a784e5dc4c8f")],
    description:
      "A signet for people who sign nothing. The Sigil is engraved with our dagger mark and finished by hand — a small, cold seal of allegiance.",
    details: [
      "Solid stainless steel, 316L surgical grade",
      "Hand-engraved dagger sigil face, 14mm",
      "Sizes 6–11 (US). Unsure? Message us.",
    ],
  },
  {
    id: "batwing-earrings",
    name: '"BATWING" Drop Earrings',
    shortName: "Batwing Earrings",
    category: "jewelry",
    price: 32,
    compareAt: null,
    personalized: false,
    featured: false,
    badge: "new",
    addedAt: "2026-11-30",
    sku: "GH-JW-003",
    sizes: null,
    images: [img("1573408301185-9146fe634ad0"), img("1630019852942-f89202989a59")],
    description:
      "Small wings, long shadows. Batwing drops cast from a hand-carved master — worn straight through the night, from the gig to the last train home.",
    details: [
      "Antique-silver finished alloy, hand-aged",
      "Sterling silver posts, secure butterfly backs",
      "Sold as a pair",
    ],
  },
  {
    id: "carrion-chain-bracelet",
    name: '"CARRION CHAIN" Bracelet',
    shortName: "Carrion Chain",
    category: "jewelry",
    price: 44,
    compareAt: 52,
    personalized: false,
    featured: false,
    badge: null,
    addedAt: "2026-09-27",
    sku: "GH-JW-004",
    sizes: ["S", "M", "L"],
    images: [img("1617038220319-276d3cfab638"), img("1602173574767-37ac01994b2a")],
    description:
      "A curb chain with a clasp like a coffin latch. Carrion is built to be worn daily and questioned often. Oxidised in-studio, sealed against winters.",
    details: [
      "Stainless curb chain, oxidised finish",
      "Coffin-latch clasp with dagger tag",
      "Wrist sizes S/M/L — measure snug, add 1cm",
    ],
  },
  {
    id: "gravewalker-backpack",
    name: '"GRAVEWALKER" Backpack',
    shortName: "Gravewalker Pack",
    category: "accessories",
    price: 78,
    compareAt: 95,
    personalized: false,
    featured: true,
    badge: null,
    addedAt: "2026-10-30",
    sku: "GH-AC-001",
    sizes: null,
    images: [img("1553062407-98eeb64c6a62"), img("1548036328-c9fa89d128fa")],
    description:
      "Carries records, books of the dead, and everything you refuse to explain. Waxed canvas, leather straps, and a hidden pocket against your spine.",
    details: [
      "18oz waxed canvas, full-grain leather straps",
      "Padded 16\" laptop / vinyl sleeve",
      "Hidden back pocket, antique brass hardware",
    ],
  },
  {
    id: "eclipse-cap",
    name: '"ECLIPSE" Embroidered Cap',
    shortName: "Eclipse Cap",
    category: "accessories",
    price: 29,
    compareAt: null,
    personalized: false,
    featured: false,
    badge: null,
    soldOut: true,
    addedAt: "2026-08-21",
    sku: "GH-AC-002",
    sizes: null,
    images: [img("1521369909029-2afed882baee"), img("1556306535-0f09a537f0a3")],
    description:
      "The eclipse, stitched. A six-panel cap in washed black twill with the dagger sigil embroidered front — low profile, no logos shouting.",
    details: [
      "Washed black cotton twill, unstructured crown",
      "Dagger sigil embroidery, adjustable strap",
      "One size, embroidered eyelets",
    ],
  },
  {
    id: "nocturne-sunglasses",
    name: '"NOCTURNE" Sunglasses',
    shortName: "Nocturne Shades",
    category: "accessories",
    price: 36,
    compareAt: 44,
    personalized: false,
    featured: false,
    badge: null,
    addedAt: "2026-07-15",
    sku: "GH-AC-003",
    sizes: null,
    images: [img("1572635196237-14b3f281503f"), img("1511499767150-a48a237f0083")],
    description:
      "For looking at the world like it owes you an explanation. Hand-finished acetate frames, blacked-out lenses, and a case that looks like a ritual object.",
    details: [
      "Italian acetate frames, CR-39 smoke lenses",
      "UV400 protection",
      "Hard case & microfibre included",
    ],
  },
  {
    id: "mortem-watch",
    name: '"MORTEM" Strap Watch',
    shortName: "Mortem Watch",
    category: "accessories",
    price: 95,
    compareAt: 120,
    personalized: false,
    featured: false,
    badge: "limited",
    addedAt: "2026-10-08",
    sku: "GH-AC-004",
    sizes: ["38mm", "42mm"],
    images: [img("1523170335258-f5ed11844a49"), img("1524592094714-0f0654e20314")],
    description:
      "Time, spent correctly. A matte black case, a face like a tombstone rubbing, and a strap of vegetable-tanned leather that darkens with every year you keep it.",
    details: [
      "Japanese quartz movement, 5ATM resistant",
      "Matte black 316L case, mineral glass",
      "Veg-tan leather strap — ages beautifully",
    ],
  },
  {
    id: "widow-wallet",
    name: '"WIDOW" Engraved Wallet',
    shortName: "Widow Wallet",
    category: "accessories",
    price: 46,
    compareAt: null,
    personalized: true,
    featured: false,
    badge: null,
    addedAt: "2026-09-02",
    sku: "GH-AC-005",
    sizes: null,
    customizationLabel: "Your engraving — initials, a date, a warning",
    customizationPlaceholder: "e.g. ‘M.V. † NO GODS’ — up to 24 characters",
    images: [img("1627123424574-724758594e93"), img("1620109176813-e91290f6c795")],
    description:
      "Full-grain leather, saddle-stitched, and engraved with your words where the money isn’t. The Widow ages like a good story — darker, softer, more yours.",
    details: [
      "Full-grain, vegetable-tanned leather",
      "6 card slots, folded-note compartment, coin pocket",
      "Laser-engraved personalization inside the bill fold",
    ],
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id) || null;

export const relatedProducts = (product, count = 4) => {
  const sameCat = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  const rest = PRODUCTS.filter((p) => p.category !== product.category);
  return [...sameCat, ...rest].slice(0, count);
};

export const money = (n) => `${CONFIG.currency}${Number(n).toFixed(2)}`;

/* ---------- collection campaign pages (copy only — products/prices come from PRODUCTS) ---------- */
export const COLLECTION_PAGES = {
  clothing: {
    id: "clothing",
    num: "01",
    title: "Clothing",
    campaignTitle: "Uniforms for the Underground",
    tagline: "Tees · Hoodies · Leather",
    heroImage: img("1445205170230-053b83016050", 1800),
    description:
      "Heavyweight cotton, brushed fleece and vegetable-tanned leather — cut loose, printed by hand, released in small batches. Personalized tees are made to order with your own words in them.",
    quote: "A uniform for the ones who hear a different frequency.",
  },
  jewelry: {
    id: "jewelry",
    num: "02",
    title: "Jewelry",
    campaignTitle: "Cast in the Dark",
    tagline: "Steel · Silver · Sigils",
    heroImage: img("1599643478518-a784e5dc4c8f", 1800),
    description:
      "Blackened steel chains, hand-engraved signets and oxidised clasps. Cast, darkened, then polished only where your hands will wear it — jewelry with weight, made to be questioned.",
    quote: "A signet for people who sign nothing.",
  },
  accessories: {
    id: "accessories",
    num: "03",
    title: "Accessories",
    campaignTitle: "Carry the Darkness",
    tagline: "Packs · Shades · Small rituals",
    heroImage: img("1553062407-98eeb64c6a62", 1800),
    description:
      "Waxed canvas, acetate and full-grain leather for the everyday ritual — the pack, the cap, the watch, the engraved wallet. Small objects, carried daily, kept for years.",
    quote: "Carries records, books of the dead, and everything you refuse to explain.",
  },
};

export const getCollectionPage = (id) => COLLECTION_PAGES[id] || null;
