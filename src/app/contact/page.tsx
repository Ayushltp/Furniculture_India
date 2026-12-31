import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Bhopal Workshop & Project Enquiries",
  description:
    "Contact Furniculture India at Govindpura Industrial Area, Bhopal. Call or WhatsApp +91 93524 12345 or email vikramj@furnicultureindia.com for custom wooden architectural enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pt-20">
      <section className="border-b border-charcoal/12 bg-stone/45 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-walnut">
            Get In Touch
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.8rem,5.8vw,5.2rem)] font-light leading-[0.98] text-charcoal">
            Speak With Our <span className="italic text-walnut">Bhopal Studio</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-charcoal/75">
            Reach us directly for bespoke wooden doors, temple carvings, 3D CNC wall art, EDHMR
            corner mouldings, and PAN-India project enquiries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Verified Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-6 border border-charcoal/12 bg-white/65 p-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
                    Manufacturing Facility
                  </p>
                  <p className="mt-1.5 font-serif text-2xl text-charcoal">{SITE.locationShort}</p>
                  <p className="mt-1 text-xs text-charcoal/60">
                    Madhya Pradesh, India (confirm exact plot/PIN &amp; visit hours prior to arrival)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-charcoal/10 pt-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-1 block font-serif text-2xl text-charcoal hover:text-walnut"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-walnut underline underline-offset-4"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-charcoal/10 pt-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-walnut" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 block break-all text-sm font-medium text-charcoal hover:text-walnut"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden border border-charcoal/12 bg-stone">
              <iframe
                src={SITE.mapsEmbedUrl}
                title="Govindpura Industrial Area Bhopal Map"
                loading="lazy"
                className="h-72 w-full border-0 grayscale-[25%]"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between bg-ivory px-4 py-3 text-xs">
                <span className="text-charcoal/65">{SITE.locationShort}</span>
                <a
                  href={SITE.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-walnut underline underline-offset-4"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-medium tracking-[0.28em] uppercase text-walnut">
              Send a General or Project Enquiry
            </p>
            <EnquiryForm mode="contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
