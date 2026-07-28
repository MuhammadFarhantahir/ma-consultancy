import type { VisaCategory } from "@/lib/status";

// The four visa categories are a fixed taxonomy (their marketing copy rarely
// changes), so they stay static — unlike the per-country visas, which live in
// the DB and are admin-managed. `icon` is a name resolved via src/lib/icons.ts.
export type Category = {
  slug: string;
  category: VisaCategory;
  name: string;
  icon: string;
  blurb: string;
  metaDescription: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "tourist-visa",
    category: "tourist",
    name: "Tourist Visa",
    icon: "Plane",
    blurb:
      "Travel the world for tourism, family visits and leisure — visit visas for the USA, Canada, Australia, Schengen Europe and New Zealand.",
    metaDescription:
      "Tourist and visit visa services from Pakistan — USA B1/B2, Canada visit & Super Visa, Australia 600, Schengen and New Zealand visitor visas.",
  },
  {
    slug: "work-visa",
    category: "work",
    name: "Work Visa",
    icon: "Briefcase",
    blurb:
      "Work opportunities across the globe — skilled migration, employer-sponsored permits and self-petition routes that lead to residence.",
    metaDescription:
      "Work visa and skilled immigration services from Pakistan — USA EB-2 NIW & EB-3, Canada Express Entry & PNP, Australia 189/190/491, Germany Opportunity Card, NZ skilled visas.",
  },
  {
    slug: "study-visa",
    category: "study",
    name: "Study Visa",
    icon: "GraduationCap",
    blurb:
      "Study in top universities worldwide — admissions, financial files and interview preparation with post-study work rights in view.",
    metaDescription:
      "Study visa services from Pakistan — USA F-1, Canada study permits, Australia subclass 500, low-tuition Europe and New Zealand student visas.",
  },
  {
    slug: "family-visa",
    category: "family",
    name: "Family Visa",
    icon: "Users",
    blurb:
      "Reunite with your loved ones abroad — spouse, children and parent visas with relationship evidence prepared properly.",
    metaDescription:
      "Family, spouse and partner visa services from Pakistan — USA family immigration, Canada spousal sponsorship and Australia partner visas.",
  },
];

export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);
