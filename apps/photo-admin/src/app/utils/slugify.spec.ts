import { describe, expect, it } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("lowercases and replaces spaces with hyphens", () => {
    expect(slugify("Autumn in the Valley")).toBe("autumn-in-the-valley");
  });

  it("strips punctuation and collapses repeated separators", () => {
    expect(slugify("  Hello,   World! — 2026? ")).toBe("hello-world-2026");
  });

  it("returns empty string for blank input", () => {
    expect(slugify("   ")).toBe("");
  });
});
