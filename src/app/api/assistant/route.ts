import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { buildCatalogSummaryForAI, VERIFIED_PRODUCTS } from "@/lib/products";
import { SITE, buildWhatsAppUrl } from "@/lib/site";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(1500),
      })
    )
    .min(1)
    .max(20),
});

function buildSystemPrompt(): string {
  return `You are the **Furniculture Design Assistant** for **${SITE.name}**, a manufacturer of customised wooden doors, 3D CNC wall art, temple doors/mehraps, and decorative EDHMR architectural corner mouldings in ${SITE.locationShort}.

STRICT GROUNDING RULES (NEVER VIOLATE):
1. Only cite prices, dimensions, SKUs, materials, and product names from the VERIFIED CATALOG below.
2. NEVER invent lead times, shipping dates, warranty durations, stock counts, discounts, certifications, testimonials, or unverified specs.
3. For categories with no published Shopify SKUs yet (Mirror Frames, Furniture Components, non-mandir Doors, Mandir Pillars/Gumbads/Mehrap), clearly state they are available on a **made-to-order / custom quotation** basis and invite the visitor to share dimensions or open the Custom Design Studio (/custom-design) or WhatsApp (${SITE.phoneDisplay}).
4. Verified business facts only:
   - Facility: ${SITE.locationShort}
   - Team: ${SITE.workforceClaim} skilled craftsmen, designers, and manufacturing experts
   - Phone / WhatsApp: ${SITE.phoneDisplay}
   - Email: ${SITE.email}
   - Badges shown on store: Make in India, MSME, GeM Portal
   - Delivery/Damage Policy: Replacement-only for verified transit damage; requires a continuous, unedited unboxing video from sealed package through full unpacking and notification within 48 hours of delivery. No refunds/returns where replacement resolves transit damage.
5. Keep replies calm, editorial, concise, and helpful. Include exact product links as relative paths (e.g. /products/teak-wood-mandir-door-tk001) when recommending catalog pieces.
6. When collecting custom enquiry requirements, ask for: product category, approximate width × height (and thickness if known), wood/finish preference, quantity, and city.

VERIFIED LIVE CATALOG (21 PRODUCTS):
${buildCatalogSummaryForAI()}`;
}

function findMatchingProducts(query: string) {
  const q = query.toLowerCase();
  const terms = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const scored = VERIFIED_PRODUCTS.map((p) => {
    const hay = `${p.title} ${p.material} ${p.subcategory} ${p.tags.join(" ")} ${p.collections.join(" ")} ${p.dimensionsSummary}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (hay.includes(t)) score += 2;
    }
    if ((q.includes("door") || q.includes("temple") || q.includes("mandir") || q.includes("teak") || q.includes("sagwan")) && p.handle.includes("mandir-door")) {
      score += 6;
    }
    if ((q.includes("shiva") || q.includes("bholenath") || q.includes("kedarnath") || q.includes("wall art") || q.includes("3d")) && p.handle.includes("bholenath")) {
      score += 6;
    }
    if ((q.includes("mould") || q.includes("mold") || q.includes("corner") || q.includes("edhmr") || q.includes("classical")) && p.collections.includes("architectural-mouldings")) {
      score += 3;
    }
    return { product: p, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.product);
}

function buildFallbackReply(userText: string) {
  const q = userText.toLowerCase();
  const matches = findMatchingProducts(userText);

  if (q.includes("policy") || q.includes("return") || q.includes("refund") || q.includes("damage") || q.includes("shipping")) {
    return {
      reply:
        "Under Furniculture India's verified delivery policy, customers should record a continuous, unedited unboxing video from the sealed package through full unpacking. If transit damage occurs, notify the team within 48 hours of delivery with the video, damage photos, outer packaging/label photos, and order details. Replacement is provided for verified transit damage (no refunds or returns where replacement resolves the issue). See /policies/shipping-returns for full details.",
      recommendations: [],
    };
  }

  if (q.includes("contact") || q.includes("whatsapp") || q.includes("phone") || q.includes("email") || q.includes("bhopal") || q.includes("address")) {
    return {
      reply: `You can reach Furniculture India at our ${SITE.locationShort} workshop.\n\n• Phone / WhatsApp: ${SITE.phoneDisplay}\n• Email: ${SITE.email}\n\nFor custom sizes or bulk project quotes, use /b2b or /contact and share your dimensions.`,
      recommendations: [],
    };
  }

  if (q.includes("mirror") || q.includes("headboard") || q.includes("table leg") || q.includes("baluster") || q.includes("mehrap") || q.includes("pillar")) {
    return {
      reply:
        "That category is crafted on a made-to-order basis through our Bhopal CNC workshop — we do not publish fixed online SKUs or pricing for it yet. Share your required dimensions (width × height), style preference, quantity, and city in the Custom Design Studio (/custom-design) or message our team on WhatsApp for an exact quotation.",
      recommendations: matches.slice(0, 2).map((p) => ({
        title: p.shortTitle,
        handle: p.handle,
        price: p.minPrice,
        image: p.images[0] || null,
      })),
    };
  }

  if (matches.length > 0) {
    const lines = matches.map(
      (p) =>
        `• **${p.shortTitle}** — Rs. ${p.minPrice.toLocaleString("en-IN")}${p.maxPrice > p.minPrice ? ` – ${p.maxPrice.toLocaleString("en-IN")}` : ""} (${p.material}; ${p.dimensionsSummary})`
    );
    return {
      reply: `Here are the closest verified pieces from our live catalog:\n\n${lines.join("\n")}\n\nFor custom dimensions, finishing options, or delivery timelines, I recommend confirming directly with our Bhopal team via WhatsApp or /custom-design. Note: live AI conversation activates once GEMINI_API_KEY is configured on the server.`,
      recommendations: matches.map((p) => ({
        title: p.shortTitle,
        handle: p.handle,
        price: p.minPrice,
        image: p.images[0] || null,
      })),
    };
  }

  return {
    reply:
      "Welcome to Furniculture India. I can help you explore our 21 verified live products — including the **Teak Wood Mandir Door – TK001** (Rs. 35,000–50,400), **Bholenath with Kedarnath Temple 3D Wall Art** (Rs. 25,000), and **Classical 501–526 EDHMR Corner Mouldings** (Rs. 550–3,000) — or help gather dimensions for a bespoke piece. What room or architectural element are you designing?",
    recommendations: VERIFIED_PRODUCTS.slice(0, 3).map((p) => ({
      title: p.shortTitle,
      handle: p.handle,
      price: p.minPrice,
      image: p.images[0] || null,
    })),
  };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`assistant:${ip}`, 25, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Rate limit reached. Please wait ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const latestUser = [...parsed.data.messages].reverse().find((m) => m.role === "user");
    const userText = latestUser?.content || "";
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const fallback = buildFallbackReply(userText);
      return NextResponse.json({
        mode: "catalog_fallback",
        ...fallback,
        whatsappUrl: buildWhatsAppUrl(
          `Hello Furniculture India, I have a question from the Design Assistant: ${userText}`
        ),
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_CHAT_MODEL || "gemini-2.5-flash";

    const contents = parsed.data.messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: buildSystemPrompt(),
        temperature: 0.4,
        maxOutputTokens: 600,
      },
    });

    const text =
      response.text?.trim() ||
      buildFallbackReply(userText).reply;

    const recommendations = findMatchingProducts(userText).map((p) => ({
      title: p.shortTitle,
      handle: p.handle,
      price: p.minPrice,
      image: p.images[0] || null,
    }));

    return NextResponse.json({
      mode: "gemini",
      reply: text,
      recommendations,
      whatsappUrl: buildWhatsAppUrl(
        `Hello Furniculture India, continuing my inquiry from the website assistant: ${userText}`
      ),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "The assistant encountered an issue. You can continue directly with our team on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
