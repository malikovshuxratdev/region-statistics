import { useQuery } from '@tanstack/react-query'

import type { RegionKey } from '@/features/regions/types'
import { scienceApi } from '@/features/science/api'

export function useScienceQuery() {
  return useQuery({ queryKey: ['science-map'], queryFn: scienceApi.map, staleTime: Infinity })
}

export function useTopicsQuery(region: RegionKey) {
  return useQuery({ queryKey: ['topics', region], queryFn: () => scienceApi.topics(region), staleTime: Infinity })
}
