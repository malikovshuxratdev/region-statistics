import { useTranslation } from 'react-i18next'

import { MapLegend, RegionPassport, UzMap } from '@/features/regions/components'
import { METRIC_IDS, type MetricId, metricValue } from '@/features/regions/constants'
import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { Card, SectionHeading, SegmentedControl } from '@/shared/ui'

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
    <section aria-labelledby="xarita" className="scroll-mt-6">
      <SectionHeading id="xarita" title={t('map.title')} description={t('map.hint')} />
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <Card className="flex flex-col gap-4">
          <SegmentedControl<MetricId>
            label={t('map.title')}
            value={metric}
            onChange={onMetric}
            options={METRIC_IDS.map((id) => ({ value: id, label: t(`metrics.${id}`) }))}
          />
          <UzMap regions={regions} metric={metric} selectedKey={selected.key} onSelect={onSelect} />
          <div className="border-t border-line pt-4">
            <MapLegend metric={metric} max={max} />
          </div>
        </Card>
        <Card>
          <RegionPassport region={selected} regions={regions} onSelect={onSelect} />
        </Card>
      </div>
    </section>
  )
}
