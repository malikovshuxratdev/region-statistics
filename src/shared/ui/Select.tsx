import * as RadixSelect from '@radix-ui/react-select'
import { RiArrowDownSLine, RiArrowUpSLine, RiCheckLine } from '@remixicon/react'

import { cn } from '@/shared/helpers'

export type SelectOption<T extends string> = { value: T; label: string }

/**
 * Accessible drop-down (Radix Select): keyboard, typeahead and screen-reader
 * support, styled like the rest of the page instead of the browser default.
 */
export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  size = 'md',
  className,
}: {
  label: string
  value: T
  options: readonly SelectOption<T>[]
  onChange: (value: T) => void
  /** `lg` — the big region name in the passport. */
  size?: 'md' | 'lg'
  className?: string
}) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <RadixSelect.Root value={value} onValueChange={(next) => onChange(next as T)}>
        <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase" aria-hidden>
          {label}
        </span>
        <RadixSelect.Trigger
          aria-label={label}
          className={cn(
            'group flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border border-line-strong bg-surface px-3.5 text-left text-ink shadow-sm transition-colors outline-none',
            'hover:border-brand/50 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20 data-[state=open]:border-brand data-[state=open]:ring-3 data-[state=open]:ring-brand/20',
            size === 'lg' ? 'min-h-13 text-xl font-extrabold' : 'min-h-11 text-[14.5px] font-semibold',
          )}
        >
          <span className="min-w-0 truncate">
            <RadixSelect.Value />
          </span>
          <RadixSelect.Icon asChild>
            <RiArrowDownSLine
              aria-hidden
              className="size-5 shrink-0 text-muted transition-transform group-data-[state=open]:rotate-180"
            />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={6}
            collisionPadding={12}
            className="select-content z-50 max-h-[min(420px,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] min-w-[220px] overflow-hidden rounded-xl border border-line bg-surface shadow-[0_12px_32px_-8px_rgb(13_42_82/0.25)]"
          >
            <RadixSelect.ScrollUpButton className="grid h-7 place-items-center text-muted">
              <RiArrowUpSLine aria-hidden className="size-4" />
            </RadixSelect.ScrollUpButton>
            <RadixSelect.Viewport className="p-1.5">
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex cursor-pointer items-center rounded-lg py-2.5 pr-9 pl-3 text-[14px] leading-snug text-ink-2 outline-none select-none data-[highlighted]:bg-brand-soft data-[highlighted]:text-ink data-[state=checked]:font-bold data-[state=checked]:text-brand"
                >
                  <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                  <RadixSelect.ItemIndicator className="absolute right-3 inline-flex">
                    <RiCheckLine aria-hidden className="size-4" />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
            <RadixSelect.ScrollDownButton className="grid h-7 place-items-center text-muted">
              <RiArrowDownSLine aria-hidden className="size-4" />
            </RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  )
}
