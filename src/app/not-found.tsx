import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[78vh] flex-col items-center justify-center bg-ivory px-6 pt-24 text-center">
      <p className="text-[11px] font-medium tracking-[0.32em] uppercase text-walnut">
        404 · Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl font-light text-charcoal sm:text-6xl">
        This page could not be located.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/65">
        Explore our six architectural collections or reach out directly if you were looking for a
        specific carved piece or policy page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="bg-charcoal px-7 py-3.5 text-[11px] tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
        >
          Go Home
        </Link>
        <Link
          href="/collections"
          className="border border-charcoal/25 px-7 py-3.5 text-[11px] tracking-[0.22em] uppercase text-charcoal transition hover:border-charcoal"
        >
          Browse Collections
        </Link>
      </div>
    </div>
  );
}
