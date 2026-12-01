import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { RiArrowRightSLine, RiExternalLinkLine } from '@remixicon/react'

import { useScienceQuery } from '@/features/science/hooks'

const INNOVATION_SOURCES = [
  { key: 'sources.statLink', href: 'https://stat.uz/img/press-relizlar/innovatsiya-va-fan-uzb-kiril_p55414.pdf' },
  { key: 'sources.siatLink', href: 'https://siat.stat.uz/data/3183/' },
] as const

const SCIENCE_SOURCES = [
  { key: 'science.sources.daraja', href: 'https://daraja.ilmiy.uz/' },
  { key: 'science.sources.stat', href: 'https://stat.uz/uz/' },
] as const

/** Collapsed footnotes at the end of the page: innovation indicators (geo_v6) and the science map. */
export function SourcesNote() {
  const { t } = useTranslation()
  const { data: science } = useScienceQuery()
  return (
    <div className="flex flex-col gap-4">
      <Footnote title={t('sources.title')}>
        <Links items={INNOVATION_SOURCES} />
        <p>{t('sources.text')}</p>
      </Footnote>

      {science && (
        <Footnote title={t('science.sources.title')}>
          <Links items={SCIENCE_SOURCES} />
          <div>
            <p className="font-semibold text-ink-2">{t('science.sources.method')}</p>
            <ul className="mt-1 flex flex-col gap-1">
              {science.methodology.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink-2">{t('science.sources.limits')}</p>
            <ul className="mt-1 flex flex-col gap-1">
              {science.limits.map((item) => (
                <li key={item.title}>
                  <b className="text-ink-2">{item.title}.</b> {item.text}
                </li>
              ))}
            </ul>
          </div>
          <p>{t('science.sources.agency')}</p>
        </Footnote>
      )}
    </div>
  )
}

function Footnote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group text-[13.5px] text-muted">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 font-semibold text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
        <RiArrowRightSLine aria-hidden className="size-4 transition-transform group-open:rotate-90" />
        {title}
      </summary>
      <div className="mt-3 flex flex-col gap-3 pl-5 leading-relaxed">{children}</div>
    </details>
  )
}

function Links({ items }: { items: readonly { key: string; href: string }[] }) {
  const { t } = useTranslation()
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item.key}>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-start gap-1 font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
          >
            {t(item.key)}
            <RiExternalLinkLine aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          </a>
        </li>
      ))}
    </ul>
  )
}
