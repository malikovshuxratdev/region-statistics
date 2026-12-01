import { useTranslation } from 'react-i18next'

import type { RegionKey, RegionSummary } from '@/features/regions/types'
import { RegionSciencePanel } from '@/features/science/components'
import { formatDecimal, formatInt } from '@/shared/helpers'
import { Badge, Meter, Select, StatTile } from '@/shared/ui'

/** "Hududiy pasport" — the selected region, fields as in texnologik_karta_geo_v6.html. */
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
  const mlrd = t('passport.mlrd')
  return (
    <div className="flex h-full flex-col gap-5">
      <Select<RegionKey>
        label={t('passport.eyebrow')}
        size="lg"
        value={region.key}
        onChange={onSelect}
        options={regions.map((r) => ({ value: r.key, label: r.name }))}
      />

      <div className="grid grid-cols-2 gap-3">
        <StatTile label={t('passport.companies')} value={formatInt(region.companies)} hint="2025" />
        <StatTile label={t('passport.volume')} value={formatDecimal(region.volume)} hint={t('units.trlnSom')} />
        <StatTile label={t('passport.projects')} value={formatInt(region.projectCount)} hint={t('passport.projectsSub')} />
        <StatTile label={t('passport.accepted')} value={formatInt(region.accepted)} hint={t('passport.acceptedSub')} />
      </div>

      <div>
        <h3 className="mb-2.5 text-xs font-bold text-muted">{t('passport.innovationTitle')}</h3>
        <dl className="divide-y divide-line rounded-2xl bg-surface-2 px-4 ring-1 ring-line">
          {(['innovation', 'output', 'rd'] as const).map((id) => (
            <div key={id} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-[13px] leading-snug text-ink-2">{t(`passport.${id}`)}</dt>
              <dd className="shrink-0 text-right whitespace-nowrap">
                <span className="text-[17px] font-extrabold text-ink tabular-nums">{formatDecimal(region[id])}</span>{' '}
                <span className="text-[12px] text-muted">{mlrd}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-2xl bg-industry-soft p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[13px] font-bold text-ink-2">{t('metrics.industryShare')}</p>
          <p className="shrink-0 text-2xl font-extrabold whitespace-nowrap text-industry-ink tabular-nums">
            {formatDecimal(region.industryShare)}%
          </p>
        </div>
        <Meter value={region.industryShare} tone="industry" className="mt-2 bg-industry/20" />
      </div>

      <RegionSciencePanel regionKey={region.key} />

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
        </div>
      </dl>
    </div>
  )
}
