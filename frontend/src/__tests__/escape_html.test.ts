import { describe, expect, it } from "vitest";
import { escapeHtml, isSafeHttpsUrl } from "../utils/escape_html.ts";

describe("escapeHtml & isSafeHttpsUrl security utilities", () => {
  it("escapes all HTML special characters to prevent XSS in innerHTML", () => {
    const malicious = `<img src="x" onerror='alert("xss")' /> & <b>bold</b>`;
    const escaped = escapeHtml(malicious);
    expect(escaped).not.toContain("<");
    expect(escaped).not.toContain(">");
    expect(escaped).toBe(
      "&lt;img src=&quot;x&quot; onerror=&#39;alert(&quot;xss&quot;)&#39; /&gt; &amp; &lt;b&gt;bold&lt;/b&gt;",
    );
  });

  it("handles null, undefined, and non-string values safely", () => {
    expect(escapeHtml(null)).toBe("");
    expect(escapeHtml(undefined)).toBe("");
    expect(escapeHtml(42)).toBe("42");
  });

  it("allows only valid https:// URLs for external document links", () => {
    expect(isSafeHttpsUrl("https://eur-lex.europa.eu/eli/reg/2024/1689/oj")).toBe(true);
    expect(isSafeHttpsUrl("http://insecure.example.org/doc.pdf")).toBe(false);
    expect(isSafeHttpsUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpsUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeHttpsUrl("/relative/path")).toBe(false);
    expect(isSafeHttpsUrl("")).toBe(false);
    expect(isSafeHttpsUrl(undefined)).toBe(false);
  });
});
