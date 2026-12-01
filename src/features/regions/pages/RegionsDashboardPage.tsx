import { useTranslation } from 'react-i18next'
import { RiErrorWarningLine, RiRefreshLine } from '@remixicon/react'

import { DEFAULT_METRIC, METRIC_IDS, type MetricId } from '@/features/regions/constants'
import { useRegionsQuery } from '@/features/regions/hooks'
import type { RegionKey } from '@/features/regions/types'
import { ScienceSection } from '@/features/science/pages'
import { useUrlParam } from '@/shared/hooks'
import { Button, Container, StateMessage } from '@/shared/ui'

import { ComparisonSection } from './sections/ComparisonSection'
import { DashboardSkeleton } from './sections/DashboardSkeleton'
import { HeroSection } from './sections/HeroSection'
import { MapSection } from './sections/MapSection'
import { RegionDetailSection } from './sections/RegionDetailSection'

/** Selected when the page opens; the user then picks any region (map, list or ranking). */
const DEFAULT_REGION: RegionKey = 'tashkent-city'

/**
 * Region statistics from texnologik_karta.html: national figures → map with
 * the region passport → the region's projects and organisations → ranking.
 */
export function RegionsDashboardPage() {
  const { t } = useTranslation()
  const { data: regions, isPending, isError, refetch } = useRegionsQuery()
  const [regionKey, setRegionKey] = useUrlParam<RegionKey>('hudud', DEFAULT_REGION)
  const [metric, setMetric] = useUrlParam<MetricId>('korsatkich', DEFAULT_METRIC, METRIC_IDS)

  if (isPending) {
    return (
      <Container>
        <DashboardSkeleton />
      </Container>
    )
  }
  if (isError || !regions?.length) {
    return (
      <StateMessage
        className="py-24"
        icon={<RiErrorWarningLine className="size-5" />}
        title={t('state.errorTitle')}
        action={
          <Button onClick={() => refetch()}>
            <RiRefreshLine aria-hidden className="size-4" />
            {t('state.retry')}
          </Button>
        }
      />
    )
  }

  const selected = regions.find((r) => r.key === regionKey) ?? regions.find((r) => r.key === DEFAULT_REGION) ?? regions[0]

  return (
    <Container className="flex flex-col gap-14">
      <HeroSection regions={regions} />
      <MapSection regions={regions} selected={selected} metric={metric} onMetric={setMetric} onSelect={setRegionKey} />
      <RegionDetailSection region={selected} regions={regions} />
      <ComparisonSection regions={regions} metric={metric} selectedKey={selected.key} onMetric={setMetric} onSelect={setRegionKey} />
      <ScienceSection regions={regions} selectedKey={selected.key} onSelect={setRegionKey} />
    </Container>
  )
}
