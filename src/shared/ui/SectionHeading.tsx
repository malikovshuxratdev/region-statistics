import type { ReactNode } from 'react'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  actions,
}: {
  id?: string
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-5xl min-w-0">
        {eyebrow && (
          <p className="mb-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">{eyebrow}</p>
        )}
        <h2 id={id} className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">
          {title}
        </h2>
        {description && <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{description}</p>}
      </div>
      {actions}
    </div>
  )
}
