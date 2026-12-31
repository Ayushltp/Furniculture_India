import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Return Policy",
  description:
    "Verified delivery inspection, continuous unboxing video requirement, and 48-hour transit-damage replacement policy for Furniculture India orders.",
  alternates: { canonical: "/policies/shipping-returns" },
};

export default function ShippingReturnsPolicyPage() {
  return (
    <div className="bg-ivory pt-20">
      <article className="mx-auto max-w-3xl px-6 py-20 sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
          Store Policy · Verified from furnicultureindia.com
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light text-charcoal sm:text-5xl">
          Shipping &amp; Return Policy
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-charcoal/80">
          <section className="border-t border-charcoal/12 pt-6">
            <h2 className="font-serif text-2xl text-charcoal">Inspection at Delivery</h2>
            <p className="mt-3">
              Customers are required to record a <strong>continuous, unedited unboxing video</strong>{" "}
              from the moment the sealed package is received until the product is completely unpacked
              and inspected. The video must clearly capture:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>The sealed package before opening.</li>
              <li>The shipping label and outer package condition.</li>
              <li>The entire unboxing process without any cuts or pauses.</li>
              <li>The condition of the product immediately after unpacking.</li>
            </ul>
            <p className="mt-3">
              This unboxing video serves as the primary proof in the event of any claim for transit
              damage, missing items, or incorrect products.
            </p>
          </section>

          <section className="border-t border-charcoal/12 pt-6">
            <h2 className="font-serif text-2xl text-charcoal">
              Damaged Product Replacement Policy
            </h2>
            <p className="mt-3">
              If your product arrives physically damaged due to transportation, please notify us{" "}
              <strong>within 48 hours of delivery</strong> with the following proof:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>The original continuous, unedited unboxing video.</li>
              <li>Clear photographs of the damaged product.</li>
              <li>Photographs of the outer packaging and shipping label.</li>
              <li>Your order number and contact details.</li>
            </ul>
            <p className="mt-3">
              After verification, Furniculture India will provide a replacement of the damaged
              product or damaged component, as applicable.
            </p>
          </section>

          <section className="border-t border-charcoal/12 pt-6">
            <h2 className="font-serif text-2xl text-charcoal">Important Conditions</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                Claims without a complete, continuous unboxing video will not be eligible for
                replacement, as the cause and time of damage cannot be independently verified.
              </li>
              <li>
                Replacement is subject to verification that the damage occurred during transit.
              </li>
              <li>
                Furniculture India offers replacement only for verified transit-damaged products.
                Refunds or returns will not be provided where a replacement can reasonably resolve
                the issue.
              </li>
            </ul>
          </section>

          <section className="border border-charcoal/12 bg-stone/50 p-6 text-xs">
            <p className="font-medium text-charcoal">Need to report a delivery issue?</p>
            <p className="mt-1.5">
              Call / WhatsApp{" "}
              <a href={SITE.phoneHref} className="text-walnut underline">
                {SITE.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${SITE.email}`} className="text-walnut underline">
                {SITE.email}
              </a>
              .{" "}
              <Link href="/contact" className="text-walnut underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
