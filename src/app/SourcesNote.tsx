import { useTranslation } from 'react-i18next'
import { RiArrowRightSLine, RiExternalLinkLine } from '@remixicon/react'

const SOURCES = [
  { key: 'statLink', href: 'https://stat.uz/img/press-relizlar/innovatsiya-va-fan-uzb-kiril_p55414.pdf' },
  { key: 'siatLink', href: 'https://siat.stat.uz/data/3183/' },
] as const

/** "Innovatsion indikatorlar manbasi" — a collapsed footnote, as in geo_v6. */
export function SourcesNote() {
  const { t } = useTranslation()
  return (
    <details className="group text-[13.5px] text-muted">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 font-semibold text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
        <RiArrowRightSLine aria-hidden className="size-4 transition-transform group-open:rotate-90" />
        {t('sources.title')}
      </summary>
      <div className="mt-3 flex flex-col gap-2 pl-5 leading-relaxed">
        <ul className="flex flex-col gap-1.5">
          {SOURCES.map((source) => (
            <li key={source.key}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-1 font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
              >
                {t(`sources.${source.key}`)}
                <RiExternalLinkLine aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
        <p>{t('sources.text')}</p>
      </div>
    </details>
  )
}
