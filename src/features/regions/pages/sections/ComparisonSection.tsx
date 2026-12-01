import { useTranslation } from 'react-i18next'

import { MetricSelect, RegionRanking } from '@/features/regions/components'
import type { MetricId } from '@/features/regions/constants'
import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { SectionHeading } from '@/shared/ui'

export function ComparisonSection({
  regions,
  metric,
  selectedKey,
  onMetric,
  onSelect,
}: {
  regions: RegionSummary[]
  metric: MetricId
  selectedKey: RegionKey | undefined
  onMetric: (metric: MetricId) => void
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="taqqoslash" className="scroll-mt-20">
      <SectionHeading
        id="taqqoslash"
        title={t('compare.title')}
        actions={<MetricSelect label={t('compare.title')} value={metric} onChange={onMetric} className="no-print" />}
      />
      <RegionRanking regions={regions} metric={metric} selectedKey={selectedKey} onSelect={onSelect} />
    </section>
  )
}
