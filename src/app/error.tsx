"use client";

import React from "react";
import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory px-6 pt-24 text-center">
      <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
        Unexpected Error
      </p>
      <h1 className="mt-4 font-serif text-4xl font-light text-charcoal sm:text-5xl">
        Something interrupted this view.
      </h1>
      <p className="mt-3 max-w-md text-sm text-charcoal/70">
        Please retry loading the page or return to the Furniculture India homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-charcoal px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-charcoal/25 px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-charcoal transition hover:border-charcoal"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
