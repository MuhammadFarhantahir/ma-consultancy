import { PrismaClient } from "@prisma/client";
import { DESTINATIONS } from "../src/lib/destinations";
import { hashPassword } from "../src/lib/password";
import { EXTRA_COUNTRIES, type SeedCountry } from "./seed-extra";
import { EXTRA_COUNTRIES_2 } from "./seed-extra2";
import { ADDITIONAL_VISAS } from "./seed-visas-additional";
import { TIER2_COUNTRIES } from "./seed-countries-tier2";
import { rankedSlugs } from "../src/lib/gdp";

const prisma = new PrismaClient();

// lucide-react components carry their name as `displayName`.
const iconName = (icon: unknown): string => {
  const c = icon as { displayName?: string; name?: string } | undefined;
  return c?.displayName || c?.name || "Plane";
};

const slugify = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const REGION: Record<string, string> = {
  usa: "North America",
  canada: "North America",
  australia: "Oceania",
  europe: "Europe",
  "new-zealand": "Oceania",
};

// Landmark photos in public/images/ (Wikimedia Commons). Applied on create so a
// fresh seed reproduces the card images without editing every country object.
const IMAGE_BY_SLUG: Record<string, string> = {
  france: "/images/france.jpg", italy: "/images/italy.jpg", spain: "/images/spain.jpg",
  netherlands: "/images/netherlands.jpg", ireland: "/images/ireland.jpg",
  switzerland: "/images/switzerland.jpg", sweden: "/images/sweden.jpg",
  japan: "/images/japan.jpg", "south-korea": "/images/south-korea.jpg",
  uae: "/images/uae.jpg", singapore: "/images/singapore.jpg", norway: "/images/norway.jpg",
  denmark: "/images/denmark.jpg", austria: "/images/austria.jpg", belgium: "/images/belgium.jpg",
  finland: "/images/finland.png", iceland: "/images/iceland.jpg",
  luxembourg: "/images/luxembourg.jpg", portugal: "/images/portugal.jpg",
  slovenia: "/images/slovenia.jpg", "czech-republic": "/images/czech-republic.jpg",
  estonia: "/images/estonia.jpg", cyprus: "/images/cyprus.jpg", malta: "/images/malta.jpg",
  lithuania: "/images/lithuania.jpg", slovakia: "/images/slovakia.jpg",
  "saudi-arabia": "/images/saudi-arabia.jpg", qatar: "/images/qatar.jpg",
  kuwait: "/images/kuwait.jpg", bahrain: "/images/bahrain.jpg", oman: "/images/oman.jpg",
  germany: "/images/germany.jpg", // was europe.jpg (Eiffel Tower) — now Brandenburg Gate
};

// Normalise the existing curated content into the shared seed shape.
const fromDestinations: SeedCountry[] = DESTINATIONS.map((d) => ({
  slug: d.slug,
  name: d.name,
  shortName: d.shortName,
  flag: d.flag,
  region: REGION[d.slug] ?? "",
  image: d.image,
  tagline: d.tagline,
  metaDescription: d.metaDescription,
  stats: d.stats,
  highlights: d.highlights.map((h) => ({
    icon: iconName(h.icon),
    title: h.title,
    description: h.description,
  })),
  faqs: d.faqs,
  visas: d.visaTypes.map((v) => ({
    name: v.name,
    category: v.category,
    icon: iconName(v.icon),
    description: v.description,
    processingTime: v.processingTime,
    fee: v.fee,
    requirements: v.requirements,
  })),
}));

// upsert(update:{}) is intentional — re-seeding never clobbers admin edits.
async function upsertCountry(c: SeedCountry, order: number) {
  const country = await prisma.country.upsert({
    where: { slug: c.slug },
    update: {},
    create: {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      flag: c.flag,
      region: c.region,
      image: IMAGE_BY_SLUG[c.slug] ?? c.image ?? null,
      tagline: c.tagline,
      metaDescription: c.metaDescription,
      stats: JSON.stringify(c.stats),
      highlights: JSON.stringify(c.highlights),
      faqs: JSON.stringify(c.faqs),
      order,
    },
    select: { id: true },
  });

  for (const [j, v] of c.visas.entries()) {
    const slug = slugify(v.name);
    const visa = await prisma.visa.upsert({
      where: { countryId_slug: { countryId: country.id, slug } },
      update: {},
      create: {
        countryId: country.id,
        category: v.category,
        name: v.name,
        slug,
        icon: v.icon,
        description: v.description,
        processingTime: v.processingTime,
        fee: v.fee,
        order: j,
      },
      select: { id: true },
    });

    const existing = await prisma.requirement.count({ where: { visaId: visa.id } });
    if (existing === 0 && v.requirements.length) {
      await prisma.requirement.createMany({
        data: v.requirements.map((label, k) => ({ visaId: visa.id, label, order: k })),
      });
    }
  }
}

async function main() {
  // No fallback credentials: a default admin password in a public repo is the
  // published login for whatever this deploys to. Fail loudly instead.
  const adminEmail = (process.env.ADMIN_EMAIL ?? "").toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "";
  if (!adminEmail || adminPassword.length < 12) {
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ chars) in .env before seeding — see .env.example.",
    );
  }
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: {
      email: adminEmail,
      name: "MA Admin",
      role: "ADMIN",
      passwordHash: await hashPassword(adminPassword),
    },
  });
  console.log(`✓ admin: ${adminEmail}`);

  const all = [
    ...fromDestinations,
    ...EXTRA_COUNTRIES,
    ...EXTRA_COUNTRIES_2,
    ...TIER2_COUNTRIES,
  ];
  for (const c of all) {
    const extra = ADDITIONAL_VISAS[c.slug];
    if (extra?.length) c.visas = [...c.visas, ...extra];
  }
  // Countries display richest-first. `order` is admin-editable, so this is only
  // applied on create — run `npm run db:rerank` to re-apply it deliberately.
  const rank = new Map(rankedSlugs(all.map((c) => c.slug)).map((s, i) => [s, i]));

  for (const c of all) {
    await upsertCountry(c, rank.get(c.slug) ?? 999);
    console.log(`✓ ${c.flag} ${c.name} (${c.visas.length} visas)`);
  }
  console.log(`Seeded ${all.length} countries. NOTE: visa content is baseline — verify before launch.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
