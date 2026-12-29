const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function formatFaNumber(value: number | string): string {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value);
  return n
    .toLocaleString('en-US', { maximumFractionDigits: 2 })
    .replace(/,/g, '٬')
    .replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatFaPrice(price: number | string): string {
  return Number(price) > 0 ? `${formatFaNumber(price)} تومان` : 'رایگان';
}
