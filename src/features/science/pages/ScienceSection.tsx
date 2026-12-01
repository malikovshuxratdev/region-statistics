import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import {
  BalanceChart,
  CellMatrix,
  FlowsCard,
  Proposals,
  SectorTable,
  SectorTransferCard,
  StructureChart,
} from '@/features/science/components'
import { useScienceQuery } from '@/features/science/hooks'
import { cn, formatInt } from '@/shared/helpers'
import { Card, SectionHeading, Skeleton } from '@/shared/ui'

/** Default sector for the transfer card: chemistry, the largest transfer potential. */
const DEFAULT_SECTOR = 2

/**
 * "Ilmiy-texnologik xarita" (Innovatsion rivojlanish agentligi, 2026): how research
 * topics match regional industry, where science is missing, and where it can be transferred.
 */
export function ScienceSection({
  regions,
  selectedKey,
  onSelect,
}: {
  regions: RegionSummary[]
  selectedKey: RegionKey
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  const { data, isPending, isError } = useScienceQuery()
  const [sector, setSector] = useState(DEFAULT_SECTOR)

  const selectRegion = (key: RegionKey) => {
    onSelect(key)
    document.getElementById('hudud')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (isError) return null
  if (isPending || !data) {
    return <Skeleton className="h-96" />
  }

  const s = data.summary
  const kpis = [
    { id: 'topics', value: formatInt(s.topics), sub: t('science.kpi.topicsSub') },
    {
      id: 'classified',
      value: formatInt(s.classified),
      sub: t('science.kpi.classifiedSub', { share: ((100 * s.classified) / s.topics).toFixed(1).replace('.', ',') }),
    },
    { id: 'index', value: s.index.toFixed(2).replace('.', ','), sub: t('science.kpi.indexSub') },
    { id: 'clusters', value: formatInt(s.cells.cluster), sub: t('science.kpi.clustersSub') },
    { id: 'gaps', value: formatInt(s.cells.gap), sub: t('science.kpi.gapsSub') },
    { id: 'transfer', value: `≈${formatInt(s.transfer)}`, sub: t('science.kpi.transferSub', { share: s.tashkentShare }) },
  ]

  return (
    <section aria-labelledby="fan-sanoat" className="flex scroll-mt-20 flex-col gap-5">
      <SectionHeading id="fan-sanoat" title={t('science.title')} description={t('science.subtitle')} />

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi, i) => (
          <div
            key={kpi.id}
            className={cn(
              'flex flex-col rounded-[var(--radius-card)] p-4 shadow-card',
              i === 0 ? 'bg-navy text-white' : 'border border-line bg-surface',
            )}
          >
            <dt className={cn('text-[12.5px] leading-snug font-semibold', i === 0 ? 'text-white/75' : 'text-ink-2')}>
              {t(`science.kpi.${kpi.id}`)}
            </dt>
            <dd className="mt-auto pt-2">
              <span className="block text-[26px] leading-none font-extrabold tracking-tight tabular-nums">{kpi.value}</span>
              <span className={cn('mt-1.5 block text-[12px] leading-snug', i === 0 ? 'text-white/65' : 'text-muted')}>{kpi.sub}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card title={t('science.findings')} className="h-full">
          <ul className="flex flex-col gap-3 text-[14px] leading-relaxed text-ink-2">
            {data.findings.map((finding) => (
              <li key={finding} className="flex gap-2.5">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </Card>
        <StructureChart data={data} />
      </div>

      <CellMatrix data={data} regions={regions} selectedKey={selectedKey} onSelect={selectRegion} />

      <SectorTable data={data} selected={sector} onSelect={setSector} />

      <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
        <BalanceChart data={data} regions={regions} selectedKey={selectedKey} onSelect={selectRegion} />
        <SectorTransferCard data={data} regions={regions} sector={sector} onSector={setSector} />
      </div>

      <FlowsCard data={data} regions={regions} />

      <Proposals data={data} />
    </section>
  )
}
