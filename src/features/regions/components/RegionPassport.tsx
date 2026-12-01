import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { formatDecimal, formatInt } from '@/shared/helpers'
import { Badge, Meter, StatTile } from '@/shared/ui'

/** "Hududiy pasport" — the selected region, fields exactly as in the source page. */
export function RegionPassport({
  region,
  regions,
  onSelect,
}: {
  region: RegionSummary
  regions: RegionSummary[]
  onSelect: (key: RegionKey) => void
}) {
  const { t } = useTranslation()
  return (
    <div className="flex h-full flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{t('passport.eyebrow')}</span>
        <select
          value={region.key}
          onChange={(event) => onSelect(event.target.value as RegionKey)}
          className="min-h-12 w-full cursor-pointer rounded-xl border border-line-strong bg-surface px-3 text-xl font-extrabold text-ink"
        >
          {regions.map((r) => (
            <option key={r.key} value={r.key}>
              {r.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-2 gap-3">
        <StatTile label={t('passport.companies')} value={formatInt(region.companies)} hint="2025" />
        <StatTile label={t('passport.volume')} value={formatDecimal(region.volume)} hint={t('units.trlnSom')} />
        <StatTile label={t('passport.projects')} value={formatInt(region.projectCount)} hint={t('passport.projectsSub')} />
        <StatTile label={t('passport.accepted')} value={formatInt(region.accepted)} hint={t('passport.acceptedSub')} />
      </div>

      <div className="rounded-2xl bg-industry-soft p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[13px] font-bold text-ink-2">{t('metrics.industryShare')}</p>
          <p className="text-2xl font-extrabold text-industry-ink tabular-nums">{formatDecimal(region.industryShare)}%</p>
        </div>
        <Meter value={region.industryShare} tone="industry" className="mt-2 bg-industry/20" />
      </div>

      <dl className="flex flex-col gap-4 text-sm">
        <div>
          <dt className="mb-1.5 text-xs font-bold text-muted">{t('passport.sectors')}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {region.sectors.map((sector) => (
              <Badge key={sector} tone="brand">
                {sector}
              </Badge>
            ))}
          </dd>
        </div>
        <div>
          <dt className="mb-1 text-xs font-bold text-muted">{t('passport.tech')}</dt>
          <dd className="text-ink">{region.tech}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs font-bold text-muted">{t('passport.firms')}</dt>
          <dd className="text-ink">{region.firms}</dd>
        </div>
        <div className="border-t border-line pt-4">
          <dt className="mb-1 text-xs font-bold text-muted">{t('passport.potential')}</dt>
          <dd className="text-ink">
            {t('passport.potentialText', {
              linked: formatInt(region.industryCount),
              total: formatInt(region.projectCount),
              technical: formatInt(region.technical),
            })}
          </dd>
          <dd className="mt-1.5 text-[13px] text-muted">
            {t('passport.potentialNote', { researchers: formatInt(region.researchers) })}
          </dd>
        </div>
      </dl>
    </div>
  )
}
