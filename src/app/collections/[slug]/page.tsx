import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { COLLECTIONS, COLLECTION_BY_SLUG, type CollectionSlug } from "@/lib/collections";
import { getProductsByCollection, VERIFIED_PRODUCTS } from "@/lib/products";
import { CollectionBrowser } from "@/components/collections/CollectionBrowser";

export function generateStaticParams() {
  return [{ slug: "all" }, ...COLLECTIONS.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "all") {
    return {
      title: "All Live Products (21 Verified Pieces)",
      description:
        "Browse the complete verified Furniculture India Shopify catalog: Teak Wood Mandir Door TK001, Bholenath 3D CNC Wall Art, and Classical 501–526 EDHMR corner mouldings.",
      alternates: { canonical: "/collections/all" },
    };
  }
  const meta = COLLECTION_BY_SLUG[slug as CollectionSlug];
  if (!meta) return {};
  return {
    title: `${meta.title} — ${meta.eyebrow}`,
    description: meta.longDescription,
    alternates: { canonical: `/collections/${meta.slug}` },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isAll = slug === "all";
  const meta = isAll ? undefined : COLLECTION_BY_SLUG[slug as CollectionSlug];

  if (!isAll && !meta) notFound();

  const products = isAll ? VERIFIED_PRODUCTS : getProductsByCollection(slug);

  return (
    <div className="bg-ivory pt-20">
      {/* Collection Hero Banner */}
      <section
        className={`relative overflow-hidden border-b border-charcoal/12 ${
          meta ? "bg-charcoal text-ivory" : "bg-stone text-charcoal"
        }`}
      >
        {meta && (
          <div className="absolute inset-0">
            <img
              src={meta.heroImage}
              alt={meta.title}
              className="h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal/45" />
          </div>
        )}
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12">
          <Link
            href="/collections"
            className={`inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.26em] uppercase transition ${
              meta ? "text-beige hover:text-ivory" : "text-walnut hover:text-charcoal"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Collections
          </Link>
          <p
            className={`mt-6 text-[11px] font-medium tracking-[0.3em] uppercase ${
              meta ? "text-bronze" : "text-walnut"
            }`}
          >
            {meta ? `Collection ${meta.index} · ${meta.eyebrow}` : "Verified Shopify Catalog"}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.98]">
            {meta ? meta.title : "All Live Wooden Creations"}
          </h1>
          <p
            className={`mt-5 max-w-2xl text-[15px] leading-relaxed ${
              meta ? "text-ivory/80" : "text-charcoal/75"
            }`}
          >
            {meta
              ? meta.longDescription
              : "Every verified product currently published on furnicultureindia.com — ready for direct Shopify checkout or custom dimension enquiry."}
          </p>

          {meta && (
            <div className="mt-7 flex flex-wrap gap-2">
              {meta.featuredMaterials.map((mat) => (
                <span
                  key={mat}
                  className="border border-ivory/25 bg-charcoal/40 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-beige"
                >
                  {mat}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Collection Switcher Pills */}
      <div className="border-b border-charcoal/10 bg-ivory">
        <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-6 py-4 sm:px-8 lg:px-12">
          <Link
            href="/collections/all"
            className={`shrink-0 border px-4 py-2 text-[10px] font-medium tracking-[0.2em] uppercase transition ${
              isAll
                ? "border-charcoal bg-charcoal text-ivory"
                : "border-charcoal/18 text-charcoal/75 hover:border-walnut"
            }`}
          >
            All ({VERIFIED_PRODUCTS.length})
          </Link>
          {COLLECTIONS.map((col) => {
            const active = slug === col.slug;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className={`shrink-0 border px-4 py-2 text-[10px] font-medium tracking-[0.2em] uppercase transition ${
                  active
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/18 text-charcoal/75 hover:border-walnut"
                }`}
              >
                {col.index} · {col.shortTitle}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Catalog Browser */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <CollectionBrowser
          products={products}
          collection={meta}
          allTitle="All Products"
        />
      </section>
    </div>
  );
}
