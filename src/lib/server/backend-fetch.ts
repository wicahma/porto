import { signHeaders } from "./signature";

export interface BackendFetchOptions {
  method: string;
  path: string;
  query?: Record<string, string | number | undefined>;
  body?: Uint8Array;
  contentType?: string;
  accessToken?: string;
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 15000;

export async function backendFetch({
  method,
  path,
  query,
  body,
  contentType,
  accessToken,
  timeoutMs,
}: BackendFetchOptions): Promise<Response> {
  const base = process.env.API_URL ?? "http://127.0.0.1:8080";
  const secret = process.env.API_HMAC_KEY_WEB;
  if (!secret) {
    throw new Error("API_HMAC_KEY_WEB is not set");
  }

  const url = new URL(path, base);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined) continue;
      url.searchParams.append(key, String(value));
    }
  }

  const upperMethod = method.toUpperCase();
  const payload = body ?? new Uint8Array();
  const headers: Record<string, string> = signHeaders({
    secret,
    method: upperMethod,
    url,
    contentType: contentType ?? "",
    body: payload,
  });
  if (contentType) {
    headers["Content-Type"] = contentType;
  }
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return fetch(url, {
    method: upperMethod,
    headers,
    body: upperMethod === "GET" || upperMethod === "HEAD" ? undefined : (payload as BodyInit),
    cache: "no-store",
    signal: AbortSignal.timeout(timeoutMs ?? DEFAULT_TIMEOUT_MS),
  });
}
