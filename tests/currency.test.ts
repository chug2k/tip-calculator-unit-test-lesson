import { describe, it, expect } from 'vitest';
import { formatCurrency } from '../src/currency';

// each row is: [amount, currency, expected formatted string]
const cases: Array<[number, string, string]> = [
  [1234.5,  'USD', '$1,234.50'],
  [0,       'USD', '$0.00'],
  [1234.5,  'VND', '₫1,235'],     // no cents, rounds — uncovered the Math.floor bug!
  [-50,     'USD', '-$50.00'],    // handles negatives
  [1000000, 'USD', '$1,000,000.00'], // very large
];

describe('formatCurrency', () => {
  it.each(cases)('formats %s %s as %s', (amount, currency, expected) => {
    expect(formatCurrency(amount, currency)).toBe(expected);
  });
});
