import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions placeholder notice for Furniculture India pending publication of formal legal terms.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPolicyPage() {
  return (
    <div className="bg-ivory pt-20">
      <article className="mx-auto max-w-3xl px-6 py-20 sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
          Legal Notice
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light text-charcoal sm:text-5xl">
          Terms &amp; Conditions
        </h1>

        <div className="mt-8 border border-bronze/45 bg-stone/60 p-6 text-sm leading-relaxed text-dark-brown">
          <strong>Action Required for Store Owner:</strong> During our live audit of{" "}
          <code>furnicultureindia.com</code>, the upstream <code>/policies/terms-of-service</code>{" "}
          route returned <strong>404 Not Found</strong>. Please publish your lawyer-reviewed Terms
          of Service in Shopify Admin and sync the final text here before public launch.
        </div>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-charcoal/80">
          <p>
            Standard online orders placed through the checkout link are processed directly on{" "}
            <strong>{SITE.shopifyDomain}</strong> in Indian Rupees (INR). Custom-made dimensions,
            wood finishes, freight charges, and delivery timelines are confirmed separately by our
            Bhopal team before production begins.
          </p>
          <p>
            AI-assisted visuals generated in the Custom Design Studio are for concept exploration
            only and do not constitute final manufacturing specifications or CNC toolpaths.
          </p>
          <p>
            For verified transit-damage rules, please review our{" "}
            <Link href="/policies/shipping-returns" className="text-walnut underline">
              Shipping &amp; Return Policy
            </Link>
            . Questions may be directed to{" "}
            <a href={`mailto:${SITE.email}`} className="text-walnut underline">
              {SITE.email}
            </a>{" "}
            or {SITE.phoneDisplay}.
          </p>
        </div>
      </article>
    </div>
  );
}
