import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

/** Empty / error placeholder with an optional action. */
export function StateMessage({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center gap-2 px-4 py-10 text-center', className)}>
      {icon && (
        <span aria-hidden className="mb-1 grid size-11 place-items-center rounded-2xl bg-surface-2 text-muted ring-1 ring-line">
          {icon}
        </span>
      )}
      <p className="font-bold text-ink">{title}</p>
      {description && <p className="max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
