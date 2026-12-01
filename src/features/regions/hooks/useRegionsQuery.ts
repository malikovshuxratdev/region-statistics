import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

import { regionsApi } from '@/features/regions/api'
import { summarizeRegion } from '@/features/regions/helpers'
import { useScienceQuery } from '@/features/science/hooks'

/**
 * Regions with their projects, joined with the 2026 science map. The page
 * waits for the regions file only; science fields fill in when their file
 * arrives (and stay empty if it fails).
 */
export function useRegionsQuery() {
  const regions = useQuery({ queryKey: ['regions'], queryFn: regionsApi.dataset, staleTime: Infinity })
  const science = useScienceQuery()
  const data = useMemo(
    () => regions.data?.regions.map((region) => summarizeRegion(region, science.data?.regions[region.key])),
    [regions.data, science.data],
  )
  return { ...regions, data }
}
