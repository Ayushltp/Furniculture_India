"use client";

import React, { useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";
import { DesignAssistant } from "@/components/assistant/DesignAssistant";
import { useCart } from "@/components/providers/CartProvider";

export function FloatingActions() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const { isOpen: cartOpen } = useCart();

  if (cartOpen) return null;

  return (
    <>
      <div className="fixed bottom-5 right-4 z-[110] flex items-center gap-2.5 sm:right-6">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 bg-charcoal text-ivory shadow-xl transition hover:-translate-y-0.5 hover:bg-walnut"
        >
          <MessageCircle className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={() => setAssistantOpen((prev) => !prev)}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-bronze/40 bg-charcoal px-4 text-[11px] font-medium tracking-[0.2em] uppercase text-ivory shadow-xl transition hover:-translate-y-0.5 hover:bg-walnut sm:px-5"
        >
          <Sparkles className="h-3.5 w-3.5 text-bronze" />
          <span className="hidden sm:inline">Design Assistant</span>
          <span className="sm:hidden">AI</span>
        </button>
      </div>

      <DesignAssistant open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </>
  );
}
