"use client";

import React, { useState } from "react";
import { Check, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";

interface EnquiryFormProps {
  mode: "contact" | "b2b";
}

const CATEGORIES = [
  "Wooden Doors (Single / Double / Twin)",
  "Mandir Doors & Temple Components",
  "3D CNC Wall Art Panels",
  "Mirror Frames",
  "Furniture Components (OEM)",
  "Architectural Corner Mouldings (EDHMR)",
  "Turnkey Project / Mixed Package",
];

const ROLES = [
  "Homeowner",
  "Architect",
  "Interior Designer",
  "Furniture Manufacturer (OEM)",
  "Builder / Developer",
  "Dealer / Retailer",
  "Hospitality / Commercial Buyer",
];

export function EnquiryForm({ mode }: EnquiryFormProps) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState(mode === "b2b" ? ROLES[1] : ROLES[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [quantity, setQuantity] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [message, setMessage] = useState("");
  const [referenceFileName, setReferenceFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    whatsappUrl: string;
    storageMode: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          name,
          email,
          phone,
          company: company || undefined,
          role,
          category,
          quantity: quantity || undefined,
          dimensions: dimensions || undefined,
          message,
          referenceFileName: referenceFileName || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || "Please check your enquiry details.", "error");
        return;
      }
      setConfirmation({
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl,
        storageMode: data.storageMode,
      });
      showToast(`Enquiry submitted (${data.referenceId})`);
    } catch {
      showToast("Unable to submit right now. Please reach us via WhatsApp.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="border border-bronze/40 bg-stone/60 p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-bronze">
          <Check className="h-5 w-5" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-light text-charcoal">
          Enquiry Received — {confirmation.referenceId}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          Your {mode === "b2b" ? "B2B partner" : "project"} enquiry has been validated and logged.
          For priority scheduling or to attach CAD drawings/PDFs, forward this reference straight to
          our Bhopal team on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory transition hover:bg-walnut"
          >
            <MessageCircle className="h-4 w-4" />
            Send Details on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setMessage("");
              setReferenceFileName("");
            }}
            className="border border-charcoal/25 px-6 py-3.5 text-[11px] tracking-[0.2em] uppercase text-charcoal hover:border-charcoal"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 border border-charcoal/12 bg-white/70 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            {mode === "b2b" ? "Company / Practice Name" : "Your Profile"}
          </label>
          {mode === "b2b" ? (
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Studio, firm, or dealership"
              className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
            />
          ) : (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {mode === "b2b" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
              Partner Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
            >
              {ROLES.slice(1).map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
              Estimated Quantity
            </label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g. 25 doors / 200 moulding sets"
              className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
            />
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Product Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Project Dimensions (Optional)
          </label>
          <input
            type="text"
            value={dimensions}
            onChange={(e) => setDimensions(e.target.value)}
            placeholder="e.g. 7 ft × 3 ft, 50 mm thick"
            className="mt-2 w-full border border-charcoal/20 bg-ivory px-3.5 py-3 text-sm focus:border-bronze focus:outline-none"
          />
        </div>
      </div>

      {mode === "b2b" && (
        <div>
          <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
            Attach Drawing / Reference File Name (Optional)
          </label>
          <input
            type="file"
            accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png,.webp"
            onChange={(e) => setReferenceFileName(e.target.files?.[0]?.name || "")}
            className="mt-2 block w-full border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-xs text-charcoal/75 file:mr-4 file:border-0 file:bg-charcoal file:px-4 file:py-1.5 file:text-[10px] file:uppercase file:tracking-[0.2em] file:text-ivory"
          />
          <p className="mt-1 text-[11px] text-charcoal/55">
            Selected filename is recorded with your enquiry; forward the original CAD/PDF directly
            in WhatsApp or email after submission.
          </p>
        </div>
      )}

      <div>
        <label className="block text-[10px] font-medium tracking-[0.22em] uppercase text-walnut">
          Project Brief &amp; City *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project, delivery city, preferred wood/EDHMR grade, and timeline..."
          className="mt-2 w-full border border-charcoal/20 bg-ivory p-3.5 text-sm leading-relaxed focus:border-bronze focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2.5 bg-charcoal px-6 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-ivory transition hover:bg-walnut disabled:opacity-55"
      >
        <Send className="h-3.5 w-3.5" />
        {submitting
          ? "Submitting Enquiry..."
          : mode === "b2b"
          ? "Submit Bulk / Partner Enquiry"
          : "Send Project Enquiry"}
      </button>
    </form>
  );
}
