import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

export const SESSION_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Host-porto_session"
    : "porto_session";

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 604800,
} as const;

export interface AdminSession {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
}

const VERSION = "v1";
const AAD = Buffer.from("porto_session:v1", "utf8");
const IV_BYTES = 12;
const TAG_BYTES = 16;

function encryptionKey(): Buffer {
  const raw = process.env.SESSION_ENCRYPTION_KEY;
  if (!raw) {
    throw new Error("SESSION_ENCRYPTION_KEY is not set");
  }
  const key = Buffer.from(raw, "base64");
  if (key.length !== 32) {
    throw new Error("SESSION_ENCRYPTION_KEY must decode to 32 bytes");
  }
  return key;
}

export function sealSession(session: AdminSession): string {
  const key = encryptionKey();
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(AAD);
  const plaintext = JSON.stringify({
    a: session.accessToken,
    r: session.refreshToken,
    e: session.accessExpiresAt,
  });
  const ciphertext = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  return [
    VERSION,
    iv.toString("base64url"),
    ciphertext.toString("base64url"),
    tag.toString("base64url"),
  ].join(".");
}

export function openSession(value: string | undefined): AdminSession | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 4 || parts[0] !== VERSION) return null;

  try {
    const key = encryptionKey();
    const iv = Buffer.from(parts[1], "base64url");
    const ciphertext = Buffer.from(parts[2], "base64url");
    const tag = Buffer.from(parts[3], "base64url");
    if (iv.length !== IV_BYTES || tag.length !== TAG_BYTES) return null;

    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAAD(AAD);
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]).toString("utf8");
    const parsed = JSON.parse(plaintext) as {
      a?: unknown;
      r?: unknown;
      e?: unknown;
    };
    if (
      typeof parsed.a !== "string" ||
      typeof parsed.r !== "string" ||
      typeof parsed.e !== "number" ||
      !Number.isFinite(parsed.e)
    ) {
      return null;
    }
    return {
      accessToken: parsed.a,
      refreshToken: parsed.r,
      accessExpiresAt: parsed.e,
    };
  } catch {
    return null;
  }
}
