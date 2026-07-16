import type { MetadataRoute } from "next";
import { CATEGORIES, DESTINATIONS } from "@/lib/destinations";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, priority: 1 },
    { url: `${SITE.url}/assessment/`, priority: 0.9 },
    { url: `${SITE.url}/about/`, priority: 0.7 },
    ...CATEGORIES.map((c) => ({
      url: `${SITE.url}/visa-categories/${c.slug}/`,
      priority: 0.8,
    })),
    ...DESTINATIONS.map((d) => ({
      url: `${SITE.url}/destinations/${d.slug}/`,
      priority: 0.8,
    })),
    { url: `${SITE.url}/contact/`, priority: 0.7 },
  ];
}
