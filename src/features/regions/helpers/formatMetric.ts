import { type MetricId, metricValue } from '@/features/regions/constants'
import type { RegionSummary } from '@/features/regions/types'
import { formatDecimal, formatInt } from '@/shared/helpers'

/** Same precision as the source page: share, volume and the 2024 innovation sums with one decimal. */
export function formatValue(value: number, metric: MetricId) {
  if (metric === 'industryShare') return `${formatDecimal(value)}%`
  if (metric === 'scienceIndex') return value.toFixed(2).replace('.', ',')
  if (metric === 'companies' || metric === 'projectCount' || metric === 'accepted' || metric === 'scienceTopics') {
    return formatInt(value)
  }
  return formatDecimal(value)
}

export const formatMetric = (region: RegionSummary, metric: MetricId) => formatValue(metricValue(region, metric), metric)
