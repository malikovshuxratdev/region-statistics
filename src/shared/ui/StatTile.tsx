import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

/**
 * A big number with its unit and a one-line plain-language explanation —
 * every figure on the page says what it means.
 */
export function StatTile({
  label,
  value,
  unit,
  hint,
  icon,
  tone = 'neutral',
  className,
}: {
  label: ReactNode
  value: ReactNode
  unit?: ReactNode
  hint?: ReactNode
  icon?: ReactNode
  tone?: 'neutral' | 'brand' | 'industry'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1 rounded-2xl p-4 ring-1',
        tone === 'brand' && 'bg-brand-soft ring-transparent',
        tone === 'industry' && 'bg-industry-soft ring-transparent',
        tone === 'neutral' && 'bg-surface-2 ring-line',
        className,
      )}
    >
      <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-2">
        {icon && (
          <span
            aria-hidden
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-lg',
              tone === 'industry' ? 'bg-industry/15 text-industry-ink' : 'bg-brand/12 text-brand',
            )}
          >
            {icon}
          </span>
        )}
        <span className="min-w-0">{label}</span>
      </div>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-[26px] leading-tight font-extrabold tracking-tight text-ink">
        {value}
        {unit && <span className="text-sm font-semibold whitespace-nowrap text-muted">{unit}</span>}
      </p>
      {hint && <p className="text-[12.5px] leading-snug text-muted">{hint}</p>}
    </div>
  )
}
