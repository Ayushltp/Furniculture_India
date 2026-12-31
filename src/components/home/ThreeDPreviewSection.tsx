"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Reveal } from "@/components/motion/Reveal";

const WoodenModelViewer = dynamic(
  () => import("@/components/three/WoodenModelViewer").then((m) => m.WoodenModelViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[420px] items-center justify-center border border-charcoal/12 bg-stone text-xs tracking-[0.22em] uppercase text-charcoal/55">
        Initializing 3D material study…
      </div>
    ),
  }
);

export function ThreeDPreviewSection() {
  return (
    <section className="border-t border-charcoal/10 bg-ivory py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <Reveal className="mb-10 max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
            Interactive 3D Finish Explorer
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,4rem)] font-light leading-[1.05] text-charcoal">
            Preview proportion &amp; grain in real time.
          </h2>
        </Reveal>
        <WoodenModelViewer />
      </div>
    </section>
  );
}
