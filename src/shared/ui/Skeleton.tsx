import { cn } from '@/shared/helpers'

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('animate-pulse rounded-xl bg-line/70', className)} />
}
