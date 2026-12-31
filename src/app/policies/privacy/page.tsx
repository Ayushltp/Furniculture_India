import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy summary for Furniculture India (powered by Shopify).",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory pt-20">
      <article className="mx-auto max-w-3xl px-6 py-20 sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
          Store Policy · Last updated December 15, 2026
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light text-charcoal sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-charcoal/80">
          <p>
            Furniculture India operates its online store on Shopify to process orders, provide
            customer support, and deliver customised wooden decoratives and architectural products.
          </p>
          <p>
            Information collected during checkout or enquiries may include contact details (name,
            shipping and billing address, phone number, email address), transaction details handled
            by Shopify&apos;s payment infrastructure, and project briefs submitted through our
            enquiry or Custom Design Studio forms.
          </p>
          <p>
            Uploaded photographs in the Custom Design Studio are only transmitted when you
            explicitly check consent. Personal details are used solely to respond to enquiries,
            prepare quotations, fulfill orders, prevent fraud, and satisfy legal obligations.
          </p>
          <p>
            For privacy questions or requests to access, correct, or delete personal information,
            please contact{" "}
            <a href={`mailto:${SITE.email}`} className="font-medium text-walnut underline">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </article>
    </div>
  );
}
