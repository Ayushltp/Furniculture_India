import { SITE } from "./site";

export interface CartLineInput {
  variantId: string; // Numeric Shopify variant ID
  quantity: number;
}

export interface CheckoutResult {
  mode: "storefront_api" | "cart_permalink";
  checkoutUrl: string;
}

export function isShopifyStorefrontConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
      process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
  );
}

export function buildShopifyCartPermalink(lines: CartLineInput[]): string {
  const domain = SITE.shopifyDomain.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const segments = lines
    .filter((l) => /^\d+$/.test(l.variantId) && l.quantity > 0)
    .map((l) => `${l.variantId}:${Math.min(Math.max(Math.round(l.quantity), 1), 99)}`);
  if (segments.length === 0) {
    return `https://${domain}/cart`;
  }
  return `https://${domain}/cart/${segments.join(",")}`;
}

export async function createShopifyCheckout(
  lines: CartLineInput[]
): Promise<CheckoutResult> {
  const domain = (process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || SITE.shopifyDomain)
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || "2025-01";

  if (!token) {
    return {
      mode: "cart_permalink",
      checkoutUrl: buildShopifyCartPermalink(lines),
    };
  }

  const mutation = `
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const response = await fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({
      query: mutation,
      variables: {
        input: {
          lines: lines.map((l) => ({
            merchandiseId: `gid://shopify/ProductVariant/${l.variantId}`,
            quantity: Math.min(Math.max(Math.round(l.quantity), 1), 99),
          })),
        },
      },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    return {
      mode: "cart_permalink",
      checkoutUrl: buildShopifyCartPermalink(lines),
    };
  }

  const json = (await response.json()) as {
    data?: {
      cartCreate?: {
        cart?: { checkoutUrl?: string };
        userErrors?: Array<{ message: string }>;
      };
    };
  };

  const checkoutUrl = json.data?.cartCreate?.cart?.checkoutUrl;
  if (!checkoutUrl) {
    return {
      mode: "cart_permalink",
      checkoutUrl: buildShopifyCartPermalink(lines),
    };
  }

  return {
    mode: "storefront_api",
    checkoutUrl,
  };
}
