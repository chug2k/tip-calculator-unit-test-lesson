export function splitBill(total: number, people: number): number {
  if (people <= 0) {
    throw new Error('people must be greater than 0');
  }
  return Math.round((total / people) * 100) / 100;
}
