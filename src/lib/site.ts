export const SITE = {
  name: "Furniculture India",
  tagline: "Crafting Wood. Creating Legacy.",
  announcement: "India's First Official Website For Customised Wooden Decoratives",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://furnicultureindia.com",
  shopifyDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "furnicultureindia.com",
  phoneDisplay: "+91 93524 12345",
  phoneHref: "tel:+919352412345",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919352412345",
  email: "vikramj@furnicultureindia.com",
  locationShort: "Govindpura Industrial Area, Bhopal",
  locationFull: "Govindpura Industrial Area, Bhopal, Madhya Pradesh, India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Govindpura%20Industrial%20Area%20Bhopal%20Madhya%20Pradesh%20India&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Govindpura+Industrial+Area+Bhopal+India",
  workforceClaim: "120+",
  youtubeVideoId: "Rrmou1Ac5ZU",
  youtubeEmbedUrl: "https://www.youtube.com/embed/Rrmou1Ac5ZU?rel=0&modestbranding=1",
  logoUrl:
    "https://furnicultureindia.com/cdn/shop/files/28151cab-cebb-41e4-b14e-03c0d46b7cc2.png?v=1782628621&width=500",
  authenticAboutImage:
    "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsApp_Image_2026-05-19_at_09.28.37_1.jpg?v=1782833052",
  authenticHeritageImage:
    "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/indian_art_by_furniculture_india.webp?v=1782834297",
  authenticB2bImage:
    "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/c880583946317320b18566168c099ce1.jpg?v=1784610674",
  badges: [
    {
      title: "Make in India",
      subtitle: "Manufactured in Bhopal",
      image:
        "https://furnicultureindia.com/cdn/shop/files/Picture_1.png?v=1784605885&width=600",
      href: "/manufacturing",
    },
    {
      title: "MSME Registered",
      subtitle: "Indian Manufacturing Enterprise",
      image:
        "https://furnicultureindia.com/cdn/shop/files/Picture_21.png?v=1784605894&width=600",
      href: "/about",
    },
    {
      title: "GeM Portal",
      subtitle: "Government e Marketplace",
      image:
        "https://furnicultureindia.com/cdn/shop/files/Picture_31.jpg?v=1784605895&width=600",
      href: "/b2b",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections", hasMegaMenu: true },
    { label: "Custom Design", href: "/custom-design" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message?.trim() ||
    "Hello Furniculture India, I would like to enquire about your custom wooden architectural products.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
