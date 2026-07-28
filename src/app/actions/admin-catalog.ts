"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { VISA_CATEGORIES } from "@/lib/status";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const int = (v: FormDataEntryValue | null, d = 0) => {
  const n = parseInt(String(v ?? ""), 10);
  return Number.isFinite(n) ? n : d;
};

// Broad revalidation — catalog edits are infrequent and touch many routes.
function revalidateAll() {
  revalidatePath("/", "layout");
}

/* ---------------- Countries ---------------- */

export async function createCountryAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const name = String(formData.get("name") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? name));
  if (!name || !slug) return;

  const country = await prisma.country.create({
    data: {
      slug,
      name,
      shortName: String(formData.get("shortName") ?? name).trim() || name,
      flag: String(formData.get("flag") ?? "").trim(),
      region: String(formData.get("region") ?? "").trim(),
      image: String(formData.get("image") ?? "").trim() || null,
      tagline: String(formData.get("tagline") ?? "").trim() || null,
      metaDescription: String(formData.get("metaDescription") ?? "").trim() || null,
      order: int(formData.get("order")),
    },
    select: { id: true },
  });
  revalidateAll();
  redirect(`/admin/catalog/countries/${country.id}/`);
}

export async function updateCountryAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!id || !name) return;

  await prisma.country.update({
    where: { id },
    data: {
      name,
      shortName: String(formData.get("shortName") ?? name).trim() || name,
      flag: String(formData.get("flag") ?? "").trim(),
      region: String(formData.get("region") ?? "").trim(),
      image: String(formData.get("image") ?? "").trim() || null,
      tagline: String(formData.get("tagline") ?? "").trim() || null,
      metaDescription: String(formData.get("metaDescription") ?? "").trim() || null,
      order: int(formData.get("order")),
    },
  });
  revalidateAll();
}

export async function deleteCountryAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.country.delete({ where: { id } }); // cascades visas + requirements
  revalidateAll();
  redirect("/admin/catalog/");
}

/* ---------------- Visas ---------------- */

export async function createVisaAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const countryId = String(formData.get("countryId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  if (!countryId || !name || !(VISA_CATEGORIES as readonly string[]).includes(category)) {
    return;
  }

  const visa = await prisma.visa.create({
    data: {
      countryId,
      name,
      slug: slugify(name),
      category,
      icon: String(formData.get("icon") ?? "Plane").trim() || "Plane",
      description: String(formData.get("description") ?? "").trim(),
      processingTime: String(formData.get("processingTime") ?? "").trim(),
      fee: String(formData.get("fee") ?? "").trim(),
      order: int(formData.get("order")),
    },
    select: { id: true },
  });
  revalidateAll();
  redirect(`/admin/catalog/visas/${visa.id}/`);
}

export async function updateVisaAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  if (!id || !name || !(VISA_CATEGORIES as readonly string[]).includes(category)) {
    return;
  }
  await prisma.visa.update({
    where: { id },
    data: {
      name,
      category,
      icon: String(formData.get("icon") ?? "Plane").trim() || "Plane",
      description: String(formData.get("description") ?? "").trim(),
      processingTime: String(formData.get("processingTime") ?? "").trim(),
      fee: String(formData.get("fee") ?? "").trim(),
      order: int(formData.get("order")),
    },
  });
  revalidateAll();
}

export async function deleteVisaAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const countryId = String(formData.get("countryId") ?? "");
  if (!id) return;
  await prisma.visa.delete({ where: { id } });
  revalidateAll();
  if (countryId) redirect(`/admin/catalog/countries/${countryId}/`);
}

/* ---------------- Requirements ---------------- */

export async function createRequirementAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const visaId = String(formData.get("visaId") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  if (!visaId || !label) return;

  const count = await prisma.requirement.count({ where: { visaId } });
  await prisma.requirement.create({
    data: {
      visaId,
      label,
      description: String(formData.get("description") ?? "").trim() || null,
      required: formData.get("required") != null,
      order: count,
    },
  });
  revalidateAll();
}

export async function updateRequirementAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  if (!id || !label) return;
  await prisma.requirement.update({
    where: { id },
    data: {
      label,
      description: String(formData.get("description") ?? "").trim() || null,
      required: formData.get("required") != null,
      order: int(formData.get("order")),
    },
  });
  revalidateAll();
}

export async function deleteRequirementAction(formData: FormData) {
  if (!(await getAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.requirement.delete({ where: { id } });
  revalidateAll();
}
