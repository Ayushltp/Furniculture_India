import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { ManufacturingStory } from "@/components/manufacturing/ManufacturingStory";
import { ThreeDPreviewSection } from "@/components/home/ThreeDPreviewSection";

export const metadata: Metadata = {
  title: "Manufacturing — Precision CNC & Traditional Craftsmanship in Bhopal",
  description:
    "Explore Furniculture India's 8-stage manufacturing process inside our Govindpura Industrial Area, Bhopal facility backed by 120+ skilled professionals.",
  alternates: { canonical: "/manufacturing" },
};

export default function ManufacturingPage() {
  return (
    <div className="bg-ivory pt-20">
      <section className="border-b border-charcoal/12 bg-charcoal py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-bronze">
            {SITE.locationShort}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98]">
            Precision CNC Meets <span className="italic text-beige">Artisan Finishing</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory/78">
            Backed by a skilled workforce of {SITE.workforceClaim} craftsmen, designers, and
            manufacturing experts in Bhopal, our workflow moves from CAD planning and CNC relief
            carving through finishing and inspection. Authentic catalog photography is shown below;
            additional station photography and loop videos are queued in our asset requirements list.
          </p>
        </div>
      </section>

      {/* Authentic Film Embed */}
      <section className="border-b border-charcoal/10 bg-stone/45 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="aspect-video overflow-hidden border border-charcoal/12 bg-charcoal shadow-xl">
                <iframe
                  src={SITE.youtubeEmbedUrl}
                  title="Furniculture India Official Video"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-walnut">
                Verified Facility Film
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
                From raw slab to sculptural architecture.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
                Official video published on furnicultureindia.com showcasing our wooden carvings
                and manufacturing direction.
              </p>
              <Link
                href="/b2b"
                className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal hover:text-walnut"
              >
                Schedule a B2B Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Stage Scroll Narrative */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
            Eight-Stage Workflow
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-light leading-[1.06] text-charcoal">
            How every piece takes form.
          </h2>
        </div>
        <ManufacturingStory />
      </section>

      <ThreeDPreviewSection />
    </div>
  );
}
