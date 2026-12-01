import { useTranslation } from 'react-i18next'

import type { ScienceMap } from '@/features/science/types'
import { cn, formatInt } from '@/shared/helpers'
import { Card } from '@/shared/ui'

/** 3.1-jadval + mismatch: topics, DSc, organisations, concentration and placement by sector. */
export function SectorTable({
  data,
  selected,
  onSelect,
}: {
  data: ScienceMap
  selected: number
  onSelect: (sector: number) => void
}) {
  const { t } = useTranslation()
  const rows = [...data.sectors].sort((a, b) => b.topics - a.topics)
  return (
    <Card title={t('science.sectors.title')} description={t('science.sectors.note')}>
      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[980px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
              <th scope="col" className="py-2.5 pr-3 pl-5 sm:pl-6">{t('science.sectors.sector')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('science.sectors.topics')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('science.sectors.dsc')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('science.sectors.orgs')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('science.sectors.tashkent')}</th>
              <th scope="col" className="w-[150px] px-3 py-2.5">{t('science.sectors.near')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('science.sectors.mismatch')}</th>
              <th scope="col" className="py-2.5 pr-5 pl-3 sm:pr-6">{t('science.sectors.leaders')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr
                key={s.id}
                onClick={() => s.transfer && onSelect(s.id)}
                className={cn(
                  'border-b border-line align-top transition-colors',
                  s.transfer && 'cursor-pointer hover:bg-surface-2',
                  s.id === selected && 'bg-brand-soft hover:bg-brand-soft',
                )}
              >
                <th scope="row" className="py-3 pr-3 pl-5 font-semibold text-ink sm:pl-6">
                  {s.transfer ? (
                    <button type="button" onClick={() => onSelect(s.id)} className="text-left hover:text-brand">
                      {s.name}
                    </button>
                  ) : (
                    s.name
                  )}
                </th>
                <td className="px-3 py-3 text-right font-bold text-ink tabular-nums">{formatInt(s.topics)}</td>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{formatInt(s.dsc)}</td>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{formatInt(s.orgs)}</td>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{s.tashkentShare}%</td>
                <td className="px-3 py-3">
                  {s.nearProduction === null ? (
                    <span className="text-muted">—</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                        <div
                          className={cn('h-full rounded-full', s.nearProduction < 50 ? 'bg-[var(--cell-gap)]' : 'bg-[var(--cell-lead)]')}
                          style={{ width: `${s.nearProduction}%` }}
                        />
                      </div>
                      <span className="w-9 text-right font-bold text-ink tabular-nums">{s.nearProduction}%</span>
                    </div>
                  )}
                </td>
                <td className="px-3 py-3 text-right font-semibold text-ink tabular-nums">
                  {s.mismatch === undefined ? <span className="text-muted">—</span> : `${s.mismatch}%`}
                </td>
                <td className="max-w-[320px] py-3 pr-5 pl-3 text-[12.5px] text-ink-2 sm:pr-6">
                  {s.leaders.map((l) => `${l.name} (${formatInt(l.topics)})`).join('; ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
