import { useTranslation } from 'react-i18next'

import type { MetricId } from '@/features/regions/constants'
import { formatValue, mapFill } from '@/features/regions/helpers'

/** Gradient "Past → Yuqori" with the "0 – max" range, as in the source page. */
export function MapLegend({ metric, max }: { metric: MetricId; max: number }) {
  const { t } = useTranslation()
  const stops = [0, 0.25, 0.5, 0.75, 1].map((s) => mapFill(s)).join(', ')
  return (
    <figure className="flex w-full max-w-md flex-col gap-1.5">
      <div aria-hidden className="h-3 rounded-full" style={{ background: `linear-gradient(90deg, ${stops})` }} />
      <figcaption className="flex justify-between text-xs font-semibold text-muted">
        <span>{t('map.low')}</span>
        <span className="tabular-nums">0 – {formatValue(max, metric)}</span>
        <span>{t('map.high')}</span>
      </figcaption>
    </figure>
  )
}
