import { RegionsDashboardPage } from '@/features/regions'
import { Container } from '@/shared/ui'

// Word hujjati (4_7_band_asoslantirish.docx) bo'limlari vaqtincha o'chirilgan.
// Qaytarish uchun quyidagi import va pastdagi <WordSections /> blokini izohdan chiqaring.
// import { WordSections } from '@/features/national'

import { SiteHeader } from './SiteHeader'
import { SourcesNote } from './SourcesNote'

export function App() {
  return (
    <>
      <SiteHeader />
      <main className="pb-16">
        <RegionsDashboardPage />
        {/*
        <Container className="mt-16 flex flex-col gap-16">
          <WordSections />
        </Container>
        */}
        <Container className="mt-12">
          <SourcesNote />
        </Container>
      </main>
    </>
  )
}
