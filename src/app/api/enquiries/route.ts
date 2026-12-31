import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import { buildWhatsAppUrl } from "@/lib/site";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeText } from "@/lib/format";
import { saveEnquiryToSupabase, type EnquiryRecord } from "@/lib/supabase";

const enquirySchema = z.object({
  type: z.enum(["contact", "b2b", "custom-design", "newsletter"]),
  name: z.string().max(120).optional(),
  email: z.string().email("Please enter a valid email address.").max(180),
  phone: z.string().max(30).optional(),
  company: z.string().max(140).optional(),
  role: z.string().max(80).optional(),
  category: z.string().max(120).optional(),
  quantity: z.string().max(80).optional(),
  dimensions: z.string().max(160).optional(),
  style: z.string().max(80).optional(),
  finish: z.string().max(80).optional(),
  message: z.string().max(2400).optional(),
  referenceFileName: z.string().max(180).optional(),
  consent: z.boolean().optional(),
});

async function appendLocalEnquiry(record: EnquiryRecord): Promise<boolean> {
  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, "enquiries.json");
    await fs.mkdir(dir, { recursive: true });
    let list: EnquiryRecord[] = [];
    try {
      const existing = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) list = parsed as EnquiryRecord[];
    } catch {
      list = [];
    }
    list.unshift(record);
    await fs.writeFile(file, JSON.stringify(list.slice(0, 500), null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`enquiry:${ip}`, 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your enquiry details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const referenceId = `FCI-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const record: EnquiryRecord = {
      id: referenceId,
      type: d.type,
      createdAt: new Date().toISOString(),
      name: d.name ? sanitizeText(d.name) : undefined,
      email: d.email.trim().toLowerCase(),
      phone: d.phone ? sanitizeText(d.phone) : undefined,
      company: d.company ? sanitizeText(d.company) : undefined,
      role: d.role ? sanitizeText(d.role) : undefined,
      category: d.category ? sanitizeText(d.category) : undefined,
      quantity: d.quantity ? sanitizeText(d.quantity) : undefined,
      dimensions: d.dimensions ? sanitizeText(d.dimensions) : undefined,
      style: d.style ? sanitizeText(d.style) : undefined,
      finish: d.finish ? sanitizeText(d.finish) : undefined,
      message: d.message ? sanitizeText(d.message) : undefined,
      referenceFileName: d.referenceFileName ? sanitizeText(d.referenceFileName) : undefined,
      consent: d.consent,
    };

    const savedSupabase = await saveEnquiryToSupabase(record);
    const savedLocal = savedSupabase ? false : await appendLocalEnquiry(record);

    const waLines = [
      `Hello Furniculture India (${referenceId})`,
      `Type: ${d.type.toUpperCase()}`,
      record.name ? `Name: ${record.name}` : "",
      record.company ? `Company: ${record.company}` : "",
      record.category ? `Category: ${record.category}` : "",
      record.dimensions ? `Dimensions: ${record.dimensions}` : "",
      record.quantity ? `Quantity: ${record.quantity}` : "",
      record.style ? `Style: ${record.style}` : "",
      record.finish ? `Finish: ${record.finish}` : "",
      record.phone ? `Phone: ${record.phone}` : "",
      `Email: ${record.email}`,
      record.message ? `Notes: ${record.message}` : "",
    ].filter(Boolean);

    return NextResponse.json({
      ok: true,
      referenceId,
      storageMode: savedSupabase ? "supabase" : savedLocal ? "local_dev" : "whatsapp_only",
      whatsappUrl: buildWhatsAppUrl(waLines.join("\n")),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request. Please contact us via WhatsApp or email." },
      { status: 500 }
    );
  }
}
