import { prisma } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import type { VisaCategory } from "@/lib/status";

// DB-backed read helpers for the public pages + nav. Shapes mirror the old
// static types so page JSX stays essentially unchanged, except icons are now
// name strings (resolved via src/lib/icons.ts) instead of components.

export type CatalogRequirement = {
  id: string;
  label: string;
  description: string | null;
  required: boolean;
};

export type CatalogVisa = {
  id: string;
  category: VisaCategory;
  name: string;
  slug: string;
  icon: string;
  description: string;
  processingTime: string;
  fee: string;
  requirements: CatalogRequirement[];
};

export type CatalogCountry = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  flag: string;
  region: string;
  image: string | null;
  tagline: string | null;
  metaDescription: string | null;
  stats: { label: string; value: string }[];
  highlights: { icon: string; title: string; description: string }[];
  faqs: { q: string; a: string }[];
  visaTypes: CatalogVisa[];
};

function parse<T>(json: string | null, fallback: T): T {
  if (!json) return fallback;
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

type CountryRow = Awaited<ReturnType<typeof queryCountries>>[number];

function queryCountries(where?: { slug?: string }) {
  return prisma.country.findMany({
    where,
    orderBy: { order: "asc" },
    include: {
      visas: {
        orderBy: { order: "asc" },
        include: { requirements: { orderBy: { order: "asc" } } },
      },
    },
  });
}

function toCountry(c: CountryRow): CatalogCountry {
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    shortName: c.shortName,
    flag: c.flag,
    region: c.region,
    image: c.image,
    tagline: c.tagline,
    metaDescription: c.metaDescription,
    stats: parse(c.stats, []),
    highlights: parse(c.highlights, []),
    faqs: parse(c.faqs, []),
    visaTypes: c.visas.map((v) => ({
      id: v.id,
      category: v.category as VisaCategory,
      name: v.name,
      slug: v.slug,
      icon: v.icon,
      description: v.description,
      processingTime: v.processingTime,
      fee: v.fee,
      requirements: v.requirements.map((r) => ({
        id: r.id,
        label: r.label,
        description: r.description,
        required: r.required,
      })),
    })),
  };
}

export async function getCountries(): Promise<CatalogCountry[]> {
  return (await queryCountries()).map(toCountry);
}

export async function getCountry(slug: string): Promise<CatalogCountry | null> {
  const rows = await queryCountries({ slug });
  return rows[0] ? toCountry(rows[0]) : null;
}

export type NavCatalog = {
  countries: { slug: string; name: string; flag: string }[];
  categories: { slug: string; name: string }[];
};

export async function navCatalog(): Promise<NavCatalog> {
  const countries = await prisma.country.findMany({
    orderBy: { order: "asc" },
    select: { slug: true, name: true, flag: true },
  });
  return {
    countries,
    categories: CATEGORIES.map((c) => ({ slug: c.slug, name: c.name })),
  };
}
