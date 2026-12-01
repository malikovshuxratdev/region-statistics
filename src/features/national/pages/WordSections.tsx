import { useTranslation } from 'react-i18next'
import { RiExternalLinkLine } from '@remixicon/react'

import { Band7Kpi, Band7MapQa, Band7Numbers, Band7Pilot, Band7Regions, CaseStudies } from '@/features/national/components'
import { BAND7, CASES_TITLE } from '@/features/national/data/word'
import { Card, SectionHeading } from '@/shared/ui'

/** The Word document's 7-band section, then the innovation sources of geo_v6. */
const SOURCES = [
  { key: 'statLink', href: 'https://stat.uz/img/press-relizlar/innovatsiya-va-fan-uzb-kiril_p55414.pdf' },
  { key: 'siatLink', href: 'https://siat.stat.uz/data/3183/' },
] as const

export function WordSections() {
  const { t } = useTranslation()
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
