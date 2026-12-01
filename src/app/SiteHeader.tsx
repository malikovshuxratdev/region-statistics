import { useTranslation } from 'react-i18next'

import { Container } from '@/shared/ui'

const SECTIONS = [
  ['xarita', 'map'],
  ['hudud', 'region'],
  ['taqqoslash', 'compare'],
  ['band4', 'band4'],
  ['band7', 'band7'],
  ['manbalar', 'sources'],
] as const

/** Navy page header, as in the source page, plus a sticky row of section links. */
export function SiteHeader() {
  const { t } = useTranslation()
  return (
    <>
      <header className="bg-navy text-white">
        <Container className="py-7 sm:py-9">
          <h1 className="text-[24px] leading-tight font-extrabold tracking-tight sm:text-[32px]">{t('hero.title')}</h1>
          <p className="mt-2 text-[14.5px] text-[#b9d4e7] sm:text-[15.5px]">{t('hero.subtitle')}</p>
        </Container>
      </header>
      <nav aria-label={t('nav.label')} className="no-print sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
            {SECTIONS.map(([id, key]) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="block rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-ink-2 transition-colors hover:bg-surface hover:text-brand"
                >
                  {t(`nav.${key}`)}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  )
}
