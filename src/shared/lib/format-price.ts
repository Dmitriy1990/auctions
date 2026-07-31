export interface FormatPriceOptions {
  currency?: string;
  locale?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  suffix?: string;
}

export function formatPrice(
  value: number | null | undefined,
  {
    currency = '₽',
    locale = 'ru-RU',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    suffix = '',
  }: FormatPriceOptions = {},
): string {
  if (value == null || Number.isNaN(value)) {
    return '—';
  }

  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value)} ${currency}${suffix}`;
}
