import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "/") || "/";

  const expected = process.env.SITE_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      { error: "SITE_PASSWORD is not configured on the server." },
      { status: 500 }
    );
  }

  // Use RELATIVE Location headers so the browser resolves them against the public
  // domain. Behind a proxy (e.g. Railway), request.url is the internal host:port,
  // so building absolute redirects from it sends users to localhost:8080.
  if (password !== expected) {
    let location = "/login?error=1";
    if (next && next !== "/") location += `&next=${encodeURIComponent(next)}`;
    return new NextResponse(null, { status: 303, headers: { Location: location } });
  }

  const token = await createSessionToken();
  const safeNext = next.startsWith("/") ? next : "/";
  const response = new NextResponse(null, { status: 303, headers: { Location: safeNext } });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
