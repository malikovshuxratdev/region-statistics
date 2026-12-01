import type { CellType } from '@/features/science/types'

/** Display order and the one-letter mark each cell carries next to its colour. */
export const CELL_TYPES: readonly CellType[] = ['cluster', 'gap', 'lead', 'spec']

export const CELL_MARK: Record<CellType, string> = { cluster: 'K', gap: 'B', lead: 'O', spec: 'I' }

/** Fill + text classes; `spec` is drawn as an outline rather than a fourth hue. */
export const CELL_CLASS: Record<CellType, string> = {
  cluster: 'bg-[var(--cell-cluster)] text-ink',
  gap: 'bg-[var(--cell-gap)] text-ink',
  lead: 'bg-[var(--cell-lead)] text-ink',
  spec: 'bg-surface text-ink border-2 border-dashed border-[var(--cell-spec)]',
}

/** Moslik indeksi guruhlari (taqdimot): ≥0,80 yuqori, 0,60–0,79 oʻrta, <0,60 past. */
export function indexGroup(index: number): 'high' | 'mid' | 'low' {
  if (index >= 0.8) return 'high'
  if (index >= 0.6) return 'mid'
  return 'low'
}
