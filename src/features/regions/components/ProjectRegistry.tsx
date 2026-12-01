import { useDeferredValue, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RiArrowLeftSLine, RiArrowRightSLine, RiDownload2Line, RiPrinterLine, RiSearchLine } from '@remixicon/react'

import type { RegionSummary } from '@/features/regions/types'
import { downloadCsv, formatInt } from '@/shared/helpers'
import { Badge, Button, Card, SegmentedControl } from '@/shared/ui'

const PAGE_SIZE = 12

type Scope = 'all' | 'industry'

/** "Ilmiy loyihalar reyestri" — same columns, filter, search and CSV as the source page. */
export function ProjectRegistry({ region }: { region: RegionSummary }) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<Scope>('all')
  const [page, setPage] = useState(1)
  const deferredQuery = useDeferredValue(query)

  const rows = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return region.projects.filter(
      (p) => (scope === 'all' || p.industry) && [p.title, p.org, p.field].join(' ').toLowerCase().includes(q),
    )
  }, [region.projects, scope, deferredQuery])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const exportCsv = () =>
    downloadCsv('loyihalar.csv', [
      ['Hudud', 'Mavzu', 'Tashkilot', 'Fan', 'Turi', 'Muddat', 'Mablag‘', 'Potensial sanoat'],
      ...rows.map((p) => [region.name, p.title, p.org, p.field, p.type, p.period, p.amount, p.industry ? 'Ha' : 'Yo‘q']),
    ])

  return (
    <Card
      title={t('registry.title', { name: region.name, count: rows.length })}
      actions={
        <div className="no-print flex flex-wrap gap-2">
          <Button onClick={exportCsv} disabled={!rows.length}>
            <RiDownload2Line aria-hidden className="size-4" />
            {t('registry.csv')}
          </Button>
          <Button variant="ghost" onClick={() => window.print()}>
            <RiPrinterLine aria-hidden className="size-4" />
            {t('registry.print')}
          </Button>
        </div>
      }
    >
      <div className="no-print mb-4 flex flex-col gap-3 md:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">{t('registry.search')}</span>
          <RiSearchLine aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder={t('registry.search')}
            className="min-h-10 w-full rounded-xl border border-line-strong bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-muted"
          />
        </label>
        <SegmentedControl<Scope>
          label={t('registry.filter')}
          value={scope}
          onChange={(value) => {
            setScope(value)
            setPage(1)
          }}
          options={[
            { value: 'all', label: t('registry.all') },
            { value: 'industry', label: t('registry.industry') },
          ]}
        />
      </div>

      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
              <th scope="col" className="py-2.5 pr-3 pl-5 sm:pl-6">{t('registry.col.title')}</th>
              <th scope="col" className="px-3 py-2.5">{t('registry.col.org')}</th>
              <th scope="col" className="px-3 py-2.5">{t('registry.col.field')}</th>
              <th scope="col" className="px-3 py-2.5">{t('registry.col.period')}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{t('registry.col.amount')}</th>
              <th scope="col" className="py-2.5 pr-5 pl-3 sm:pr-6">{t('registry.col.sort')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p, index) => (
              <tr key={`${p.title}-${index}`} className="border-b border-line align-top">
                <td className="max-w-[360px] py-3 pr-3 pl-5 leading-snug font-semibold text-ink sm:pl-6">{p.title}</td>
                <td className="max-w-[220px] px-3 py-3 text-ink-2">{p.org}</td>
                <td className="max-w-[220px] px-3 py-3 text-ink-2">
                  {p.field}
                  <span className="mt-0.5 block text-xs text-muted">{p.type}</span>
                </td>
                <td className="px-3 py-3 whitespace-nowrap text-ink-2 tabular-nums">{p.period}</td>
                <td className="px-3 py-3 text-right whitespace-nowrap text-ink tabular-nums">
                  {p.amount === null ? '—' : formatInt(p.amount)}
                </td>
                <td className="py-3 pr-5 pl-3 sm:pr-6">
                  {p.industry ? <Badge tone="industry">{t('registry.potential')}</Badge> : <span className="text-muted">{t('registry.other')}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label={t('registry.pagination')} className="no-print mt-4 flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => setPage(current - 1)} disabled={current === 1} aria-label={t('registry.prev')}>
            <RiArrowLeftSLine aria-hidden className="size-5" />
          </Button>
          <span className="text-sm font-semibold text-ink-2 tabular-nums">
            {formatInt(current)} / {formatInt(pages)}
          </span>
          <Button variant="ghost" onClick={() => setPage(current + 1)} disabled={current === pages} aria-label={t('registry.next')}>
            <RiArrowRightSLine aria-hidden className="size-5" />
          </Button>
        </nav>
      )}
    </Card>
  )
}
