import { describe, it, expect } from 'vitest';
import { splitBill } from '../src/split';

describe('splitBill', () => {
  it('splits $100 evenly between 4 people', () => {
    const result = splitBill(100, 4);
    expect(result).toBe(25);
  });

  it('rounds fractional cents ($10 / 3 people)', () => {
    const result = splitBill(10, 3);
    expect(result).toBe(3.33);
  });

  it('throws when people is 0', () => {
    expect(() => splitBill(100, 0)).toThrow('greater');
  });

  // Added during the workshop after Claude scaffolds the groupDiscount feature
  it('does not apply group discount at exactly 5 people (boundary below threshold)', () => {
    expect(splitBill(100, 5, true)).toBe(20);
  });

  it('applies 5% group discount at exactly 6 people (boundary)', () => {
    // 100 / 6 = 16.6666..., * 0.95 = 15.8333..., rounded = 15.83
    expect(splitBill(100, 6, true)).toBe(15.83);
  });

  it('still works without the third arg (default false, no discount)', () => {
    expect(splitBill(100, 6)).toBe(16.67);
  });
});
