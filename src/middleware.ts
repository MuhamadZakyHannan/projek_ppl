import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("spk_session_user")?.value;

  let userRole: string | null = null;
  if (sessionCookie) {
    try {
      const parsed = JSON.parse(sessionCookie);
      userRole = parsed.role;
    } catch {
      userRole = null;
    }
  }

  // Unauthenticated users trying to access protected routes
  if ((pathname.startsWith("/admin") || pathname.startsWith("/mahasiswa")) && !userRole) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Admin route protection: must have role admin
  if (pathname.startsWith("/admin") && userRole !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/mahasiswa/:path*"],
};
