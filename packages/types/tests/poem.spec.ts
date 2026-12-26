import { describe, expect, it } from "vitest";
import { PhotoIdSchema } from "../src/poem";

describe("PhotoIdSchema", () => {
  it("coerces empty string, null, and undefined to null", () => {
    expect(PhotoIdSchema.parse("")).toBeNull();
    expect(PhotoIdSchema.parse(null)).toBeNull();
    expect(PhotoIdSchema.parse(undefined)).toBeNull();
  });

  it("coerces positive numeric strings and numbers", () => {
    expect(PhotoIdSchema.parse("42")).toBe(42);
    expect(PhotoIdSchema.parse(7)).toBe(7);
  });

  it("rejects NaN, non-numeric strings, and non-positive numbers", () => {
    expect(PhotoIdSchema.safeParse(Number.NaN).success).toBe(false);
    expect(PhotoIdSchema.safeParse("abc").success).toBe(false);
    expect(PhotoIdSchema.safeParse(0).success).toBe(false);
    expect(PhotoIdSchema.safeParse(-3).success).toBe(false);
  });
});
