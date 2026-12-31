"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { formatINR, shopifyImageUrl } from "@/lib/format";
import { buildWhatsAppUrl, SITE } from "@/lib/site";
import { useCart } from "@/components/providers/CartProvider";
import { ProductCard } from "@/components/collections/ProductCard";
import { COLLECTION_BY_SLUG } from "@/lib/collections";

const RECENT_KEY = "furniculture-recently-viewed-v1";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
  allProductsLookup: Array<{
    handle: string;
    shortTitle: string;
    image: string | null;
    minPrice: number;
  }>;
}

export function ProductDetailClient({
  product,
  related,
  allProductsLookup,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);
  const [openAccordion, setOpenAccordion] = useState<"specs" | "policy" | null>("specs");
  const [recentHandles, setRecentHandles] = useState<string[]>([]);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const hasImages = product.images.length > 0;
  const activeImage = hasImages ? product.images[activeImageIdx] : null;
  const primaryCol = COLLECTION_BY_SLUG[product.collections[0]];

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const others = list.filter((h) => h !== product.handle);
      setRecentHandles(others.slice(0, 4));
      const updated = [product.handle, ...others].slice(0, 8);
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  }, [product.handle]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && product.images.length > 1) {
        setActiveImageIdx((i) => (i + 1) % product.images.length);
      }
      if (e.key === "ArrowLeft" && product.images.length > 1) {
        setActiveImageIdx((i) => (i - 1 + product.images.length) % product.images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, product.images.length]);

  const handleAddToCart = () => {
    if (!activeVariant) return;
    addItem(
      {
        variantId: activeVariant.id,
        productHandle: product.handle,
        productTitle: product.shortTitle,
        variantTitle: activeVariant.title,
        price: activeVariant.price,
        image: product.images[0] || null,
      },
      quantity
    );
  };

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Furniculture India, I am interested in:\n• Product: ${product.title}\n• Option: ${activeVariant?.title || "Standard"}\n• Quantity: ${quantity}\n• Price listed: ${activeVariant ? formatINR(activeVariant.price) : "Custom"}\n• Link: ${SITE.url}/products/${product.handle}`
  );

  const recentItems = recentHandles
    .map((h) => allProductsLookup.find((item) => item.handle === h))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="bg-ivory pt-20">
      {/* Breadcrumb */}
      <div className="border-b border-charcoal/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-2 px-6 py-4 text-[10px] tracking-[0.22em] uppercase text-charcoal/60 sm:px-8 lg:px-12">
          <Link href="/" className="hover:text-charcoal">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-charcoal">
            Collections
          </Link>
          {primaryCol && (
            <>
              <span>/</span>
              <Link href={`/collections/${primaryCol.slug}`} className="hover:text-charcoal">
                {primaryCol.title}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-charcoal">{product.shortTitle}</span>
        </div>
      </div>

      {/* Main Product Grid */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Gallery Column */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleZoomMove}
              onMouseLeave={() => setZoomOrigin(null)}
              onClick={() => hasImages && setLightboxOpen(true)}
              className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-stone p-8 sm:aspect-[5/4] sm:p-12 ${
                hasImages ? "cursor-zoom-in" : ""
              }`}
            >
              {activeImage ? (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={shopifyImageUrl(activeImage, 1400)}
                    alt={product.title}
                    initial={{ opacity: 0.25, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35 }}
                    style={
                      zoomOrigin
                        ? {
                            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                            transform: "scale(1.65)",
                          }
                        : undefined
                    }
                    className="h-full w-full object-contain drop-shadow-[0_20px_38px_rgba(32,32,30,0.16)] transition-transform duration-200 ease-out"
                  />
                </AnimatePresence>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center border border-charcoal/15 bg-ivory/65 px-8 text-center">
                  <span className="font-serif text-5xl font-light text-charcoal/45">
                    {product.shortTitle.replace(/[^0-9]/g, "") || "CAD"}
                  </span>
                  <p className="mt-3 text-xs font-medium tracking-[0.26em] uppercase text-walnut">
                    Store Photograph Pending Upload
                  </p>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-charcoal/60">
                    No photograph is currently attached to this SKU on furnicultureindia.com.
                    Request a live workshop photo via WhatsApp before ordering.
                  </p>
                </div>
              )}

              {hasImages && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(true);
                  }}
                  aria-label="Open fullscreen image viewer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-ivory/90 px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-charcoal backdrop-blur-xs transition hover:bg-charcoal hover:text-ivory"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Expand
                </button>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`relative aspect-square overflow-hidden border bg-stone p-2 transition ${
                      i === activeImageIdx
                        ? "border-charcoal"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={shopifyImageUrl(img, 240)}
                      alt={`${product.shortTitle} view ${i + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase & Details Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium tracking-[0.26em] uppercase text-walnut">
                <span>{product.subcategory}</span>
                {product.sku && (
                  <>
                    <span className="text-charcoal/25">·</span>
                    <span>SKU {product.sku}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.08] text-charcoal">
                {product.title}
              </h1>

              <div className="mt-5 flex items-baseline gap-4 border-b border-charcoal/12 pb-5">
                <p className="font-serif text-3xl text-charcoal">
                  {activeVariant ? formatINR(activeVariant.price) : formatINR(product.minPrice)}
                </p>
                <span className="text-xs text-charcoal/60">{product.packInfo}</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-charcoal/78">
                {product.description}
              </p>

              {/* Variant Selector */}
              {product.variants.length > 1 && (
                <div className="mt-7">
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-charcoal/65">
                    Select Size / Configuration
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.variants.map((variant, idx) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`border px-4 py-2.5 text-xs transition ${
                          idx === selectedVariantIdx
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-charcoal/20 bg-transparent text-charcoal hover:border-walnut"
                        }`}
                      >
                        {variant.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Bag */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex h-12 shrink-0 items-center justify-between border border-charcoal/25 px-2 sm:w-32">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 text-charcoal/75 hover:text-charcoal"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    className="p-2 text-charcoal/75 hover:text-charcoal"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex h-12 flex-1 items-center justify-center gap-2.5 bg-charcoal px-6 text-[11px] font-medium tracking-[0.24em] uppercase text-ivory transition hover:bg-walnut"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 border border-charcoal/25 px-4 text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Enquiry
                </a>
                <Link
                  href="/custom-design"
                  className="flex h-11 items-center justify-center gap-2 border border-bronze/60 bg-stone/60 px-4 text-[10px] font-medium tracking-[0.2em] uppercase text-dark-brown transition hover:border-walnut hover:bg-stone"
                >
                  <Sparkles className="h-3.5 w-3.5 text-walnut" />
                  Custom Size Quote
                </Link>
              </div>

              {/* Verified Material Summary */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-charcoal/12 py-5 text-xs">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Material</p>
                  <p className="mt-1 font-medium text-charcoal">{product.material}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Dimensions</p>
                  <p className="mt-1 font-medium text-charcoal">{product.dimensionsSummary}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/50">Surface Finish</p>
                  <p className="mt-1 font-medium text-charcoal">{product.finish}</p>
                </div>
              </div>

              {/* Accordions */}
              <div className="divide-y divide-charcoal/12 border-b border-charcoal/12">
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === "specs" ? null : "specs")}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium tracking-[0.22em] uppercase text-charcoal"
                  >
                    <span>Verified Specifications</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === "specs" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === "specs" && (
                    <ul className="space-y-2 pb-5 text-xs leading-relaxed text-charcoal/75">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                          <span>{h}</span>
                        </li>
                      ))}
                      <li className="pt-1 text-[11px] text-charcoal/50">
                        Live Shopify source:{" "}
                        <a
                          href={product.shopifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-walnut"
                        >
                          furnicultureindia.com
                        </a>
                      </li>
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === "policy" ? null : "policy")}
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-medium tracking-[0.22em] uppercase text-charcoal"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-walnut" />
                      Delivery &amp; Replacement Policy
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === "policy" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === "policy" && (
                    <div className="space-y-2 pb-5 text-xs leading-relaxed text-charcoal/75">
                      <p>
                        Please record a continuous, unedited unboxing video from sealed package
                        through full inspection. Report any transit damage within 48 hours of
                        delivery with video, damage photographs, shipping label photo, and order
                        number for verified replacement.
                      </p>
                      <Link
                        href="/policies/shipping-returns"
                        className="inline-block text-walnut underline underline-offset-4"
                      >
                        Read full policy
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-charcoal/10 bg-stone/35 py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
                Complementary Craft
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
                Related Pieces
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="hidden items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-charcoal hover:text-walnut sm:inline-flex"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.handle} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentItems.length > 0 && (
        <section className="border-t border-charcoal/10 bg-ivory py-16">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
              Recently Viewed
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {recentItems.map((item) => (
                <Link
                  key={item.handle}
                  href={`/products/${item.handle}`}
                  className="group flex items-center gap-3 border border-charcoal/10 bg-stone/40 p-3 transition hover:border-bronze"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-ivory p-1">
                    {item.image ? (
                      <img
                        src={shopifyImageUrl(item.image, 180)}
                        alt={item.shortTitle}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[9px] uppercase text-charcoal/45">
                        CAD
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base text-charcoal group-hover:text-walnut">
                      {item.shortTitle}
                    </p>
                    <p className="text-[11px] text-walnut">{formatINR(item.minPrice)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-charcoal/92 p-4 backdrop-blur-md sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image viewer"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory hover:text-charcoal"
            >
              <X className="h-5 w-5" />
            </button>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((i) => (i - 1 + product.images.length) % product.images.length);
                  }}
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory hover:text-charcoal sm:left-8"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((i) => (i + 1) % product.images.length);
                  }}
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory hover:text-charcoal sm:right-8"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={shopifyImageUrl(activeImage, 1800)}
              alt={product.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-[90vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
