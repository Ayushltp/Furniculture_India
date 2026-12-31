"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { formatINR, shopifyImageUrl } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/site";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const { showToast } = useToast();
  const { stop, start } = useSmoothScroll();
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    if (isOpen) {
      stop();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeCart();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    } else {
      start();
    }
  }, [isOpen, closeCart, stop, start]);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setCheckingOut(true);
    try {
      const res = await fetch("/api/cart/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
        }),
      });
      const data = (await res.json()) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        showToast(data.error || "Unable to open Shopify checkout.", "error");
        return;
      }
      window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
      showToast("Opening secure Furniculture India Shopify checkout");
    } catch {
      showToast("Checkout connection failed. You can also confirm via WhatsApp.", "error");
    } finally {
      setCheckingOut(false);
    }
  };

  const whatsappSummary = buildWhatsAppUrl(
    `Hello Furniculture India, I would like to confirm my bag:\n${items
      .map((i) => `• ${i.productTitle} (${i.variantTitle}) × ${i.quantity} = ${formatINR(i.price * i.quantity)}`)
      .join("\n")}\nEstimated Subtotal: ${formatINR(subtotal)}`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeCart}
          className="fixed inset-0 z-[140] bg-charcoal/55 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping bag"
            className="ml-auto flex h-full w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal/12 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-walnut" />
                <h2 className="font-serif text-2xl font-normal">Your Bag</h2>
                <span className="text-xs text-charcoal/55">({totalItems})</span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 transition hover:bg-charcoal hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-charcoal/15 text-walnut">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-5 font-serif text-2xl">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-charcoal/65">
                    Explore our solid teak mandir door, 3D carved wall art, and EDHMR architectural mouldings.
                  </p>
                  <Link
                    href="/collections/all"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 border border-charcoal bg-charcoal px-6 py-3 text-xs tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut hover:border-walnut"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.variantId}
                      className="flex gap-4 border-b border-charcoal/10 pb-5"
                    >
                      <Link
                        href={`/products/${item.productHandle}`}
                        onClick={closeCart}
                        className="relative h-24 w-20 shrink-0 overflow-hidden bg-stone"
                      >
                        {item.image ? (
                          <img
                            src={shopifyImageUrl(item.image, 260)}
                            alt={item.productTitle}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] tracking-[0.16em] uppercase text-charcoal/45">
                            EDHMR
                          </div>
                        )}
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.productHandle}`}
                              onClick={closeCart}
                              className="font-serif text-lg leading-snug text-charcoal hover:text-walnut"
                            >
                              {item.productTitle}
                            </Link>
                            <button
                              type="button"
                              aria-label={`Remove ${item.productTitle}`}
                              onClick={() => removeItem(item.variantId)}
                              className="text-charcoal/40 transition hover:text-walnut"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-charcoal/60">{item.variantTitle}</p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-charcoal/20">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="px-2.5 py-1.5 text-charcoal/75 transition hover:bg-stone"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="px-2.5 py-1.5 text-charcoal/75 transition hover:bg-stone"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-charcoal">
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-charcoal/12 bg-stone/50 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs tracking-[0.22em] uppercase text-charcoal/70">
                    Estimated Subtotal
                  </span>
                  <span className="font-serif text-2xl text-charcoal">{formatINR(subtotal)}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-charcoal/60">
                  Taxes, freight, and custom finishing quotes are confirmed at Shopify checkout on{" "}
                  <span className="font-medium">furnicultureindia.com</span>.
                </p>

                <button
                  type="button"
                  disabled={checkingOut}
                  onClick={handleCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 bg-charcoal px-5 py-3.5 text-xs font-medium tracking-[0.24em] uppercase text-ivory transition hover:bg-walnut disabled:opacity-60"
                >
                  {checkingOut ? "Preparing Shopify Checkout..." : "Proceed to Shopify Checkout"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 flex w-full items-center justify-center gap-2 border border-charcoal/25 px-5 py-3 text-xs tracking-[0.2em] uppercase text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  Confirm Order via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
