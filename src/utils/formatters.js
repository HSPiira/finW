import { currencySymbolMap } from '../data/constants'

export const parseNumericValue = (value) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }

  if (typeof value !== 'string') {
    return null
  }

  // Remove currency symbols and whitespace
  const cleaned = value.replace(/[^0-9.-]/g, '')

  // Validate format: optional minus, digits, optional single decimal
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return null
  }

  const parsed = parseFloat(cleaned)
  return Number.isFinite(parsed) ? parsed : null
}

export const formatCompactNumber = (value) => {
  if (value === null || !Number.isFinite(value)) {
    return '—'
  }

  const absValue = Math.abs(value)

  if (absValue >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)}B`
  }

  if (absValue >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`
  }

  if (absValue >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`
  }

  return value.toFixed(2)
}

export const resolveCurrencySymbol = (record, rawValue) => {
  // Try to get from record currency field
  if (record.currency && currencySymbolMap[record.currency]) {
    return currencySymbolMap[record.currency]
  }

  // Try to extract from the value string
  if (typeof rawValue === 'string') {
    const extracted = rawValue.trim().match(/^[^\d-.,]+/)
    if (extracted && extracted[0]) {
      return extracted[0]
    }
  }

  // Default to USD
  return '$'
}

export const formatFinancialMetric = (value, record) => {
  const numericValue = parseNumericValue(value)

  if (numericValue === null) {
    return value ?? '—'
  }

  const symbol = resolveCurrencySymbol(record, value)
  return `${symbol}${formatCompactNumber(numericValue)}`
}

export const formatPeriod = (value) => {
  if (typeof value !== 'string') {
    return value ?? '—'
  }

  const isoMatch = value.match(/^(\d{4})-(\d{2})$/)
  if (!isoMatch) {
    return value
  }

  const [, year, month] = isoMatch

  // Use year/month directly to avoid timezone issues
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthIndex = parseInt(month, 10) - 1

  if (monthIndex < 0 || monthIndex > 11) {
    return value
  }

  return `${monthNames[monthIndex]} ${year}`
}
