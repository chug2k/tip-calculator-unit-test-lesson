export function splitBill(
  total: number,
  people: number,
  applyGroupDiscount = false,
): number {
  if (people <= 0) {
    throw new Error('people must be greater than 0');
  }
  const perPerson = total / people;
  if (applyGroupDiscount && people >= 6) {
    return Math.round(perPerson * 0.95 * 100) / 100;
  }
  return Math.round(perPerson * 100) / 100;
}
