"use client";

import React, { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
  mediaUrl: string | null;
  mediaLabel: string;
}

const STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Design & Planning",
    summary:
      "Every custom commission begins with opening dimensions, architectural elevation references, and motif proportioning.",
    detail:
      "Sketches and design briefs are translated into CAD geometry and CNC toolpaths tailored to your wall, doorway, or temple niche before production commences.",
    mediaUrl: null,
    mediaLabel: "Authentic Bhopal CAD / planning photograph awaiting upload",
  },
  {
    number: "02",
    title: "Precision Cutting",
    summary:
      "Solid Indian Teak (Sagwan), 50 mm HDHMR, and 850 kg/m³ EDHMR boards are sized to clean, repeatable tolerances.",
    detail:
      "Board selection matches the application — high-density moisture-resistant panels for crisp paintable mouldings and seasoned hardwood for grand temple doors.",
    mediaUrl: null,
    mediaLabel: "Authentic panel sizing photograph awaiting upload",
  },
  {
    number: "03",
    title: "CNC Carving",
    summary:
      "Advanced CNC routers sculpt multi-layer 3D reliefs, scalloped arches, sacred motifs, and classical corner appliqués.",
    detail:
      "Automated multi-pass milling preserves intricate Indian heritage artistry with repeatable symmetry across single masterpieces and bulk project batches.",
    mediaUrl:
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/WhatsAppImage2026-07-30at08.56.36.jpg?v=1786887317",
    mediaLabel: "Authentic CNC-carved Bholenath 50 mm HDHMR relief from catalog",
  },
  {
    number: "04",
    title: "Hot Press",
    summary:
      "Planned workflow stage for engineered lamination, veneering, and structural panel bonding on compatible modular lines.",
    detail:
      "Verify exact machinery configuration and press specifications directly with our Bhopal unit for OEM project tenders.",
    mediaUrl: null,
    mediaLabel: "Authentic hot-press facility media awaiting upload",
  },
  {
    number: "05",
    title: "Edge Formation",
    summary:
      "Profiles, chamfers, frames, and carved relief edges are refined so transitions read cleanly under raking light.",
    detail:
      "Hand-finishing supports CNC carving to sharpen corners and botanical details across doors, panels, and decorative corner mouldings.",
    mediaUrl:
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/photo_2026-07-0513.10.49.jpg?v=1783237277",
    mediaLabel: "Authentic Classic 518 EDHMR relief edge detail from catalog",
  },
  {
    number: "06",
    title: "Edge Banding",
    summary:
      "Sealed architectural edges help protect compatible engineered panel assemblies against wear and ambient moisture.",
    detail:
      "Available specifications vary by product line and order scope; confirm finish requirements during quotation.",
    mediaUrl: null,
    mediaLabel: "Authentic edge-banding station photo awaiting upload",
  },
  {
    number: "07",
    title: "Finishing & Painting",
    summary:
      "Protective PU polish on solid teak doors, or smooth raw EDHMR/HDHMR surfaces prepared for site priming and paint.",
    detail:
      "Our Teak Wood Mandir Door TK001 ships in PU polish, while Classical 501–526 mouldings arrive unfinished for seamless matching to interior palettes.",
    mediaUrl:
      "https://cdn.shopify.com/s/files/1/0692/1866/4561/files/2026-07-05_18.58.59.jpg?v=1783258163",
    mediaLabel: "Authentic Teak Wood Mandir Door TK001 PU-polished finish",
  },
  {
    number: "08",
    title: "Quality Inspection & Packing",
    summary:
      "Finished pieces are checked for relief crispness and surface integrity prior to protective dispatch across India.",
    detail:
      "Customers should record an unedited unboxing video on delivery to remain protected under our verified 48-hour transit-damage replacement policy.",
    mediaUrl: SITE.authenticAboutImage,
    mediaLabel: "Authentic Furniculture India store photograph",
  },
];

export function ManufacturingStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stageIndex);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const activeStage = STAGES[activeIndex] ?? STAGES[0];
  const progressPct = ((activeIndex + 1) / STAGES.length) * 100;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Scrollable Stage Steps */}
      <div className="space-y-12 lg:col-span-6 lg:space-y-24 lg:py-8">
        {STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={stage.number}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              data-stage-index={idx}
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer border-l-2 pl-6 transition-all duration-500 ${
                isActive ? "border-bronze opacity-100" : "border-charcoal/15 opacity-55 hover:opacity-85"
              }`}
            >
              <p className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
                Stage {stage.number} / 08
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
                {stage.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-charcoal/80">
                {stage.summary}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/60">{stage.detail}</p>

              {/* Mobile inline preview */}
              <div className="mt-5 overflow-hidden border border-charcoal/12 bg-stone p-4 lg:hidden">
                {stage.mediaUrl ? (
                  <img
                    src={stage.mediaUrl}
                    alt={stage.title}
                    className="max-h-60 w-full object-contain"
                  />
                ) : (
                  <div className="flex h-36 flex-col items-center justify-center border border-dashed border-charcoal/20 bg-ivory/60 px-4 text-center">
                    <span className="font-serif text-2xl text-charcoal/45">{stage.number}</span>
                    <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-walnut">
                      {stage.mediaLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Sticky Visual Stage */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28 space-y-5">
          {/* Progress Bar */}
          <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.26em] uppercase text-walnut">
            <span>
              {activeStage.number} — {activeStage.title}
            </span>
            <span>{Math.round(progressPct)}%</span>
          </div>
          <div className="h-px w-full bg-charcoal/15">
            <div
              className="h-full bg-bronze transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-charcoal/12 bg-stone p-8">
            {activeStage.mediaUrl ? (
              <img
                key={activeStage.number}
                src={activeStage.mediaUrl}
                alt={activeStage.title}
                className="h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(32,32,30,0.16)]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-charcoal/20 bg-ivory/65 px-10 text-center">
                <span className="font-serif text-7xl font-light text-charcoal/30">
                  {activeStage.number}
                </span>
                <p className="mt-4 font-serif text-2xl text-charcoal">{activeStage.title}</p>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-charcoal/60">
                  {activeStage.mediaLabel}. We never use generated factory photos as stand-ins for
                  Furniculture India&apos;s real Bhopal unit.
                </p>
              </div>
            )}
          </div>

          <p className="text-[11px] text-charcoal/55">{activeStage.mediaLabel}</p>
        </div>
      </div>
    </div>
  );
}
