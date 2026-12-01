import { useCallback, useEffect, useState } from 'react'

const read = (name: string) => new URLSearchParams(window.location.search).get(name)

/**
 * One query-string parameter as React state (`?hudud=navoi`), so a selected
 * region or tab survives reload and can be shared as a link.
 */
export function useUrlParam<T extends string>(name: string, fallback: T, allowed?: readonly T[]) {
  const parse = useCallback(
    (raw: string | null): T => (raw && (!allowed || allowed.includes(raw as T)) ? (raw as T) : fallback),
    [allowed, fallback],
  )
  const [value, setValue] = useState<T>(() => parse(read(name)))

  useEffect(() => {
    const onPop = () => setValue(parse(read(name)))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [name, parse])

  const update = useCallback(
    (next: T) => {
      setValue(next)
      const url = new URL(window.location.href)
      if (next === fallback) url.searchParams.delete(name)
      else url.searchParams.set(name, next)
      window.history.replaceState(null, '', url)
    },
    [fallback, name],
  )

  return [value, update] as const
}
