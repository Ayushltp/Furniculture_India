"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory"
    >
      {/* Background Architectural Photograph with Parallax */}
      <div ref={bgRef} className="absolute inset-0 -top-6 will-change-transform">
        <img
          src="/images/hero-architectural-door.jpg"
          alt="Monumental custom-carved Indian teak double entrance door in an ivory limewash foyer"
          className="h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/35" />
      </div>

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] uppercase text-beige"
        >
          <span className="h-px w-10 bg-bronze" />
          {SITE.announcement}
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3.1rem,8vw,7.4rem)] font-light leading-[0.94] tracking-[-0.015em] text-ivory">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              CRAFTING WOOD.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-beige"
            >
              CREATING LEGACY.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/82 sm:text-base"
        >
          Where traditional craftsmanship meets precision technology. Discover extraordinary
          wooden creations designed to transform spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton>
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 bg-ivory px-7 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-charcoal transition hover:bg-beige"
            >
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/custom-design"
              className="inline-flex items-center gap-2.5 border border-ivory/45 bg-charcoal/25 px-7 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-ivory backdrop-blur-xs transition hover:border-ivory hover:bg-ivory hover:text-charcoal"
            >
              <Sparkles className="h-3.5 w-3.5 text-bronze" />
              Create Your Design
            </Link>
          </MagneticButton>
        </motion.div>

        {/* Bottom Metadata + Scroll Cue */}
        <div className="mt-14 flex items-end justify-between border-t border-ivory/20 pt-5 text-[10px] tracking-[0.28em] uppercase text-ivory/65">
          <span>{SITE.locationShort} · Made in India</span>
          <a
            href="#manifesto"
            aria-label="Scroll to explore"
            className="inline-flex items-center gap-2 text-beige transition hover:text-ivory"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
