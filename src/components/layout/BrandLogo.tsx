"use client";

import React from "react";

interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ tone = "dark", compact = false }: BrandLogoProps) {
  const textColor = tone === "light" ? "text-ivory" : "text-charcoal";
  const subColor = tone === "light" ? "text-beige/80" : "text-walnut";

  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span
        className={`font-serif ${compact ? "text-[1.2rem] sm:text-[1.35rem]" : "text-[1.45rem] sm:text-[1.65rem]"} font-medium tracking-[0.14em] uppercase ${textColor}`}
      >
        Furniculture
      </span>
      <span className="mt-0.5 flex items-center gap-2">
        <span className={`h-px flex-1 ${tone === "light" ? "bg-bronze/60" : "bg-bronze/75"}`} />
        <span className={`font-sans text-[0.58rem] font-medium tracking-[0.38em] uppercase ${subColor}`}>
          India
        </span>
        <span className={`h-px flex-1 ${tone === "light" ? "bg-bronze/60" : "bg-bronze/75"}`} />
      </span>
    </span>
  );
}
