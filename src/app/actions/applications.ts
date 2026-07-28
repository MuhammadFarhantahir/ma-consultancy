"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

// Client starts an application for a specific visa. Reuses an existing one to
// avoid duplicates.
export async function createApplicationAction(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const visaId = String(formData.get("visaId") ?? "");
  const note = String(formData.get("note") ?? "").trim() || null;

  const visa = await prisma.visa.findUnique({ where: { id: visaId }, select: { id: true } });
  if (!visa) redirect("/portal/");

  const existing = await prisma.application.findFirst({
    where: { clientId: session.userId, visaId },
    select: { id: true },
  });
  if (existing) redirect(`/portal/applications/${existing.id}/`);

  const created = await prisma.application.create({
    data: { clientId: session.userId, visaId, note, status: "DRAFT" },
    select: { id: true },
  });
  redirect(`/portal/applications/${created.id}/`);
}

// Client submits the application for review (from DRAFT or MORE_INFO).
export async function submitApplicationAction(formData: FormData) {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const applicationId = String(formData.get("applicationId") ?? "");
  const app = await prisma.application.findUnique({
    where: { id: applicationId },
    select: { clientId: true, status: true },
  });
  if (!app || app.clientId !== session.userId) return;
  if (app.status !== "DRAFT" && app.status !== "MORE_INFO") return;

  await prisma.application.update({
    where: { id: applicationId },
    data: { status: "SUBMITTED" },
  });
  revalidatePath(`/portal/applications/${applicationId}`);
  revalidatePath(`/admin/applications/${applicationId}`);
}
