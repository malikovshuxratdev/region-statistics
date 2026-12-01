import { WordSections } from '@/features/national'
import { RegionsDashboardPage } from '@/features/regions'
import { Container } from '@/shared/ui'

import { SiteHeader } from './SiteHeader'

export function App() {
  return (
    <>
      <SiteHeader />
      <main className="pb-16">
        <RegionsDashboardPage />
        <Container className="mt-16 flex flex-col gap-16">
          <WordSections />
        </Container>
      </main>
    </>
  )
}
