import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { Reveal, ImageCurtain } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About Us — Keeping Indian Art Alive",
  description:
    "Discover Furniculture India's story from Govindpura Industrial Area, Bhopal — blending traditional Indian artistry with modern CNC precision across a team of 120+ professionals.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    index: "01",
    title: "Traditional Indian Artistry",
    text: "Rooted in heritage, spirituality, and classical temple architecture — translated into pieces proportioned for contemporary residences and commercial interiors.",
  },
  {
    index: "02",
    title: "Modern CNC Precision",
    text: "State-of-the-art CNC routing inside Govindpura Industrial Area, Bhopal enables repeatable geometry, deep 3D relief carving, and crisp EDHMR detailing.",
  },
  {
    index: "03",
    title: "120+ Skilled Workforce",
    text: "Designers, woodworkers, carvers, and manufacturing specialists committed to preserving traditional Indian woodworking skills for future generations.",
  },
  {
    index: "04",
    title: "Custom & Large-Scale Output",
    text: "Serving homeowners, architects, interior designers, builders, hotels, offices, and retailers across India with bespoke sizing and batch execution.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory pt-20">
      {/* Hero */}
      <section className="border-b border-charcoal/12 bg-stone/45 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
              About Furniculture India
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] text-charcoal">
              Keeping Indian Art Alive, <span className="italic text-walnut">One Piece at a Time.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-charcoal/78">
              Furniculture India manufactures premium wooden mouldings, designer doors, wall art,
              temple mehraps, CNC-carved panels, and bespoke wooden décor. From our facility in{" "}
              {SITE.locationShort}, we unite traditional woodworking heritage with precision CNC
              machinery and a team of {SITE.workforceClaim} skilled professionals.
            </p>
          </Reveal>

          <div className="lg:col-span-5">
            <ImageCurtain className="overflow-hidden border border-charcoal/12 bg-ivory p-3 shadow-xl">
              <img
                src={SITE.authenticAboutImage}
                alt="Furniculture India authentic brand showcase"
                className="aspect-[4/3] w-full object-cover"
              />
            </ImageCurtain>
            <p className="mt-2.5 text-[10px] tracking-[0.2em] uppercase text-charcoal/50">
              Authentic image from furnicultureindia.com
            </p>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, idx) => (
            <Reveal
              key={p.index}
              delay={idx * 0.08}
              className="border-t border-charcoal/20 pt-6"
            >
              <span className="text-[11px] font-medium tracking-[0.24em] text-bronze">
                {p.index}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-light text-charcoal">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Heritage Split */}
      <section className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <ImageCurtain className="overflow-hidden border border-ivory/15 bg-dark-brown p-3">
              <img
                src={SITE.authenticHeritageImage}
                alt="Indian art and traditional wooden craftsmanship by Furniculture India"
                className="aspect-[4/3] w-full object-cover"
              />
            </ImageCurtain>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-8">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-bronze">
              Preserving Heritage · Crafting the Future
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.08]">
              Our Commitment to Craft &amp; Artisans
            </h2>
            <ul className="mt-7 space-y-3 text-sm leading-relaxed text-ivory/80">
              {[
                "Preserving India's traditional woodworking heritage.",
                "Supporting skilled artisans, designers, and craftsmen.",
                "Combining cultural artistry with modern CNC innovation.",
                "Manufacturing durable wooden and high-density EDHMR/HDHMR products.",
                "Sharing Indian craftsmanship across homes, temples, and commercial spaces.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 bg-ivory px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal hover:bg-beige"
              >
                Explore Collections
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-ivory/30 px-7 py-3.5 text-[11px] tracking-[0.22em] uppercase text-ivory hover:border-bronze"
              >
                Contact Our Team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Authentic Badges */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 lg:px-12">
        <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
          Store-Displayed Recognitions
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {SITE.badges.map((badge) => (
            <div
              key={badge.title}
              className="flex items-center gap-5 border border-charcoal/12 bg-stone/40 p-6"
            >
              <div className="flex h-16 w-20 shrink-0 items-center justify-center bg-white p-2">
                <img
                  src={badge.image}
                  alt={badge.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl text-charcoal">{badge.title}</h3>
                <p className="mt-1 text-xs text-charcoal/60">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
