const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const oneDecimal = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

/**
 * Uzbek convention: thin space between thousands, comma for decimals.
 * Browsers disagree on `uz-UZ` grouping, so the separators are set by hand.
 */
const uzSeparators = (text: string) => text.replace(/,/g, '\u00a0').replace('.', ',')

/** 59010 → "59 010" */
export const formatInt = (value: number) => uzSeparators(integer.format(Math.round(value)))

/** 195.2 → "195,2" */
export const formatDecimal = (value: number) => uzSeparators(oneDecimal.format(value))

/** 82.35 → "82%" */
export const formatPercent = (value: number) => `${Math.round(value)}%`

/**
 * So'm → compact label with unit: "2,8 trln", "640 mlrd", "500 mln".
 * Returns the number and unit apart so the UI can style the unit.
 */
export function compactSom(value: number): { value: string; unit: 'trln' | 'mlrd' | 'mln' | '' } {
  if (value >= 1e12) return { value: formatDecimal(value / 1e12), unit: 'trln' }
  if (value >= 1e9) return { value: formatDecimal(value / 1e9), unit: 'mlrd' }
  if (value >= 1e6) return { value: formatInt(value / 1e6), unit: 'mln' }
  return { value: formatInt(value), unit: '' }
}

/** Safe share in percent. */
export const percentOf = (part: number, total: number) => (total > 0 ? (100 * part) / total : 0)
