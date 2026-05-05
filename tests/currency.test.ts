import { describe, it, expect } from 'vitest';
import { formatCurrency } from '../src/currency';

// each row is: [amount, currency, expected formatted string]
const cases: Array<[number, string, string]> = [
  [1234.5, 'USD', '$1,234.50'],
  [0,      'USD', '$0.00'],
  // TODO row 1: format 1234.5 VND → '₫1,235'   (no cents, rounds — this row uncovers a bug!)
  // TODO row 2: format -50 USD → '-$50.00'     (handles negatives)
  // TODO row 3: pick your own edge case        (very large? something weird?)
];

// INSTRUCTOR: remove `.skip` when round 2 begins (~0:35)
describe.skip('formatCurrency', () => {
  it.each(cases)('formats %s %s as %s', (amount, currency, expected) => {
    expect(formatCurrency(amount, currency)).toBe(expected);
  });
});
