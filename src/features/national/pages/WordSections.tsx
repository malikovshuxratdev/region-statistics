import { useTranslation } from 'react-i18next'
import { RiExternalLinkLine } from '@remixicon/react'

import { Band4, Band7Kpi, Band7MapQa, Band7Numbers, Band7Pilot, Band7Regions, CaseStudies } from '@/features/national/components'
import { BAND4, BAND7, CASES_TITLE, DOC } from '@/features/national/data/word'
import { Card, SectionHeading } from '@/shared/ui'

/** The Word document, in its own order (I → II), then the innovation sources of geo_v6. */
const SOURCES = [
  { key: 'statLink', href: 'https://stat.uz/img/press-relizlar/innovatsiya-va-fan-uzb-kiril_p55414.pdf' },
  { key: 'siatLink', href: 'https://siat.stat.uz/data/3183/' },
] as const

export function WordSections() {
  const { t } = useTranslation()
  return (
    <>
      <header className="rounded-[var(--radius-card)] bg-navy px-6 py-8 text-white sm:px-10">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-[30px]">{DOC.title}</h2>
        <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-white/85">{DOC.intro}</p>
      </header>

      <section aria-labelledby="band4" className="scroll-mt-20">
        <SectionHeading id="band4" eyebrow="I" title={BAND4.title} />
        <Band4 />
      </section>

      <section aria-labelledby="band7" className="flex scroll-mt-20 flex-col gap-5">
        <SectionHeading id="band7" eyebrow="II" title={BAND7.title} />
        <Band7Numbers />
        <Band7Regions />
        <h3 className="mt-4 text-xl font-extrabold text-ink">{CASES_TITLE}</h3>
        <CaseStudies />
        <Band7MapQa />
        <Band7Pilot />
        <Band7Kpi />
      </section>

      <section aria-labelledby="manbalar" className="scroll-mt-20">
        <SectionHeading id="manbalar" title={t('sources.title')} />
        <Card>
          <ul className="flex flex-col gap-2.5 text-[14.5px]">
            {SOURCES.map((source) => (
              <li key={source.key}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-1.5 font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
                >
                  {t(`sources.${source.key}`)}
                  <RiExternalLinkLine aria-hidden className="mt-0.5 size-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-[13.5px] leading-relaxed text-muted">{t('sources.text')}</p>
        </Card>
      </section>
    </>
  )
}
