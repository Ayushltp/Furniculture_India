"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, SlidersHorizontal, Sparkles } from "lucide-react";
import type { Product } from "@/lib/products";
import type { CollectionMeta } from "@/lib/collections";
import { ProductCard } from "./ProductCard";
import { buildWhatsAppUrl } from "@/lib/site";

interface CollectionBrowserProps {
  products: Product[];
  collection?: CollectionMeta;
  allTitle?: string;
}

type SortKey = "featured" | "price-asc" | "price-desc" | "title";

export function CollectionBrowser({ products, collection, allTitle }: CollectionBrowserProps) {
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [priceFilter, setPriceFilter] = useState<"all" | "under-1000" | "1000-5000" | "above-5000">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (priceFilter === "under-1000" && p.minPrice >= 1000) return false;
      if (priceFilter === "1000-5000" && (p.minPrice < 1000 || p.minPrice > 5000)) return false;
      if (priceFilter === "above-5000" && p.minPrice <= 5000) return false;
      if (q) {
        const hay = `${p.title} ${p.material} ${p.dimensionsSummary} ${p.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.minPrice - b.minPrice;
      if (sortBy === "price-desc") return b.minPrice - a.minPrice;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [products, priceFilter, query, sortBy]);

  if (products.length === 0 && collection) {
    return (
      <div className="border border-charcoal/12 bg-stone/50 px-6 py-16 text-center sm:px-12">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
          Made to Order Collection
        </p>
        <h2 className="mt-4 font-serif text-3xl font-light text-charcoal sm:text-4xl">
          {collection.title} are currently commissioned to order.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70">
          {collection.customOrderPrompt} Standard online SKUs for this discipline have not yet been
          published on the live Shopify catalog, so we quote each design directly from our Bhopal
          CNC workshop.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/custom-design"
            className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
          >
            <Sparkles className="h-3.5 w-3.5 text-bronze" />
            Open Custom Design Studio
          </Link>
          <a
            href={buildWhatsAppUrl(
              `Hello Furniculture India, I would like to enquire about custom ${collection.title}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-charcoal/25 px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire on WhatsApp
          </a>
        </div>
        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
          {collection.subcategories.map((sub) => (
            <span
              key={sub}
              className="border border-charcoal/15 bg-ivory px-3.5 py-1.5 text-[11px] text-charcoal/75"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="mb-10 flex flex-col gap-4 border-y border-charcoal/12 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-walnut">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filter
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${collection?.shortTitle || allTitle || "catalog"}...`}
            className="w-56 border border-charcoal/20 bg-white/70 px-3.5 py-2 text-xs text-charcoal placeholder:text-charcoal/45 focus:border-bronze focus:outline-none"
          />
          <select
            aria-label="Filter by price range"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value as typeof priceFilter)}
            className="border border-charcoal/20 bg-white/70 px-3 py-2 text-xs text-charcoal focus:border-bronze focus:outline-none"
          >
            <option value="all">All Prices</option>
            <option value="under-1000">Under ₹1,000</option>
            <option value="1000-5000">₹1,000 – ₹5,000</option>
            <option value="above-5000">Above ₹5,000</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <p className="text-xs text-charcoal/60">
            Showing <span className="font-medium text-charcoal">{filtered.length}</span> of{" "}
            {products.length} verified piece{products.length === 1 ? "" : "s"}
          </p>
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="border border-charcoal/20 bg-white/70 px-3 py-2 text-xs text-charcoal focus:border-bronze focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title">Alphabetical</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-charcoal/12 bg-stone/40 p-12 text-center">
          <p className="font-serif text-2xl text-charcoal">No pieces match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setPriceFilter("all");
            }}
            className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-walnut underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      )}

      {/* Bespoke prompt below collection */}
      {collection && (
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-charcoal/12 bg-stone/60 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-walnut">
              Need Custom Sizes or Motifs?
            </p>
            <p className="mt-2 font-serif text-2xl font-light text-charcoal">
              {collection.customOrderPrompt}
            </p>
          </div>
          <Link
            href="/custom-design"
            className="inline-flex shrink-0 items-center gap-2 bg-charcoal px-6 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
          >
            Custom Design Studio
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
