const STOPS = ['--scale-0', '--scale-1', '--scale-2', '--scale-3', '--scale-4'] as const

/**
 * Colour for t = value / max (continuous, as in the source page), blended
 * along the five blue ramp steps so mid values stay saturated blue instead
 * of the grey a straight light→dark mix produces.
 */
export function mapFill(t: number) {
  const clamped = Math.max(0, Math.min(1, t))
  const position = clamped * (STOPS.length - 1)
  const index = Math.min(STOPS.length - 2, Math.floor(position))
  const local = Math.round((position - index) * 100)
  return `color-mix(in oklab, var(${STOPS[index + 1]}) ${local}%, var(${STOPS[index]}))`
}
