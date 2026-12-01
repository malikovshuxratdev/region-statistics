import { cn } from '@/shared/helpers'

/** Horizontal bar; `value` 0–100. Decorative — pair it with visible text. */
export function Meter({
  value,
  tone = 'brand',
  className,
}: {
  value: number
  tone?: 'brand' | 'industry' | 'ok'
  className?: string
}) {
  return (
    <div aria-hidden className={cn('h-2 w-full overflow-hidden rounded-full bg-line', className)}>
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-500',
          tone === 'brand' && 'bg-brand',
          tone === 'industry' && 'bg-industry',
          tone === 'ok' && 'bg-ok',
        )}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}
