import { useTranslation } from 'react-i18next'
import { RiCursorLine } from '@remixicon/react'

import { MapLegend, MetricSelect, RegionPassport, UzMap } from '@/features/regions/components'
import { type MetricId, metricValue } from '@/features/regions/constants'
import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { Card, SectionHeading } from '@/shared/ui'

export function MapSection({
  regions,
  selected,
  metric,
  onMetric,
  onSelect,
  onClear,
}: {
  regions: RegionSummary[]
  selected: RegionSummary | undefined
  metric: MetricId
  onMetric: (metric: MetricId) => void
  onSelect: (key: RegionKey) => void
  onClear: () => void
}) {
  const { t } = useTranslation()
  const max = Math.max(...regions.map((r) => metricValue(r, metric)))

  return (
    <section aria-labelledby="xarita" className="scroll-mt-20">
      <SectionHeading id="xarita" title={t('map.title')} description={t('map.hint')} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <Card className="flex flex-col gap-4">
          <MetricSelect value={metric} onChange={onMetric} className="sm:max-w-md" />
          <UzMap regions={regions} metric={metric} selectedKey={selected?.key} onSelect={onSelect} />
          <div className="border-t border-line pt-4">
            <MapLegend metric={metric} max={max} />
          </div>
        </Card>
        <Card className="lg:sticky lg:top-16">
          {selected ? (
            <RegionPassport region={selected} regions={regions} onSelect={onSelect} onClear={onClear} />
          ) : (
            <PassportPrompt regions={regions} onSelect={onSelect} />
          )}
        </Card>
      </div>
    </section>
  )
}

/** Shown until a region is picked: what to do, plus the regions as quick picks. */
function PassportPrompt({ regions, onSelect }: { regions: RegionSummary[]; onSelect: (key: RegionKey) => void }) {
  const { t } = useTranslation()
  const byName = [...regions].sort((a, b) => a.name.localeCompare(b.name, 'uz'))
  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{t('passport.eyebrow')}</p>
        <div className="mt-3 flex gap-3">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
            <RiCursorLine className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-ink">{t('passport.emptyTitle')}</h3>
            <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{t('passport.emptyText')}</p>
          </div>
        </div>
      </div>
      <ul className="flex flex-wrap gap-2">
        {byName.map((region) => (
          <li key={region.key}>
            <button
              type="button"
              onClick={() => onSelect(region.key)}
              className="rounded-lg bg-surface-2 px-3 py-1.5 text-[13.5px] font-semibold text-ink-2 ring-1 ring-line transition-colors hover:bg-brand-soft hover:text-brand"
            >
              {region.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
