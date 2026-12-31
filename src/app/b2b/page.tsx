import type { Metadata } from "next";
import { Building2, Layers, MessageCircle, Ruler, Truck } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bulk Deals & B2B Manufacturing Partner Portal",
  description:
    "Partner with Furniculture India for custom CNC woodwork, bulk doors, architectural mouldings, OEM manufacturing, and project supply for architects, designers, builders, and dealers.",
  alternates: { canonical: "/b2b" },
};

const PARTNERS = [
  "Architects",
  "Interior Designers",
  "Furniture Manufacturers",
  "Builders & Developers",
  "Dealers & Retailers",
  "Hospitality & Bulk Buyers",
];

const CAPABILITIES = [
  {
    icon: Ruler,
    title: "Custom Dimensions & Profiles",
    body: "Made-to-order door openings, corner moulding scales, temple mehraps, and architectural wall panel geometry.",
  },
  {
    icon: Layers,
    title: "OEM & Batch Production",
    body: "Repeatable CNC routing from our Govindpura Industrial Area, Bhopal workshop for dealers, retailers, and commercial rollouts.",
  },
  {
    icon: Building2,
    title: "GeM & Commercial Supply",
    body: "Supporting residential complexes, temples, hotels, restaurants, offices, and institutional spaces.",
  },
  {
    icon: Truck,
    title: "PAN India Dispatch",
    body: "Safe packaging and transport coordination across India (confirm exact freight quotes during order confirmation).",
  },
];

export default function B2BPage() {
  return (
    <div className="bg-ivory pt-20">
      <section className="border-b border-charcoal/12 bg-charcoal py-20 text-ivory sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-bronze">
              Manufacturing Partner Portal
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.8vw,5.2rem)] font-light leading-[0.98]">
              Bulk Deals &amp; <span className="italic text-beige">B2B Partnerships</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory/78">
              Direct-from-manufacturer CNC woodcraft from Bhopal for professionals specifying doors,
              3D wall reliefs, sacred temple architecture, and EDHMR decorative mouldings at scale.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {PARTNERS.map((p) => (
                <span
                  key={p}
                  className="border border-ivory/20 px-3.5 py-1.5 text-[11px] tracking-[0.12em] text-beige"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-ivory/15 bg-dark-brown p-3">
              <img
                src={SITE.authenticB2bImage}
                alt="Furniculture India B2B woodwork showcase"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
                Why Professionals Partner With Us
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-charcoal">
                Precision supply built for your project schedule.
              </h2>
            </div>

            <div className="space-y-5">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="flex gap-4 border-b border-charcoal/10 pb-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/50 text-walnut">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-charcoal">{cap.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal/70">{cap.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border border-charcoal/12 bg-stone/60 p-6">
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
                Direct B2B Desk
              </p>
              <p className="mt-2 font-serif text-2xl text-charcoal">{SITE.phoneDisplay}</p>
              <p className="mt-1 text-xs text-charcoal/70">{SITE.email}</p>
              <a
                href={buildWhatsAppUrl(
                  "Hello Furniculture India B2B Desk, I would like to discuss a bulk / trade requirement."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-[10px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
              Submit Bulk / Trade Enquiry
            </p>
            <EnquiryForm mode="b2b" />
          </div>
        </div>
      </section>
    </div>
  );
}
