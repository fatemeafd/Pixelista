import { describe, expect, it } from "vitest";
import { normalizeText } from "./normalizeText";

describe("normalizeText", () => {
  it("converts English text to lowercase", () => {
    expect(normalizeText("REACT")).toBe("react");
  });

  it("removes unnecessary whitespace", () => {
    expect(normalizeText("  React   CSS  ")).toBe("react css");
  });

  it("normalizes Arabic Ye and Kaf", () => {
    expect(normalizeText("كيميا")).toBe("کیمیا");
  });

  it("normalizes Persian half-spaces", () => {
    expect(normalizeText("نرم‌افزار")).toBe("نرم افزار");
  });

  it("removes diacritics", () => {
    expect(normalizeText("فَاطِمِه")).toBe("فاطمه");
  });

  it("normalizes Persian digits", () => {
    expect(normalizeText("۱۲۳")).toBe("123");
  });

  it("normalizes Arabic digits", () => {
    expect(normalizeText("١٢٣")).toBe("123");
  });

  it("removes tatweel characters", () => {
    expect(normalizeText("ســلام")).toBe("سلام");
  });

  it("handles empty strings", () => {
    expect(normalizeText("")).toBe("");
  });

  it("handles whitespace-only strings", () => {
    expect(normalizeText("   ")).toBe("");
  });
});