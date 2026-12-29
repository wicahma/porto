import { createHash, createHmac, randomBytes } from "node:crypto";

export interface BuildCanonicalInput {
  method: string;
  path: string;
  query: string;
  contentType: string;
  timestamp: string;
  nonce: string;
  body?: Uint8Array | string;
}

export interface SignHeadersInput {
  secret: string;
  method: string;
  url: URL;
  contentType?: string;
  body?: Uint8Array;
  now?: Date;
  nonce?: string;
}

function encodeRFC3986(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => {
    return "%" + char.charCodeAt(0).toString(16).toUpperCase();
  });
}

export function canonicalQuery(params: URLSearchParams): string {
  const pairs: [string, string][] = [];
  for (const [key, value] of params.entries()) {
    pairs.push([encodeRFC3986(key), encodeRFC3986(value)]);
  }
  pairs.sort(([keyA, valueA], [keyB, valueB]) => {
    if (keyA !== keyB) return keyA < keyB ? -1 : 1;
    if (valueA !== valueB) return valueA < valueB ? -1 : 1;
    return 0;
  });
  return pairs.map(([key, value]) => `${key}=${value}`).join("&");
}

export function buildCanonical({
  method,
  path,
  query,
  contentType,
  timestamp,
  nonce,
  body = new Uint8Array(),
}: BuildCanonicalInput): string {
  const bodyBytes =
    typeof body === "string" ? new TextEncoder().encode(body) : body;
  const bodySHA256 = createHash("sha256").update(bodyBytes).digest("hex");
  return [
    "PORTO-HMAC-SHA256",
    method,
    path,
    query,
    contentType,
    timestamp,
    nonce,
    bodySHA256,
  ].join("\n");
}

export function signHeaders({
  secret,
  method,
  url,
  contentType = "",
  body = new Uint8Array(),
  now = new Date(),
  nonce = randomBytes(16).toString("hex"),
}: SignHeadersInput): Record<string, string> {
  const timestamp = Math.floor(now.getTime() / 1000).toString();
  const canonical = buildCanonical({
    method,
    path: url.pathname,
    query: canonicalQuery(url.searchParams),
    contentType,
    timestamp,
    nonce,
    body,
  });
  const signature = createHmac("sha256", Buffer.from(secret, "utf8"))
    .update(canonical)
    .digest("hex");

  return {
    "X-Porto-Key-Id": "web",
    "X-Porto-Timestamp": timestamp,
    "X-Porto-Nonce": nonce,
    "X-Porto-Signature": signature,
  };
}
