import { useTranslation } from 'react-i18next'

import { Band4, Band7Kpi, Band7MapQa, Band7Numbers, Band7Pilot, Band7Regions, Briefing, CaseStudies } from '@/features/national/components'
import { BAND4, BAND7, BRIEFING, CASES_TITLE, DOC, HTML_METHOD } from '@/features/national/data/word'
import { Card, SectionHeading } from '@/shared/ui'

/** The Word document, in its own order (I → II → III), then the source page's methodology. */
export function WordSections() {
  const { t } = useTranslation()
  return (
    <>
      <header className="rounded-[var(--radius-card)] bg-navy px-6 py-8 text-white sm:px-10">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-[30px]">{DOC.title}</h2>
        <p className="mt-1 text-white/75">{DOC.subtitle}</p>
        <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-white/85">{DOC.intro}</p>
      </header>

      <section aria-labelledby="band4" className="scroll-mt-6">
        <SectionHeading id="band4" eyebrow="I" title={BAND4.title} />
        <Band4 />
      </section>

      <section aria-labelledby="band7" className="flex scroll-mt-6 flex-col gap-5">
        <SectionHeading id="band7" eyebrow="II" title={BAND7.title} />
        <Band7Numbers />
        <Band7Regions />
        <h3 className="mt-4 text-xl font-extrabold text-ink">{CASES_TITLE}</h3>
        <CaseStudies />
        <Band7MapQa />
        <Band7Pilot />
        <Band7Kpi />
      </section>

      <section aria-labelledby="axborot" className="scroll-mt-6">
        <SectionHeading id="axborot" eyebrow="III" title={BRIEFING.title} />
        <Briefing />
      </section>

      <section aria-labelledby="metodika" className="scroll-mt-6">
        <SectionHeading id="metodika" title={t('method.title')} />
        <Card>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-[14px] leading-relaxed text-ink-2">
            {HTML_METHOD.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Card>
      </section>
    </>
  )
}
