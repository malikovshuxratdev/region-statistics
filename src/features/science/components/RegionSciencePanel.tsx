import { useTranslation } from 'react-i18next'

import type { RegionKey } from '@/features/regions/types'
import { CELL_CLASS, CELL_MARK, indexGroup } from '@/features/science/helpers'
import { useScienceQuery } from '@/features/science/hooks'
import type { CellType } from '@/features/science/types'
import { cn, formatInt } from '@/shared/helpers'
import { Meter } from '@/shared/ui'

const LISTED: readonly CellType[] = ['cluster', 'gap', 'lead']

const formatIndex = (value: number) => value.toFixed(2).replace('.', ',')
const signed = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatInt(Math.abs(value))}`

/** Passport block: the region's topics-to-industry fit index, its typed cells and scientific balance. */
export function RegionSciencePanel({ regionKey }: { regionKey: RegionKey }) {
  const { t } = useTranslation()
  const { data } = useScienceQuery()
  const science = data?.regions[regionKey]
  if (!data || !science) return null

  const group = indexGroup(science.index)
  const cells = data.cells.filter((c) => c.region === regionKey && c.type)

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-surface-2 p-4 ring-1 ring-line">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-xs font-bold text-muted">{t('science.region.title')}</h3>
        <p className="shrink-0 text-2xl font-extrabold text-ink tabular-nums">{formatIndex(science.index)}</p>
      </div>
      <Meter value={science.index * 100} className="-mt-1" />
      <p
        className={cn(
          'text-[12.5px] font-semibold',
          group === 'high' && 'text-ok-ink',
          group === 'mid' && 'text-ink-2',
          group === 'low' && 'text-industry-ink',
        )}
      >
        {t(`science.region.${group}`)}
      </p>

      <dl className="flex flex-col gap-2 text-[13px]">
        {LISTED.map((type) => {
          const names = cells.filter((c) => c.type === type).map((c) => data.sectorNames[c.sector])
          return (
            <div key={type} className="flex gap-2">
              <dt className="flex w-[118px] shrink-0 items-center gap-1.5 text-muted">
                <span aria-hidden className={cn('grid size-4 place-items-center rounded text-[9px] font-extrabold', CELL_CLASS[type])}>
                  {CELL_MARK[type]}
                </span>
                {t(`science.region.${type}`)}
              </dt>
              <dd className="min-w-0 text-ink">{names.length ? names.join(', ') : '—'}</dd>
            </div>
          )
        })}
        <div className="flex gap-2 border-t border-line pt-2">
          <dt className="w-[118px] shrink-0 text-muted">{t('science.region.balance')}</dt>
          <dd className="text-ink">
            <b className={cn('tabular-nums', science.balance.donor ? 'text-brand' : 'text-industry-ink')}>
              {signed(science.balance.net)}
            </b>{' '}
            · {t(science.balance.donor ? 'science.region.donor' : 'science.region.recipient')}
          </dd>
        </div>
      </dl>
      <p className="text-[12px] text-muted">
        {t('science.region.topicsLine', { topics: formatInt(science.topics), sector: formatInt(science.sectorTopics) })}
      </p>
    </div>
  )
}
