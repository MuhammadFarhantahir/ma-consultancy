// Re-applies the canonical GDP-per-capita ordering to every country.
// Deliberately NOT part of `db:seed` — `order` is admin-editable, so resetting
// it is an explicit choice (`npm run db:rerank`), never a silent deploy effect.

import { PrismaClient } from "@prisma/client";
import { rankedSlugs } from "../src/lib/gdp";

const prisma = new PrismaClient();

async function main() {
  const countries = await prisma.country.findMany({ select: { slug: true } });
  const ranked = rankedSlugs(countries.map((c) => c.slug));

  for (const [i, slug] of ranked.entries()) {
    await prisma.country.update({ where: { slug }, data: { order: i } });
  }
  console.log(`Re-ranked ${ranked.length} countries by GDP per capita (richest first).`);
  console.log(`Top 5: ${ranked.slice(0, 5).join(", ")}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
