import type { QA } from '@/features/national/data/word'

/** "Savol / Asoslantirilgan javob" table from the document. */
export function QaTable({ rows }: { rows: readonly QA[] }) {
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-line">
      <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)] bg-surface-2 text-xs font-bold text-muted sm:grid">
        <span className="px-4 py-2.5">Savol</span>
        <span className="px-4 py-2.5">Asoslantirilgan javob</span>
      </div>
      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div key={row.q} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-0 sm:px-0">
            <dt className="text-[14px] font-bold text-ink sm:px-4">{row.q}</dt>
            <dd className="text-[14px] leading-relaxed text-ink-2 sm:px-4">{row.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
