import { readFile } from "fs/promises";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { extForMime, uploadPath } from "@/lib/uploads";

// Authenticated document download. A client may fetch only their own files;
// an admin may fetch any. The path is built from the DB-stored name only.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  const doc = await prisma.document.findUnique({
    where: { id },
    include: { application: { select: { clientId: true } } },
  });
  if (!doc) return new Response("Not found", { status: 404 });

  const isOwner = doc.application.clientId === session.userId;
  if (session.role !== "ADMIN" && !isOwner) {
    return new Response("Forbidden", { status: 403 });
  }

  let data: Buffer;
  try {
    data = await readFile(uploadPath(doc.applicationId, doc.storedName));
  } catch {
    return new Response("File missing", { status: 404 });
  }

  const safeName = doc.originalName.replace(/[^\w.\- ]/g, "_");
  // Re-check the stored MIME against the allowlist at serve time, and never
  // let the browser sniff: an inline response whose type the browser guesses
  // is a stored-XSS primitive on this origin, viewed under an admin session.
  const allowed = extForMime(doc.mimeType) !== null;
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": allowed ? doc.mimeType : "application/octet-stream",
      "Content-Disposition": `${allowed ? "inline" : "attachment"}; filename="${safeName}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
