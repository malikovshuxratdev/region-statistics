import { BAND7 } from '@/features/national/data/word'
import { formatInt } from '@/shared/helpers'
import { BarList, Card } from '@/shared/ui'

import { Note } from './Note'
import { QaTable } from './QaTable'

export function Band7Numbers() {
  return (
    <Card title={BAND7.numbersTitle}>
      <div className="grid gap-6 lg:grid-cols-5">
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {BAND7.numbers.map((row, index) => (
            <div
              key={row.label}
              className={index === 0 ? 'rounded-2xl bg-navy p-4 text-white' : 'rounded-2xl bg-surface-2 p-4 ring-1 ring-line'}
            >
              <dt className={index === 0 ? 'text-[13px] text-white/75' : 'text-[13px] text-ink-2'}>{row.label}</dt>
              <dd className="mt-1 text-2xl font-extrabold tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-3">
          <div className="mb-3 flex justify-between border-b border-line pb-2 text-xs font-bold text-muted">
            <span>{BAND7.fieldsHead[0]}</span>
            <span>{BAND7.fieldsHead[1]}</span>
          </div>
          <BarList items={BAND7.fields.map((row) => ({ id: row.name, label: row.name, value: row.value, display: formatInt(row.value) }))} />
          <Note>{BAND7.fieldsNote}</Note>
        </div>
      </div>
    </Card>
  )
}

/** The 12-region table; "Ulushi" also drawn as a bar. */
export function Band7Regions() {
  const [hRegion, hVolume, hProjects, hLinked, hShare] = BAND7.regionsHead
  return (
    <Card title={BAND7.regionsTitle}>
      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[640px] border-collapse text-[14px]">
          <thead>
            <tr className="border-y border-line bg-surface-2 text-xs font-bold text-muted">
              <th scope="col" className="py-2.5 pr-3 pl-5 text-left sm:pl-6">{hRegion}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{hVolume}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{hProjects}</th>
              <th scope="col" className="px-3 py-2.5 text-right">{hLinked}</th>
              <th scope="col" className="w-[34%] py-2.5 pr-5 pl-3 text-left sm:pr-6">{hShare}</th>
            </tr>
          </thead>
          <tbody>
            {BAND7.regions.map((row) => (
              <tr key={row.name} className="border-b border-line">
                <th scope="row" className="py-3 pr-3 pl-5 text-left font-semibold text-ink sm:pl-6">{row.name}</th>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{row.volume}</td>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{row.projects}</td>
                <td className="px-3 py-3 text-right text-ink-2 tabular-nums">{row.linked}</td>
                <td className="py-3 pr-5 pl-3 sm:pr-6">
                  <div className="flex items-center gap-3">
                    <div aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-industry-soft">
                      <div className="h-full rounded-full bg-industry" style={{ width: `${row.share}%` }} />
                    </div>
                    <span className="w-10 text-right font-bold text-ink tabular-nums">{row.share}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>{BAND7.regionsNote}</Note>
    </Card>
  )
}

export function Band7Pilot() {
  const [, hRegions, hPartners, hFocus] = BAND7.pilotHead
  return (
    <Card title={BAND7.pilotTitle}>
      <ul className="grid gap-4 md:grid-cols-3">
        {BAND7.pilot.map((row) => (
          <li key={row.sector} className="flex flex-col gap-3 rounded-2xl bg-surface-2 p-5 ring-1 ring-line">
            <h4 className="text-lg leading-snug font-extrabold text-ink">{row.sector}</h4>
            <dl className="flex flex-col gap-2.5 text-[14px]">
              <div>
                <dt className="text-xs font-bold text-muted">{hRegions}</dt>
                <dd className="text-ink">{row.regions}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-muted">{hPartners}</dt>
                <dd className="text-ink">{row.partners}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-muted">{hFocus}</dt>
                <dd className="text-ink">{row.focus}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <Note>{BAND7.pilotNote}</Note>
    </Card>
  )
}

export function Band7Kpi() {
  return (
    <Card title={BAND7.kpiTitle}>
      <div className="mb-3 flex justify-between border-b border-line pb-2 text-xs font-bold text-muted">
        <span>{BAND7.kpiHead[0]}</span>
        <span>{BAND7.kpiHead[1]}</span>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BAND7.kpi.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2 px-4 py-3 ring-1 ring-line">
            <dt className="text-[14px] text-ink-2">{row.label}</dt>
            <dd className="text-2xl font-extrabold text-brand-strong tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      <Note>{BAND7.kpiNote}</Note>
    </Card>
  )
}

export function Band7MapQa() {
  return (
    <Card title={BAND7.mapQaTitle}>
      <QaTable rows={BAND7.mapQa} />
    </Card>
  )
}
