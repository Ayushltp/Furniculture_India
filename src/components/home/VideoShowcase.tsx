import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/motion/Reveal";

export function VideoShowcase() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-video overflow-hidden border border-charcoal/12 bg-charcoal shadow-2xl">
              <iframe
                src={SITE.youtubeEmbedUrl}
                title="Furniculture India Craftsmanship & Woodwork Film"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Keeping Indian Art Alive
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.4rem)] font-light leading-[1.08] text-charcoal">
              Preserving heritage. Crafting the future.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal/75 sm:text-[15px]">
              From intricate temple carvings and decorative EDHMR mouldings to handcrafted
              doors and 3D wall art, every piece celebrates skilled Indian artisans paired with
              repeatable CNC precision in Bhopal.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal transition hover:text-walnut"
              >
                Explore 8-Stage Process
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/b2b"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-walnut transition hover:text-charcoal"
              >
                Partner With Us (B2B)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Authentic Store Badges (Make in India, MSME, GeM) */}
        <Reveal delay={0.15} className="mt-20 border-t border-charcoal/12 pt-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {SITE.badges.map((badge) => (
              <Link
                key={badge.title}
                href={badge.href}
                className="group flex items-center gap-5 border border-charcoal/10 bg-stone/40 p-5 transition hover:border-bronze/60 hover:bg-stone/75"
              >
                <div className="flex h-16 w-20 shrink-0 items-center justify-center bg-white p-2">
                  <img
                    src={badge.image}
                    alt={badge.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif text-xl text-charcoal group-hover:text-walnut">
                    {badge.title}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/60">{badge.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
