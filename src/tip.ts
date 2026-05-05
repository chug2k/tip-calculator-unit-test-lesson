export function calculateTip(subtotal: number, percent: number): number {
  return subtotal * (percent / 100);
}
