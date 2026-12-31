import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/collections";
import { getProductsByCollection, VERIFIED_PRODUCTS } from "@/lib/products";
import { ImageCurtain, Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Collections — Wooden Doors, 3D Wall Art, Mandir & Mouldings",
  description:
    "Explore Furniculture India's six architectural woodcraft disciplines: Wooden Doors, 3D Wall Art, Mandir Collection, Mirror Frames, Furniture Components, and Architectural Mouldings.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsIndexPage() {
  return (
    <div className="bg-ivory pt-20">
      {/* Header */}
      <section className="border-b border-charcoal/12 pb-16 pt-16 sm:pt-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Architectural Catalogue
            </p>
            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h1 className="max-w-3xl font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] text-charcoal">
                Six Disciplines in <span className="italic text-walnut">Carved Wood</span>
              </h1>
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 border border-charcoal bg-charcoal px-6 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut hover:border-walnut"
              >
                Shop All {VERIFIED_PRODUCTS.length} Live Pieces
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Alternating Spreads */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] space-y-24 px-6 sm:px-8 lg:px-12">
          {COLLECTIONS.map((col, idx) => {
            const count = getProductsByCollection(col.slug).length;
            const reversed = idx % 2 === 1;
            return (
              <div
                key={col.slug}
                className="grid items-center gap-10 border-b border-charcoal/10 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
              >
                <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                  <Link href={`/collections/${col.slug}`} className="group block">
                    <ImageCurtain className="relative aspect-[3/4] overflow-hidden bg-stone sm:aspect-[4/3]">
                      <img
                        src={col.heroImage}
                        alt={col.title}
                        className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                      />
                    </ImageCurtain>
                  </Link>
                </div>

                <Reveal className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
                    <span>Collection {col.index}</span>
                    <span className="h-px w-8 bg-bronze" />
                    <span>{count > 0 ? `${count} Live SKU${count === 1 ? "" : "s"}` : "Made to Order"}</span>
                  </div>
                  <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.6rem)] font-light text-charcoal">
                    {col.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-charcoal/75">
                    {col.longDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {col.subcategories.map((sub) => (
                      <span
                        key={sub}
                        className="border border-charcoal/15 bg-stone/60 px-3 py-1.5 text-[11px] text-charcoal/80"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Link
                      href={`/collections/${col.slug}`}
                      className="inline-flex items-center gap-3 border-b border-charcoal pb-1.5 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:border-walnut hover:text-walnut"
                    >
                      Explore {col.title}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
