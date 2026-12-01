import { useDeferredValue, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RiArrowLeftSLine, RiArrowRightSLine, RiDownload2Line, RiSearchLine } from '@remixicon/react'

import type { RegionSummary } from '@/features/regions/types'
import { useTopicsQuery } from '@/features/science/hooks'
import { downloadCsv, formatInt } from '@/shared/helpers'
import { Button, Card, Select, Skeleton } from '@/shared/ui'

const PAGE_SIZE = 15
const ALL = '__all__'

/** "Ilmiy mavzular (2026)" tab: the region's classified topics — search, sector filter, CSV. */
export function TopicRegistry({ region }: { region: RegionSummary }) {
  const { t } = useTranslation()
  const { data: topics, isPending, isError } = useTopicsQuery(region.key)
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState(ALL)
  const [page, setPage] = useState(1)
  const deferred = useDeferredValue(query)

  const sectors = useMemo(() => {
    const counts = new Map<string, number>()
    topics?.forEach((topic) => counts.set(topic.sector, (counts.get(topic.sector) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [topics])

  const rows = useMemo(() => {
    const q = deferred.trim().toLowerCase()
    return (topics ?? []).filter(
      (topic) =>
        (sector === ALL || topic.sector === sector) &&
        (!q || [topic.title, topic.org, topic.specialty, topic.code].join(' ').toLowerCase().includes(q)),
    )
  }, [topics, sector, deferred])

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  if (isPending) {
    return (
      <Card>
        <p className="mb-4 text-sm text-muted">{t('science.topics.loading')}</p>
        <Skeleton className="h-64" />
      </Card>
    )
  }
  if (isError || !topics) {
    return (
      <Card>
        <p className="text-sm text-industry-ink">{t('science.topics.error')}</p>
      </Card>
    )
  }

  const exportCsv = () =>
    downloadCsv(`ilmiy-mavzular-${region.key}.csv`, [
      ['Hudud', 'Mavzu', 'Tashkilot', 'Shifr', 'Ixtisoslik', 'Taʼlim turi', 'Tarmoq', 'Qoʻshimcha tarmoq', 'Obʼyekt hudud'],
      ...rows.map((r) => [region.name, r.title, r.org, r.code, r.specialty, r.degree, r.sector, r.sector2, r.object]),
    ])

  return (
    <Card
      title={t('science.topics.title', { name: region.name, count: formatInt(rows.length) })}
      description={t('science.topics.note')}
      actions={
        <Button onClick={exportCsv} disabled={!rows.length} className="no-print">
          <RiDownload2Line aria-hidden className="size-4" />
          {t('registry.csv')}
        </Button>
      }
    >
      <div className="no-print mb-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_340px] md:items-end">
        <label className="relative">
          <span className="sr-only">{t('science.topics.search')}</span>
          <RiSearchLine aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder={t('science.topics.search')}
            className="min-h-11 w-full rounded-xl border border-line-strong bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-muted"
          />
        </label>
        <Select<string>
          label={t('science.topics.sectorFilter')}
          value={sector}
          onChange={(value) => {
            setSector(value)
            setPage(1)
          }}
          options={[
            { value: ALL, label: `${t('science.topics.allSectors')} (${formatInt(topics.length)})` },
            ...sectors.map(([name, count]) => ({ value: name, label: `${name} (${formatInt(count)})` })),
          ]}
        />
      </div>

      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
              <th scope="col" className="py-2.5 pr-3 pl-5 sm:pl-6">{t('science.topics.col.title')}</th>
              <th scope="col" className="px-3 py-2.5">{t('science.topics.col.org')}</th>
              <th scope="col" className="px-3 py-2.5">{t('science.topics.col.specialty')}</th>
              <th scope="col" className="py-2.5 pr-5 pl-3 sm:pr-6">{t('science.topics.col.sector')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((topic, index) => (
              <tr key={`${current}-${index}`} className="border-b border-line align-top">
                <td className="max-w-[380px] py-3 pr-3 pl-5 leading-snug font-semibold text-ink sm:pl-6">
                  {topic.title}
                  {topic.object && (
                    <span className="mt-1 block text-xs font-normal text-muted">
                      {t('science.topics.object')}: {topic.object}
                    </span>
                  )}
                </td>
                <td className="max-w-[220px] px-3 py-3 text-ink-2">{topic.org}</td>
                <td className="max-w-[260px] px-3 py-3 text-ink-2">
                  <span className="font-semibold text-ink tabular-nums">{topic.code}</span> {topic.specialty}
                  <span className="mt-0.5 block text-xs text-muted">{topic.degree}</span>
                </td>
                <td className="max-w-[200px] py-3 pr-5 pl-3 text-ink-2 sm:pr-6">
                  {topic.sector}
                  {topic.sector2 && <span className="mt-0.5 block text-xs text-muted">{topic.sector2}</span>}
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
