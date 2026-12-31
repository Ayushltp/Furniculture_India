"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    if (window.sessionStorage.getItem("fci-intro-shown") === "1") return;

    setVisible(true);
    window.sessionStorage.setItem("fci-intro-shown", "1");
    const t = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-charcoal text-ivory"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo tone="light" />
            <div className="mt-6 h-px w-40 overflow-hidden bg-ivory/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-bronze"
              />
            </div>
            <p className="mt-4 font-sans text-[10px] tracking-[0.34em] uppercase text-beige/70">
              Govindpura · Bhopal
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
