import { useTranslation } from 'react-i18next'
import { RiArrowDownSLine } from '@remixicon/react'

import { METRIC_IDS, type MetricId } from '@/features/regions/constants'
import { cn } from '@/shared/helpers'

/** The source page's metric drop-down — eight long names fit a select better than tabs. */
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
    <label className={cn('relative flex min-w-0 flex-col gap-1.5', className)}>
      <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{t('map.metric')}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as MetricId)}
        className="min-h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-xl border border-line-strong bg-surface py-2 pr-10 pl-3 text-[14.5px] font-semibold text-ink"
      >
        {METRIC_IDS.map((id) => (
          <option key={id} value={id}>
            {t(`metrics.${id}`)}
          </option>
        ))}
      </select>
      <RiArrowDownSLine aria-hidden className="pointer-events-none absolute right-3 bottom-3 size-5 text-muted" />
    </label>
  )
}
