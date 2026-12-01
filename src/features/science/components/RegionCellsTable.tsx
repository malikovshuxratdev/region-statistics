import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { CELL_CLASS, CELL_MARK, CELL_TYPES } from '@/features/science/helpers'
import { useScienceQuery } from '@/features/science/hooks'
import type { MapCell } from '@/features/science/types'
import { cn, formatInt } from '@/shared/helpers'
import { Card } from '@/shared/ui'

const lq = (value: number | null) => (value === null ? '—' : value.toFixed(2).replace('.', ','))

/** "Fan va sanoat" tab: the region's typed map cells with research directions and organisations. */
export function RegionCellsTable({ region, regions }: { region: RegionSummary; regions: RegionSummary[] }) {
  const { t } = useTranslation()
  const { data } = useScienceQuery()
  if (!data) return null
  const science = data.regions[region.key]
  const name = (key: RegionKey) => regions.find((r) => r.key === key)?.name ?? key
  const cells = data.cells
    .filter((c) => c.region === region.key && c.type)
    .sort((a, b) => CELL_TYPES.indexOf(a.type!) - CELL_TYPES.indexOf(b.type!) || (b.indLq ?? 0) - (a.indLq ?? 0))

  return (
    <div className="flex flex-col gap-5">
      {science && (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Fact title={t('science.cells.industryLq')}>
            {science.industryLq.map((x) => `${data.sectorNames[x.sector]} (${String(x.lq).replace('.', ',')})`).join(', ')}
          </Fact>
          <Fact title={t('science.cells.topResearch')}>
            {science.topResearch.map((x) => `${data.sectorNames[x.sector]} (${formatInt(x.topics)})`).join(', ')}
          </Fact>
          <Fact title={t('science.cells.leading')}>
            {science.leadingOrgs.map((o) => `${o.name} (${formatInt(o.topics)})`).join('; ')}
          </Fact>
          <Fact title={t('science.cells.fields')}>{science.fields}</Fact>
        </div>
      )}

      <Card title={t('science.cells.title', { name: region.name })} description={t('science.cells.note')}>
        {cells.length === 0 ? (
          <p className="text-sm text-muted">{t('science.cells.empty')}</p>
        ) : (
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <table className="w-full min-w-[860px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
                  <th scope="col" className="py-2.5 pr-3 pl-5 sm:pl-6">{t('science.cells.sector')}</th>
                  <th scope="col" className="px-3 py-2.5">{t('science.cells.type')}</th>
                  <th scope="col" className="px-3 py-2.5 text-right whitespace-nowrap">{t('science.cells.lq')}</th>
                  <th scope="col" className="px-3 py-2.5">{t('science.cells.directions')}</th>
                  <th scope="col" className="py-2.5 pr-5 pl-3 sm:pr-6">{t('science.cells.orgs')}</th>
                </tr>
              </thead>
              <tbody>
                {cells.map((cell) => (
                  <tr key={cell.sector} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-3 pl-5 font-semibold text-ink sm:pl-6">{data.sectorNames[cell.sector]}</th>
                    <td className="px-3 py-3">
                      <TypeTag type={cell.type!} label={t(`science.types.${cell.type}`)} />
                    </td>
                    <td className="px-3 py-3 text-right whitespace-nowrap text-ink-2 tabular-nums">
                      {lq(cell.indLq)} / {lq(cell.sciLq)}
                    </td>
                    <td className="px-3 py-3 text-ink-2">
                      <Directions cell={cell} />
                    </td>
                    <td className="py-3 pr-5 pl-3 text-ink-2 sm:pr-6">
                      <Organisations cell={cell} regionName={name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-surface p-4 ring-1 ring-line">
      <p className="mb-1 text-xs font-bold text-muted">{title}</p>
      <p className="text-[13.5px] leading-snug text-ink">{children}</p>
    </div>
  )
}

export function TypeTag({ type, label }: { type: NonNullable<MapCell['type']>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap text-ink">
      <span aria-hidden className={cn('grid size-5 place-items-center rounded text-[10px] font-extrabold', CELL_CLASS[type])}>
        {CELL_MARK[type]}
      </span>
      {label}
    </span>
  )
}

function Directions({ cell }: { cell: MapCell }) {
  const { t } = useTranslation()
  const d = cell.detail
  if (!d) return <>—</>
  return (
    <ul className="flex flex-col gap-1">
      {d.directions?.map((x) => (
        <li key={x.code}>
          <span className="font-semibold text-ink tabular-nums">{x.code}</span> {x.name}{' '}
          <span className="text-muted tabular-nums">({formatInt(x.topics)})</span>
        </li>
      ))}
      {d.localTopics !== undefined && (
        <li className="text-muted">
          {d.localTopics ? t('science.cells.inRegion', { count: d.localTopics }) : t('science.cells.none')}
        </li>
      )}
      {d.need && (
        <li>
          <span className="text-muted">{t('science.cells.need')}:</span>{' '}
          <span className="font-semibold text-ink tabular-nums">{d.need.code}</span> {d.need.name}
        </li>
      )}
      {d.note && <li>{d.note}</li>}
    </ul>
  )
}

function Organisations({ cell, regionName }: { cell: MapCell; regionName: (key: RegionKey) => string }) {
  const { t } = useTranslation()
  const d = cell.detail
  if (!d) return <>—</>
  return (
    <div className="flex flex-col gap-1">
      {d.orgs?.map((o) => (
        <p key={o.name}>
          {o.name} <span className="text-muted tabular-nums">({formatInt(o.topics)})</span>
        </p>
      ))}
      {d.targets && d.targets.length > 0 && (
        <p className="font-semibold text-brand">
          {t('science.cells.to')} {d.targets.map(regionName).join(', ')}
        </p>
      )}
      {d.targetNote && <p className="font-semibold text-brand">→ {d.targetNote}</p>}
      {d.source && (
        <p>
          <span className="text-muted">{t('science.cells.source')}:</span> {regionName(d.source.region)} — {d.source.org}{' '}
          <span className="text-muted tabular-nums">({formatInt(d.source.topics)})</span>
        </p>
      )}
      {!d.orgs && !d.source && !d.targets && '—'}
    </div>
  )
}
