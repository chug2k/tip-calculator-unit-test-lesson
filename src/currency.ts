export type Currency = 'USD' | 'VND';

export function formatCurrency(amount: number, currency: string): string {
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
    const truncated = Math.round(amount);
    return '₫' + truncated.toLocaleString('en-US');
  }

  throw new Error(`unsupported currency: ${currency}`);
}
