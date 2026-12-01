import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

export type BarListItem = {
  id: string
  label: ReactNode
  value: number
  /** Part of `value` drawn in the accent tone (e.g. industry-linked). */
  part?: number
  display?: ReactNode
}

/**
 * Ranked horizontal bars. Label above the bar so long Uzbek names never get
 * truncated into nonsense; the value sits right-aligned in tabular figures.
 */
export function BarList({
  items,
  max,
  onSelect,
  selectedId,
  className,
}: {
  items: BarListItem[]
  max?: number
  onSelect?: (id: string) => void
  selectedId?: string
  className?: string
}) {
  const top = max ?? Math.max(1, ...items.map((i) => i.value))
  return (
    <ul className={cn('flex flex-col gap-3', onSelect && '-mx-2', className)}>
      {items.map((item) => {
        const selected = item.id === selectedId
        const body = (
          <>
            <div className="flex items-baseline justify-between gap-3 text-[13.5px]">
              <span className={cn('min-w-0 text-ink-2', selected && 'font-bold text-ink')}>{item.label}</span>
              <span className="shrink-0 font-bold text-ink tabular-nums">{item.display ?? item.value}</span>
            </div>
            <div aria-hidden className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-line">
              {item.part !== undefined ? (
                <>
                  <div className="h-full bg-industry" style={{ width: `${(100 * item.part) / top}%` }} />
                  <div
                    className="h-full bg-brand/35"
                    style={{ width: `${(100 * (item.value - item.part)) / top}%` }}
                  />
                </>
              ) : (
                <div
                  className={cn('h-full rounded-full', selected ? 'bg-brand-strong' : 'bg-[var(--scale-2)]')}
                  style={{ width: `${(100 * item.value) / top}%` }}
                />
              )}
            </div>
          </>
        )
        return (
          <li key={item.id}>
            {onSelect ? (
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(item.id)}
                className={cn(
                  'block w-full rounded-lg px-2 py-1 text-left transition-colors hover:bg-surface-2',
                  selected && 'bg-brand-soft hover:bg-brand-soft',
                )}
              >
                {body}
              </button>
            ) : (
              body
            )}
          </li>
        )
      })}
    </ul>
  )
}
