"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { APP_STATUSES, DOC_STATUSES } from "@/lib/status";

export async function updateApplicationStatusAction(formData: FormData) {
  const admin = await getAdmin();
  if (!admin) return;

  const applicationId = String(formData.get("applicationId") ?? "");
  const status = String(formData.get("status") ?? "");
  const adminNote = String(formData.get("adminNote") ?? "").trim() || null;
  if (!(APP_STATUSES as readonly string[]).includes(status)) return;

  await prisma.application.update({
    where: { id: applicationId },
    data: { status, adminNote },
  });
  revalidatePath(`/admin/applications/${applicationId}`);
  revalidatePath(`/portal/applications/${applicationId}`);
}

export async function updateDocumentStatusAction(formData: FormData) {
  const admin = await getAdmin();
  if (!admin) return;

  const documentId = String(formData.get("documentId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!(DOC_STATUSES as readonly string[]).includes(status)) return;

  const doc = await prisma.document.update({
    where: { id: documentId },
    data: { status },
    select: { applicationId: true },
  });
  revalidatePath(`/admin/applications/${doc.applicationId}`);
  revalidatePath(`/portal/applications/${doc.applicationId}`);
}
