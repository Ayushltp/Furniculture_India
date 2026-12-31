import type { CollectionSlug } from "./collections";

export interface ProductVariant {
  id: string; // Real Shopify numeric variant ID
  title: string;
  price: number;
  sku: string | null;
  grams: number;
  available: boolean;
}

export interface Product {
  id: string; // Real Shopify numeric product ID
  handle: string;
  shopifyUrl: string;
  title: string;
  shortTitle: string;
  vendor: string;
  collections: CollectionSlug[];
  subcategory: string;
  tags: string[];
  material: string;
  finish: string;
  dimensionsSummary: string;
  packInfo: string;
  sku: string | null;
  description: string;
  highlights: string[];
  images: string[];
  variants: ProductVariant[];
  minPrice: number;
  maxPrice: number;
  available: boolean;
  featured?: boolean;
  dataNote?: string;
}

const MOULDING_HIGHLIGHTS = [
  "Manufactured using 850 kg/m³ Extra Density High Moisture Resistance (EDHMR) board",
  "Precision CNC-carved relief engineered for crisp edges and paintable surfaces",
  "Suited for pooja rooms, doors, wall boiserie panels, ceilings, and bespoke furniture",
  "Custom scaling and project batch orders available from our Bhopal facility",
];

const MOULDING_DESC =
  "Enhance the architectural character of your interiors with Furniculture India's decorative corner moulding. Precision-milled from 850 kg/m³ Extra Density High Moisture Resistance (EDHMR) board, this relief appliqué adds crisp classical detailing to doors, wall panels, home temples, ceilings, and furniture.";

export const VERIFIED_PRODUCTS: Product[] = [
  {
    id: "7803079524465",
    handle: "bholenath-with-kedarnath-temple-premium-3d-cnc-carved-wall-art",
    shopifyUrl:
      "https://furnicultureindia.com/products/bholenath-with-kedarnath-temple-premium-3d-cnc-carved-wall-art",
    title: "Bholenath with Kedarnath Temple – Premium 3D CNC Carved Wall Art",
    shortTitle: "Bholenath & Kedarnath 3D Wall Art",
    vendor: "Furniculture India",
    collections: ["3d-wall-art", "mandir-collection"],
    subcategory: "Indian Tradition & Spirituality",
    tags: ["Spiritual", "3D CNC", "Wall Art", "Pooja Room", "HDHMR", "Featured"],
    material: "50 mm High-Density HDHMR",
    finish: "Raw carved surface (custom paint/polish on request)",
    dimensionsSummary: "Custom sizes available on request",
    packInfo: "1 carved architectural relief panel",
    sku: null,
    description:
      "Bring the serene presence of Lord Shiva and the architectural grandeur of Kedarnath Temple into your interior with this deeply carved 3D CNC wall relief from Furniculture India. Crafted from 50 mm high-density HDHMR in our Govindpura Industrial Area, Bhopal workshop, it serves as a statement centerpiece for home temples, pooja rooms, living rooms, and meditation spaces.",
    highlights: [
      "Deep multi-layered 3D CNC relief carved in 50 mm high-density HDHMR",
      "Depicts Bholenath with Kedarnath Temple architectural silhouette",
      "Ideal focal piece for pooja rooms, living rooms, foyers, and meditation spaces",
      "Custom sizes and finishing options available via enquiry",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsAppImage2026-07-30at08.56.36.jpg?v=1786887317",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsApp_Image_2026-08-03_at_17.22.42.jpg?v=1786887974",
    ],
    variants: [
      {
        id: "44037846990961",
        title: "Standard (Custom sizes on request)",
        price: 25000,
        sku: null,
        grams: 0,
        available: true,
      },
    ],
    minPrice: 25000,
    maxPrice: 25000,
    available: true,
    featured: true,
  },
  {
    id: "7748399071345",
    handle: "teak-wood-mandir-door-tk001",
    shopifyUrl: "https://furnicultureindia.com/products/teak-wood-mandir-door-tk001",
    title: "Teak Wood Mandir Door – TK001",
    shortTitle: "Teak Wood Mandir Door TK001",
    vendor: "Furniculture India",
    collections: ["wooden-doors", "mandir-collection"],
    subcategory: "Mandir Doors",
    tags: ["Teak Wood", "Sagwan", "Mandir Door", "Double Leaf", "PU Polish", "Featured"],
    material: "100% Indian Teak Wood (Sagwan)",
    finish: "PU Polish",
    dimensionsSummary: "6 × 3 ft up to 7 × 4 ft (custom sizes available)",
    packInfo: "Double leaf temple door pair",
    sku: "TK001",
    description:
      "A solid Indian Teak Wood (Sagwan) double-leaf temple door combining Om and Swastik CNC relief with traditional hand-carved detailing and a protective PU polish finish. Engineered for home temples, pooja rooms, and prayer halls, available across five standard opening sizes with bespoke sizing available on request.",
    highlights: [
      "Crafted from 100% Indian Teak Wood (Sagwan)",
      "Double-leaf temple door with Om & Swastik carved motifs",
      "CNC carving refined by traditional hand artistry with PU polish",
      "Standard catalog image proportioned at 7 ft × 3 ft; five sizes available",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/2026-07-05_18.58.59.jpg?v=1783258163",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsAppImage2026-06-30at16.02.55.jpg?v=1782907781",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/c1aa1470-2336-40e8-8126-567a1b0eada2_2.png?v=1782911691",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/c1aa1470-2336-40e8-8126-567a1b0eada2_1.png?v=1782911692",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/c1aa1470-2336-40e8-8126-567a1b0eada2.png?v=1782911692",
    ],
    variants: [
      { id: "43586327347313", title: "6 × 3 Feet", price: 35000, sku: null, grams: 50000, available: true },
      { id: "43586327380081", title: "6.5 × 3 Feet", price: 39000, sku: null, grams: 50000, available: true },
      { id: "43586327412849", title: "7 × 3 Feet", price: 42000, sku: null, grams: 50000, available: true },
      { id: "43586327445617", title: "7 × 3.5 Feet", price: 46500, sku: null, grams: 50000, available: true },
      { id: "43586327478385", title: "7 × 4 Feet", price: 50400, sku: null, grams: 50000, available: true },
    ],
    minPrice: 35000,
    maxPrice: 50400,
    available: true,
    featured: true,
    dataNote: "Upstream Shopify compare_at_price anomaly (Rs. 25,000 below selling price) omitted from display.",
  },
  {
    id: "7742472945777",
    handle: "decorative-corner-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/decorative-corner-molding-set-of-4-pices",
    title: "Classical 501 Decorative Corner Moulding",
    shortTitle: "Classical 501 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical", "Featured"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 6, 7 × 7, 8 × 8 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsAppImage2026-06-26at12.40.38_857461f7-6a46-47fc-9074-d2cbfdfe19df.jpg?v=1782556615",
    ],
    variants: [
      { id: "43559134888049", title: "6 × 6 Inches", price: 2200, sku: null, grams: 0, available: true },
      { id: "43559134920817", title: "7 × 7 Inches", price: 2500, sku: null, grams: 0, available: true },
      { id: "43559134953585", title: "8 × 8 Inches", price: 2700, sku: null, grams: 0, available: true },
    ],
    minPrice: 2200,
    maxPrice: 2700,
    available: true,
    featured: true,
    dataNote: "Upstream Shopify vendor field listed as 'My Store 3'; normalized to Furniculture India.",
  },
  {
    id: "7744978649201",
    handle: "classical-502-decorative-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/classical-502-decorative-molding-set-of-4-pices",
    title: "Classical 502 Decorative Moulding",
    shortTitle: "Classical 502 Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical", "Featured"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 6, 7 × 7, 8 × 8 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0720.43.46.jpg?v=1783437359",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0720.43.50.jpg?v=1783437359",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0720.43.53.jpg?v=1783437358",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0720.43.56.jpg?v=1783437359",
    ],
    variants: [
      { id: "43568461873265", title: "6 × 6 Inches", price: 2200, sku: null, grams: 100, available: true },
      { id: "43568461906033", title: "7 × 7 Inches", price: 2500, sku: null, grams: 100, available: true },
      { id: "43568461938801", title: "8 × 8 Inches", price: 2700, sku: null, grams: 100, available: true },
    ],
    minPrice: 2200,
    maxPrice: 2700,
    available: true,
    featured: true,
    dataNote: "Upstream Shopify variant typo '7 X & Inches' corrected to '7 × 7 Inches' in display.",
  },
  {
    id: "7744979402865",
    handle: "classical-503-decorative-corner-molding-set-of-4-units",
    shopifyUrl: "https://furnicultureindia.com/products/classical-503-decorative-corner-molding-set-of-4-units",
    title: "Classical 503 Decorative Corner Moulding",
    shortTitle: "Classical 503 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical", "Featured"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 6, 7 × 7, 8 × 8 Inches",
    packInfo: "Set of 4 units",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/Picture1.png?v=1782610876",
    ],
    variants: [
      { id: "43568467705969", title: "6 × 6 Inches", price: 2200, sku: null, grams: 0, available: true },
      { id: "43568467738737", title: "7 × 7 Inches", price: 2500, sku: null, grams: 0, available: true },
      { id: "43568467771505", title: "8 × 8 Inches", price: 2700, sku: null, grams: 0, available: true },
    ],
    minPrice: 2200,
    maxPrice: 2700,
    available: true,
    featured: true,
  },
  {
    id: "7744980418673",
    handle: "classical-504-decorative-corner-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/classical-504-decorative-corner-molding-set-of-4-pices",
    title: "Classical 504 Decorative Corner Moulding",
    shortTitle: "Classical 504 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 3 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.43.55.jpg?v=1783235665",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.44.00.jpg?v=1783235665",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.44.04.jpg?v=1783235665",
    ],
    variants: [
      { id: "43568486056049", title: "6 × 3 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7744980680817",
    handle: "classical-505-decorative-corner-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/classical-505-decorative-corner-molding-set-of-4-pices",
    title: "Classical 505 Decorative Corner Moulding",
    shortTitle: "Classical 505 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "8.5 × 4.75 Inches",
    packInfo: "Set of 4 pieces",
    sku: "100",
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.58.47.jpg?v=1783254568",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.58.45.jpg?v=1783254568",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.58.43.jpg?v=1783254568",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.58.40.jpg?v=1783254568",
    ],
    variants: [
      { id: "43568487497841", title: "8.5 × 4.75 Inches", price: 550, sku: "100", grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7744982483057",
    handle: "classical-506-decorative-corner-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/classical-506-decorative-corner-molding-set-of-4-pices",
    title: "Classical 506 Decorative Corner Moulding",
    shortTitle: "Classical 506 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 3.25 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.54.06.jpg?v=1783254297",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.54.14.jpg?v=1783254297",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.54.24.jpg?v=1783254297",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0517.54.19.jpg?v=1783254297",
    ],
    variants: [
      { id: "43568494510193", title: "6 × 3.25 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7744983990385",
    handle: "classical-507-decorative-corner-molding-set-of-4-pices",
    shopifyUrl: "https://furnicultureindia.com/products/classical-507-decorative-corner-molding-set-of-4-pices",
    title: "Classical 507 Decorative Corner Mouldings",
    shortTitle: "Classical 507 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 4 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0518.46.57.jpg?v=1783257527",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0518.47.04.jpg?v=1783257527",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0518.47.09.jpg?v=1783257527",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0518.47.12.jpg?v=1783257527",
    ],
    variants: [
      { id: "43568500965489", title: "6 × 4 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7744987103345",
    handle: "classical-508-decorative-corner-molding-set-of-4-units",
    shopifyUrl: "https://furnicultureindia.com/products/classical-508-decorative-corner-molding-set-of-4-units",
    title: "Classical 508 Decorative Corner Moulding",
    shortTitle: "Classical 508 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6.25 × 2.75 Inches",
    packInfo: "Set of 4 units",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0519.01.23.jpg?v=1783258346",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0519.01.26.jpg?v=1783258346",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0519.01.20.jpg?v=1783258346",
    ],
    variants: [
      { id: "43568584261745", title: "6.25 × 2.75 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7744987529329",
    handle: "classical-509-decorative-corner-molding",
    shopifyUrl: "https://furnicultureindia.com/products/classical-509-decorative-corner-molding",
    title: "Classical 509 Decorative Corner Moulding",
    shortTitle: "Classical 509 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Large Format", "Classical", "Featured"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "9 × 9 Inches, 12 × 12 Inches",
    packInfo: "Check variant size / confirm piece count before ordering",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-1218.19.01.jpg?v=1783860567",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.19.06.jpg?v=1783860586",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.19.10.jpg?v=1783860586",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.19.14.jpg?v=1783860586",
    ],
    variants: [
      { id: "43568585932913", title: "9 × 9 Inches", price: 2500, sku: null, grams: 0, available: true },
      { id: "43568585965681", title: "12 × 12 Inches", price: 2700, sku: null, grams: 0, available: true },
    ],
    minPrice: 2500,
    maxPrice: 2700,
    available: true,
    featured: true,
  },
  {
    id: "7744987725937",
    handle: "classical-510-decorative-corner-molding-set-of-4-pcs",
    shopifyUrl: "https://furnicultureindia.com/products/classical-510-decorative-corner-molding-set-of-4-pcs",
    title: "Classical 510 Decorative Corner Moulding",
    shortTitle: "Classical 510 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Large Format", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "9 × 9 Inches, 12 × 12 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-1218.34.13.jpg?v=1783861484",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.34.19.jpg?v=1783861504",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.34.24.jpg?v=1783861505",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-12_18.34.30.jpg?v=1783861505",
    ],
    variants: [
      { id: "43568586227825", title: "Standard Set (9×9 / 12×12 in)", price: 2200, sku: null, grams: 0, available: true },
    ],
    minPrice: 2200,
    maxPrice: 2200,
    available: true,
  },
  {
    id: "7744988381297",
    handle: "classical-511-decorative-corner-molding",
    shopifyUrl: "https://furnicultureindia.com/products/classical-511-decorative-corner-molding",
    title: "Classical 511 Decorative Corner Moulding",
    shortTitle: "Classical 511 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "8 × 6 Inches, 9 × 7 Inches",
    packInfo: "Confirm size & pack details on WhatsApp if ordering custom quantity",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/Picture1_8a6dc583-c23e-438f-b124-e2720d37b168.png?v=1782616914",
    ],
    variants: [
      { id: "43568590651505", title: "Standard (8×6 / 9×7 in)", price: 2200, sku: null, grams: 0, available: true },
    ],
    minPrice: 2200,
    maxPrice: 2200,
    available: true,
  },
  {
    id: "7744992968817",
    handle: "classical-512-decorative-corner-molding-set-of-4-pcs",
    shopifyUrl: "https://furnicultureindia.com/products/classical-512-decorative-corner-molding-set-of-4-pcs",
    title: "Classical 512 Decorative Corner Moulding",
    shortTitle: "Classical 512 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Large Format", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "10 × 12 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [],
    variants: [
      { id: "43568656973937", title: "10 × 12 Inches", price: 3000, sku: null, grams: 0, available: true },
    ],
    minPrice: 3000,
    maxPrice: 3000,
    available: true,
    dataNote: "Product photography is awaiting upload in Shopify admin.",
  },
  {
    id: "7744994246769",
    handle: "classical-513-decorative-corner-molding-set-of-4-pcs",
    shopifyUrl: "https://furnicultureindia.com/products/classical-513-decorative-corner-molding-set-of-4-pcs",
    title: "Classical 513 Decorative Corner Moulding",
    shortTitle: "Classical 513 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "12 × 6 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [],
    variants: [
      { id: "43568659366001", title: "12 × 6 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
    dataNote: "Product photography is awaiting upload in Shopify admin.",
  },
  {
    id: "7744994672753",
    handle: "classical-514-decorative-corner-molding-set-of-4-pcs",
    shopifyUrl: "https://furnicultureindia.com/products/classical-514-decorative-corner-molding-set-of-4-pcs",
    title: "Classical 514 Decorative Corner Mouldings",
    shortTitle: "Classical 514 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 6 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0512.36.56.jpg?v=1783235251",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.36.56.jpg?v=1783235271",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.37.00.jpg?v=1783235271",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.37.05.jpg?v=1783235271",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.37.08.jpg?v=1783235271",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_12.37.12.jpg?v=1783235272",
    ],
    variants: [
      { id: "43568662184049", title: "6 × 6 Inches", price: 650, sku: null, grams: 0, available: true },
    ],
    minPrice: 650,
    maxPrice: 650,
    available: true,
  },
  {
    id: "7745003618417",
    handle: "classical-515-decorative-corner-molding-set-of-4-units",
    shopifyUrl: "https://furnicultureindia.com/products/classical-515-decorative-corner-molding-set-of-4-units",
    title: "Classical 515 Decorative Corner Moulding",
    shortTitle: "Classical 515 Corner Moulding",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Large Format", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "10 × 10 Inches",
    packInfo: "Set of 4 units",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [],
    variants: [
      { id: "43568745676913", title: "10 × 10 Inches", price: 3000, sku: null, grams: 0, available: true },
    ],
    minPrice: 3000,
    maxPrice: 3000,
    available: true,
    dataNote: "Product photography is awaiting upload in Shopify admin.",
  },
  {
    id: "7745003683953",
    handle: "classical-516-decorative-corner-molding",
    shopifyUrl: "https://furnicultureindia.com/products/classical-516-decorative-corner-molding",
    title: "Classical 516 Decorative Corner Mouldings",
    shortTitle: "Classical 516 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "8 × 4.75 Inches",
    packInfo: "Confirm piece count via WhatsApp for bulk orders",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0513.55.17.jpg?v=1783239939",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.55.15.jpg?v=1783239955",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.55.19.jpg?v=1783239955",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.55.20.jpg?v=1783239955",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.55.21.jpg?v=1783239955",
    ],
    variants: [
      { id: "43568745742449", title: "8 × 4.75 Inches", price: 650, sku: null, grams: 0, available: true },
    ],
    minPrice: 650,
    maxPrice: 650,
    available: true,
  },
  {
    id: "7745003847793",
    handle: "classical-517-decorative-corner-molding-set-of-4-pcs",
    shopifyUrl: "https://furnicultureindia.com/products/classical-517-decorative-corner-molding-set-of-4-pcs",
    title: "Classical 517 Decorative Corner Mouldings",
    shortTitle: "Classical 517 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Set of 4", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 3 Inches",
    packInfo: "Set of 4 pieces",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0513.23.58.jpg?v=1783238050",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.23.40.jpg?v=1783238120",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.23.46.jpg?v=1783238120",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.23.52.jpg?v=1783238120",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.23.54.jpg?v=1783238120",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.23.56.jpg?v=1783238120",
    ],
    variants: [
      { id: "43568746692721", title: "6 × 3 Inches", price: 3000, sku: null, grams: 0, available: true },
    ],
    minPrice: 3000,
    maxPrice: 3000,
    available: true,
  },
  {
    id: "7749827952753",
    handle: "classic-518-decorative-corner-moldings",
    shopifyUrl: "https://furnicultureindia.com/products/classic-518-decorative-corner-moldings",
    title: "Classic 518 Decorative Corner Mouldings",
    shortTitle: "Classic 518 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Classic"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "6 × 4.25 Inches",
    packInfo: "Confirm piece count via WhatsApp for bulk orders",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0513.10.49.jpg?v=1783237277",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.10.49.jpg?v=1783237296",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.10.53.jpg?v=1783237296",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.10.57.jpg?v=1783237296",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-05_13.11.01.jpg?v=1783237296",
    ],
    variants: [
      { id: "43597867188337", title: "6 × 4.25 Inches", price: 550, sku: null, grams: 0, available: true },
    ],
    minPrice: 550,
    maxPrice: 550,
    available: true,
  },
  {
    id: "7752826552433",
    handle: "classical-526-decorative-corner-moldings",
    shopifyUrl: "https://furnicultureindia.com/products/classical-526-decorative-corner-moldings",
    title: "Classical 526 Decorative Corner Mouldings",
    shortTitle: "Classical 526 Corner Mouldings",
    vendor: "Furniculture India",
    collections: ["architectural-mouldings"],
    subcategory: "Corner Mouldings",
    tags: ["EDHMR", "Corner Moulding", "Classical"],
    material: "850 kg/m³ EDHMR Board",
    finish: "Unfinished green EDHMR (ready for primer & paint/PU)",
    dimensionsSummary: "Confirm dimensions via enquiry",
    packInfo: "Confirm piece count via WhatsApp for bulk orders",
    sku: null,
    description: MOULDING_DESC,
    highlights: MOULDING_HIGHLIGHTS,
    images: [
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0720.57.19.jpg?v=1783438413",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-07_20.57.27.jpg?v=1783438426",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-07_20.57.29.jpg?v=1783438427",
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-07_20.57.32.jpg?v=1783438427",
    ],
    variants: [
      { id: "43617634844785", title: "Standard (confirm size on enquiry)", price: 650, sku: null, grams: 0, available: true },
    ],
    minPrice: 650,
    maxPrice: 650,
    available: true,
    dataNote: "Upstream Shopify listing omits exact dimensions.",
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return VERIFIED_PRODUCTS.find((p) => p.handle === handle);
}

export function getProductsByCollection(slug: string): Product[] {
  if (slug === "all") return VERIFIED_PRODUCTS;
  return VERIFIED_PRODUCTS.filter((p) => p.collections.includes(slug as CollectionSlug));
}

export function getFeaturedProducts(): Product[] {
  return VERIFIED_PRODUCTS.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCollection = VERIFIED_PRODUCTS.filter(
    (p) =>
      p.handle !== product.handle &&
      p.collections.some((c) => product.collections.includes(c))
  );
  const others = VERIFIED_PRODUCTS.filter(
    (p) =>
      p.handle !== product.handle &&
      !sameCollection.some((s) => s.handle === p.handle)
  );
  return [...sameCollection, ...others].slice(0, limit);
}

export function buildCatalogSummaryForAI(): string {
  return VERIFIED_PRODUCTS.map((p) => {
    const variantsText = p.variants
      .map((v) => `${v.title}: Rs.${v.price.toLocaleString("en-IN")}`)
      .join(" | ");
    return `- ${p.title} | Handle: ${p.handle} | URL: /products/${p.handle} | Collections: ${p.collections.join(", ")} | Material: ${p.material} | Pack: ${p.packInfo} | Variants: ${variantsText} | Sizes: ${p.dimensionsSummary}${p.sku ? ` | SKU: ${p.sku}` : ""}`;
  }).join("\n");
}
