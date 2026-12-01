import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { type MetricId, metricValue } from '@/features/regions/constants'
import { UZ_MAP_VIEWBOX, UZ_REGIONS } from '@/features/regions/data/uzRegionMap'
import { formatMetric, mapFill } from '@/features/regions/helpers'
import type { RegionKey, RegionSummary } from '@/features/regions/types'

/** Selected region: a thin dark outline that follows its own border (no extra colour). */
const SELECTED_STROKE = 'var(--ink)'

/** Region names sit on every fill shade, so they get a white halo (as in geo_v6). */
const LABEL_HALO = {
  paintOrder: 'stroke',
  stroke: '#ffffff',
  strokeWidth: 2.6,
  strokeLinejoin: 'round',
  strokeOpacity: 0.92,
} as const

type Hover = { key: RegionKey; x: number; y: number }

/** Below this drawn width the map labels are enlarged and the small eastern regions go unlabelled. */
const NARROW_WIDTH = 560
const NARROW_LABEL_SCALE = 1.75
const UNLABELLED_WHEN_NARROW: readonly string[] = ['tashkent-region', 'namangan', 'fergana', 'andijon', 'syrdarya']

/** Width the SVG is drawn at, so label sizes can follow it. */
function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])
  return width
}

/**
 * Choropleth of the 14 regions (contours from anjumanlar.uz, Figma 73:1342).
 * Only region names are written on the map (as in geo_v6); the value shows
 * on hover and in the ranking. Click / Enter selects a region.
 */
export function UzMap({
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
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<Hover | null>(null)
  const narrow = useWidth(wrapRef) < NARROW_WIDTH
  const labelScale = narrow ? NARROW_LABEL_SCALE : 1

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

        {selectedShape && selectedKey !== 'tashkent-city' && (
          <path
            d={selectedShape.d}
            fill="none"
            stroke={SELECTED_STROKE}
            strokeWidth={1.3}
            strokeLinejoin="round"
            pointerEvents="none"
          />
        )}

        {UZ_REGIONS.filter(
          (shape) => shape.key !== 'tashkent-city' && !(narrow && UNLABELLED_WHEN_NARROW.includes(shape.key)),
        ).map((shape) => {
          const { x, y } = shape.label
          const size = shape.label.size * labelScale
          return (
            <text
              key={`label-${shape.key}`}
              aria-hidden
              x={x}
              y={y + size}
              fontSize={size * 1.12}
              fontWeight={shape.key === selectedKey ? 800 : 700}
              fill="var(--map-label)"
              className="pointer-events-none"
              style={LABEL_HALO}
            >
              {shape.short}
            </text>
          )
        })}

        <TashkentCityCallout
          region={byKey.get('tashkent-city')}
          metric={metric}
          selected={selectedKey === 'tashkent-city'}
          scale={labelScale}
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
  scale,
  onSelect,
  onKeyDown,
  onHover,
}: {
  region: RegionSummary | undefined
  metric: MetricId
  selected: boolean
  /** Enlarges the callout around its pin on narrow screens. */
  scale: number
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
      transform={scale === 1 ? undefined : `translate(588 254) scale(${scale}) translate(-588 -254)`}
      className="cursor-pointer outline-none"
    >
      <line x1={556} y1={232} x2={585} y2={251} stroke="var(--muted)" strokeWidth={0.9} />
      <circle
        cx={588}
        cy={253.9}
        r={selected ? 5.5 : 4.5}
        fill={selected ? 'var(--ink)' : 'var(--brand-strong)'}
        stroke="#ffffff"
        strokeWidth={1.4}
      />
      <rect
        x={498}
        y={214}
        width={62}
        height={19}
        rx={5}
        fill={selected ? 'var(--ink)' : 'var(--surface)'}
        stroke={selected ? 'var(--ink)' : 'var(--line-strong)'}
        strokeWidth={0.9}
      />
      <text x={529} y={226.6} fontSize={8.6} fontWeight={800} textAnchor="middle" fill={selected ? '#ffffff' : 'var(--map-label)'}>
        Toshkent sh.
      </text>
    </g>
  )
}
