import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Always allow login route.
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // NOTE:
  // Auth for /admin routes is handled in app/admin/layout.tsx via
  // supabase.auth.getSession() on the client. This app uses the browser
  // Supabase client, which stores session in local storage by default,
  // so middleware cannot reliably read auth from cookies.
  // Let the request continue and let client auth guard handle redirects.
  if (pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
