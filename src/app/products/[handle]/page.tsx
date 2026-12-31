import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductByHandle,
  getRelatedProducts,
  VERIFIED_PRODUCTS,
} from "@/lib/products";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return VERIFIED_PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) return {};

  return {
    title: product.title,
    description: product.description.slice(0, 160),
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: {
      title: `${product.title} | ${SITE.name}`,
      description: product.description.slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0], alt: product.title }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const allProductsLookup = VERIFIED_PRODUCTS.map((p) => ({
    handle: p.handle,
    shortTitle: p.shortTitle,
    image: p.images[0] || null,
    minPrice: p.minPrice,
  }));

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.length > 0 ? product.images : undefined,
    sku: product.sku || undefined,
    brand: { "@type": "Brand", name: SITE.name },
    material: product.material,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: product.minPrice,
      highPrice: product.maxPrice,
      offerCount: product.variants.length,
      availability: product.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${SITE.url}/products/${product.handle}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient
        product={product}
        related={related}
        allProductsLookup={allProductsLookup}
      />
    </>
  );
}
