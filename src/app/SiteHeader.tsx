import { useTranslation } from 'react-i18next'

import { Container } from '@/shared/ui'

const SECTIONS = [
  ['xarita', 'map'],
  ['hudud', 'region'],
  ['taqqoslash', 'compare'],
  ['fan-sanoat', 'science'],
] as const

/** Navy page header, as in the source page, plus a sticky row of section links. */
export function SiteHeader() {
  const { t } = useTranslation()
  return (
    <>
      <header className="bg-navy text-white">
        <Container className="flex flex-col-reverse gap-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9">
          <div className="min-w-0">
            <h1 className="text-[26px] leading-tight font-extrabold tracking-tight sm:text-[34px]">{t('hero.title')}</h1>
            <p className="mt-2 text-[14.5px] text-[#b9d4e7] sm:text-[15.5px]">{t('hero.subtitle')}</p>
          </div>
          {/* Agency logo (white, transparent background — from the agency's presentation) with its name. */}
          <div className="flex shrink-0 items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}images/ira-logo.png`}
              alt={t('hero.agencyLogo')}
              width={160}
              height={207}
              className="h-11 w-auto sm:h-16"
            />
            <p className="max-w-[11rem] text-[12px] leading-[1.25] font-extrabold tracking-[0.08em] text-white uppercase sm:text-[14px]">
              {t('hero.agency')}
            </p>
          </div>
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
