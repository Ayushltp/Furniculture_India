"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  Download,
  ImagePlus,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";

const CATEGORIES = [
  "Main Wooden Door",
  "Double / Twin Door",
  "Mandir Door & Temple Elements",
  "3D CNC Wall Art Panel",
  "Mirror Frame",
  "Bed Headboard / Furniture Component",
  "Architectural Corner Moulding",
];

const STYLES = [
  "Modern",
  "Traditional Indian",
  "Contemporary",
  "Minimal",
  "Royal",
  "Spiritual",
  "Geometric",
  "Ornamental",
];

const FINISHES = [
  { id: "Indian Teak (Sagwan) — PU Polish", swatch: "#9A673B" },
  { id: "Natural Dark Walnut", swatch: "#5C3D2B" },
  { id: "Warm Honey Oak", swatch: "#C29B6C" },
  { id: "Muted Beige / Limed Wood", swatch: "#D9C8B1" },
  { id: "Ebonised Charcoal", swatch: "#2B2926" },
  { id: "Unfinished EDHMR / HDHMR (Ready for Paint)", swatch: "#5A8A76" },
];

export function CustomDesignStudio() {
  const { showToast } = useToast();
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [dimensions, setDimensions] = useState("");
  const [style, setStyle] = useState("Traditional Indian");
  const [finish, setFinish] = useState(FINISHES[0].id);
  const [instructions, setInstructions] = useState("");
  const [consent, setConsent] = useState(false);

  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [referenceName, setReferenceName] = useState<string>("");

  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{
    status: "generated" | "not_configured" | "brief_only";
    concepts?: string[];
    commentary?: string;
    message?: string;
    brief: string;
    disclaimer: string;
    whatsappUrl: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Quote submission fields
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [submittingQuote, setSubmittingQuote] = useState(false);
  const [quoteRef, setQuoteRef] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      showToast("Please upload a JPG, PNG, or WebP photograph.", "error");
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      showToast("Please keep reference images under 6 MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setReferenceImage(reader.result);
        setReferenceName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!consent) {
      setError("Please confirm consent for uploading and processing your reference image/brief.");
      return;
    }
    if (instructions.trim().length < 4) {
      setError("Please add a brief note describing your desired carving, motif, or architectural changes.");
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch("/api/studio/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          dimensions,
          style,
          finish,
          instructions: instructions.trim(),
          consent: true,
          referenceImageDataUrl: referenceImage || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to process concept request.");
        return;
      }
      setResult(data);
      if (data.status === "generated") {
        showToast("Design concept generated");
      } else {
        showToast("Design brief prepared for quotation", "info");
      }
    } catch {
      setError("Network error while reaching the design studio endpoint.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadConcept = (dataUrl: string, idx: number) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `furniculture-concept-${idx + 1}.png`;
    a.click();
  };

  const handleDownloadBrief = () => {
    if (!result) return;
    const blob = new Blob(
      [
        `FURNICULTURE INDIA — CUSTOM DESIGN BRIEF\n`,
        `========================================\n`,
        `${result.brief}\n`,
        referenceName ? `Reference Photo: ${referenceName}\n` : "",
        `\nNote: ${result.disclaimer}\n`,
      ],
      { type: "text/plain;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "furniculture-design-brief.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteEmail.trim()) return;
    setSubmittingQuote(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "custom-design",
          name: quoteName,
          email: quoteEmail,
          phone: quotePhone,
          category,
          dimensions,
          style,
          finish,
          message: instructions,
          referenceFileName: referenceName || undefined,
          consent,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        showToast(data.error || "Unable to submit quotation request.", "error");
        return;
      }
      setQuoteRef(data.referenceId || "RECEIVED");
      showToast(`Quotation request logged (${data.referenceId})`);
    } catch {
      showToast("Unable to submit quote right now. Please use WhatsApp.", "error");
    } finally {
      setSubmittingQuote(false);
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Studio Configuration Form */}
      <form onSubmit={handleGenerate} className="space-y-8 lg:col-span-6">
        {/* Step 1: Upload Reference */}
        <div className="border border-charcoal/12 bg-white/60 p-6">
          <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-walnut">
            01 · Reference Photograph (Optional)
          </p>
          <p className="mt-1.5 text-xs text-charcoal/65">
            Upload a photo of your existing doorway, wall elevation, mandir alcove, or interior (JPG, PNG, WebP · max 6 MB).
          </p>

          {referenceImage ? (
            <div className="mt-4 flex items-center gap-4 border border-charcoal/12 bg-stone/50 p-3">
              <img
                src={referenceImage}
                alt="Uploaded reference preview"
                className="h-24 w-24 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-charcoal">{referenceName}</p>
                <p className="mt-0.5 text-[11px] text-charcoal/55">Attached for studio brief</p>
              </div>
              <button
                type="button"
                aria-label="Remove uploaded reference"
                onClick={() => {
                  setReferenceImage(null);
                  setReferenceName("");
                }}
                className="p-2 text-charcoal/50 transition hover:text-walnut"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="mt-4 flex cursor-pointer flex-col items-center justify-center border border-dashed border-charcoal/25 bg-stone/30 px-6 py-8 text-center transition hover:border-bronze hover:bg-stone/55">
              <ImagePlus className="h-6 w-6 text-walnut" />
              <span className="mt-2.5 text-xs font-medium text-charcoal">
                Click to upload door, wall, or interior image
              </span>
              <span className="mt-1 text-[11px] text-charcoal/55">
                Processed only after you grant consent below
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
          )}
        </div>

        {/* Step 2: Category & Dimensions */}
        <div className="grid gap-5 border border-charcoal/12 bg-white/60 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
              02 · Product Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2.5 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm text-charcoal focus:border-bronze focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
              03 · Required Dimensions
            </label>
            <input
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder="e.g. 7 ft × 3.5 ft × 45 mm"
              className="mt-2.5 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-bronze focus:outline-none"
            />
          </div>
        </div>

        {/* Step 3: Design Style */}
        <div className="border border-charcoal/12 bg-white/60 p-6">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
            04 · Preferred Design Style
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`border px-3.5 py-2 text-xs transition ${
                  style === s
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/18 bg-ivory text-charcoal hover:border-walnut"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Step 4: Finish */}
        <div className="border border-charcoal/12 bg-white/60 p-6">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
            05 · Wood / Surface Finish
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFinish(f.id)}
                className={`flex items-center gap-3 border px-3 py-2.5 text-left text-xs transition ${
                  finish === f.id
                    ? "border-walnut bg-stone"
                    : "border-charcoal/14 bg-ivory hover:border-charcoal/35"
                }`}
              >
                <span
                  className="h-5 w-5 shrink-0 border border-charcoal/20"
                  style={{ backgroundColor: f.swatch }}
                />
                <span className="leading-snug text-charcoal">{f.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 5: Instructions & Consent */}
        <div className="border border-charcoal/12 bg-white/60 p-6">
          <label className="block text-[10px] font-medium tracking-[0.24em] uppercase text-walnut">
            06 · Customization Instructions
          </label>
          <textarea
            rows={4}
            required
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Describe carved motifs (e.g. lotus medallion, Om & Swastik, fluted pilasters, arched top), door thickness, or interior lighting mood..."
            className="mt-2.5 w-full border border-charcoal/20 bg-ivory p-3.5 text-sm leading-relaxed text-charcoal placeholder:text-charcoal/40 focus:border-bronze focus:outline-none"
          />

          <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-charcoal/75">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-walnut"
            />
            <span>
              I consent to Furniculture India processing my uploaded reference image and design brief
              through the Gemini API (when enabled on the server) and understand that AI concepts are
              visual exploration only — not production-ready CNC files.
            </span>
          </label>

          {error && (
            <div className="mt-4 flex items-start gap-2.5 border border-walnut/40 bg-stone p-3 text-xs text-dark-brown">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-walnut" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={generating}
            className="mt-6 flex w-full items-center justify-center gap-2.5 bg-charcoal px-6 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-ivory transition hover:bg-walnut disabled:opacity-55"
          >
            <Sparkles className="h-4 w-4 text-bronze" />
            {generating ? "Synthesizing Design Concept..." : "Generate AI Design Concept"}
          </button>
        </div>
      </form>

      {/* Output & Quotation Column */}
      <div className="lg:col-span-6">
        <div className="lg:sticky lg:top-28 space-y-6">
          <div className="min-h-[420px] border border-charcoal/12 bg-stone/55 p-6 sm:p-8">
            <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-walnut">
              Concept Canvas
            </p>

            {!result && !generating && (
              <div className="mt-6 flex flex-col items-center justify-center text-center">
                <img
                  src="/images/material-atelier.jpg"
                  alt="Architectural drafting studio"
                  className="aspect-[16/10] w-full object-cover shadow-md"
                />
                <p className="mt-6 font-serif text-2xl font-light text-charcoal">
                  Ready for your architectural brief
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-charcoal/65">
                  Configure your category, dimensions, style, finish, and carving notes on the left.
                  Once generated, you can download your concept and submit it straight to our Bhopal
                  engineering team for a professional quotation.
                </p>
              </div>
            )}

            {generating && (
              <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-charcoal/15 border-t-walnut" />
                <p className="mt-5 font-serif text-2xl text-charcoal">
                  Drafting visual concept…
                </p>
                <p className="mt-1.5 text-xs text-charcoal/60">
                  Sending brief securely to the server-side Gemini Studio endpoint.
                </p>
              </div>
            )}

            {result && (
              <div className="mt-5 space-y-5">
                {result.status === "generated" && result.concepts && result.concepts.length > 0 ? (
                  <div className="space-y-4">
                    {result.concepts.map((imgDataUrl, idx) => (
                      <div key={idx} className="overflow-hidden border border-charcoal/12 bg-ivory">
                        <img
                          src={imgDataUrl}
                          alt={`AI architectural concept ${idx + 1}`}
                          className="w-full object-contain"
                        />
                        <div className="flex items-center justify-between border-t border-charcoal/10 px-4 py-2.5 text-xs">
                          <span className="text-charcoal/65">Concept Variation {idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => handleDownloadConcept(imgDataUrl, idx)}
                            className="inline-flex items-center gap-1.5 text-walnut hover:text-charcoal"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-bronze/40 bg-ivory p-5">
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-walnut">
                      {result.status === "not_configured"
                        ? "Server Key Required for Live Rendering"
                        : "Brief Ready"}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/78">
                      {result.message}
                    </p>
                  </div>
                )}

                <div className="border border-charcoal/12 bg-ivory p-4 text-xs">
                  <p className="font-medium tracking-[0.18em] uppercase text-charcoal/55">
                    Prepared Brief
                  </p>
                  <p className="mt-2 leading-relaxed text-charcoal">{result.brief}</p>
                  <button
                    type="button"
                    onClick={handleDownloadBrief}
                    className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-walnut underline underline-offset-4"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Brief (.txt)
                  </button>
                </div>

                <p className="border-l-2 border-bronze pl-3 text-[11px] leading-relaxed text-charcoal/65">
                  {result.disclaimer}
                </p>

                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-charcoal/25 bg-ivory px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-charcoal transition hover:bg-charcoal hover:text-ivory"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Brief via WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* Direct Quotation Submission Form */}
          <div className="border border-charcoal/12 bg-white/75 p-6 sm:p-8">
            <p className="text-[10px] font-medium tracking-[0.28em] uppercase text-walnut">
              Submit for Professional Quotation
            </p>
            <h3 className="mt-2 font-serif text-2xl font-light text-charcoal">
              Request Bhopal Engineering Review
            </h3>

            {quoteRef ? (
              <div className="mt-5 flex items-start gap-3 border border-bronze/40 bg-stone/60 p-4 text-sm text-charcoal">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" />
                <div>
                  <p className="font-medium">Quotation request recorded — Ref {quoteRef}</p>
                  <p className="mt-1 text-xs text-charcoal/70">
                    For the fastest response, also share your reference photo on WhatsApp mentioning{" "}
                    <span className="font-medium">{quoteRef}</span>.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitQuote} className="mt-5 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={quoteName}
                  onChange={(e) => setQuoteName(e.target.value)}
                  placeholder="Your name"
                  className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm focus:border-bronze focus:outline-none"
                />
                <input
                  type="tel"
                  value={quotePhone}
                  onChange={(e) => setQuotePhone(e.target.value)}
                  placeholder="Phone / WhatsApp"
                  className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm focus:border-bronze focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={quoteEmail}
                  onChange={(e) => setQuoteEmail(e.target.value)}
                  placeholder="Email address"
                  className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm focus:border-bronze focus:outline-none sm:col-span-2"
                />
                <button
                  type="submit"
                  disabled={submittingQuote}
                  className="inline-flex items-center justify-center gap-2 bg-walnut px-5 py-3 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-charcoal disabled:opacity-55 sm:col-span-2"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submittingQuote ? "Submitting..." : "Submit Design for Quote"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
