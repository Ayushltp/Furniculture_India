export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function shopifyImageUrl(url: string, width = 1200): string {
  if (!url) return "";
  if (url.includes("cdn.shopify.com") || url.includes("furnicultureindia.com/cdn/shop")) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set("width", String(width));
      return parsed.toString();
    } catch {
      return url;
    }
  }
  return url;
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
