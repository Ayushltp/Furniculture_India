"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SearchOverlay } from "./SearchOverlay";
import { COLLECTIONS } from "@/lib/collections";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useCart } from "@/components/providers/CartProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) stop();
    else start();
  }, [mobileOpen, stop, start]);

  const solid = !isHome || scrolled || megaOpen;

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          solid
            ? "border-b border-charcoal/10 bg-ivory/95 text-charcoal backdrop-blur-md"
            : "border-b border-ivory/15 bg-gradient-to-b from-charcoal/65 via-charcoal/30 to-transparent text-ivory"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="shrink-0" aria-label="Furniculture India Home">
            <BrandLogo tone={solid ? "dark" : "light"} compact />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary navigation">
            {SITE.navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if ("hasMegaMenu" in item && item.hasMegaMenu) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <Link
                      href={item.href}
                      data-active={active}
                      className="nav-link-underline inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] uppercase"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-300 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  className="nav-link-underline text-[11px] font-medium tracking-[0.22em] uppercase"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                solid ? "hover:bg-charcoal/8" : "hover:bg-ivory/15"
              }`}
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className={`hidden h-9 items-center gap-1.5 rounded-full border px-3.5 text-[10px] font-medium tracking-[0.2em] uppercase transition sm:inline-flex ${
                solid
                  ? "border-charcoal/20 text-charcoal hover:border-walnut hover:bg-walnut hover:text-ivory"
                  : "border-ivory/35 text-ivory hover:bg-ivory hover:text-charcoal"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag (${totalItems} items)`}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition ${
                solid ? "hover:bg-charcoal/8" : "hover:bg-ivory/15"
              }`}
            >
              <ShoppingBag className="h-[17px] w-[17px]" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-bronze px-1 text-[9px] font-semibold text-ivory">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition lg:hidden ${
                solid ? "hover:bg-charcoal/8" : "hover:bg-ivory/15"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Collections Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden border-t border-charcoal/10 bg-ivory text-charcoal shadow-2xl lg:block"
            >
              <div className="mx-auto max-w-[1440px] px-12 py-10">
                <div className="mb-6 flex items-end justify-between border-b border-charcoal/10 pb-4">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-walnut">
                      Architectural Catalogue
                    </p>
                    <p className="mt-1 font-serif text-2xl text-charcoal">
                      Six Signature Disciplines
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <Link
                      href="/collections/all"
                      className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-walnut transition hover:text-charcoal"
                    >
                      All 21 Live Pieces
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/b2b"
                      className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal/70 transition hover:text-charcoal"
                    >
                      B2B &amp; Bulk Deals
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      className="group flex flex-col"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-stone">
                        <img
                          src={col.heroImage}
                          alt={col.title}
                          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 bg-charcoal/70 px-2 py-0.5 text-[10px] tracking-[0.2em] text-ivory backdrop-blur-xs">
                          {col.index}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-lg leading-tight text-charcoal transition group-hover:text-walnut">
                        {col.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-charcoal/60">
                        {col.subcategories.slice(0, 3).join(" · ")}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-lenis-prevent
            className="fixed inset-0 z-[140] flex flex-col overflow-y-auto bg-charcoal px-6 pb-10 pt-6 text-ivory lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-ivory/15 pb-5">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo tone="light" compact />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
              {SITE.navLinks.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-ivory/10 py-3.5 font-serif text-3xl font-light text-ivory transition hover:text-beige"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-bronze" />
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/b2b"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-ivory/10 py-3.5 font-serif text-3xl font-light text-beige"
              >
                <span>B2B &amp; Bulk Deals</span>
                <ArrowRight className="h-4 w-4 text-bronze" />
              </Link>
            </nav>

            <div className="mt-8">
              <p className="text-[10px] tracking-[0.28em] uppercase text-bronze">Collections</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/collections/${col.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="border border-ivory/15 px-3 py-2.5 text-xs tracking-[0.1em] text-ivory/85 hover:border-bronze"
                  >
                    <span className="mr-1.5 text-bronze">{col.index}</span>
                    {col.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-10">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-bronze px-5 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-ivory"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {SITE.phoneDisplay}
              </a>
              <p className="mt-4 text-center text-[11px] text-ivory/50">{SITE.locationShort}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
