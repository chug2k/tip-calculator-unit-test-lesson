import { describe, it, expect } from 'vitest';
import { splitBill } from '../src/split';

// INSTRUCTOR: remove `.skip` when round 1 begins (~0:18)
describe.skip('splitBill', () => {
  it('splits $100 evenly between 4 people', () => {
    const result = splitBill(100, 4);
    expect(result).toBe(0); // TODO: replace 0 with the right answer
  });

  it('rounds fractional cents ($10 / 3 people)', () => {
    const result = splitBill(10, 3);
    expect(result).toBe(0); // TODO: round to nearest cent
  });

  it('throws when people is 0', () => {
    // TODO: assert that splitBill(100, 0) throws an error
    // hint: you'll need an arrow function — expect(() => yourCall).toThrow()
    expect.fail('TODO: replace this with a real assertion');
  });
});
