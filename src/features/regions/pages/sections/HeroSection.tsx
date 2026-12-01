import { useTranslation } from 'react-i18next'

import type { RegionSummary } from '@/features/regions/types'
import { formatDecimal, formatInt } from '@/shared/helpers'

/** Page title and the source page's four national figures. */
export function HeroSection({ regions }: { regions: RegionSummary[] }) {
  const { t } = useTranslation()
  const companies = regions.reduce((sum, r) => sum + r.companies, 0)
  const volume = regions.reduce((sum, r) => sum + r.volume, 0)
  const kpis = [
    { id: 'companies', value: formatInt(companies), sub: t('hero.companiesSub') },
    { id: 'volume', value: formatDecimal(volume), sub: t('hero.volumeSub') },
    { id: 'projects', value: formatInt(1758), sub: t('hero.projectsSub') },
    { id: 'researchers', value: formatInt(55283), sub: t('hero.researchersSub') },
  ]
  return (
    <section aria-labelledby="hero-title" className="pt-8 sm:pt-10">
      <p className="text-xs font-bold tracking-[0.14em] text-brand uppercase">{t('hero.eyebrow')}</p>
      <h1 id="hero-title" className="mt-2 text-[28px] leading-tight font-extrabold tracking-tight text-ink sm:text-[36px]">
        {t('hero.title')}
      </h1>
      <p className="mt-1.5 text-[15px] text-ink-2">{t('hero.subtitle')}</p>

      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <div
            key={kpi.id}
            className={
              index === 0
                ? 'rounded-[var(--radius-card)] bg-navy p-5 text-white shadow-card'
                : 'rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card'
            }
          >
            <dt className={index === 0 ? 'text-[13px] font-semibold text-white/75' : 'text-[13px] font-semibold text-ink-2'}>
              {t(`hero.${kpi.id}`)}
            </dt>
            <dd className="mt-2">
              <span className="text-[34px] leading-none font-extrabold tracking-tight tabular-nums">{kpi.value}</span>
              <p className={index === 0 ? 'mt-2 text-[12.5px] text-white/65' : 'mt-2 text-[12.5px] text-muted'}>{kpi.sub}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
