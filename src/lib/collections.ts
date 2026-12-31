export type CollectionSlug =
  | "wooden-doors"
  | "3d-wall-art"
  | "mandir-collection"
  | "mirror-frames"
  | "furniture-components"
  | "architectural-mouldings";

export interface CollectionMeta {
  slug: CollectionSlug;
  index: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  heroImage: string;
  imageNote: string;
  subcategories: string[];
  featuredMaterials: string[];
  customOrderPrompt: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: "wooden-doors",
    index: "01",
    title: "Wooden Doors",
    shortTitle: "Wooden Doors",
    eyebrow: "Architectural Entrances",
    description:
      "Statement single, double, twin, and carved temple doors shaped with precision CNC routing and hand-finished Indian artistry.",
    longDescription:
      "From grand solid Indian Teak (Sagwan) double doors to contemporary CNC-carved entrances, every door is tailored to opening dimensions, leaf thickness, and interior finish.",
    heroImage: "/images/collection-doors.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Single Doors",
      "Double Doors",
      "Twin Doors",
      "Mandir Doors",
      "Modern Wooden Doors",
      "Traditional Carved Doors",
      "Designer CNC Doors",
    ],
    featuredMaterials: ["100% Indian Teak (Sagwan)", "High-Density HDHMR", "PU Polish Finish"],
    customOrderPrompt: "Share your opening width, height, door type, and reference design for a custom door quotation.",
  },
  {
    slug: "3d-wall-art",
    index: "02",
    title: "3D Wall Art",
    shortTitle: "3D Wall Art",
    eyebrow: "Sculptural Relief Panels",
    description:
      "Deep CNC-sculpted wooden wall reliefs spanning Indian spirituality, nature, ornamental geometry, and calm modern forms.",
    longDescription:
      "Designed as architectural focal points for living rooms, lobbies, meditation spaces, and pooja rooms. Our signature Bholenath with Kedarnath Temple piece is carved from 50 mm high-density HDHMR.",
    heroImage: "/images/collection-wall-art.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Modern Collections",
      "Indian Tradition & Spirituality",
      "Nature & Botanical",
      "Ornamental & Decorative",
      "Religious Carved Wall Art",
      "Custom 3D CNC Wall Panels",
    ],
    featuredMaterials: ["50 mm High-Density HDHMR", "Natural Wood Finish", "Custom Scale"],
    customOrderPrompt: "Request bespoke wall relief dimensions, motif subjects, and framing depth for your space.",
  },
  {
    slug: "mandir-collection",
    index: "03",
    title: "Mandir Collection",
    shortTitle: "Mandir Collection",
    eyebrow: "Sacred Home Architecture",
    description:
      "Double-leaf carved temple doors, traditional mehrap arches, fluted pillars, gumbads, and Vastu-inspired sanctum elements.",
    longDescription:
      "Every pooja room component celebrates devotion and proportion — from our solid Indian Teak TK001 double temple door with Om & Swastik relief to made-to-order arches and pillars.",
    heroImage: "/images/collection-mandir.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Mandir Doors",
      "Mehrap Designs",
      "Mandir Pillars",
      "Gumbad Designs",
      "Ashtalakshmi Panels",
      "Vastu Decorative Elements",
      "Custom Temple Components",
    ],
    featuredMaterials: ["100% Indian Teak (Sagwan)", "CNC + Hand Carving", "PU Polish"],
    customOrderPrompt: "Share your pooja alcove dimensions and preferred sacred motifs to commission a coordinated mandir ensemble.",
  },
  {
    slug: "mirror-frames",
    index: "04",
    title: "Mirror Frames",
    shortTitle: "Mirror Frames",
    eyebrow: "Framed Reflections",
    description:
      "Sleek modern profiles, classical carved corners, and geometric wooden mirror surrounds built to order in custom sizes.",
    longDescription:
      "Crafted to anchor foyers, dressing rooms, vanities, and hospitality suites. Each frame can be proportioned to your mirror glass and coordinated with wall mouldings or door carvings.",
    heroImage: "/images/collection-mirror-frames.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Modern Sleek Frames",
      "Traditional Carved Frames",
      "Geometric Frames",
      "Decorative Wooden Frames",
    ],
    featuredMaterials: ["850 kg/m³ EDHMR", "Solid Teak (Made to Order)", "Custom Paint / Polish"],
    customOrderPrompt: "Standard SKUs are currently made to order — send your frame dimensions and silhouette preference for pricing.",
  },
  {
    slug: "furniture-components",
    index: "05",
    title: "Furniture Components",
    shortTitle: "Furniture Components",
    eyebrow: "OEM & Bespoke Parts",
    description:
      "CNC-machined bed headboards, table legs, decorative furniture panels, balusters, and custom architectural joinery parts.",
    longDescription:
      "Purpose-built for interior designers, furniture manufacturers, and turnkey builders requiring repeatable precision, high-density stability, and scalable batch production from our Bhopal facility.",
    heroImage: "/images/collection-furniture-components.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Bed Headboards",
      "Table Legs",
      "Furniture Panels",
      "Balusters",
      "Decorative Profiles",
    ],
    featuredMaterials: ["EDHMR / HDHMR", "Solid Hardwood (Custom)", "OEM Batch Production"],
    customOrderPrompt: "Upload CAD references, sketches, or batch quantities for OEM manufacturing quotations.",
  },
  {
    slug: "architectural-mouldings",
    index: "06",
    title: "Architectural Mouldings",
    shortTitle: "Mouldings",
    eyebrow: "Boiserie & Classical Relief",
    description:
      "Precision CNC-carved corner mouldings, classical appliqués, boiserie wall frames, brackets, and architectural profiles.",
    longDescription:
      "Our broadest live Shopify catalog line: Classic and Classical 501–526 decorative corner mouldings engineered in Extra Density High Moisture Resistance (EDHMR) board at 850 kg/m³ density for crisp paintable relief.",
    heroImage: "/images/collection-mouldings.jpg",
    imageNote: "Editorial architectural visualization",
    subcategories: [
      "Decorative Mouldings",
      "Corner Mouldings",
      "Carved Brackets",
      "Architectural Profiles",
      "Custom Wooden Components",
    ],
    featuredMaterials: ["850 kg/m³ EDHMR Board", "High Moisture Resistance", "CNC Relief Profiles"],
    customOrderPrompt: "Need a matching linear rail, oversized corner appliqué, or bulk project set? Contact our Bhopal workshop.",
  },
];

export const COLLECTION_BY_SLUG = Object.fromEntries(
  COLLECTIONS.map((c) => [c.slug, c])
) as Record<CollectionSlug, CollectionMeta>;
