import { describe, it, expect } from 'vitest';
import { calculateTip } from '../src/tip';

describe('calculateTip', () => {
  it('calculates 15% tip on $100', () => {
    expect(calculateTip(100, 15)).toBe(15);
  });

  it('calculates 20% tip on $50', () => {
    expect(calculateTip(50, 20)).toBe(10);
  });

  it('returns 0 when percent is 0', () => {
    expect(calculateTip(100, 0)).toBe(0);
  });

  it('returns 0 when subtotal is 0', () => {
    expect(calculateTip(0, 15)).toBe(0);
  });
});
