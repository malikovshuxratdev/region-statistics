import type { ReactNode } from 'react'

import { cn } from '@/shared/helpers'

/** Page-width column; full-bleed bands sit outside it. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10', className)}>{children}</div>
}
