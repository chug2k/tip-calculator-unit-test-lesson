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

export function groupDiscount(subtotal: number, people: number): number {
  if (people >= 6) {
    return Math.round(subtotal * 0.9 * 100) / 100;
  }
  return subtotal;
}
