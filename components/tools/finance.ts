export const currencyOptions = [
  { code: 'USD', label: 'USD', symbol: '$' },
  { code: 'EUR', label: 'EUR', symbol: '€' },
  { code: 'GBP', label: 'GBP', symbol: '£' },
  { code: 'CAD', label: 'CAD', symbol: 'CA$' },
  { code: 'AUD', label: 'AUD', symbol: 'A$' },
  { code: 'CNY', label: 'CNY', symbol: '¥' },
] as const

export type CurrencyCode = (typeof currencyOptions)[number]['code']

export function getCurrencySymbol(currency: CurrencyCode) {
  return (
    currencyOptions.find((option) => option.code === currency)?.symbol ??
    currency
  )
}

export function formatMoney(value: number, currency: CurrencyCode) {
  const roundedValue = Math.abs(value) >= 1000 ? Math.round(value) : value

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: Number.isInteger(roundedValue) ? 0 : 2,
  }).format(roundedValue)
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}
