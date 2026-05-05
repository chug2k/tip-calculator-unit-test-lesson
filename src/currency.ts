export type Currency = 'USD' | 'VND';

export function formatCurrency(amount: number, currency: Currency): string {
  if (currency === 'USD') {
    const rounded = Math.round(amount * 100) / 100;
    const isNegative = rounded < 0;
    const abs = Math.abs(rounded);
    const formatted = abs.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return (isNegative ? '-$' : '$') + formatted;
  }

  if (currency === 'VND') {
    // DEMO BUG TARGET — should be Math.round, ships as Math.floor on purpose.
    // Participants discover this in demo moment 4 when their VND row fails.
    const truncated = Math.floor(amount);
    return '₫' + truncated.toLocaleString('en-US');
  }

  throw new Error(`unsupported currency: ${currency}`);
}
