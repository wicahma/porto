/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import {
  buildCanonical,
  canonicalQuery,
  signHeaders,
} from "@/lib/server/signature";

const SECRET = "porto-test-secret-0123456789abcdef";
const TIMESTAMP = "1798761600";
const NONCE = "000102030405060708090a0b0c0d0e0f";

describe("signature canonical query", () => {
  test("vector A query is re-encoded and sorted", () => {
    const params = new URLSearchParams(
      "page=1&limit=50&search=go+lang&category=DevOps+%26+Infrastructure",
    );
    expect(canonicalQuery(params)).toBe(
      "category=DevOps%20%26%20Infrastructure&limit=50&page=1&search=go%20lang",
    );
  });

  test("sorts keys and repeated values", () => {
    expect(canonicalQuery(new URLSearchParams("b=2&a=1&a=0&c=%20"))).toBe(
      "a=0&a=1&b=2&c=%20",
    );
  });
});

describe("signHeaders vectors", () => {
  test("vector A", () => {
    const headers = signHeaders({
      secret: SECRET,
      method: "GET",
      url: new URL(
        "http://localhost:8080/api/articles?page=1&limit=50&search=go+lang&category=DevOps+%26+Infrastructure",
      ),
      contentType: "",
      body: new Uint8Array(),
      now: new Date(Number(TIMESTAMP) * 1000),
      nonce: NONCE,
    });
    expect(headers["X-Porto-Signature"]).toBe(
      "4aefba8e5dcb8c025683fa2db440488b2938687f163d05c636cc8b4d8434b316",
    );
    expect(headers["X-Porto-Timestamp"]).toBe(TIMESTAMP);
    expect(headers["X-Porto-Nonce"]).toBe(NONCE);
    expect(headers["X-Porto-Key-Id"]).toBe("web");
  });

  test("vector B", () => {
    const body = new TextEncoder().encode(
      '{"title":"Hello","content":"<p>x</p>"}',
    );
    const headers = signHeaders({
      secret: SECRET,
      method: "POST",
      url: new URL("http://localhost:8080/api/articles"),
      contentType: "application/json",
      body,
      now: new Date(Number(TIMESTAMP) * 1000),
      nonce: NONCE,
    });
    expect(headers["X-Porto-Signature"]).toBe(
      "7005771714eb7dc987692987c3060cc0bbee0f066cd88caf8829825e65fc322d",
    );
  });

  test("vector C preserves escaped path", () => {
    const headers = signHeaders({
      secret: SECRET,
      method: "GET",
      url: new URL("http://localhost:8080/api/articles/slug/caf%C3%A9"),
      contentType: "",
      body: new Uint8Array(),
      now: new Date(Number(TIMESTAMP) * 1000),
      nonce: NONCE,
    });
    expect(headers["X-Porto-Signature"]).toBe(
      "8ab09dc1de4178cf5240dea6502f0f08a41604ec8ab4888ba5b721f664164acf",
    );
  });

  test("buildCanonical has no trailing newline", () => {
    const canonical = buildCanonical({
      method: "GET",
      path: "/api/articles",
      query: "",
      contentType: "",
      timestamp: TIMESTAMP,
      nonce: NONCE,
      body: new Uint8Array(),
    });
    expect(canonical.endsWith("\n")).toBe(false);
    expect(canonical.split("\n")).toHaveLength(8);
  });
});
