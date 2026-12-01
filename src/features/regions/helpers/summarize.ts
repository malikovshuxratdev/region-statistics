import type { Region, RegionSummary } from '@/features/regions/types'
import type { RegionScience } from '@/features/science/types'
import { percentOf } from '@/shared/helpers'

export function summarizeRegion(region: Region, science?: RegionScience): RegionSummary {
  const industryCount = region.projects.filter((p) => p.industry).length
  return {
    ...region,
    projectCount: region.projects.length,
    industryCount,
    industryShare: percentOf(industryCount, region.projects.length),
    science,
    scienceIndex: science?.index ?? 0,
    scienceTopics: science?.topics ?? 0,
  }
}
