import type { ReactNode } from 'react'

/** Plain two-or-more column table for the document's tables. */
export function SimpleTable({ head, rows }: { head: readonly string[]; rows: ReactNode[][] }) {
  return (
    <div className="-mx-5 overflow-x-auto sm:mx-0 sm:rounded-2xl sm:ring-1 sm:ring-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
        <thead>
          <tr className="bg-surface-2 text-xs font-bold text-muted">
            {head.map((cell, i) => (
              <th key={cell} scope="col" className={`px-4 py-2.5 ${i > 0 ? 'text-right' : ''}`}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-semibold text-ink' : 'text-right text-ink-2 tabular-nums'}`}>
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
