"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatINR, shopifyImageUrl } from "@/lib/format";
import { useCart } from "@/components/providers/CartProvider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const primaryImage = product.images[0] ? shopifyImageUrl(product.images[0], 900) : null;
  const firstVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstVariant) return;
    addItem({
      variantId: firstVariant.id,
      productHandle: product.handle,
      productTitle: product.shortTitle,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      image: product.images[0] || null,
    });
  };

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/products/${product.handle}`}
        className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-stone p-6 transition-colors duration-500 group-hover:bg-beige/55"
      >
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(32,32,30,0.14)] transition duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center border border-charcoal/15 bg-ivory/60 px-6 text-center">
            <span className="font-serif text-3xl font-light tracking-[0.08em] text-charcoal/55">
              {product.shortTitle.replace(/[^0-9]/g, "") || "CAD"}
            </span>
            <span className="mt-2 text-[10px] tracking-[0.24em] uppercase text-walnut">
              Photo Pending Upload
            </span>
            <span className="mt-1.5 text-xs text-charcoal/55">{product.dimensionsSummary}</span>
          </div>
        )}

        <span className="absolute left-4 top-4 bg-ivory/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.22em] uppercase text-charcoal backdrop-blur-xs">
          {product.subcategory}
        </span>

        {firstVariant && (
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.shortTitle} to bag`}
            className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-charcoal text-ivory opacity-0 shadow-lg transition duration-300 hover:bg-walnut group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/products/${product.handle}`}
            className="font-serif text-[1.35rem] font-normal leading-snug text-charcoal transition group-hover:text-walnut"
          >
            {product.shortTitle}
          </Link>
        </div>
        <p className="mt-1 text-xs text-charcoal/60">
          {product.material} · {product.dimensionsSummary}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <p className="text-sm font-medium text-charcoal">
            {formatINR(product.minPrice)}
            {product.maxPrice > product.minPrice && (
              <span className="text-charcoal/55"> – {formatINR(product.maxPrice)}</span>
            )}
          </p>
          <span className="text-[10px] tracking-[0.2em] uppercase text-walnut">
            {product.variants.length > 1 ? `${product.variants.length} Sizes` : product.packInfo.split(" ")[0] === "Set" ? "Set of 4" : "Made to Order"}
          </span>
        </div>
      </div>
    </article>
  );
}
