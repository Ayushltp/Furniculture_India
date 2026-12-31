import { NextResponse } from "next/server";
import { z } from "zod";
import { createShopifyCheckout } from "@/lib/shopify";
import { VERIFIED_PRODUCTS } from "@/lib/products";

const checkoutSchema = z.object({
  lines: z
    .array(
      z.object({
        variantId: z.string().regex(/^\d+$/),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1)
    .max(30),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid cart items submitted." },
        { status: 400 }
      );
    }

    const validVariantIds = new Set(
      VERIFIED_PRODUCTS.flatMap((p) => p.variants.map((v) => v.id))
    );
    const lines = parsed.data.lines.filter(
      (l) => validVariantIds.has(l.variantId) || !process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
    );

    if (lines.length === 0) {
      return NextResponse.json(
        { error: "No valid store variants found in cart." },
        { status: 400 }
      );
    }

    const result = await createShopifyCheckout(lines);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Unable to initiate checkout right now." },
      { status: 500 }
    );
  }
}
