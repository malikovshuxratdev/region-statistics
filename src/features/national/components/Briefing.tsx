import { BRIEFING } from '@/features/national/data/word'
import { Card } from '@/shared/ui'

export function Briefing() {
  return (
    <div className="grid gap-5 lg:grid-cols-5">
      <Card className="lg:col-span-3">
        <article className="flex flex-col gap-3.5 text-[15.5px] leading-relaxed text-ink">
          <p className="font-bold">{BRIEFING.greeting}</p>
          {BRIEFING.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      </Card>
      <div className="flex flex-col gap-5 lg:col-span-2">
        <Card title={BRIEFING.openTitle}>
          <ol className="flex flex-col gap-3">
            {BRIEFING.open.map((item, index) => (
              <li key={item} className="flex gap-3 text-[14px] text-ink-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-warn-soft text-xs font-extrabold text-warn-ink">
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </Card>
        <Card>
          <p className="text-[13px] leading-relaxed text-muted">{BRIEFING.sources}</p>
        </Card>
      </div>
    </div>
  )
}
