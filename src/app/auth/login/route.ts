import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/server/backend-fetch";
import {
  OAUTH_STATE_COOKIE,
  OAUTH_STATE_COOKIE_OPTIONS,
} from "@/lib/server/oauth-state";
import { siteUrl } from "@/utils/helper/site-url";

export async function GET(request: Request) {
  const state = randomBytes(32).toString("base64url");

  let authorizeUrl: URL | null = null;
  try {
    const response = await backendFetch({
      method: "GET",
      path: "/api/auth/github/authorize-url",
      query: { state },
    });
    if (response.ok) {
      const body = (await response.json()) as { data?: { url?: string } };
      const raw = body.data?.url;
      if (raw) {
        authorizeUrl = new URL(raw);
      }
    }
  } catch {
    authorizeUrl = null;
  }

  if (!authorizeUrl) {
    return NextResponse.redirect(
      siteUrl("/login?error=oauth_failed", request),
    );
  }

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set(
    OAUTH_STATE_COOKIE,
    state,
    OAUTH_STATE_COOKIE_OPTIONS,
  );
  return response;
}
