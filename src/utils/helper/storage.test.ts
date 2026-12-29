/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { getStorageFileUrl } from "@/utils/helper/storage";

describe("getStorageFileUrl", () => {
  test("maps storage keys to /files", () => {
    expect(getStorageFileUrl("articles/1_a_b.webp")).toBe(
      "/files/articles/1_a_b.webp",
    );
  });

  test("keeps absolute and leading-slash paths", () => {
    expect(getStorageFileUrl("/media/x.jpg")).toBe("/media/x.jpg");
    expect(getStorageFileUrl("https://x/y.png")).toBe("https://x/y.png");
    expect(getStorageFileUrl("http://x/y.png")).toBe("http://x/y.png");
  });

  test("empty values return an empty string", () => {
    expect(getStorageFileUrl("")).toBe("");
    expect(getStorageFileUrl(null)).toBe("");
    expect(getStorageFileUrl(undefined)).toBe("");
  });
});
