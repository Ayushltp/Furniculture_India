import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { buildWhatsAppUrl } from "@/lib/site";

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BASE64_LENGTH = 8 * 1024 * 1024; // ~6MB raw

const generateSchema = z.object({
  category: z.string().min(2).max(100),
  dimensions: z.string().max(120).optional(),
  style: z.string().min(2).max(80),
  finish: z.string().min(2).max(80),
  instructions: z.string().min(4).max(1200),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent before submitting a reference image." }),
  }),
  referenceImageDataUrl: z.string().max(MAX_BASE64_LENGTH).optional(),
});

function parseDataUrl(dataUrl: string): { mimeType: string; data: string } | null {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) return null;
  if (!ALLOWED_MIME.has(match[1])) return null;
  return { mimeType: match[1], data: match[2] };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`studio:${ip}`, 5, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Concept generation limit reached (5 per 10 min). Please retry in ${limit.retryAfterSeconds}s or request a human quotation.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = generateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required design fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const designBrief = `Category: ${d.category} | Dimensions: ${d.dimensions || "To be confirmed"} | Style: ${d.style} | Finish: ${d.finish} | Notes: ${d.instructions}`;
    const apiKey = process.env.GEMINI_API_KEY;

    const imageInput = d.referenceImageDataUrl ? parseDataUrl(d.referenceImageDataUrl) : null;
    if (d.referenceImageDataUrl && !imageInput) {
      return NextResponse.json(
        { error: "Only JPG, PNG, or WebP reference images under 6 MB are supported." },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json({
        status: "not_configured",
        message:
          "Live AI visual concept rendering requires GEMINI_API_KEY on the server. Your architectural brief has been validated and prepared below so you can download it or submit it directly to our Bhopal design team for a custom quotation.",
        brief: designBrief,
        disclaimer:
          "AI-generated concepts are visual inspiration only and are not production-ready CNC manufacturing drawings or CAD toolpaths.",
        whatsappUrl: buildWhatsAppUrl(
          `Hello Furniculture India Custom Design Studio,\n${designBrief}`
        ),
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image-preview";
    const promptText = `You are a senior architectural woodcraft visualizer for Furniculture India (luxury Indian bespoke doors, 3D carved wall panels, home mandir architecture, mirror frames, mouldings).
Create a photorealistic architectural interior concept visualization matching this client brief:
- Product category: ${d.category}
- Approximate proportions / dimensions: ${d.dimensions || "harmonious standard architectural scale"}
- Aesthetic style: ${d.style}
- Wood / finish palette: ${d.finish}
- Client customization notes: ${d.instructions}
Render inside a serene warm ivory limewash plaster interior (#F5F1E9) with soft directional natural daylight highlighting crisp carved relief depth and natural wood grain. No text, no watermarks, no dimensions overlays, no logos.${
      imageInput ? " Use the attached photograph as spatial and architectural reference while applying the requested carving style and wood finish." : ""
    }`;

    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
      { text: promptText },
    ];
    if (imageInput) {
      parts.push({ inlineData: { mimeType: imageInput.mimeType, data: imageInput.data } });
    }

    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts }],
      config: {
        responseModalities: ["IMAGE", "TEXT"],
      },
    });

    const candidateParts = response.candidates?.[0]?.content?.parts ?? [];
    const concepts: string[] = [];
    let commentary = "";

    for (const part of candidateParts) {
      if (part.inlineData?.data && part.inlineData?.mimeType) {
        concepts.push(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
      } else if (part.text) {
        commentary += `${part.text}\n`;
      }
    }

    if (concepts.length === 0) {
      return NextResponse.json(
        {
          status: "brief_only",
          message:
            commentary.trim() ||
            "The model returned guidance without an image. Adjust your prompt or submit your brief directly for human CAD review.",
          brief: designBrief,
          disclaimer:
            "AI-generated concepts are visual inspiration only and are not production-ready CNC manufacturing drawings.",
          whatsappUrl: buildWhatsAppUrl(
            `Hello Furniculture India Custom Design Studio,\n${designBrief}`
          ),
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      status: "generated",
      concepts,
      commentary: commentary.trim(),
      brief: designBrief,
      disclaimer:
        "Concept preview only — not a production-ready CNC file. Approved shop drawings, joinery tolerances, and material grades are finalized by our Bhopal engineering team.",
      whatsappUrl: buildWhatsAppUrl(
        `Hello Furniculture India Custom Design Studio,\nI generated a visual concept and would like a quotation:\n${designBrief}`
      ),
    });
  } catch (err) {
    console.error("Studio generation error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      {
        error:
          "Unable to generate a concept right now. Please verify your API configuration or submit your brief for a quotation.",
      },
      { status: 500 }
    );
  }
}
