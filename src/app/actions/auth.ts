"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession, getSession } from "@/lib/auth";
import type { FormState } from "@/lib/form";
import { loginBlockedMs, recordLoginFail, recordLoginOk } from "@/lib/rate-limit";

// Behind nginx the real client IP is in x-forwarded-for (first hop) / x-real-ip.
async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0].trim() ||
    h.get("x-real-ip") ||
    "local"
  );
}

export async function loginAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "").toLowerCase().trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Email and password are required." };

  // Throttle by IP+email so guessing one account's password is rate-limited
  // without letting one attacker lock out every user from a shared IP.
  const key = `${await clientIp()}:${email}`;
  const blockedMs = loginBlockedMs(key);
  if (blockedMs > 0) {
    return {
      error: `Too many attempts. Try again in ${Math.ceil(blockedMs / 60000)} minute(s).`,
    };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    recordLoginFail(key);
    return { error: "Invalid email or password." };
  }
  recordLoginOk(key);
  await createSession(user);
  redirect(user.role === "ADMIN" ? "/admin/" : "/portal/");
}

// No public self-registration: client accounts are provisioned by a consultant
// via an onboarding link (redeemInviteAction) or the admin "new client" flow
// (createClientAction). Keeps the portal closed to strangers.

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function changePasswordAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSession();
  if (!session) redirect("/portal/login/");

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (next.length < 8)
    return { error: "New password must be at least 8 characters." };
  if (next !== confirm) return { error: "New passwords do not match." };

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !(await verifyPassword(current, user.passwordHash))) {
    return { error: "Current password is incorrect." };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(next) },
  });
  return { ok: true };
}
