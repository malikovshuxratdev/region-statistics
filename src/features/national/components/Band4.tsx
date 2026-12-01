import { BAND4 } from '@/features/national/data/word'
import { Card } from '@/shared/ui'

import { Note } from './Note'
import { QaTable } from './QaTable'
import { SimpleTable } from './SimpleTable'

export function Band4() {
  return (
    <div className="flex flex-col gap-5">
      <Card title={BAND4.needTitle}>
        <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-ink-2">
          {BAND4.need.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Card>

      <Card title={BAND4.mechanismTitle}>
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {BAND4.mechanism.map((step, index) => (
            <li key={step.who} className="flex gap-3 rounded-2xl bg-surface-2 p-4 ring-1 ring-line">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-extrabold text-on-brand">
                {index + 1}
              </span>
              <p className="text-[14px] leading-snug text-ink-2">
                <b className="text-ink">{step.who}</b> — {step.what}
              </p>
            </li>
          ))}
        </ol>
      </Card>

      <Card title={BAND4.questionsTitle}>
        <QaTable rows={BAND4.questions} />
      </Card>

      <Card title={BAND4.legalTitle}>
        <SimpleTable head={BAND4.legalHead} align={['left', 'left']} rows={BAND4.legal.map((row) => [row.doc, row.link])} />
        <Note>{BAND4.legalNote}</Note>
      </Card>
    </div>
  )
}
