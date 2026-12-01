import { useTranslation } from 'react-i18next'

import type { ScienceMap } from '@/features/science/types'
import { formatDecimal } from '@/shared/helpers'
import { Card } from '@/shared/ui'

/** Paired bars: each group's share of industrial output vs. of research topics (slide 1). */
export function StructureChart({ data }: { data: ScienceMap }) {
  const { t } = useTranslation()
  const max = Math.max(...data.structure.flatMap((g) => [g.output, g.topics]))
  const series = [
    { key: 'output', label: t('science.structure.output'), color: 'var(--cell-lead)' },
    { key: 'topics', label: t('science.structure.topics'), color: 'var(--cell-gap)' },
  ] as const
  return (
    <Card title={t('science.structure.title')} description={t('science.structure.note')} className="h-full">
      <ul aria-label={t('science.structure.title')} className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] font-semibold text-ink-2">
        {series.map((s) => (
          <li key={s.key} className="flex items-center gap-2">
            <span aria-hidden className="h-2.5 w-4 rounded-sm" style={{ background: s.color }} />
            {s.label}
          </li>
        ))}
      </ul>
      <ul className="flex flex-col gap-3.5">
        {data.structure.map((group) => (
          <li key={group.name}>
            <p className="mb-1 text-[13.5px] font-semibold text-ink">{group.name}</p>
            {series.map((s) => (
              <div key={s.key} className="flex items-center gap-2" title={`${s.label}: ${formatDecimal(group[s.key])}%`}>
                <div className="h-2.5 flex-1">
                  <div
                    className="h-full rounded-r-[4px]"
                    style={{ width: `${(100 * group[s.key]) / max}%`, background: s.color, minWidth: 2 }}
                  />
                </div>
                <span className="w-12 shrink-0 text-right text-[12.5px] font-bold text-ink tabular-nums">
                  {formatDecimal(group[s.key])}%
                </span>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </Card>
  )
}
