import { calculateTip } from './tip';
import { splitBill } from './split';
import { applyDiscount } from './discount';

export interface Item {
  name: string;
  price: number;
}

export interface Receipt {
  subtotal: number;
  discountAmount: number;
  tipAmount: number;
  total: number;
  perPerson: number;
}

export function calculateReceipt(
  items: Item[],
  tipPercent: number,
  discountCode: string,
  people: number,
): Receipt {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discount = applyDiscount(subtotal, discountCode);
  const afterDiscount = discount.finalSubtotal;
  const tipAmount = Math.round(calculateTip(afterDiscount, tipPercent) * 100) / 100;
  const total = Math.round((afterDiscount + tipAmount) * 100) / 100;
  const perPerson = splitBill(total, people, true);

  return {
    subtotal,
    discountAmount: discount.discountAmount,
    tipAmount,
    total,
    perPerson,
  };
}
