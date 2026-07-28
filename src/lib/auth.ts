import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import type { Role } from "@/lib/status";

// Session = signed JWT in an httpOnly cookie. Node runtime only (no Edge
// middleware), so route protection is done in server-component layout guards.

const COOKIE = "ma_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days (seconds)

function secretKey() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s);
}

export type Session = {
  userId: string;
  role: Role;
  name: string;
  email: string;
};

export async function createSession(user: {
  id: string;
  role: string;
  name: string;
  email: string;
}) {
  const token = await new SignJWT({
    role: user.role,
    name: user.name,
    email: user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // allow http on localhost
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return {
      userId: String(payload.sub),
      role: payload.role as Role,
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
    };
  } catch {
    return null;
  }
}

// Guards for server-component layouts. Redirect on missing/wrong role.
export async function requireSession(loginPath: string): Promise<Session> {
  const s = await getSession();
  if (!s) redirect(loginPath);
  return s;
}

export async function requireRole(
  role: Role,
  loginPath: string,
): Promise<Session> {
  const s = await getSession();
  if (!s) redirect(loginPath);
  if (s.role !== role) redirect(loginPath);
  return s;
}

// For server actions: returns the admin session or null (defense in depth —
// actions must not trust that only the guarded layout can reach them).
export async function getAdmin(): Promise<Session | null> {
  const s = await getSession();
  return s && s.role === "ADMIN" ? s : null;
}
