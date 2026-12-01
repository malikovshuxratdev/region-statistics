import { useTranslation } from 'react-i18next'

import { RegionRanking } from '@/features/regions/components'
import { METRIC_IDS, type MetricId } from '@/features/regions/constants'
import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { SectionHeading, SegmentedControl } from '@/shared/ui'

export function ComparisonSection({
  regions,
  metric,
  selectedKey,
  onMetric,
  onSelect,
}: {
  regions: RegionSummary[]
  metric: MetricId
  selectedKey: RegionKey
  onMetric: (metric: MetricId) => void
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="taqqoslash" className="scroll-mt-6">
      <SectionHeading
        id="taqqoslash"
        title={t('compare.title')}
        actions={
          <SegmentedControl<MetricId>
            label={t('compare.title')}
            className="no-print max-w-full"
            value={metric}
            onChange={onMetric}
            options={METRIC_IDS.map((id) => ({ value: id, label: t(`metrics.${id}`) }))}
          />
        }
      />
      <RegionRanking regions={regions} metric={metric} selectedKey={selectedKey} onSelect={onSelect} />
    </section>
  )
}
