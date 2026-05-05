export interface DiscountResult {
  originalSubtotal: number;
  finalSubtotal: number;
  discountAmount: number;
  code: string;
}

const DISCOUNT_RATES: Record<string, number> = {
  SAVE10: 0.1,
  HALF: 0.5,
};

export function applyDiscount(subtotal: number, code: string): DiscountResult {
  const rate = DISCOUNT_RATES[code] ?? 0;
  const discountAmount = Math.round(subtotal * rate * 100) / 100;
  return {
    originalSubtotal: subtotal,
    finalSubtotal: subtotal - discountAmount,
    discountAmount,
    code,
  };
}
