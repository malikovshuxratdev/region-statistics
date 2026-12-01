import { useTranslation } from 'react-i18next'

import type { ScienceMap } from '@/features/science/types'
import { Card } from '@/shared/ui'

/** Report 5.1-jadval and the 2026 → 2028 targets of the presentation. */
export function Proposals({ data }: { data: ScienceMap }) {
  const { t } = useTranslation()
  return (
    <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
      <Card title={t('science.proposals.title')}>
        <ol className="flex flex-col divide-y divide-line">
          {data.proposals.map((p, i) => (
            <li key={p.title} className="grid gap-2 py-3 first:pt-0 last:pb-0 md:grid-cols-[28px_minmax(0,1.1fr)_minmax(0,1fr)]">
              <span className="grid size-7 place-items-center rounded-full bg-brand text-[13px] font-extrabold text-on-brand">
                {i + 1}
              </span>
              <div>
                <p className="font-bold text-ink">{p.title}</p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-ink-2">{p.content}</p>
              </div>
              <p className="rounded-xl bg-surface-2 px-3 py-2 text-[13px] leading-snug text-ink-2 ring-1 ring-line">
                <span className="block text-[11px] font-bold text-muted uppercase">{t('science.proposals.kpi')}</span>
                {p.kpi}
              </p>
            </li>
          ))}
        </ol>
      </Card>
      <Card title={t('science.proposals.targets')}>
        <table className="w-full border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-line text-xs font-bold text-muted">
              <th scope="col" className="pb-2">{t('science.proposals.indicator')}</th>
              <th scope="col" className="pb-2 pl-3 text-right">2026</th>
              <th scope="col" className="pb-2 pl-3 text-right">2028</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {data.targets.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="py-2.5 pr-2 font-semibold text-ink">{row.label}</th>
                <td className="py-2.5 pl-3 text-right whitespace-nowrap text-ink-2 tabular-nums">{row.now}</td>
                <td className="py-2.5 pl-3 text-right font-extrabold whitespace-nowrap text-brand tabular-nums">{row.goal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
