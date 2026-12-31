import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/collections/ProductCard";
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedCatalog() {
  const featured = getFeaturedProducts().slice(0, 6);

  return (
    <section className="border-t border-charcoal/10 bg-ivory py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Authentic Live Store Catalog
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.04] text-charcoal">
              Featured Ready-to-Order Pieces
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:text-walnut"
          >
            View All 21 Products
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, idx) => (
            <Reveal key={product.handle} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
