import { LinkifiedText } from '@/shared/ui'

/** A note line exactly as it stands in the document. */
export function Note({ children }: { children: string }) {
  return <p className="mt-4 border-l-2 border-line-strong pl-3 text-[13px] leading-relaxed text-muted italic"><LinkifiedText>{children}</LinkifiedText></p>
}
