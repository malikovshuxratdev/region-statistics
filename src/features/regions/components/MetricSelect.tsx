import { useTranslation } from 'react-i18next'

import { METRIC_IDS, type MetricId } from '@/features/regions/constants'
import { Select } from '@/shared/ui'

/** The source page's metric drop-down (eight long names fit a list better than tabs). */
export function MetricSelect({
  value,
  onChange,
  className,
}: {
  value: MetricId
  onChange: (metric: MetricId) => void
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <Select<MetricId>
      label={t('map.metric')}
      value={value}
      onChange={onChange}
      options={METRIC_IDS.map((id) => ({ value: id, label: t(`metrics.${id}`) }))}
      className={className}
    />
  )
}
