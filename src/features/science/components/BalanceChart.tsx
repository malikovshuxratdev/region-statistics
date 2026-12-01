import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import type { ScienceMap } from '@/features/science/types'
import { cn, formatInt } from '@/shared/helpers'
import { Card } from '@/shared/ui'

const signed = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatInt(Math.abs(value))}`

/** Diverging bars around zero: donors (+) to the right, recipients (−) to the left (4.1-jadval). */
export function BalanceChart({
  data,
  regions,
  selectedKey,
  onSelect,
}: {
  data: ScienceMap
  regions: RegionSummary[]
  selectedKey: RegionKey
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  const rows = regions
    .map((r) => ({ region: r, balance: data.regions[r.key]?.balance }))
    .filter((r) => r.balance)
    .sort((a, b) => b.balance!.net - a.balance!.net)
  const max = Math.max(...rows.map((r) => Math.abs(r.balance!.net)))

  return (
    <Card title={t('science.balance.title')} description={t('science.balance.note')} className="h-full">
      <div className="mb-3 grid grid-cols-[110px_1fr_1fr] text-[11.5px] font-bold text-muted sm:grid-cols-[140px_1fr_1fr]">
        <span />
        <span className="pr-2 text-right">← {t('science.balance.recipient')}</span>
        <span className="pl-2">{t('science.balance.donor')} →</span>
      </div>
      <ul className="flex flex-col gap-1">
        {rows.map(({ region, balance }) => {
          // the longest bar takes 78% of its half, leaving room for its label
          const width = `${(78 * Math.abs(balance!.net)) / max}%`
          const selected = region.key === selectedKey
          return (
            <li key={region.key}>
              <button
                type="button"
                onClick={() => onSelect(region.key)}
                aria-pressed={selected}
                title={`${region.name}: ${signed(balance!.net)} (+${formatInt(balance!.give)} / −${formatInt(balance!.need)})`}
                className={cn(
                  'grid w-full grid-cols-[110px_1fr_1fr] items-center rounded-lg py-1 text-left transition-colors hover:bg-surface-2 sm:grid-cols-[140px_1fr_1fr]',
                  selected && 'bg-brand-soft hover:bg-brand-soft',
                )}
              >
                <span className={cn('truncate pl-2 text-[13px] text-ink-2', selected && 'font-bold text-ink')}>{region.name}</span>
                <span className="flex items-center justify-end gap-1.5 border-r border-line-strong pr-px">
                  {balance!.net < 0 && (
                    <>
                      <span className="text-[12px] font-bold whitespace-nowrap text-ink tabular-nums">{signed(balance!.net)}</span>
                      <span className="h-3 rounded-l-[4px] bg-[var(--cell-gap)]" style={{ width, minWidth: 2 }} />
                    </>
                  )}
                </span>
                <span className="flex items-center gap-1.5 pl-px">
                  {balance!.net >= 0 && (
                    <>
                      <span className="h-3 rounded-r-[4px] bg-[var(--cell-lead)]" style={{ width, minWidth: 2 }} />
                      <span className="text-[12px] font-bold whitespace-nowrap text-ink tabular-nums">{signed(balance!.net)}</span>
                    </>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
