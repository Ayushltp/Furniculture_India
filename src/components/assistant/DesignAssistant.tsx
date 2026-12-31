"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";
import { formatINR, shopifyImageUrl } from "@/lib/format";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface Recommendation {
  title: string;
  handle: string;
  price: number;
  image: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommendations?: Recommendation[];
  whatsappUrl?: string;
}

const SUGGESTED_PROMPTS = [
  "Show me teak wood mandir doors and prices",
  "Which 3D wall art pieces are in stock?",
  "Compare EDHMR corner mouldings",
  "What is your transit damage policy?",
];

interface DesignAssistantProps {
  open: boolean;
  onClose: () => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-charcoal">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

export function DesignAssistant({ open, onClose }: DesignAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Namaste — I am the Furniculture Design Assistant. Ask me about our verified wooden doors, 3D wall art, EDHMR corner mouldings, materials, policies, or share dimensions for a custom enquiry.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"gemini" | "catalog_fallback" | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (open) {
      stop();
    } else {
      start();
    }
  }, [open, stop, start]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as {
        mode?: "gemini" | "catalog_fallback";
        reply?: string;
        recommendations?: Recommendation[];
        whatsappUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data.error ||
              "I could not answer right now. Please connect with our team directly on WhatsApp.",
            whatsappUrl: buildWhatsAppUrl(content),
          },
        ]);
      } else {
        if (data.mode) setMode(data.mode);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply!,
            recommendations: data.recommendations,
            whatsappUrl: data.whatsappUrl,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. You can speak directly with our team on WhatsApp.",
          whatsappUrl: buildWhatsAppUrl(content),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 right-4 z-[125] flex h-[min(76vh,580px)] w-[min(94vw,400px)] flex-col overflow-hidden border border-charcoal/20 bg-ivory text-charcoal shadow-2xl sm:right-6"
          role="dialog"
          aria-label="Furniculture Design Assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ivory/15 bg-charcoal px-5 py-4 text-ivory">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-bronze" />
                <p className="font-sans text-[10px] font-medium tracking-[0.24em] uppercase text-bronze">
                  Design Assistant
                </p>
              </div>
              <p className="mt-0.5 font-serif text-lg leading-tight">
                Furniculture India
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Design Assistant"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:bg-ivory hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {mode === "catalog_fallback" && (
            <div className="border-b border-bronze/25 bg-stone/80 px-4 py-2 text-[11px] text-dark-brown">
              Grounded catalog mode active. Add <code className="font-mono">GEMINI_API_KEY</code> on the server to unlock full Gemini conversation.
            </div>
          )}

          {/* Message history */}
          <div data-lenis-prevent className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] px-4 py-3 text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-charcoal text-ivory"
                      : "border border-charcoal/10 bg-stone/65 text-charcoal"
                  }`}
                >
                  {msg.role === "assistant" ? renderFormattedText(msg.content) : msg.content}
                </div>

                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2.5 flex w-full max-w-[92%] flex-col gap-2">
                    {msg.recommendations.map((rec) => (
                      <Link
                        key={rec.handle}
                        href={`/products/${rec.handle}`}
                        onClick={onClose}
                        className="flex items-center gap-3 border border-charcoal/12 bg-white/80 p-2 transition hover:border-bronze"
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden bg-stone">
                          {rec.image ? (
                            <img
                              src={shopifyImageUrl(rec.image, 160)}
                              alt={rec.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[9px] uppercase text-charcoal/40">
                              EDHMR
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm text-charcoal">{rec.title}</p>
                          <p className="text-[11px] font-medium text-walnut">
                            From {formatINR(rec.price)}
                          </p>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-charcoal/45" />
                      </Link>
                    ))}
                  </div>
                )}

                {msg.whatsappUrl && msg.role === "assistant" && (
                  <a
                    href={msg.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-walnut underline underline-offset-4 hover:text-charcoal"
                  >
                    <MessageCircle className="h-3 w-3" />
                    Continue with our Bhopal team on WhatsApp
                  </a>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-1.5 px-2 text-xs text-charcoal/55">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-bronze" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-bronze [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-bronze [animation-delay:300ms]" />
                <span className="ml-1">Consulting catalog…</span>
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="border border-charcoal/15 bg-white/60 px-3 py-1.5 text-left text-[11px] text-charcoal/80 transition hover:border-bronze hover:text-charcoal"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-charcoal/12 bg-white/70 px-4 py-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about doors, sizes, EDHMR..."
              className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-charcoal text-ivory transition hover:bg-walnut disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
