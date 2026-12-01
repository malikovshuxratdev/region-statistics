import type { RegionSummary } from '@/features/regions/types'

/** The map metrics of texnologik_karta_geo_v6.html, same order. */
export const METRIC_IDS = [
  'volume',
  'companies',
  'projectCount',
  'accepted',
  'innovation',
  'output',
  'rd',
  'industryShare',
  'scienceIndex',
  'scienceTopics',
] as const

export type MetricId = (typeof METRIC_IDS)[number]

/** Metrics measured in mlrd so'm for 2024 (Stat.uz, innovatsion faoliyat). */
export const INNOVATION_METRICS: readonly MetricId[] = ['innovation', 'output', 'rd']

export const metricValue = (region: RegionSummary, metric: MetricId) => region[metric]

export const DEFAULT_METRIC: MetricId = 'volume'
