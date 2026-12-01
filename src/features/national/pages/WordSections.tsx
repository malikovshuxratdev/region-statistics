
import { Band7Kpi, Band7MapQa, Band7Numbers, Band7Pilot, Band7Regions, CaseStudies } from '@/features/national/components'
import { BAND7, CASES_TITLE } from '@/features/national/data/word'
import { SectionHeading } from '@/shared/ui'

/** The Word document's 7-band section. Hidden for now — see the note in app/App.tsx. */
export function WordSections() {
  return (
    <>
      <section aria-labelledby="band7" className="flex scroll-mt-20 flex-col gap-5">
        <SectionHeading id="band7" title={BAND7.title} />
        <Band7Numbers />
        <Band7Regions />
        <h3 className="mt-4 text-xl font-extrabold text-ink">{CASES_TITLE}</h3>
        <CaseStudies />
        <Band7MapQa />
        <Band7Pilot />
        <Band7Kpi />
      </section>
    </>
  )
}
