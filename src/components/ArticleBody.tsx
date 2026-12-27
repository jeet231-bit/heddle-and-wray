/** Turns the plain text of an article into paragraphs and subheadings. */
export function ArticleBody({ text }: { text: string }) {
  return (
    <div className="space-y-6 font-serif text-[1.1875rem] leading-[1.68] sm:text-[1.25rem]">
      {text.split(/\n\s*\n/).map((block, n) => {
        const t = block.trim()
        if (!t) return null
        return t.startsWith('## ') ? <h2 key={n} className="pt-6 text-[1.625rem] leading-tight">{t.slice(3)}</h2> : <p key={n}>{t}</p>
      })}
    </div>
  )
}
