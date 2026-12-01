import { type MetricId, metricValue } from '@/features/regions/constants'
import type { RegionSummary } from '@/features/regions/types'
import { formatDecimal, formatInt } from '@/shared/helpers'

/** Same precision as the source page: share and volume with one decimal. */
export function formatValue(value: number, metric: MetricId) {
  if (metric === 'industryShare') return `${formatDecimal(value)}%`
  if (metric === 'volume') return formatDecimal(value)
  return formatInt(value)
}

export const formatMetric = (region: RegionSummary, metric: MetricId) => formatValue(metricValue(region, metric), metric)
