import { describe, it, expect } from 'vitest';
import { calculateReceipt } from '../src/receipt';

describe('calculateReceipt (integration)', () => {
  it('computes a $68 receipt with 15% tip split 4 ways', () => {
    const items = [
      { name: 'Pizza',  price: 30 },
      { name: 'Burger', price: 20 },
      { name: 'Salad',  price: 10 },
      { name: 'Drink',  price:  8 },
    ];
    expect(calculateReceipt(items, 15, '', 4)).toEqual({
      subtotal: 68,
      discountAmount: 0,
      tipAmount: 10.2,
      total: 78.2,
      perPerson: 19.55,
    });
  });

  it('applies SAVE10 discount before computing tip', () => {
    const items = [{ name: 'Burger', price: 100 }];
    const result = calculateReceipt(items, 10, 'SAVE10', 1);
    expect(result.subtotal).toBe(100);
    expect(result.discountAmount).toBe(10);
    expect(result.tipAmount).toBe(9);     // 10% of 90
    expect(result.total).toBe(99);
    expect(result.perPerson).toBe(99);
  });

  // INSTRUCTOR — Demo 6: see README.md "Demo 6 — exact instructor playbook" for the full
  // step-by-step. Quick version: after Claude adds `applyGroupDiscount` as the third
  // param to splitBill, add this test, run all green, then introduce the bug.
  //
  //   it('applies 5% group discount when 6+ people split', () => {
  //     const items = [{ name: 'Pizza', price: 60 }];
  //     const result = calculateReceipt(items, 0, '', 6);
  //     expect(result.perPerson).toBe(9.5); // 60/6 = 10, with 5% off = 9.5
  //   });
});
