import { NextResponse, type NextRequest } from "next/server";

/**
 * Cookie-based auth gate.
 *
 * The session itself lives in httpOnly `sb-*` cookies managed by the browser
 * Supabase client (which also auto-refreshes tokens). All data access is
 * protected by Postgres RLS, so this guard only handles redirects.
 */
export async function updateSession(request: NextRequest) {
  const hasSession = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.value.length > 0);

  const path = request.nextUrl.pathname;
  const isAuthRoute = path === "/login" || path === "/signup";
  const isProtected = path.startsWith("/dashboard");

  if (!hasSession && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (hasSession && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next({ request });
}
