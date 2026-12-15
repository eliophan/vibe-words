// One dictionary entry as an essay page. Every sentence here comes from the entry file itself.
import type { Word } from "@/lib/words"
import type { Navigate } from "@/components/dictionary"
import { useRef } from "react"
import { CopyBlock, Markdown, Swap, WordLink, linker, useSeen, wordRoute } from "@/components/essay"
import { WordDemo } from "@/components/word-demos"

type Props = { word: Word; list: Word[]; listRoute: string; listLabel: string; words: Word[]; names: Record<string, string>; onNavigate: Navigate }

export function WordPage({ word, list, listRoute, listLabel, words, names, onNavigate }: Props) {
  const link = linker(onNavigate)
  const head = useRef<HTMLElement>(null)
  const seen = useSeen(head)
  const bySlug = new Map(words.map(w => [w.slug, w]))
  // Links to a word on the learning path; an entry outside it is named in plain text.
  const Ref = ({ slug }: { slug: string }) => {
    const other = bySlug.get(slug)
    return other ? <WordLink word={other} link={link(wordRoute(other))} /> : <>{names[slug] ?? slug}</>
  }
  const at = list.findIndex(w => w.slug === word.slug)
  const prev = list[at - 1]
  const next = list[at + 1]
  const updated = new Date(`${word.updated}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })

  return (
    <article className="es word-page">
      <header ref={head} className={`es-entry${seen ? " is-on" : ""}`}>
        <p className="es-crumb"><a {...link(listRoute)}>{listLabel}</a> <span aria-hidden="true">·</span> {at + 1} of {list.length}</p>
        {word.vague[0] && <p className="es-was"><s>{word.vague[0]}</s></p>}
        <h1><span className="es-hl">{word.term}</span></h1>
        <p className="es-labels">
          {word.ipa && <span className="es-ipa">{word.ipa}</span>}
          <i>{[word.sense, word.trackLabel, word.level].filter(Boolean).join(" · ")}</i>
        </p>
        <p className="es-lead">{word.definition}</p>
        {word.aliases.length > 0 && <p className="es-note">Also called {word.aliases.join(", ")}.</p>}
      </header>

      {word.vague.length > 0 && (
        <Swap label="you might say → the word" rows={word.vague.map((phrase, i) => ({ key: phrase, phrase, term: i === word.vague.length - 1 ? word.term : null }))} />
      )}

      <WordDemo slug={word.slug} />

      <section aria-labelledby="wp-prompt">
        <h2 id="wp-prompt">In a prompt</h2>
        <CopyBlock text={word.example} />
      </section>

      <section aria-labelledby="wp-mistake">
        <h2 id="wp-mistake">What the AI may get wrong</h2>
        <p>{word.mistake}</p>
      </section>

      {word.sections.map(section => (
        <section key={section.title} aria-label={section.title}>
          <h2>{section.title}</h2>
          <Markdown text={section.body} />
        </section>
      ))}

      {word.confused.length > 0 && (
        <section aria-labelledby="wp-confused">
          <h2 id="wp-confused">Not the same as</h2>
          {word.confused.map(c => <p key={c.slug}><strong><Ref slug={c.slug} />.</strong> {c.difference}</p>)}
        </section>
      )}

      {word.related.length > 0 && (
        <p className="es-related">Related: {word.related.map((slug, i) => <span key={slug}>{i > 0 && ", "}<Ref slug={slug} /></span>)}.</p>
      )}

      <section aria-labelledby="wp-sources">
        <h2 id="wp-sources">Sources</h2>
        {word.sources.map(source => (
          <p key={source.url}>
            <a href={source.url} rel="noreferrer">{source.title}</a>
            {source.supports && <span className="es-note-inline"> {source.supports}</span>}
          </p>
        ))}
        <p className="es-note">Updated {updated}.</p>
      </section>

      <nav className="es-end" aria-label="More words">
        {prev && <p><span aria-hidden="true">←</span> <a {...link(`${listRoute}/${prev.slug}`)}>{prev.term}</a></p>}
        {next && <p><span aria-hidden="true">→</span> <a {...link(`${listRoute}/${next.slug}`)}>{next.term}</a></p>}
        <p><span aria-hidden="true">↑</span> <a {...link(listRoute)}>All {listLabel === "All words" ? "words" : `${listLabel} words`}</a></p>
      </nav>
    </article>
  )
}
