import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { COLLECTIONS } from "@/lib/collections";
import { VERIFIED_PRODUCTS } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections",
    "/collections/all",
    "/custom-design",
    "/manufacturing",
    "/about",
    "/b2b",
    "/contact",
    "/policies/shipping-returns",
    "/policies/privacy",
    "/policies/terms",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE.url}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route.startsWith("/policies") ? 0.4 : 0.8,
    })),
    ...COLLECTIONS.map((c) => ({
      url: `${SITE.url}/collections/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...VERIFIED_PRODUCTS.map((p) => ({
      url: `${SITE.url}/products/${p.handle}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ];
}
