"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSession, getAdmin } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import type { FormState } from "@/lib/form";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ~12 url-safe chars / 72 bits — the link is the only thing guarding account
// creation, so it's longer than the temp passwords in src/lib/password.ts.
const newToken = () => randomBytes(9).toString("base64url");

// Admin generates a personalised onboarding link for one client + one visa.
export async function createInviteAction(formData: FormData) {
  if (!(await getAdmin())) return;

  const visaId = String(formData.get("visaId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!visaId || !name) return;

  const visa = await prisma.visa.findUnique({
    where: { id: visaId },
    select: { id: true },
  });
  if (!visa) return;

  await prisma.invite.create({
    data: {
      token: newToken(),
      visaId,
      name,
      email: String(formData.get("email") ?? "").toLowerCase().trim() || null,
      phone: String(formData.get("phone") ?? "").trim() || null,
      note: String(formData.get("note") ?? "").trim() || null,
    },
  });

  revalidatePath(`/admin/catalog/visas/${visaId}`);
  revalidatePath("/admin/clients/links");
}

export async function deleteInviteAction(formData: FormData) {
  if (!(await getAdmin())) return;

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const invite = await prisma.invite.delete({ where: { id } }).catch(() => null);
  if (invite) revalidatePath(`/admin/catalog/visas/${invite.visaId}`);
  revalidatePath("/admin/clients/links");
}

// Public — no session. The token in the URL is the only authorisation, so
// every check happens here.
export async function redeemInviteAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = String(formData.get("token") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  const invite = await prisma.invite.findFirst({
    where: { token, usedAt: null },
  });
  if (!invite) {
    return { error: "This link is no longer valid. Please ask us for a new one." };
  }

  if (!name) return { error: "Please enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email." };
  if (password.length < 8)
    return { error: "Password must be at least 8 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing?.role === "ADMIN") {
    return { error: "That email belongs to a staff account." };
  }
  // An existing client must prove the account is theirs — otherwise whoever
  // holds this link could attach it to someone else's file by typing their
  // email.
  if (existing && !(await verifyPassword(password, existing.passwordHash))) {
    return {
      error:
        "That email already has an account — enter its existing password to continue.",
    };
  }

  const user =
    existing ??
    (await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        role: "CLIENT",
        passwordHash: await hashPassword(password),
      },
    }));

  // Avoid duplicate applications for the same visa.
  const existingApp = await prisma.application.findFirst({
    where: { clientId: user.id, visaId: invite.visaId },
    select: { id: true },
  });
  const app =
    existingApp ??
    (await prisma.application.create({
      data: {
        clientId: user.id,
        visaId: invite.visaId,
        note: invite.note,
        status: "DRAFT",
      },
      select: { id: true },
    }));

  // Burn the link. Conditional update = the single-use guard; if a second
  // submit got here first, count is 0 and this one is rejected.
  const burned = await prisma.invite.updateMany({
    where: { id: invite.id, usedAt: null },
    data: { usedAt: new Date(), applicationId: app.id },
  });
  if (burned.count === 0) {
    return { error: "This link has already been used. Please sign in instead." };
  }

  await createSession(user);
  revalidatePath("/admin/clients/links");
  redirect(`/portal/applications/${app.id}/`);
}
