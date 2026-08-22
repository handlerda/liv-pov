import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./lib/auth";

// Gate every page behind the password, except the login page and its API.
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic =
    pathname.startsWith("/login") ||
    pathname.startsWith("/api/login") ||
    pathname.startsWith("/api/logout");

  if (isPublic) return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const valid = await verifySessionToken(token);

  if (!valid) {
    // Relative Location so the browser resolves it against the public domain.
    // request.nextUrl carries the internal host:port behind a proxy (Railway),
    // which would otherwise redirect users to localhost:8080.
    const location =
      pathname === "/" ? "/login" : `/login?next=${encodeURIComponent(pathname)}`;
    return new NextResponse(null, { status: 307, headers: { Location: location } });
  }

  return NextResponse.next();
}

export const config = {
  // Run on everything except Next internals and static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.svg$).*)"],
};
