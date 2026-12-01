import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { type MetricId, metricValue } from '@/features/regions/constants'
import { UZ_MAP_VIEWBOX, UZ_REGIONS } from '@/features/regions/data/uzRegionMap'
import { formatMetric, mapFill } from '@/features/regions/helpers'
import type { RegionKey, RegionSummary } from '@/features/regions/types'

/** Source rule: labels turn white above 65% of the maximum. */
const lightLabel = (t: number) => t > 0.65

/** Source selection colour. */
const SELECTED = '#ed9c27'

type Hover = { key: RegionKey; x: number; y: number }

/**
 * Choropleth of the 14 regions (contours from anjumanlar.uz, Figma 73:1342).
 * Click / Enter selects a region; hover shows "name: value".
 */
export function UzMap({
  regions,
  metric,
  selectedKey,
  onSelect,
}: {
  regions: RegionSummary[]
  metric: MetricId
  selectedKey: RegionKey
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<Hover | null>(null)

  const byKey = useMemo(() => new Map(regions.map((r) => [r.key, r])), [regions])
  const max = Math.max(...regions.map((r) => metricValue(r, metric)), 1)
  const ratio = (region: RegionSummary | undefined) => (region ? metricValue(region, metric) / max : 0)

  const track = (key: RegionKey, event: React.PointerEvent) => {
    const box = wrapRef.current?.getBoundingClientRect()
    if (box) setHover({ key, x: event.clientX - box.left, y: event.clientY - box.top })
  }
  const keyHandler = (key: RegionKey) => (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(key)
    }
  }

  const hovered = hover ? byKey.get(hover.key) : undefined
  const selectedShape = UZ_REGIONS.find((s) => s.key === selectedKey)

  return (
    <div ref={wrapRef} className="relative" onPointerLeave={() => setHover(null)}>
      <svg viewBox={UZ_MAP_VIEWBOX} role="group" aria-label={t('map.title')} className="h-auto w-full select-none">
        {UZ_REGIONS.map((shape) => {
          const key = shape.key as RegionKey
          const region = byKey.get(key)
          return (
            <path
              key={key}
              d={shape.d}
              role="button"
              tabIndex={region ? 0 : -1}
              aria-pressed={key === selectedKey}
              aria-label={region ? `${region.name}: ${formatMetric(region, metric)}` : shape.name}
              onClick={() => region && onSelect(key)}
              onKeyDown={keyHandler(key)}
              onPointerMove={(event) => region && track(key, event)}
              style={{ fill: region ? mapFill(ratio(region)) : 'var(--map-empty)' }}
              className="cursor-pointer stroke-[var(--map-stroke)] stroke-[1] outline-none transition-[fill] duration-300 hover:brightness-[0.94] focus-visible:brightness-90"
            />
          )
        })}

        {selectedShape && (
          <path d={selectedShape.d} fill="none" stroke={SELECTED} strokeWidth={3} strokeLinejoin="round" pointerEvents="none" />
        )}

        {UZ_REGIONS.filter((shape) => shape.key !== 'tashkent-city').map((shape) => {
          const region = byKey.get(shape.key as RegionKey)
          const { x, y, size } = shape.label
          return (
            <g
              key={`label-${shape.key}`}
              aria-hidden
              className="pointer-events-none"
              style={{ fill: lightLabel(ratio(region)) ? '#ffffff' : 'var(--map-label)' }}
            >
              <text x={x} y={y + size} fontSize={size * 1.08} fontWeight={700}>
                {shape.short}
              </text>
              {region && (
                <text x={x} y={y + size * 2.35} fontSize={size * 1.15} fontWeight={800}>
                  {formatMetric(region, metric)}
                </text>
              )}
            </g>
          )
        })}

        <TashkentCityCallout
          region={byKey.get('tashkent-city')}
          metric={metric}
          selected={selectedKey === 'tashkent-city'}
          onSelect={() => onSelect('tashkent-city')}
          onKeyDown={keyHandler('tashkent-city')}
          onHover={(event) => track('tashkent-city', event)}
        />
      </svg>

      {hover && hovered && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 w-max max-w-[220px] -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-xl bg-ink px-3 py-2 text-[12.5px] text-white shadow-lg"
          style={{ left: hover.x, top: hover.y }}
        >
          <p className="font-bold">{hovered.name}</p>
          <p className="opacity-85">
            {t(`metrics.${metric}`)}: <b>{formatMetric(hovered, metric)}</b>
          </p>
        </div>
      )}
    </div>
  )
}

/** Tashkent city is a few pixels on the map — a pin, a leader line and a labelled box. */
function TashkentCityCallout({
  region,
  metric,
  selected,
  onSelect,
  onKeyDown,
  onHover,
}: {
  region: RegionSummary | undefined
  metric: MetricId
  selected: boolean
  onSelect: () => void
  onKeyDown: (event: React.KeyboardEvent) => void
  onHover: (event: React.PointerEvent) => void
}) {
  if (!region) return null
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${region.name}: ${formatMetric(region, metric)}`}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      onPointerMove={onHover}
      className="cursor-pointer outline-none"
    >
      <line x1={562} y1={236} x2={585} y2={251} stroke="var(--muted)" strokeWidth={0.9} />
      <circle cx={588} cy={253.9} r={5} fill="var(--brand-strong)" stroke={selected ? SELECTED : '#ffffff'} strokeWidth={selected ? 2.5 : 1.4} />
      <rect
        x={494}
        y={210}
        width={72}
        height={28}
        rx={6}
        fill="var(--surface)"
        stroke={selected ? SELECTED : 'var(--line-strong)'}
        strokeWidth={selected ? 2.5 : 0.9}
      />
      <text x={530} y={222} fontSize={8.4} fontWeight={700} textAnchor="middle" fill="var(--map-label)">
        Toshkent sh.
      </text>
      <text x={530} y={233.5} fontSize={9.4} fontWeight={800} textAnchor="middle" fill="var(--brand-strong)">
        {formatMetric(region, metric)}
      </text>
    </g>
  )
}
