import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

export function CraftManifesto() {
  return (
    <section
      id="manifesto"
      className="relative border-b border-charcoal/10 bg-ivory py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              Architectural Woodcraft · Bhopal
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.6vw,4.3rem)] font-light leading-[1.06] text-charcoal">
              Sculpted from Indian heritage,{" "}
              <span className="italic text-walnut">milled to millimetre precision</span>{" "}
              for modern architecture.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-charcoal/75 sm:text-[15px]">
              At our manufacturing facility in {SITE.locationShort}, skilled artisans work alongside
              modern CNC carving technology to deliver doors, temple architecture, 3D wall art, and
              850 kg/m³ EDHMR corner mouldings for residences, hospitality, and commercial interiors.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:text-walnut"
            >
              Read Our Story
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Verified Architectural Metrics Row */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-charcoal/12 border-y border-charcoal/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <Reveal className="py-8 sm:pr-8">
            <p className="font-serif text-5xl font-light text-charcoal">{SITE.workforceClaim}</p>
            <p className="mt-2 text-xs font-medium tracking-[0.22em] uppercase text-walnut">
              Skilled Professionals
            </p>
            <p className="mt-1.5 text-xs text-charcoal/60">
              Craftsmen, designers, and manufacturing experts across our Bhopal unit.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="py-8 sm:px-8">
            <p className="font-serif text-5xl font-light text-charcoal">850 kg/m³</p>
            <p className="mt-2 text-xs font-medium tracking-[0.22em] uppercase text-walnut">
              EDHMR Moulding Density
            </p>
            <p className="mt-1.5 text-xs text-charcoal/60">
              High moisture resistance engineered for crisp CNC architectural relief.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="py-8 sm:pl-8">
            <p className="font-serif text-5xl font-light text-charcoal">21 SKUs</p>
            <p className="mt-2 text-xs font-medium tracking-[0.22em] uppercase text-walnut">
              Verified Live Catalog
            </p>
            <p className="mt-1.5 text-xs text-charcoal/60">
              Teak mandir door, 50 mm HDHMR wall art, and Classical 501–526 mouldings.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
