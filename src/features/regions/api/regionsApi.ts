import type { RegionsDataset } from '@/features/regions/types'

/**
 * The dataset is a static file produced by `scripts/extract-data.mjs`.
 * Swapping it for a live endpoint later means changing only this function.
 */
export const regionsApi = {
  async dataset(): Promise<RegionsDataset> {
    const response = await fetch(`${import.meta.env.BASE_URL}data/regions.json`)
    if (!response.ok) throw new Error(`regions.json: HTTP ${response.status}`)
    return (await response.json()) as RegionsDataset
  },
}
