import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getCountries } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const countries = await getCountries();
  return [
    { url: `${SITE.url}/`, priority: 1 },
    { url: `${SITE.url}/assessment/`, priority: 0.9 },
    { url: `${SITE.url}/destinations/`, priority: 0.9 },
    { url: `${SITE.url}/about/`, priority: 0.7 },
    ...CATEGORIES.map((c) => ({
      url: `${SITE.url}/visa-categories/${c.slug}/`,
      priority: 0.8,
    })),
    ...countries.map((d) => ({
      url: `${SITE.url}/destinations/${d.slug}/`,
      priority: 0.8,
    })),
    { url: `${SITE.url}/contact/`, priority: 0.7 },
  ];
}
