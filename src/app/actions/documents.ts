"use server";

import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import {
  extForMime,
  MAX_UPLOAD_BYTES,
  UPLOAD_ROOT,
  uploadPath,
} from "@/lib/uploads";
import type { FormState } from "@/lib/form";

export async function uploadDocumentAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSession();
  if (!session) return { error: "Please sign in again." };

  const applicationId = String(formData.get("applicationId") ?? "");
  const requirementId = String(formData.get("requirementId") ?? "") || null;
  const file = formData.get("file");

  const application = await prisma.application.findUnique({
    where: { id: applicationId },
    select: { id: true, clientId: true, visaId: true },
  });
  if (!application) return { error: "Application not found." };
  // Only the owning client (or an admin) may upload here.
  if (session.role !== "ADMIN" && application.clientId !== session.userId) {
    return { error: "You do not have access to this application." };
  }
  // The requirement must belong to this application's visa — otherwise a
  // posted id from another visa files the document under a checklist row that
  // is never rendered, hiding it from review.
  if (requirementId) {
    const owned = await prisma.requirement.count({
      where: { id: requirementId, visaId: application.visaId },
    });
    if (!owned) return { error: "That requirement is not part of this visa." };
  }

  if (!(file instanceof File) || file.size === 0) {
    return { error: "Please choose a file to upload." };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { error: "File is too large (max 10 MB)." };
  }
  const ext = extForMime(file.type);
  if (!ext) {
    return { error: "Unsupported file type. Use PDF, JPG, PNG or WEBP." };
  }

  const storedName = `${randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await mkdir(path.join(UPLOAD_ROOT, applicationId), { recursive: true });
  await writeFile(uploadPath(applicationId, storedName), buffer);

  await prisma.document.create({
    data: {
      applicationId,
      requirementId,
      originalName: file.name.slice(0, 200),
      storedName,
      mimeType: file.type,
      size: file.size,
      status: "PENDING",
    },
  });

  revalidatePath(`/portal/applications/${applicationId}`);
  revalidatePath(`/admin/applications/${applicationId}`);
  return { ok: true };
}

export async function deleteDocumentAction(formData: FormData) {
  const session = await getSession();
  if (!session) return;

  const documentId = String(formData.get("documentId") ?? "");
  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    include: { application: { select: { clientId: true } } },
  });
  if (!doc) return;

  const isOwner = doc.application.clientId === session.userId;
  const isAdmin = session.role === "ADMIN";
  if (!isOwner && !isAdmin) return;
  // Clients may only remove their own not-yet-approved documents.
  if (!isAdmin && doc.status === "APPROVED") return;

  await unlink(uploadPath(doc.applicationId, doc.storedName)).catch(() => {});
  await prisma.document.delete({ where: { id: documentId } });

  revalidatePath(`/portal/applications/${doc.applicationId}`);
  revalidatePath(`/admin/applications/${doc.applicationId}`);
}
