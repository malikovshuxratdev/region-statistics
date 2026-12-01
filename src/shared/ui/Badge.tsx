import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

export type BadgeTone = 'neutral' | 'brand' | 'industry' | 'ok' | 'warn'

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        tone === 'neutral' && 'bg-surface-2 text-ink-2 ring-1 ring-line',
        tone === 'brand' && 'bg-brand-soft text-brand',
        tone === 'industry' && 'bg-industry-soft text-industry-ink',
        tone === 'ok' && 'bg-ok-soft text-ok-ink',
        tone === 'warn' && 'bg-warn-soft text-warn-ink',
        className,
      )}
    >
      {children}
    </span>
  )
}
