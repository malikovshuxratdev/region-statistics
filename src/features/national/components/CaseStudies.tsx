import { CASES } from '@/features/national/data/word'
import { Card, LinkifiedText } from '@/shared/ui'

import { Note } from './Note'
import { QaTable } from './QaTable'
import { SimpleTable } from './SimpleTable'

export function CaseStudies() {
  return (
    <div className="flex flex-col gap-5">
      {CASES.map((item) => (
        <Card key={item.id} title={item.title}>
          <div className="flex flex-col gap-4">
            {item.text.map((p) => (
              <p key={p} className="text-[15px] leading-relaxed text-ink-2">
                <LinkifiedText>{p}</LinkifiedText>
              </p>
            ))}
            <QaTable rows={item.qa} />
            {item.proposal && (
              <p className="rounded-xl bg-brand-soft px-4 py-3 text-[14px] text-ink-2">
                <b className="text-brand-strong">Taklif:</b> {item.proposal}
              </p>
            )}
            {item.scenario && (
              <div>
                <h4 className="mb-3 font-bold text-ink">{item.scenario.title}</h4>
                <SimpleTable head={item.scenario.head} rows={item.scenario.rows.map((row) => [row.label, row.value])} />
                <Note>{item.scenario.note}</Note>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  )
}
