"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COLLECTIONS } from "@/lib/collections";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { useToast } from "@/components/providers/ToastProvider";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email: email.trim() }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        showToast(data.error || "Please enter a valid email address.", "error");
        return;
      }
      setSubscribed(true);
      setEmail("");
      showToast("Subscribed to Furniculture India updates");
    } catch {
      showToast("Could not subscribe right now. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-20 sm:px-8 sm:pb-24 lg:px-12 lg:pt-24">
        <div className="grid gap-14 border-b border-ivory/12 pb-16 lg:grid-cols-12">
          {/* Brand Column */}
          <Reveal className="lg:col-span-4">
            <BrandLogo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
              Blending traditional Indian wood artistry with precision CNC manufacturing in{" "}
              {SITE.locationShort}. Crafted for residences, sanctuaries, architects, and commercial spaces across India.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <span>{SITE.locationFull}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-bronze" />
                <a href={SITE.phoneHref} className="transition hover:text-beige">
                  {SITE.phoneDisplay}
                </a>
                <span className="text-ivory/30">·</span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-[0.16em] uppercase text-bronze transition hover:text-ivory"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-bronze" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition hover:text-beige break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Collections */}
          <Reveal delay={0.08} className="sm:col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.26em] uppercase text-bronze">
              Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link href={`/collections/${col.slug}`} className="transition hover:text-ivory">
                    {col.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/collections/all" className="text-beige transition hover:text-ivory">
                  View All (21)
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Studio & Company */}
          <Reveal delay={0.14} className="sm:col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.26em] uppercase text-bronze">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>
                <Link href="/custom-design" className="transition hover:text-ivory">
                  Custom Design Studio
                </Link>
              </li>
              <li>
                <Link href="/manufacturing" className="transition hover:text-ivory">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-ivory">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/b2b" className="transition hover:text-ivory">
                  B2B &amp; Bulk Deals
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-ivory">
                  Contact Us
                </Link>
              </li>
            </ul>
          </Reveal>

          {/* Newsletter */}
          <Reveal delay={0.2} className="lg:col-span-4">
            <h3 className="text-[11px] font-medium tracking-[0.26em] uppercase text-bronze">
              Journal &amp; Releases
            </h3>
            <p className="mt-5 font-serif text-2xl font-light text-ivory">
              Receive new carved editions &amp; architectural releases.
            </p>
            <form onSubmit={handleSubscribe} className="mt-5">
              <div className="flex border-b border-ivory/30 pb-2 focus-within:border-bronze">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex shrink-0 items-center gap-1.5 pl-4 text-[11px] font-medium tracking-[0.22em] uppercase text-bronze transition hover:text-ivory disabled:opacity-50"
                >
                  {submitting ? "Saving" : "Join"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2.5 text-xs text-beige">
                  Thank you — your email has been recorded.
                </p>
              )}
            </form>
            <p className="mt-6 text-[11px] leading-relaxed text-ivory/45">
              Social media profiles are awaiting verification in the Shopify store audit. Reach us directly on WhatsApp or email.
            </p>
          </Reveal>
        </div>

        {/* Monumental Footer Wordmark */}
        <Reveal delay={0.1} className="py-10">
          <p
            aria-hidden="true"
            className="select-none text-center font-serif text-[clamp(2.8rem,10.5vw,9.2rem)] font-light leading-[0.88] tracking-[0.12em] uppercase text-ivory/[0.06]"
          >
            Furniculture
          </p>
        </Reveal>

        {/* Bottom Legal Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Commerce powered by Shopify.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/policies/shipping-returns" className="transition hover:text-ivory">
              Shipping &amp; Returns
            </Link>
            <Link href="/policies/privacy" className="transition hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/policies/terms" className="transition hover:text-ivory">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
