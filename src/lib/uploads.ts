import path from "path";

// Uploaded documents live OUTSIDE public/ and are served only via the
// authenticated /api/documents/[id] route. Names on disk are server-generated
// (uuid+ext) — the client's filename is never used to build a path.
export const UPLOAD_ROOT = path.join(process.cwd(), "data", "uploads");

export const uploadPath = (applicationId: string, storedName: string) =>
  path.join(UPLOAD_ROOT, applicationId, storedName);

// A Map, not an object literal: `{}[file.type]` resolves prototype keys, so a
// client sending `Content-Type: toString` would pass a plain-object allowlist
// check and get arbitrary bytes stored with a MIME type of its choosing.
const MIME_EXT = new Map<string, string>([
  ["application/pdf", ".pdf"],
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

/** Extension for an allowed upload MIME type, or null if not allowed. */
export const extForMime = (mime: string): string | null =>
  MIME_EXT.get(mime) ?? null;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
