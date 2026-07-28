import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

// Node stdlib scrypt — no bcrypt dependency, no native build, runs in the
// Node runtime (route handlers / server actions / seed), never Edge.
const scryptAsync = promisify(scrypt);
const KEYLEN = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = (await scryptAsync(password, salt, KEYLEN)) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = (await scryptAsync(password, salt, KEYLEN)) as Buffer;
  const keyBuf = Buffer.from(key, "hex");
  // timingSafeEqual throws on length mismatch — guard first.
  return keyBuf.length === derived.length && timingSafeEqual(keyBuf, derived);
}

// Readable temp password for admin-provisioned clients (shared over WhatsApp).
export function generateTempPassword(): string {
  return randomBytes(6).toString("base64url"); // ~8 chars, url-safe
}
