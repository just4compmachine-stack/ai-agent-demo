/**
 * Modern Discount Engine
 */
export function applyDiscount(subtotal: number, promoCode: string): number {
  if (promoCode === "WELCOME5") {
    return subtotal - 5; // Flat $5 off
  }
  
  // TODO: Add support for "PROMO10" (10% off the subtotal)
  
  return subtotal;
}