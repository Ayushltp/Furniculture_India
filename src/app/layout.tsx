import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Preloader } from "@/components/layout/Preloader";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F1E9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Custom Wooden Doors, 3D Wall Art & Architectural Mouldings`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "India's premier destination for customised wooden decoratives. Precision CNC-carved doors, 3D wall art, teak mandir doors, and 850 kg/m³ EDHMR architectural corner mouldings crafted in Bhopal.",
  keywords: [
    "Furniculture India",
    "custom wooden doors India",
    "teak wood mandir door",
    "3D CNC carved wall art",
    "decorative corner mouldings EDHMR",
    "wooden architectural mouldings Bhopal",
    "bespoke wood decoratives",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Where traditional Indian woodcraft meets precision CNC engineering. Custom doors, sacred mandir pieces, 3D carved wall art, and architectural mouldings crafted in Bhopal.",
    images: [{ url: "/images/hero-architectural-door.jpg", width: 1408, height: 768, alt: "Furniculture India carved teak wood architectural door" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Precision CNC woodcraft & traditional Indian artistry from Govindpura Industrial Area, Bhopal.",
    images: ["/images/hero-architectural-door.jpg"],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: SITE.logoUrl,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Govindpura Industrial Area",
    addressLocality: "Bhopal",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  description:
    "Manufacturer of customised wooden mouldings, designer doors, wall art, temple mehraps, and CNC-carved panels in Bhopal, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ToastProvider>
          <CartProvider>
            <SmoothScrollProvider>
              <Preloader />
              <CustomCursor />
              <Navbar />
              <main className="relative min-h-screen">{children}</main>
              <Footer />
              <CartDrawer />
              <FloatingActions />
            </SmoothScrollProvider>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
