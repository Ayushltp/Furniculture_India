import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ImageCurtain, Reveal } from "@/components/motion/Reveal";

export function StudioTeaser() {
  return (
    <section className="relative overflow-hidden bg-stone py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
            <Sparkles className="h-3.5 w-3.5 text-bronze" />
            AI-Assisted Atelier
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.4vw,4rem)] font-light leading-[1.06] text-charcoal">
            Envision your bespoke piece before we carve a single grain.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-charcoal/75">
            Upload a photograph of your doorway, wall, or pooja room. Choose your style —
            from Traditional Indian and Spiritual to Minimal and Ornamental — specify dimensions
            and wood finish, and prepare a visual concept brief ready for our Bhopal craftsmen.
          </p>
          <p className="mt-4 border-l-2 border-bronze pl-4 text-xs leading-relaxed text-charcoal/65">
            Visual concepts are generated for design exploration only and are always translated
            into verified engineering shop drawings before CNC manufacturing begins.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/custom-design"
              className="inline-flex items-center gap-3 bg-charcoal px-7 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-ivory transition hover:bg-walnut"
            >
              Launch Custom Design Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <ImageCurtain className="relative aspect-[16/10] overflow-hidden bg-ivory shadow-xl">
            <img
              src="/images/material-atelier.jpg"
              alt="Architectural wood finish samples, antique brass calipers, and elevation sketches on travertine stone"
              className="h-full w-full object-cover"
            />
          </ImageCurtain>
        </div>
      </div>
    </section>
  );
}
