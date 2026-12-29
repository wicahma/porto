import { createHash } from "node:crypto";
import { backendFetch } from "./backend-fetch";
import type { AdminSession } from "./session";

interface RefreshResponse {
  data?: {
    access_token?: string;
    refresh_token?: string;
    expires_at?: string;
  };
}

const CACHE_MS = 30_000;
const inFlight = new Map<string, Promise<AdminSession | null>>();

function scheduleCleanup(key: string, promise: Promise<AdminSession | null>) {
  const timer = setTimeout(() => {
    if (inFlight.get(key) === promise) {
      inFlight.delete(key);
    }
  }, CACHE_MS);
  (timer as unknown as { unref?: () => void }).unref?.();
}

async function performRefresh(
  refreshToken: string,
): Promise<AdminSession | null> {
  try {
    const response = await backendFetch({
      method: "POST",
      path: "/api/auth/refresh",
      body: new TextEncoder().encode(
        JSON.stringify({ refresh_token: refreshToken }),
      ),
      contentType: "application/json",
    });
    if (!response.ok) return null;

    const body = (await response.json()) as RefreshResponse;
    const accessToken = body.data?.access_token;
    const nextRefreshToken = body.data?.refresh_token;
    const expiresAt = body.data?.expires_at
      ? Date.parse(body.data.expires_at)
      : Number.NaN;
    if (
      !accessToken ||
      !nextRefreshToken ||
      !Number.isFinite(expiresAt)
    ) {
      return null;
    }
    return {
      accessToken,
      refreshToken: nextRefreshToken,
      accessExpiresAt: Math.floor(expiresAt / 1000),
    };
  } catch {
    return null;
  }
}

export async function refreshSession(
  refreshToken: string,
): Promise<AdminSession | null> {
  const key = createHash("sha256").update(refreshToken).digest("hex");
  const existing = inFlight.get(key);
  if (existing) return existing;

  const promise = performRefresh(refreshToken);
  inFlight.set(key, promise);
  scheduleCleanup(key, promise);
  return promise;
}
