import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

type Align = 'left' | 'right'

/**
 * Plain table for the document's tables. The first column is the row label;
 * the others are right-aligned (values) unless `align` says otherwise.
 */
export function SimpleTable({
  head,
  rows,
  align,
}: {
  head: readonly string[]
  rows: ReactNode[][]
  align?: readonly Align[]
}) {
  const alignOf = (i: number): Align => align?.[i] ?? (i === 0 ? 'left' : 'right')
  return (
    <div className="-mx-5 overflow-x-auto sm:mx-0 sm:rounded-2xl sm:ring-1 sm:ring-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
        <thead>
          <tr className="bg-surface-2 text-xs font-bold text-muted">
            {head.map((cell, i) => (
              <th key={cell} scope="col" className={cn('px-4 py-2.5', alignOf(i) === 'right' && 'text-right')}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={cn(
                    'px-4 py-3',
                    i === 0 ? 'font-semibold text-ink' : 'text-ink-2',
                    alignOf(i) === 'right' && 'text-right tabular-nums',
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
