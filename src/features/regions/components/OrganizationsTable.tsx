import { useTranslation } from 'react-i18next'

import type { RegionSummary } from '@/features/regions/types'
import { formatInt } from '@/shared/helpers'
import { BarList, Card } from '@/shared/ui'

/** "Ilmiy tashkilotlar va izlanuvchilar" — the source table, drawn as bars. */
export function OrganizationsTable({ region }: { region: RegionSummary }) {
  const { t } = useTranslation()
  return (
    <Card title={t('orgs.title')} description={t('orgs.note')}>
      <div className="mb-3 flex justify-between border-b border-line pb-2 text-xs font-bold text-muted">
        <span>{t('orgs.org')}</span>
        <span>{t('orgs.people')}</span>
      </div>
      <BarList
        items={region.organizations.map((org) => ({
          id: org.name,
          label: org.name,
          value: org.people,
          display: formatInt(org.people),
        }))}
      />
    </Card>
  )
}
