import type { MetadataRoute } from "next";
import { DESTINATIONS } from "@/lib/destinations";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, priority: 1 },
    { url: `${SITE.url}/assessment/`, priority: 0.9 },
    ...DESTINATIONS.map((d) => ({
      url: `${SITE.url}/destinations/${d.slug}/`,
      priority: 0.8,
    })),
    { url: `${SITE.url}/contact/`, priority: 0.7 },
  ];
}
