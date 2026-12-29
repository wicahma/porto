import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { backendFetch } from "@/lib/server/backend-fetch";
import {
  OAUTH_STATE_COOKIE,
  OAUTH_STATE_COOKIE_OPTIONS,
} from "@/lib/server/oauth-state";
import {
  sealSession,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
} from "@/lib/server/session";
import { siteUrl } from "@/utils/helper/site-url";

function statesMatch(
  leftValue: string | undefined,
  rightValue: string | undefined,
): boolean {
  if (!leftValue || !rightValue) return false;
  const left = Buffer.from(leftValue);
  const right = Buffer.from(rightValue);
  return left.length === right.length && timingSafeEqual(left, right);
}

function redirectWithClearedState(
  request: NextRequest,
  path: string,
): NextResponse {
  const response = NextResponse.redirect(siteUrl(path, request));
  response.cookies.set(OAUTH_STATE_COOKIE, "", {
    ...OAUTH_STATE_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return response;
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);

  if (url.searchParams.get("error")) {
    return redirectWithClearedState(request, "/login?error=oauth_failed");
  }

  const state = url.searchParams.get("state") ?? undefined;
  const savedState = request.cookies.get(OAUTH_STATE_COOKIE)?.value;
  if (!statesMatch(state, savedState)) {
    return redirectWithClearedState(
      request,
      "/login?error=state_mismatch",
    );
  }

  const code = url.searchParams.get("code") ?? "";
  let failure = "oauth_failed";

  try {
    const response = await backendFetch({
      method: "POST",
      path: "/api/auth/github/exchange",
      body: new TextEncoder().encode(JSON.stringify({ code })),
      contentType: "application/json",
    });

    if (response.status === 401) {
      failure = "unauthorized";
    } else if (response.ok) {
      const body = (await response.json()) as {
        data?: {
          access_token?: string;
          refresh_token?: string;
          expires_at?: string;
        };
      };
      const accessToken = body.data?.access_token;
      const refreshToken = body.data?.refresh_token;
      const expiresAt = body.data?.expires_at
        ? Date.parse(body.data.expires_at)
        : Number.NaN;
      if (
        accessToken &&
        refreshToken &&
        Number.isFinite(expiresAt)
      ) {
        const sealed = sealSession({
          accessToken,
          refreshToken,
          accessExpiresAt: Math.floor(expiresAt / 1000),
        });
        const redirect = NextResponse.redirect(
          siteUrl("/admin/dashboard", request),
        );
        redirect.cookies.set(SESSION_COOKIE, sealed, SESSION_COOKIE_OPTIONS);
        redirect.cookies.set(OAUTH_STATE_COOKIE, "", {
          ...OAUTH_STATE_COOKIE_OPTIONS,
          maxAge: 0,
        });
        return redirect;
      }
    }
  } catch {
    failure = "oauth_failed";
  }

  return redirectWithClearedState(request, `/login?error=${failure}`);
}
