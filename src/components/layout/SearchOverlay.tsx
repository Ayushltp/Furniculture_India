"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { VERIFIED_PRODUCTS } from "@/lib/products";
import { COLLECTIONS } from "@/lib/collections";
import { formatINR, shopifyImageUrl } from "@/lib/format";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (open) {
      stop();
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("keydown", onKey);
      };
    } else {
      start();
    }
  }, [open, onClose, stop, start]);

  const matchingCollections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COLLECTIONS.slice(0, 6);
    return COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  const matchingProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VERIFIED_PRODUCTS.slice(0, 6);
    return VERIFIED_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.dimensionsSummary.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[130] bg-charcoal/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="mx-auto max-h-[86vh] w-full max-w-5xl overflow-y-auto bg-ivory px-6 py-8 shadow-2xl sm:px-10 md:mt-16"
          >
            <div className="flex items-center justify-between gap-4 border-b border-charcoal/15 pb-4">
              <div className="flex flex-1 items-center gap-3">
                <Search className="h-5 w-5 text-walnut" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search teak mandir doors, 3D wall art, EDHMR mouldings..."
                  className="w-full bg-transparent font-serif text-2xl text-charcoal placeholder:text-charcoal/35 focus:outline-none sm:text-3xl"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-walnut">
                  Collections
                </p>
                <ul className="mt-4 space-y-2.5">
                  {matchingCollections.length > 0 ? (
                    matchingCollections.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/collections/${c.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between border-b border-charcoal/8 py-2 text-sm text-charcoal/85 transition hover:text-charcoal"
                        >
                          <span>
                            <span className="mr-2 font-sans text-[11px] text-bronze">{c.index}</span>
                            {c.title}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-charcoal/55">No matching collections.</li>
                  )}
                </ul>
              </div>

              <div className="md:col-span-8">
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-walnut">
                  {query.trim() ? `Products (${matchingProducts.length})` : "Featured Pieces"}
                </p>
                {matchingProducts.length > 0 ? (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {matchingProducts.map((p) => (
                      <Link
                        key={p.handle}
                        href={`/products/${p.handle}`}
                        onClick={onClose}
                        className="group flex items-center gap-4 border border-charcoal/10 bg-stone/45 p-3 transition hover:border-bronze/60 hover:bg-stone"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-ivory">
                          {p.images[0] ? (
                            <img
                              src={shopifyImageUrl(p.images[0], 240)}
                              alt={p.shortTitle}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-serif text-[10px] tracking-[0.14em] uppercase text-charcoal/40">
                              CAD
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-lg leading-tight text-charcoal">
                            {p.shortTitle}
                          </p>
                          <p className="mt-1 text-xs text-charcoal/60">{p.material}</p>
                          <p className="mt-1 text-xs font-medium text-walnut">
                            {formatINR(p.minPrice)}
                            {p.maxPrice > p.minPrice ? ` – ${formatINR(p.maxPrice)}` : ""}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 border border-charcoal/10 bg-stone/40 p-6 text-sm text-charcoal/70">
                    No catalog products matched &ldquo;{query}&rdquo;. Try searching for{" "}
                    <button
                      type="button"
                      onClick={() => setQuery("mandir")}
                      className="underline underline-offset-4 hover:text-walnut"
                    >
                      mandir
                    </button>
                    ,{" "}
                    <button
                      type="button"
                      onClick={() => setQuery("wall art")}
                      className="underline underline-offset-4 hover:text-walnut"
                    >
                      wall art
                    </button>
                    , or{" "}
                    <button
                      type="button"
                      onClick={() => setQuery("moulding")}
                      className="underline underline-offset-4 hover:text-walnut"
                    >
                      moulding
                    </button>
                    . For custom requirements, visit{" "}
                    <Link href="/custom-design" onClick={onClose} className="text-walnut underline">
                      Custom Design Studio
                    </Link>
                    .
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
