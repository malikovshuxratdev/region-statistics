import type { ReactNode } from 'react'

/** A note line exactly as it stands in the document. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-4 border-l-2 border-line-strong pl-3 text-[13px] leading-relaxed text-muted italic">{children}</p>
}
