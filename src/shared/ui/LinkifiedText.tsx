const URL_PATTERN = /(https?:\/\/[^\s)]+)/g

/** Plain text in which every http(s) address becomes a link that opens in a new tab. */
export function LinkifiedText({ children }: { children: string }) {
  return (
    <>
      {children.split(URL_PATTERN).map((part, index) =>
        index % 2 === 1 ? (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noreferrer"
            className="break-all text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  )
}
