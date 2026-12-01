import { useQuery } from '@tanstack/react-query'

import { regionsApi } from '@/features/regions/api'
import { summarizeRegion } from '@/features/regions/helpers'

export function useRegionsQuery() {
  return useQuery({
    queryKey: ['regions'],
    queryFn: regionsApi.dataset,
    select: (dataset) => dataset.regions.map(summarizeRegion),
    staleTime: Infinity,
  })
}
