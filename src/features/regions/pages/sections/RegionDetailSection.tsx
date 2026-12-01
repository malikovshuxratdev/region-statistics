import { useTranslation } from 'react-i18next'

import { OrganizationsTable, ProjectRegistry } from '@/features/regions/components'
import type { RegionSummary } from '@/features/regions/types'
import { RegionCellsTable, TopicRegistry } from '@/features/science/components'
import { useUrlParam } from '@/shared/hooks'
import { SectionHeading, SegmentedControl } from '@/shared/ui'

const TABS = ['loyihalar', 'tashkilotlar', 'fan', 'mavzular'] as const
type Tab = (typeof TABS)[number]

export function RegionDetailSection({ region, regions }: { region: RegionSummary; regions: RegionSummary[] }) {
  const { t } = useTranslation()
  const [tab, setTab] = useUrlParam<Tab>('bolim', 'loyihalar', TABS)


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
        {tab === 'loyihalar' && <ProjectRegistry region={region} />}
        {tab === 'tashkilotlar' && <OrganizationsTable region={region} />}
        {tab === 'fan' && <RegionCellsTable region={region} regions={regions} />}
        {tab === 'mavzular' && <TopicRegistry region={region} />}
      </div>
    </section>
  )
}
