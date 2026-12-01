import { useTranslation } from 'react-i18next'

import { OrganizationsTable, ProjectRegistry } from '@/features/regions/components'
import type { RegionSummary } from '@/features/regions/types'
import { useUrlParam } from '@/shared/hooks'
import { Card, SectionHeading, SegmentedControl } from '@/shared/ui'

const TABS = ['loyihalar', 'tashkilotlar'] as const
type Tab = (typeof TABS)[number]

export function RegionDetailSection({ region }: { region: RegionSummary | undefined }) {
  const { t } = useTranslation()
  const [tab, setTab] = useUrlParam<Tab>('bolim', 'loyihalar', TABS)

  if (!region) {
    return (
      <section aria-labelledby="hudud" className="scroll-mt-20">
        <SectionHeading id="hudud" title={t('detail.emptyTitle')} />
        <Card className="border-dashed text-center shadow-none">
          <p className="mx-auto max-w-xl py-6 text-[14.5px] text-muted">{t('detail.emptyText')}</p>
        </Card>
      </section>
    )
  }

  return (
    <section aria-labelledby="hudud" className="scroll-mt-20">
      <SectionHeading id="hudud" title={region.name} />
      <SegmentedControl<Tab>
        label={region.name}
        className="no-print mb-5 w-fit max-w-full"
        value={tab}
        onChange={setTab}
        options={TABS.map((id) => ({ value: id, label: t(`detail.${id}`) }))}
      />
      <div key={`${region.key}-${tab}`}>
        {tab === 'loyihalar' ? <ProjectRegistry region={region} /> : <OrganizationsTable region={region} />}
      </div>
    </section>
  )
}
