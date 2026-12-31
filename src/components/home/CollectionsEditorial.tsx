"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/collections";
import { ImageCurtain, Reveal } from "@/components/motion/Reveal";

export function CollectionsEditorial() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [doors, wallArt, mandir, mirrors, components, mouldings] = COLLECTIONS;

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-charcoal/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Curated Disciplines
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.02] text-charcoal">
              Six Signature Collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:text-walnut"
          >
            Explore All Collections
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        {/* Asymmetric Editorial Spread: 01 Doors + 02 Wall Art */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Link href={`/collections/${doors.slug}`} className="group block">
              <ImageCurtain className="relative aspect-[4/5] overflow-hidden bg-stone sm:aspect-[5/4]">
                <img
                  src={doors.heroImage}
                  alt={doors.title}
                  className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 bg-charcoal/75 px-3 py-1 text-[10px] tracking-[0.24em] uppercase text-ivory backdrop-blur-xs">
                  Collection {doors.index}
                </span>
              </ImageCurtain>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-3xl font-light text-charcoal transition group-hover:text-walnut sm:text-4xl">
                    {doors.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-charcoal/70">
                    {doors.description}
                  </p>
                </div>
                <span className="mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition group-hover:border-walnut group-hover:bg-walnut group-hover:text-ivory">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 text-[10px] tracking-[0.2em] uppercase text-charcoal/45">
                {doors.subcategories.slice(0, 4).join(" · ")}
              </p>
            </Link>
          </div>

          <div className="lg:col-span-5 lg:mt-20">
            <Link href={`/collections/${wallArt.slug}`} className="group block">
              <ImageCurtain delay={0.12} className="relative aspect-[3/4] overflow-hidden bg-stone">
                <img
                  src={wallArt.heroImage}
                  alt={wallArt.title}
                  className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 bg-charcoal/75 px-3 py-1 text-[10px] tracking-[0.24em] uppercase text-ivory backdrop-blur-xs">
                  Collection {wallArt.index}
                </span>
              </ImageCurtain>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-3xl font-light text-charcoal transition group-hover:text-walnut sm:text-4xl">
                    {wallArt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {wallArt.description}
                  </p>
                </div>
                <span className="mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition group-hover:border-walnut group-hover:bg-walnut group-hover:text-ivory">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Dark Sanctuary Full-Bleed Spread: 03 Mandir Collection */}
      <div className="mt-24 bg-charcoal py-20 text-ivory sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <ImageCurtain className="relative aspect-[3/4] overflow-hidden bg-dark-brown">
              <img
                src={mandir.heroImage}
                alt={mandir.title}
                className="h-full w-full object-cover transition duration-1000 hover:scale-[1.03]"
              />
            </ImageCurtain>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-10">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-bronze">
              Collection {mandir.index} · {mandir.eyebrow}
            </p>
            <h3 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.6rem)] font-light leading-[1.02] text-ivory">
              {mandir.title}
            </h3>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory/75">
              {mandir.longDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {mandir.subcategories.map((sub) => (
                <span
                  key={sub}
                  className="border border-ivory/20 px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-beige"
                >
                  {sub}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={`/collections/${mandir.slug}`}
                className="inline-flex items-center gap-3 bg-ivory px-7 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:bg-beige"
              >
                Explore Mandir Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/products/teak-wood-mandir-door-tk001"
                className="inline-flex items-center gap-2 border border-ivory/35 px-6 py-4 text-[11px] tracking-[0.22em] uppercase text-ivory transition hover:border-bronze hover:text-beige"
              >
                View Teak Door TK001
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Horizontal Editorial Gallery Rail: 04, 05, 06 */}
      <div className="mx-auto mt-24 max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Frames, Joinery &amp; Relief Profiles
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              Architectural Details
            </h3>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll collections left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition hover:bg-charcoal hover:text-ivory"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll collections right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition hover:bg-charcoal hover:text-ivory"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {[mirrors, components, mouldings].map((col, idx) => (
            <Reveal
              key={col.slug}
              delay={idx * 0.08}
              className="w-[84vw] shrink-0 snap-start sm:w-[60vw] lg:w-auto"
            >
              <Link href={`/collections/${col.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-stone">
                  <img
                    src={col.heroImage}
                    alt={col.title}
                    className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-charcoal/75 px-2.5 py-1 text-[10px] tracking-[0.22em] text-ivory">
                    {col.index}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <h4 className="font-serif text-2xl font-light text-charcoal transition group-hover:text-walnut">
                    {col.title}
                  </h4>
                  <ArrowRight className="h-4 w-4 text-walnut transition group-hover:translate-x-1" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
                  {col.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[10px] tracking-[0.18em] uppercase text-charcoal/45">
          Note: Collection ambiance visuals are editorial architectural visualizations; individual product pages show authentic store photographs.
        </p>
      </div>
    </section>
  );
}
