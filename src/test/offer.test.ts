import { describe, expect, it } from "vitest";
import { offer } from "@/lib/offer";

describe("Confirmed offer", () => {
  it("prices the basic plan at 10 Brazilian reais", () => {
    expect(offer.basic.price).toBe(10);
    expect(offer.currency).toBe("BRL");
  });
  it("prices the complete plan at 29.90 Brazilian reais", () => {
    expect(offer.complete.price).toBe(29.9);
  });
  it("includes 30 recipes", () => {
    expect(offer.recipeCount).toBe(30);
  });
  it("does not include complementary bonuses in the basic plan", () => {
    expect(offer.basic.bonusCount).toBe(0);
  });
  it("includes all six bonuses in the complete plan", () => {
    expect(offer.complete.bonusCount).toBe(6);
  });
});