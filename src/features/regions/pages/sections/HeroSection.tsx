import { useTranslation } from 'react-i18next'

import type { RegionSummary } from '@/features/regions/types'
import { cn, formatDecimal, formatInt } from '@/shared/helpers'

type Kpi = { id: string; value: string }

/**
 * The source page's eight national figures: four on industry and science,
 * four on innovation in 2025 (Stat.uz). Republic-level innovation totals
 * are quoted from the source, not summed from the regions.
 */
export function HeroSection({ regions }: { regions: RegionSummary[] }) {
  const { t } = useTranslation()
  const companies = regions.reduce((sum, r) => sum + r.companies, 0)
  const volume = regions.reduce((sum, r) => sum + r.volume, 0)

  const groups: { id: string; items: Kpi[] }[] = [
    {
      id: 'groupIndustry',
      items: [
        { id: 'companies', value: formatInt(companies) },
        { id: 'volume', value: formatDecimal(volume) },
        { id: 'projects', value: formatInt(1758) },
        { id: 'researchers', value: formatInt(55283) },
      ],
    },
    {
      id: 'groupInnovation',
      items: [
        { id: 'innovation', value: formatDecimal(9739.3) },
        { id: 'output', value: formatDecimal(63604.4) },
        { id: 'rd', value: formatDecimal(1574.1) },
        { id: 'innovators', value: formatInt(1835) },
      ],
    },
  ]

  return (
    <section aria-label={t('hero.title')} className="flex flex-col gap-6 pt-8 sm:pt-10">
      {groups.map((group, g) => (
        <div key={group.id}>
          <h2 className="mb-3 text-xs font-bold tracking-[0.12em] text-muted uppercase">{t(`hero.${group.id}`)}</h2>
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {group.items.map((kpi, index) => {
              const lead = g === 0 && index === 0
              return (
                <div
                  key={kpi.id}
                  className={cn(
                    'flex min-w-0 flex-col rounded-[var(--radius-card)] p-4 shadow-card sm:p-5',
                    lead ? 'bg-navy text-white' : 'border border-line bg-surface',
                  )}
                >
                  <dt className={cn('text-[12.5px] leading-snug font-semibold sm:text-[13px]', lead ? 'text-white/75' : 'text-ink-2')}>
                    {t(`hero.${kpi.id}`)}
                  </dt>
                  <dd className="mt-auto pt-2">
                    <span className="block text-[24px] leading-none font-extrabold tracking-tight tabular-nums sm:text-[32px]">
                      {kpi.value}
                    </span>
                    <span className={cn('mt-2 block text-[12px] sm:text-[12.5px]', lead ? 'text-white/65' : 'text-muted')}>
                      {t(`hero.${kpi.id}Sub`)}
                    </span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      ))}
    </section>
  )
}
