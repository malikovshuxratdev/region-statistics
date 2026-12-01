import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/shared/helpers'

export function Button({
  variant = 'secondary',
  className,
  ...rest
}: ComponentPropsWithoutRef<'button'> & { variant?: 'primary' | 'secondary' | 'ghost' }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary' && 'bg-brand text-on-brand hover:bg-brand-strong',
        variant === 'secondary' && 'bg-surface text-ink ring-1 ring-line-strong hover:bg-surface-2',
        variant === 'ghost' && 'text-ink-2 hover:bg-surface-2 hover:text-ink',
        className,
      )}
      {...rest}
    />
  )
}
