
import { describe, expect, it } from "vitest";
import { matchesSearch } from "./matchesSearch";

describe("matchesSearch", () => {
  it("matches an empty query", () => {
    expect(matchesSearch("React", "")).toBe(true);
  });

  it("ignores English letter casing", () => {
    expect(matchesSearch("React", "react")).toBe(true);
  });

  it("normalizes Arabic and Persian characters", () => {
    expect(matchesSearch("كيميا", "کیمیا")).toBe(true);
  });

  it("matches multiple query words", () => {
    expect(
      matchesSearch("React TypeScript", "React TypeScript")
    ).toBe(true);
  });

  it("matches words in a different order", () => {
    expect(
      matchesSearch("React TypeScript", "TypeScript React")
    ).toBe(true);
  });

  it("matches text without spaces", () => {
    expect(
      matchesSearch("فروشگاه اینترنتی", "فروشگاهاینترنتی")
    ).toBe(true);
  });

  it("handles Persian zero-width non-joiners", () => {
    expect(matchesSearch("پروژه‌ها", "پروژه ها")).toBe(true);
  });

  it("rejects an unrelated query", () => {
    expect(matchesSearch("React", "banana")).toBe(false);
  });

  it("rejects partially matching multi-word queries", () => {
    expect(
      matchesSearch("React TypeScript", "React banana")
    ).toBe(false);
  });

  it("normalizes Persian digits", () => {
    expect(matchesSearch("نسخه ۲", "نسخه 2")).toBe(true);
  });
});
