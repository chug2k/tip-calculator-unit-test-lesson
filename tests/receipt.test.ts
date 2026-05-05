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

  // INSTRUCTOR / WORKSHOP — Demo moment 6:
  // After Claude scaffolds the groupDiscount feature in splitBill, add a 6-person test here.
  // Example:
  //   items totaling $60, 0% tip, no code, 6 people
  //   without group discount: perPerson = 10
  //   with 5% group discount: perPerson = 9.5
  // Then break src/receipt.ts (e.g. comment out the `applyGroupDiscount: true` arg)
  // → splitBill unit tests stay green, this test goes red. The integration catch.
});
