import type { RegionSummary } from '@/features/regions/types'

/** The five map metrics of texnologik_karta.html, same order. */
export const METRIC_IDS = ['volume', 'companies', 'projectCount', 'accepted', 'industryShare'] as const

export type MetricId = (typeof METRIC_IDS)[number]

export const metricValue = (region: RegionSummary, metric: MetricId) => region[metric]

export const DEFAULT_METRIC: MetricId = 'volume'
