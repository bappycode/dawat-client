import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

// A quick early redirect: no session cookie means no way into the dashboards.
// This only checks that the cookie EXISTS. It is not real security, because anyone can make up a
// cookie. The real checks happen in the dashboard layouts (requireRole) and in the API.
export const proxy = (request: NextRequest) => {
  if (!getSessionCookie(request)) {
    const loginUrl = new URL("/login", request.url);
    // Remember where they were going, so the login page can send them back
    loginUrl.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
};

// Run only for dashboard pages
export const config = {
  matcher: ["/dashboard/:path*"],
};
