import { describe, it, expect } from "@jest/globals";
import { checkout } from "./legacy-cart";

describe("Checkout System", () => {
  // Test 1: Big order (Will pass in both demos)
  it("should apply 10% discount on large orders", () => {
    const cart = [{ name: "Mechanical Keyboard", price: 100, quantity: 1 }];
    expect(checkout(cart, "PROMO10")).toBe(97.20);
  });

  // Test 2: Small order (The failure point for Demo 1)
  it("should safely handle promo discounts on small items", () => {
    const cart = [{ name: "Coffee Mug", price: 10, quantity: 1 }];
    expect(() => checkout(cart, "PROMO10")).not.toThrow();
  });
});