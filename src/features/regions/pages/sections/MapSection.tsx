import { useTranslation } from 'react-i18next'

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
}: {
  regions: RegionSummary[]
  selected: RegionSummary
  metric: MetricId
  onMetric: (metric: MetricId) => void
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  const max = Math.max(...regions.map((r) => metricValue(r, metric)))

  return (
    <section aria-labelledby="xarita" className="scroll-mt-20">
      <SectionHeading id="xarita" title={t('map.title')} description={t('map.hint')} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_460px]">
        <Card className="flex flex-col gap-4">
          <MetricSelect value={metric} onChange={onMetric} className="sm:max-w-md" />
          <UzMap regions={regions} metric={metric} selectedKey={selected.key} onSelect={onSelect} />
          <div className="border-t border-line pt-4">
            <MapLegend metric={metric} max={max} />
          </div>
        </Card>
        <Card className="lg:sticky lg:top-16">
          <RegionPassport region={selected} regions={regions} onSelect={onSelect} />
        </Card>
      </div>
    </section>
  )
}
