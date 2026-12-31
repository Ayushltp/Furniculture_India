import type { Metadata } from "next";
import { CustomDesignStudio } from "@/components/studio/CustomDesignStudio";

export const metadata: Metadata = {
  title: "Custom Design Studio — AI-Assisted Bespoke Woodwork",
  description:
    "Upload a doorway, wall, or mandir photograph, choose dimensions, architectural style, and wood finish, generate AI-assisted design concepts, and submit for a quotation from Furniculture India.",
  alternates: { canonical: "/custom-design" },
};

export default function CustomDesignPage() {
  return (
    <div className="bg-ivory pt-20">
      <section className="border-b border-charcoal/12 bg-stone/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
            AI-Assisted Design Atelier
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.98] text-charcoal">
            Custom Design <span className="italic text-walnut">Studio</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-charcoal/75">
            Envision bespoke wooden doors, 3D carved wall panels, sacred mandir ensembles, mirror
            frames, and decorative mouldings tailored to your room. Concept visualizations are
            strictly separated from approved CNC engineering drawings.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <CustomDesignStudio />
      </section>
    </div>
  );
}
