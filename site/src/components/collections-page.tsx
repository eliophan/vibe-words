import { useState } from "react"
import type { Navigate } from "@/components/dictionary"
import { Markdown, linker, wordRoute } from "@/components/essay"
import { Count, Filter } from "@/components/phrasebook"
import type { CollectionPage } from "@/lib/catalog"
import type { Word } from "@/lib/words"

function CollectionGroup({ id, title, items, onNavigate }: { id: string; title: string; items: CollectionPage[]; onNavigate: Navigate }) {
  const link = linker(onNavigate)
  if (!items.length) return null
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className="col-list" role="list">
        {items.map(c => (
          <li key={c.slug}>
            <p className="col-head">
              <a {...link(`collections/${c.slug}`)}>{c.title}</a>
              <span className="col-meta">
                {c.terms.length} words · {c.level}
                {c.trackLabel && c.step ? ` · ${c.trackLabel}, step ${c.step}` : ""}
              </span>
            </p>
            <p className="col-summary">{c.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function CollectionsPage({ collections, words, onNavigate }: { collections: CollectionPage[]; words: Word[]; onNavigate: Navigate }) {
  const [query, setQuery] = useState("")
  const bySlug = new Map(words.map(word => [word.slug, word]))
  const needle = query.trim().toLowerCase()
  const shown = needle
    ? collections.filter(c => {
      const termNames = c.terms.flatMap(slug => {
        const w = bySlug.get(slug)
        return w ? [w.term, ...w.aliases] : [slug]
      })
      return [c.title, c.summary, c.intro, c.level, c.trackLabel ?? "", ...termNames].some(t => t.toLowerCase().includes(needle))
    })
    : collections

  const byGoal = shown.filter(c => Boolean(c.sentenceGroup))
  const onPath = shown.filter(c => !c.sentenceGroup && Boolean(c.track))
  const topics = shown.filter(c => !c.sentenceGroup && !c.track)

  return (
    <article className="es collections">
      <header>
        <h1>Collections</h1>
        <p className="es-lead">Curated sets of words arranged in learning order, grouped by what you want the AI to do, by track, or by topic.</p>
      </header>
      <Filter value={query} onChange={setQuery} placeholder={`Filter ${collections.length} collections, e.g. "question", "git", "security"`} label="Filter collections" />
      <Count shown={shown.length} total={collections.length} noun="collections" onClear={() => setQuery("")} />
      <CollectionGroup id="col-goal" title="Steer AI by goal" items={byGoal} onNavigate={onNavigate} />
      <CollectionGroup id="col-path" title="On the learning path" items={onPath} onNavigate={onNavigate} />
      <CollectionGroup id="col-topics" title="Topic sets" items={topics} onNavigate={onNavigate} />
      {!shown.length && <p>No collection matches. Try fewer words, or clear the filter.</p>}
    </article>
  )
}

export function CollectionDetailPage({ collection, words, onNavigate }: { collection: CollectionPage; words: Word[]; onNavigate: Navigate }) {
  const link = linker(onNavigate)
  const bySlug = new Map(words.map(word => [word.slug, word]))
  const terms = collection.terms.flatMap(slug => {
    const w = bySlug.get(slug)
    return w ? [w] : []
  })

  return (
    <article className="es collection-detail">
      <header>
        <p className="es-crumb">
          <a {...link("collections")}>Collections</a>
          <span aria-hidden="true"> · </span>
          {terms.length} words
          <span aria-hidden="true"> · </span>
          {collection.level}
          {collection.trackLabel && collection.step ? ` · ${collection.trackLabel}, step ${collection.step}` : ""}
        </p>
        <h1>{collection.title}</h1>
        <p className="es-lead">{collection.summary}</p>
      </header>

      <Markdown text={collection.intro} />

      {collection.sentenceGroup && (
        <p className="es-go">
          <span aria-hidden="true">→</span>{" "}
          <a {...link(`sentences#${collection.sentenceGroup.id}`)}>Ready-to-paste sentences: {collection.sentenceGroup.title}</a>
        </p>
      )}

      <section aria-labelledby="col-terms">
        <h2 id="col-terms">Words in order</h2>
        <ol className="es-glossary" role="list">
          {terms.map((term, i) => (
            <li key={term.slug}>
              <span className="es-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <a {...link(wordRoute(term))}>{term.term}</a>
                {term.sense && <span className="es-sense"> {term.sense}</span>}
                <p>{term.definition}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <nav className="es-end" aria-label="Collections">
        <p><span aria-hidden="true">↑</span> <a {...link("collections")}>All collections</a></p>
      </nav>
    </article>
  )
}
