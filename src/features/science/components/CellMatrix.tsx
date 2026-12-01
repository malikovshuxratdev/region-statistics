import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { CELL_CLASS, CELL_MARK, CELL_TYPES } from '@/features/science/helpers'
import type { MapCell, ScienceMap } from '@/features/science/types'
import { cn, formatInt } from '@/shared/helpers'
import { Card } from '@/shared/ui'

const lq = (value: number | null) => (value === null ? '—' : value.toFixed(2).replace('.', ','))

type Hover = { cell: MapCell; x: number; y: number }

/**
 * Region × sector map (report fig. 2.2): every cell shows its topic count;
 * typed cells are coloured and carry a letter, so the type never rests on colour alone.
 */
export function CellMatrix({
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
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<Hover | null>(null)

  const rows = regions
    .filter((r) => data.regions[r.key])
    .sort((a, b) => data.regions[b.key].index - data.regions[a.key].index)
  const cellAt = new Map(data.cells.map((c) => [`${c.region}|${c.sector}`, c]))
  const name = (key: RegionKey) => regions.find((r) => r.key === key)?.name ?? key

  const show = (cell: MapCell, target: HTMLElement) => {
    const box = wrapRef.current?.getBoundingClientRect()
    const own = target.getBoundingClientRect()
    if (box) setHover({ cell, x: own.left - box.left + own.width / 2, y: own.top - box.top })
  }

  return (
    <Card title={t('science.matrix.title')} description={t('science.matrix.note')}>
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-ink-2">
        {CELL_TYPES.map((type) => (
          <li key={type} className="flex items-center gap-2">
            <span aria-hidden className={cn('grid size-5 place-items-center rounded text-[10px] font-extrabold', CELL_CLASS[type])}>
              {CELL_MARK[type]}
            </span>
            <span>
              <b className="text-ink">{t(`science.types.${type}`)}</b> ({data.summary.cells[type]}) — {t(`science.typeHints.${type}`)}
            </span>
          </li>
        ))}
      </ul>

      <div ref={wrapRef} className="relative -mx-5 sm:-mx-6" onMouseLeave={() => setHover(null)}>
        <div className="overflow-x-auto px-5 pb-2 sm:px-6">
          <table className="w-full min-w-[1080px] border-separate border-spacing-[3px] text-[12px]">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 bg-surface pb-2 text-left align-bottom text-xs font-bold text-muted">
                  {t('science.matrix.region')}
                </th>
                <th scope="col" className="px-1 pb-2 align-bottom text-xs font-bold whitespace-nowrap text-muted">{t('science.matrix.index')}</th>
                {data.sectorNames.map((sector) => (
                  <th key={sector} scope="col" className="min-w-[76px] pb-2 align-bottom text-[11px] leading-tight font-semibold break-normal text-ink-2">
                    {sector}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((region) => {
                const selected = region.key === selectedKey
                return (
                  <tr key={region.key} className={cn(selected && '[&>td]:bg-brand-soft/60')}>
                    <th
                      scope="row"
                      className={cn(
                        'sticky left-0 z-10 rounded-l-md bg-surface pr-2 pl-1 text-left text-[13px] font-semibold whitespace-nowrap text-ink-2',
                        selected && 'bg-brand-soft font-extrabold text-brand',
                      )}
                    >
                      <button type="button" onClick={() => onSelect(region.key)} className="hover:text-brand">
                        {region.name}
                      </button>
                    </th>
                    <td className="rounded-r-md px-1.5 text-center font-bold whitespace-nowrap text-ink tabular-nums">
                      {data.regions[region.key].index.toFixed(2).replace('.', ',')}
                    </td>
                    {data.sectorNames.map((sector, s) => {
                      const cell = cellAt.get(`${region.key}|${s}`)
                      if (!cell) return <td key={sector} className="h-10 rounded-md bg-[var(--cell-none)]" />
                      return (
                        <td key={sector} className="p-0">
                          <button
                            type="button"
                            onClick={() => onSelect(region.key)}
                            onMouseEnter={(event) => show(cell, event.currentTarget)}
                            onFocus={(event) => show(cell, event.currentTarget)}
                            onBlur={() => setHover(null)}
                            aria-label={`${region.name}, ${sector}: ${formatInt(cell.topics)} ${t('science.matrix.tipTopics').toLowerCase()}${
                              cell.type ? `, ${t(`science.types.${cell.type}`)}` : ''
                            }`}
                            className={cn(
                              'relative flex h-10 w-full items-center justify-center rounded-md font-bold tabular-nums transition-[filter] hover:brightness-95',
                              cell.type ? CELL_CLASS[cell.type] : 'bg-[var(--cell-none)] font-semibold text-muted',
                            )}
                          >
                            {formatInt(cell.topics)}
                            {cell.type && (
                              <span aria-hidden className="absolute top-0.5 right-1 text-[9px] leading-none font-extrabold opacity-75">
                                {CELL_MARK[cell.type]}
                              </span>
                            )}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {hover && (
          <div
            role="tooltip"
            className="pointer-events-none absolute z-20 w-max max-w-[260px] -translate-x-1/2 -translate-y-[calc(100%+8px)] rounded-xl bg-ink px-3 py-2 text-[12.5px] text-white shadow-lg"
            style={{ left: hover.x, top: hover.y }}
          >
            <p className="font-bold">
              {name(hover.cell.region)} · {data.sectorNames[hover.cell.sector]}
            </p>
            {hover.cell.type && <p className="font-semibold opacity-90">{t(`science.types.${hover.cell.type}`)}</p>}
            <p className="opacity-85">
              {t('science.matrix.tipTopics')}: <b>{formatInt(hover.cell.topics)}</b> · {t('science.matrix.tipSci')}:{' '}
              <b>{lq(hover.cell.sciLq)}</b> · {t('science.matrix.tipInd')}:{' '}
              <b>{hover.cell.indLq === null ? t('science.matrix.noData') : lq(hover.cell.indLq)}</b>
            </p>
          </div>
        )}
      </div>
      <p className="mt-3 text-[12.5px] text-muted">{t('science.matrix.lq')}</p>
    </Card>
  )
}
