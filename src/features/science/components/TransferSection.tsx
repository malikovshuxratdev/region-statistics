import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RiArrowRightLine } from '@remixicon/react'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import type { Flow, ScienceMap } from '@/features/science/types'
import { formatDecimal, formatInt } from '@/shared/helpers'
import { Card, SegmentedControl, Select } from '@/shared/ui'

type FlowSet = 'all' | 'horizontal'

const regionName = (regions: RegionSummary[]) => (key: RegionKey) => regions.find((r) => r.key === key)?.name ?? key

/** Report 4.2–4.3: the 25 largest flows and the 20 horizontal ones (without Tashkent city). */
export function FlowsCard({ data, regions }: { data: ScienceMap; regions: RegionSummary[] }) {
  const { t } = useTranslation()
  const [set, setSet] = useState<FlowSet>('all')
  const name = regionName(regions)
  const flows: Flow[] = set === 'all' ? data.flows : data.horizontal
  const max = Math.max(...flows.map((f) => f.topics))

  return (
    <Card title={t('science.flows.title')} description={t('science.flows.note')}>
      <SegmentedControl<FlowSet>
        label={t('science.flows.title')}
        className="no-print mb-4"
        value={set}
        onChange={setSet}
        options={[
          { value: 'all', label: t('science.flows.all') },
          { value: 'horizontal', label: t('science.flows.horizontal') },
        ]}
      />
      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
              <th scope="col" className="py-2.5 pr-3 pl-5 sm:pl-6">
                {t('science.flows.sector')}
              </th>
              <th scope="col" className="px-3 py-2.5">
                {t('science.flows.from')}
              </th>
              <th scope="col" className="px-3 py-2.5">
                {t('science.flows.to')}
              </th>
              <th scope="col" className="w-[150px] px-3 py-2.5">
                {t('science.flows.topics')}
              </th>
              <th scope="col" className="py-2.5 pr-5 pl-3 text-right sm:pr-6">
                {t('science.flows.km')}
              </th>
            </tr>
          </thead>
          <tbody>
            {flows.map((f, i) => (
              <tr key={`${set}-${i}`} className="border-b border-line">
                <td className="py-2 pr-3 pl-5 text-ink-2 sm:pl-6">{data.sectorNames[f.sector]}</td>
                <td className="px-3 py-2 font-semibold text-ink">{name(f.from)}</td>
                <td className="px-3 py-2 font-semibold text-ink">{name(f.to)}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div aria-hidden className="h-2 flex-1">
                      <div
                        className="h-full rounded-r-[4px] bg-[var(--cell-lead)]"
                        style={{ width: `${(100 * f.topics) / max}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-bold text-ink tabular-nums">{formatInt(f.topics)}</span>
                  </div>
                </td>
                <td className="py-2 pr-5 pl-3 text-right text-ink-2 tabular-nums sm:pr-6">{formatInt(f.km)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

/** Report 4.4: one sector's transfer card. */
export function SectorTransferCard({
  data,
  regions,
  sector,
  onSector,
}: {
  data: ScienceMap
  regions: RegionSummary[]
  sector: number
  onSector: (sector: number) => void
}) {
  const { t } = useTranslation()
  const name = regionName(regions)
  const card = data.sectors.find((s) => s.id === sector)
  const transfer = card?.transfer

  return (
    <Card title={t('science.card.title')} className="h-full">
      <Select<string>
        label={t('science.card.pick')}
        value={String(sector)}
        onChange={(value) => onSector(Number(value))}
        options={data.sectors.filter((s) => s.transfer).map((s) => ({ value: String(s.id), label: s.name }))}
        className="no-print mb-4"
      />
      {card && transfer ? (
        <div className="flex flex-col gap-4 text-[13.5px]">
          <p className="rounded-xl bg-brand-soft px-3 py-2 font-semibold text-brand-strong">
            {t('science.card.summary', {
              topics: formatInt(card.topics),
              mismatch: card.mismatch,
              potential: formatInt(transfer.potential),
            })}
          </p>
          <Block title={t('science.card.needs')}>
            <ul className="flex flex-col gap-2">
              {transfer.needs.map((n) => (
                <li key={n.region}>
                  <div className="mb-1 flex justify-between gap-2">
                    <span className="font-semibold text-ink">{name(n.region)}</span>
                    <span className="text-[12px] text-muted tabular-nums">
                      {t('science.card.production')} {formatDecimal(n.production)}% · {t('science.card.research')}{' '}
                      {formatDecimal(n.research)}%
                    </span>
                  </div>
                  <div aria-hidden className="flex flex-col gap-0.5">
                    <div
                      className="h-1.5 rounded-r-[3px] bg-[var(--cell-lead)]"
                      style={{ width: `${Math.max(n.production, 0.5)}%` }}
                    />
                    <div
                      className="h-1.5 rounded-r-[3px] bg-[var(--cell-gap)]"
                      style={{ width: `${Math.max(n.research, 0.5)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t('science.card.donors')}>
            {transfer.donors.map((d) => `${name(d.region)} (+${formatInt(d.surplus)})`).join('; ')}
          </Block>
          <Block title={t('science.card.providers')}>
            <ul className="flex flex-col gap-1">
              {transfer.providers.map((p) => (
                <li key={p.name}>
                  {p.name} — <span className="text-muted">{name(p.region)}</span>{' '}
                  <span className="font-semibold tabular-nums">({formatInt(p.topics)})</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t('science.card.mainFlows')}>
            <ul className="flex flex-col gap-1">
              {transfer.flows.map((f) => (
                <li key={`${f.from}-${f.to}`} className="flex items-center gap-1.5">
                  {name(f.from)} <RiArrowRightLine aria-hidden className="size-3.5 text-muted" /> {name(f.to)}:{' '}
                  <b className="tabular-nums">{formatInt(f.topics)}</b>
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t('science.card.recipients')}>{transfer.recipients}</Block>
          <Block title={t('science.card.samples')}>
            <ul className="flex flex-col gap-1.5">
              {transfer.samples.map((s) => (
                <li key={s.title}>
                  «{s.title}» — <span className="text-muted">{s.org}</span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      ) : (
        <p className="text-sm text-muted">{t('science.card.noTransfer')}</p>
      )}
    </Card>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-bold text-muted">{title}</p>
      <div className="leading-snug text-ink-2">{children}</div>
    </div>
  )
}
