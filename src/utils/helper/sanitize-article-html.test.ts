/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { sanitizeArticleHtml } from "@/utils/helper/sanitize-article-html";

describe("sanitizeArticleHtml", () => {
  test("strips scripts, event handlers and javascript URLs", () => {
    const dirty =
      '<h2 onclick="x()">T</h2><script>1</script><a href="javascript:alert(1)">x</a><pre><code class="language-go">a</code></pre><table><tr><td colspan="2">y</td></tr></table>';
    const clean = sanitizeArticleHtml(dirty);

    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("<script");
    expect(clean).not.toContain("javascript:");
    expect(clean).toContain("language-go");
    expect(clean).toContain('colspan="2"');
  });

  test("adds rel to links and keeps safe styles", () => {
    const clean = sanitizeArticleHtml(
      '<a href="https://example.com" target="_blank">x</a><p style="text-align: center; color: #ff0000">y</p>',
    );
    expect(clean).toContain('rel="noopener noreferrer"');
    expect(clean).toContain("text-align:center");
    expect(clean).toContain("color:#ff0000");
  });

  test("only allows https images", () => {
    const clean = sanitizeArticleHtml(
      '<img src="http://example.com/a.png" alt="a"><img src="https://example.com/b.png" alt="b">',
    );
    expect(clean).not.toContain("http://example.com/a.png");
    expect(clean).toContain("https://example.com/b.png");
  });
});
