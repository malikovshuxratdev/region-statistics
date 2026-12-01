import { useTranslation } from 'react-i18next'

import { METRIC_IDS, type MetricId } from '@/features/regions/constants'
import { SegmentedControl } from '@/shared/ui'

/**
 * All eight metrics as one row of buttons (wraps on narrow widths), so every
 * option is visible at once, as in the first version. The buttons carry short
 * names; the full name with "2025, mlrd so'm" is in the ranking title and the
 * legend shows the unit.
 */
export function MetricSelect({
  value,
  onChange,
  label,
  className,
}: {
  /** Accessible name of the group; must differ between controls on the page. */
  label?: string
  value: MetricId
  onChange: (metric: MetricId) => void
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <SegmentedControl<MetricId>
      label={label ?? t('map.metric')}
      value={value}
      onChange={onChange}
      className={className}
      options={METRIC_IDS.map((id) => ({ value: id, label: t(`metricsShort.${id}`) }))}
    />
  )
}
