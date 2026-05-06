import { describe, it, expect } from 'vitest';
import { applyDiscount, groupDiscount } from '../src/discount';

// INSTRUCTOR: remove `.skip` when discount round begins
describe.skip('applyDiscount', () => {
  it('returns the full breakdown for SAVE10 on $100', () => {
    expect(applyDiscount(100, 'SAVE10')).toEqual({
      // TODO: fill in the four expected fields
      // hint: { originalSubtotal, finalSubtotal, discountAmount, code }
      // SAVE10 is a 10% discount
    });
  });

  it('applies HALF correctly', () => {
    const result = applyDiscount(200, 'HALF');
    expect(result.finalSubtotal).toBe(0);   // TODO
    expect(result.discountAmount).toBe(0);  // TODO
  });

  it('leaves the subtotal unchanged for an unknown code', () => {
    const result = applyDiscount(100, 'NOTACODE');
    expect(result.finalSubtotal).toBe(0); // TODO
    expect(result.discountAmount).toBe(0); // TODO
  });
});

describe('groupDiscount', () => {
  it('returns the subtotal unchanged for groups smaller than 6', () => {
    expect(groupDiscount(100, 5)).toBe(100);
  });

  it('applies 10% off when the group is exactly 6', () => {
    expect(groupDiscount(100, 6)).toBe(90);
  });

  it('applies 10% off when the group is larger than 6', () => {
    expect(groupDiscount(200, 8)).toBe(180);
  });
});
