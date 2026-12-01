import type { RegionKey } from '@/features/regions/types'
import type { ScienceMap, Topic } from '@/features/science/types'

type TopicsFile = { fields: (keyof Topic)[]; rows: string[][] }

/** Static files produced by `scripts/extract_science_map.py`. */
export const scienceApi = {
  async map(): Promise<ScienceMap> {
    const response = await fetch(`${import.meta.env.BASE_URL}data/science-map.json`)
    if (!response.ok) throw new Error(`science-map.json: HTTP ${response.status}`)
    return (await response.json()) as ScienceMap
  },

  /** A region's classified topics — loaded only when its tab is opened. */
  async topics(region: RegionKey): Promise<Topic[]> {
    const response = await fetch(`${import.meta.env.BASE_URL}data/topics/${region}.json`)
    if (!response.ok) throw new Error(`topics/${region}.json: HTTP ${response.status}`)
    const file = (await response.json()) as TopicsFile
    return file.rows.map((row) => Object.fromEntries(file.fields.map((field, i) => [field, row[i] ?? ''])) as Topic)
  },
}
