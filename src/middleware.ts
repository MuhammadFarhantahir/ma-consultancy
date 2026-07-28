import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Request-level auth chokepoint for /admin and /portal.
//
// Why this exists and not just the layout guards: a Next.js layout is NOT
// re-rendered on every request. An RSC navigation (or a forged
// `Next-Router-State-Tree` header) can make the server skip the `(app)`
// layout, so `requireRole` there never runs — and because the admin pages
// render as siblings of that layout, their DB reads still stream back. Only a
// gate that runs BEFORE rendering closes this. Middleware does; it sees every
// matched request, layout-skipping or not.
//
// Verification only (jwtVerify) runs here — edge-safe. Password hashing and
// session minting stay in the Node runtime (src/lib/auth.ts).

const COOKIE = "ma_session";

// Login/registration live under these prefixes and must stay public.
const PUBLIC = ["/admin/login", "/portal/login"];

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s);
}

async function roleFromCookie(req: NextRequest): Promise<string | null> {
  const token = req.cookies.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.role === "string" ? payload.role : null;
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (PUBLIC.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const loginPath = isAdmin ? "/admin/login/" : "/portal/login/";
  const role = await roleFromCookie(req);
  const needed = isAdmin ? "ADMIN" : "CLIENT";

  if (role !== needed) {
    // Behind nginx, req.url is the internal 127.0.0.1:PORT address — building
    // the redirect from it sends users to a dead host. Use the forwarded
    // host/proto (nginx passes the real Host and X-Forwarded-Proto) so they
    // land on the public URL.
    const proto =
      req.headers.get("x-forwarded-proto") ??
      req.nextUrl.protocol.replace(":", "");
    const host = req.headers.get("host") ?? req.nextUrl.host;
    return NextResponse.redirect(`${proto}://${host}${loginPath}`);
  }
  return NextResponse.next();
}

// Matches every /admin and /portal path; the handler allowlists the login pages.
export const config = {
  matcher: ["/admin/:path*", "/portal/:path*"],
};
