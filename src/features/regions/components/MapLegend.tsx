import { useTranslation } from 'react-i18next'

import { INNOVATION_METRICS, type MetricId } from '@/features/regions/constants'
import { formatValue, mapFill } from '@/features/regions/helpers'

/** Gradient "Past → Yuqori" with the "0 – max" range, as in the source page. */
export function MapLegend({ metric, max }: { metric: MetricId; max: number }) {
  const { t } = useTranslation()
  const stops = [0, 0.25, 0.5, 0.75, 1].map((s) => mapFill(s)).join(', ')
  const unit = INNOVATION_METRICS.includes(metric) ? ` ${t('map.unitInnovation')}` : ''
  return (
    <figure className="flex w-full max-w-md flex-col gap-1.5">
      <div aria-hidden className="h-3 rounded-full" style={{ background: `linear-gradient(90deg, ${stops})` }} />
      <figcaption className="flex justify-between gap-3 text-xs font-semibold text-muted">
        <span>{t('map.low')}</span>
        <span className="text-center tabular-nums">
          0 – {formatValue(max, metric)}
          {unit}
        </span>
        <span>{t('map.high')}</span>
      </figcaption>
    </figure>
  )
}
