import { NextResponse, ProxyConfig, type NextRequest } from "next/server";
import {
  openSession,
  sealSession,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
} from "@/lib/server/session";
import { refreshSession } from "@/lib/server/session-refresh";

export default async function proxy(request: NextRequest) {
  const session = openSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.redirect(new URL("/not-found", request.url));
  }

  const now = Math.floor(Date.now() / 1000);
  if (session.accessExpiresAt - now < 60) {
    const refreshed = await refreshSession(session.refreshToken);
    if (!refreshed) {
      const response = NextResponse.redirect(
        new URL("/not-found", request.url),
      );
      response.cookies.set(SESSION_COOKIE, "", {
        ...SESSION_COOKIE_OPTIONS,
        maxAge: 0,
      });
      return response;
    }

    const sealed = sealSession(refreshed);
    request.cookies.set(SESSION_COOKIE, sealed);
    const response = NextResponse.next({
      request: { headers: request.headers },
    });
    response.cookies.set(SESSION_COOKIE, sealed, SESSION_COOKIE_OPTIONS);
    return response;
  }

  return NextResponse.next();
}

export const config: ProxyConfig = {
  matcher: ["/admin/:path*"],
};
