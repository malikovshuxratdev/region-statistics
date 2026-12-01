import { useTranslation } from 'react-i18next'

import { type MetricId, metricValue } from '@/features/regions/constants'
import { formatMetric } from '@/features/regions/helpers'
import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { BarList, Card } from '@/shared/ui'

/** "Hududlar taqqoslanishi" — regions sorted by the chosen metric, as in the source page. */
export function RegionRanking({
  regions,
  metric,
  selectedKey,
  onSelect,
}: {
  regions: RegionSummary[]
  metric: MetricId
  selectedKey: RegionKey | undefined
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  const ranked = [...regions].sort((a, b) => metricValue(b, metric) - metricValue(a, metric))
  return (
    <Card title={t(`metrics.${metric}`)}>
      <BarList
        className="grid gap-x-10 gap-y-2 lg:grid-cols-2"
        selectedId={selectedKey}
        onSelect={(id) => onSelect(id as RegionKey)}
        items={ranked.map((region) => ({
          id: region.key,
          label: region.name,
          value: metricValue(region, metric),
          display: formatMetric(region, metric),
        }))}
      />
    </Card>
  )
}
