import { describe, it, expect } from 'vitest';
import { applyDiscount } from '../src/discount';

describe('applyDiscount', () => {
  it('returns the full breakdown for SAVE10 on $100', () => {
    expect(applyDiscount(100, 'SAVE10')).toEqual({
      originalSubtotal: 100,
      finalSubtotal: 90,
      discountAmount: 10,
      code: 'SAVE10',
    });
  });

  it('applies HALF correctly', () => {
    const result = applyDiscount(200, 'HALF');
    expect(result.finalSubtotal).toBe(100);
    expect(result.discountAmount).toBe(100);
  });

  it('leaves the subtotal unchanged for an unknown code', () => {
    const result = applyDiscount(100, 'NOTACODE');
    expect(result.finalSubtotal).toBe(100);
    expect(result.discountAmount).toBe(0);
  });
});
