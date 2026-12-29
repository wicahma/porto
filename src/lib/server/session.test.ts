/// <reference types="bun" />
import { afterEach, describe, expect, test } from "bun:test";
import {
  openSession,
  sealSession,
  type AdminSession,
} from "@/lib/server/session";

const KEY_ONE = Buffer.alloc(32, 7).toString("base64");
const KEY_TWO = Buffer.alloc(32, 9).toString("base64");

const SESSION: AdminSession = {
  accessToken: "access-token",
  refreshToken: "refresh-token",
  accessExpiresAt: 1798761600,
};

afterEach(() => {
  process.env.SESSION_ENCRYPTION_KEY = KEY_ONE;
});

describe("session seal/open", () => {
  test("round trips", () => {
    process.env.SESSION_ENCRYPTION_KEY = KEY_ONE;
    const sealed = sealSession(SESSION);
    expect(sealed.startsWith("v1.")).toBe(true);
    expect(sealed.split(".")).toHaveLength(4);
    expect(openSession(sealed)).toEqual(SESSION);
  });

  test("altered ciphertext character returns null", () => {
    process.env.SESSION_ENCRYPTION_KEY = KEY_ONE;
    const sealed = sealSession(SESSION);
    const parts = sealed.split(".");
    const first = parts[2].startsWith("A") ? "B" : "A";
    parts[2] = first + parts[2].slice(1);
    expect(openSession(parts.join("."))).toBeNull();
  });

  test("wrong key returns null", () => {
    process.env.SESSION_ENCRYPTION_KEY = KEY_ONE;
    const sealed = sealSession(SESSION);
    process.env.SESSION_ENCRYPTION_KEY = KEY_TWO;
    expect(openSession(sealed)).toBeNull();
  });

  test("garbage and empty values return null", () => {
    process.env.SESSION_ENCRYPTION_KEY = KEY_ONE;
    expect(openSession(undefined)).toBeNull();
    expect(openSession("")).toBeNull();
    expect(openSession("v1.a.b")).toBeNull();
    expect(openSession("v2.a.b.c")).toBeNull();
  });
});
