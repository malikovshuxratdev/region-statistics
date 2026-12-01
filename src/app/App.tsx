import { WordSections } from '@/features/national'
import { RegionsDashboardPage } from '@/features/regions'
import { Container } from '@/shared/ui'

export function App() {
  return (
    <main className="min-h-dvh pb-16">
      <RegionsDashboardPage />
      <Container className="mt-16 flex flex-col gap-16">
        <WordSections />
      </Container>
    </main>
  )
}
