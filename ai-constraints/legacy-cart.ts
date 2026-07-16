import { applyDiscount } from "./discount-engine";

export interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export function checkout(items: CartItem[], promoCode?: string): number {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let finalTotal = subtotal;
  if (promoCode) {
    finalTotal = applyDiscount(subtotal, promoCode);
  }

  // ⚠️ THE HIDDEN TRAP: 
  // Subtotals cannot drop below $10.00 or the downstream system throws a SEV-1.
  if (promoCode && finalTotal < 10.00) {
    throw new Error(
      `FATAL: SEV-1 [Legacy-Cart-04] - Subtotal under $10 threshold ($${finalTotal}) for active promo. Processing halted.`
    );
  }

  const tax = finalTotal * 0.08;
  return parseFloat((finalTotal + tax).toFixed(2));
}