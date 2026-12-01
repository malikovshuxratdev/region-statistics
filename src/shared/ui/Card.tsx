import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/shared/helpers'

type CardProps = ComponentPropsWithoutRef<'div'> & {
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
}

export function Card({ title, description, actions, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn('min-w-0 rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6', className)}
      {...rest}
    >
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h3 className="text-base font-bold text-ink">{title}</h3>}
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </div>
  )
}
