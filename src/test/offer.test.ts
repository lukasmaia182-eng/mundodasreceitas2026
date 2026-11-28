import { describe, expect, it } from "vitest";
import { conesOffer, offer, picolesOffer, pizzaboxOffer } from "@/lib/offer";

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

describe("PV1 Picoles Gourmet offer", () => {
  it("prices the basic plan at 19.90 and complete plan at 29.90 BRL", () => {
    expect(picolesOffer.currency).toBe("BRL");
    expect(picolesOffer.basic.price).toBe(19.9);
    expect(picolesOffer.complete.price).toBe(29.9);
  });
  it("includes over 100 recipes and 6 bonuses only in the complete plan", () => {
    expect(picolesOffer.recipeCount).toBe(100);
    expect(picolesOffer.basic.bonusCount).toBe(0);
    expect(picolesOffer.complete.bonusCount).toBe(6);
  });
  it("points basic and complete plans to the confirmed checkout URLs", () => {
    expect(picolesOffer.checkout.basic).toBe("https://app.zuptos.com.br/checkout/32a5e18b1b1fa1be");
    expect(picolesOffer.checkout.complete).toBe(
      "https://app.zuptos.com.br/checkout/3b9cfd8e67fd8249",
    );
  });
});

describe("PV2 Cones Trufados Recheados offer", () => {
  it("prices the basic plan at 19.90 and complete plan at 29.90 BRL", () => {
    expect(conesOffer.currency).toBe("BRL");
    expect(conesOffer.basic.price).toBe(19.9);
    expect(conesOffer.complete.price).toBe(29.9);
  });
  it("includes over 100 recipes and 6 bonuses only in the complete plan", () => {
    expect(conesOffer.recipeCount).toBe(100);
    expect(conesOffer.basic.bonusCount).toBe(0);
    expect(conesOffer.complete.bonusCount).toBe(6);
  });
  it("points basic and complete plans to the confirmed checkout URLs", () => {
    expect(conesOffer.checkout.basic).toBe("https://app.zuptos.com.br/checkout/cc53794e401e309a");
    expect(conesOffer.checkout.complete).toBe(
      "https://app.zuptos.com.br/checkout/ab8b46c3ec7765ca",
    );
  });
});

describe("PV3 PizzaBox Gourmet offer", () => {
  it("prices the basic plan at 19.90 and complete plan at 29.90 BRL", () => {
    expect(pizzaboxOffer.currency).toBe("BRL");
    expect(pizzaboxOffer.basic.price).toBe(19.9);
    expect(pizzaboxOffer.complete.price).toBe(29.9);
  });
  it("includes over 100 recipes and 6 bonuses only in the complete plan", () => {
    expect(pizzaboxOffer.recipeCount).toBe(100);
    expect(pizzaboxOffer.basic.bonusCount).toBe(0);
    expect(pizzaboxOffer.complete.bonusCount).toBe(6);
  });
  it("points basic and complete plans to the confirmed checkout URLs", () => {
    expect(pizzaboxOffer.checkout.basic).toBe(
      "https://app.zuptos.com.br/checkout/bc0f726e120753cf",
    );
    expect(pizzaboxOffer.checkout.complete).toBe(
      "https://app.zuptos.com.br/checkout/7b49d055568163cd",
    );
  });
});
