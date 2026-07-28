"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import { hashPassword, generateTempPassword } from "@/lib/password";
import type { ClientCreateState } from "@/lib/form";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Admin provisions a client's portal: create (or reuse) the client account and
// assign a specific visa → creates their application.
export async function createClientAction(
  _prev: ClientCreateState,
  formData: FormData,
): Promise<ClientCreateState> {
  const admin = await getAdmin();
  if (!admin) return { error: "Unauthorized." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const visaId = String(formData.get("visaId") ?? "");
  const note = String(formData.get("note") ?? "").trim() || null;

  if (!name) return { error: "Enter the client's name." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email." };

  const visa = await prisma.visa.findUnique({ where: { id: visaId }, select: { id: true } });
  if (!visa) return { error: "Choose a visa to assign." };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing && existing.role === "ADMIN") {
    return { error: "That email belongs to an admin account." };
  }

  let tempPassword: string | undefined;
  let user = existing;
  if (!user) {
    tempPassword = generateTempPassword();
    user = await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        role: "CLIENT",
        passwordHash: await hashPassword(tempPassword),
      },
    });
  }

  // Avoid duplicate applications for the same visa.
  const existingApp = await prisma.application.findFirst({
    where: { clientId: user.id, visaId },
    select: { id: true },
  });
  const app =
    existingApp ??
    (await prisma.application.create({
      data: { clientId: user.id, visaId, note, status: "DRAFT" },
      select: { id: true },
    }));

  revalidatePath("/admin/clients");
  revalidatePath("/admin/applications");

  return {
    ok: true,
    existed: !!existing,
    tempPassword,
    email,
    clientName: name,
    applicationId: app.id,
  };
}
