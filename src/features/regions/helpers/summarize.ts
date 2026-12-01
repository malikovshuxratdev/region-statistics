import type { Region, RegionSummary } from '@/features/regions/types'
import { percentOf } from '@/shared/helpers'

export function summarizeRegion(region: Region): RegionSummary {
  const industryCount = region.projects.filter((p) => p.industry).length
  return {
    ...region,
    projectCount: region.projects.length,
    industryCount,
    industryShare: percentOf(industryCount, region.projects.length),
  }
}
