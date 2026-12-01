import { cn } from '@/shared/helpers'

export type SegmentOption<T extends string> = { value: T; label: string }

/** Radio-group semantics; arrow keys move the selection. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}) {
  const move = (step: number) => {
    const index = options.findIndex((o) => o.value === value)
    const next = options[(index + step + options.length) % options.length]
    onChange(next.value)
    requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>(`[data-segment="${label}-${next.value}"]`)?.focus(),
    )
  }
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('flex gap-1 overflow-x-auto rounded-xl bg-surface-2 p-1 ring-1 ring-line', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-segment={`${label}-${option.value}`}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault()
                move(1)
              } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault()
                move(-1)
              }
            }}
            className={cn(
              'shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors',
              active ? 'bg-surface text-brand shadow-sm ring-1 ring-line' : 'text-muted hover:text-ink',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
