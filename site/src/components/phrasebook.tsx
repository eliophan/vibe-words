// Three ways into the dictionary that start from what the reader already has:
// a phrase they would say, two words they mix up, or a sentence they want the AI to follow.
import { Fragment, useState } from "react"
import type { Navigate } from "@/components/dictionary"
import { CopyBlock, WordLink, linker, wordRoute } from "@/components/essay"
import type { CollectionPage, SentenceGroup } from "@/lib/catalog"
import type { Word } from "@/lib/words"

const AREAS: [string, string][] = [
  ["vibe-coding", "Vibe coding"], ["ai-agents", "AI agents"], ["frontend-ui", "Frontend & UI"], ["backend-database", "Backend & database"],
  ["testing-debugging", "Testing & debugging"], ["deploy-ops", "Deploy & ops"], ["security", "Security"], ["ai-image-video", "AI image & video"],
  ["ai-writing-marketing", "AI writing & marketing"], ["ai-data-analysis", "AI data analysis"], ["game-design", "Game design"], ["dev-slang", "Dev slang"],
]

// Groups items by the first field of their word, in the order of AREAS.
function byArea<T>(items: T[], area: (item: T) => string) {
  return AREAS.map(([id, label]) => ({ id, label, items: items.filter(item => area(item) === id) })).filter(group => group.items.length)
}

export function Filter({ value, onChange, placeholder, label }: { value: string; onChange: (v: string) => void; placeholder: string; label: string }) {
  return (
    <div className="es-filters" role="search" aria-label={label}>
      <label className="es-search">
        <span className="sr-only">{label}</span>
        <input type="search" value={value} placeholder={placeholder} onChange={event => onChange(event.target.value)} />
      </label>
    </div>
  )
}

export function Count({ shown, total, noun, onClear }: { shown: number; total: number; noun: string; onClear: () => void }) {
  return (
    <p className="es-count" role="status">
      {shown === total ? `${total} ${noun}` : `${shown} of ${total} ${noun}`}
      {shown !== total && <> · <button type="button" onClick={onClear}>clear filter</button></>}
    </p>
  )
}

export function Phrasebook({ words, onNavigate }: { words: Word[]; onNavigate: Navigate }) {
  const link = linker(onNavigate)
  const [query, setQuery] = useState("")
  const rows = words.flatMap(word => word.vague.map(phrase => ({ phrase, word })))
    .sort((a, b) => a.phrase.localeCompare(b.phrase, "en", { sensitivity: "base" }))
  const needle = query.trim().toLowerCase()
  const shown = needle ? rows.filter(({ phrase, word }) => phrase.toLowerCase().includes(needle) || word.term.toLowerCase().includes(needle)) : rows
  const groups = byArea(shown, row => row.word.areas[0])
  return (
    <article className="es phrasebook">
      <header>
        <h1>Phrasebook</h1>
        <p className="es-lead">What you would say, and the word that says it exactly. Find your own way of putting it, then use the word in your next prompt.</p>
      </header>
      <Filter value={query} onChange={setQuery} placeholder={`Filter ${rows.length} phrases, e.g. "jumps" or "slow"`} label="Filter phrases" />
      <Count shown={shown.length} total={rows.length} noun="phrases" onClear={() => setQuery("")} />
      {groups.map(group => (
        <section key={group.id} aria-labelledby={`pb-${group.id}`}>
          <h2 id={`pb-${group.id}`}>{group.label}</h2>
          <ul className="pb-list" role="list">
            {group.items.map(({ phrase, word }) => (
              <li key={`${word.slug}-${phrase}`}>
                <s className="pb-said">{phrase}</s>
                <span className="sr-only">is called</span>
                <a className="pb-word" {...link(wordRoute(word))}>{word.term}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!shown.length && <p>No phrase matches. Ask <a className="es-cmd" {...link("skills/vibe-word")}>/vibe-word</a> to describe it for you.</p>}
    </article>
  )
}

export function MixedUp({ words, onNavigate }: { words: Word[]; onNavigate: Navigate }) {
  const link = linker(onNavigate)
  const [query, setQuery] = useState("")
  const bySlug = new Map(words.map(word => [word.slug, word]))
  // Each pair once. Both entries usually explain the difference; the first word's text is shown.
  const seen = new Set<string>()
  const pairs = words.flatMap(a => a.confused.flatMap(({ slug, difference }) => {
    const b = bySlug.get(slug)
    const key = [a.slug, slug].sort().join("|")
    if (!b || seen.has(key)) return []
    seen.add(key)
    return [{ a, b, difference }]
  })).sort((x, y) => x.a.term.localeCompare(y.a.term, "en", { sensitivity: "base" }))
  const needle = query.trim().toLowerCase()
  const shown = needle ? pairs.filter(({ a, b, difference }) => [a.term, b.term, difference].some(t => t.toLowerCase().includes(needle))) : pairs
  const groups = byArea(shown, pair => pair.a.areas[0])
  return (
    <article className="es mixed-up">
      <header>
        <h1>Mixed-up words</h1>
        <p className="es-lead">Pairs of words that sound alike or show up together, and the one thing that tells them apart. Pick the wrong one in a prompt and the AI solves the wrong problem.</p>
      </header>
      <Filter value={query} onChange={setQuery} placeholder={`Filter ${pairs.length} pairs, e.g. "join" or "cookie"`} label="Filter pairs" />
      <Count shown={shown.length} total={pairs.length} noun="pairs" onClear={() => setQuery("")} />
      {groups.map(group => (
        <section key={group.id} aria-labelledby={`mu-${group.id}`}>
          <h2 id={`mu-${group.id}`}>{group.label}</h2>
          {group.items.map(({ a, b, difference }) => (
            <div className="mu-pair" key={`${a.slug}-${b.slug}`}>
              <p className="mu-names"><a {...link(wordRoute(a))}>{a.term}</a> <span className="mu-or">or</span> <a {...link(wordRoute(b))}>{b.term}</a></p>
              <p>{difference}</p>
            </div>
          ))}
        </section>
      ))}
      {!shown.length && <p>No pair matches.</p>}
    </article>
  )
}

export function Sentences({ groups, words, collections, onNavigate }: {
  groups: SentenceGroup[]; words: Word[]; collections: CollectionPage[]; onNavigate: Navigate
}) {
  const link = linker(onNavigate)
  const [query, setQuery] = useState("")
  const bySlug = new Map(words.map(word => [word.slug, word]))
  const byCollection = new Map(collections.map(c => [c.slug, c]))
  const total = groups.reduce((n, group) => n + group.rows.length, 0)
  const needle = query.trim().toLowerCase()
  const shownGroups = groups.map(group => {
    if (!needle) return group
    const groupMatch = group.title.toLowerCase().includes(needle)
    const rows = groupMatch ? group.rows : group.rows.filter(row => {
      const linked = row.words.flatMap(slug => {
        const w = bySlug.get(slug)
        return w ? [w.term, w.slug, ...w.aliases] : [slug]
      })
      return [row.say, row.meaning ?? "", row.when, row.aiDoes ?? "", ...linked].some(t => t.toLowerCase().includes(needle))
    })
    return { ...group, rows }
  }).filter(group => group.rows.length > 0)
  const shown = shownGroups.reduce((n, group) => n + group.rows.length, 0)

  return (
    <article className="es sentences">
      <header>
        <h1>Prompt sentences</h1>
        <p className="es-lead">{total} short sentences for steering an AI agent, plus a set for talking with teammates. Copy one into your next prompt, or open the linked words to learn the idea behind it.</p>
      </header>
      <Filter value={query} onChange={setQuery} placeholder={`Filter ${total} sentences, e.g. "devil's advocate", "blast radius", "assumption"`} label="Filter sentences" />
      <Count shown={shown} total={total} noun="sentences" onClear={() => setQuery("")} />
      {!needle && (
        <nav className="st-jump" aria-label="Jump to group">
          {groups.map((group, i) => (
            <Fragment key={group.id}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <a {...link(`sentences#${group.id}`)}>{group.title}</a>
            </Fragment>
          ))}
        </nav>
      )}
      {shownGroups.map(group => {
        const col = group.collection ? byCollection.get(group.collection) : undefined
        return (
          <section key={group.id} aria-labelledby={group.id}>
            <h2 id={group.id}>{group.title}</h2>
            {group.note && <p className="es-note">{group.note}</p>}
            {col && (
              <p className="st-group-link">
                Learn the words in order: <a {...link(`collections/${col.slug}`)}>{col.title}</a> ({col.terms.length} words)
              </p>
            )}
            {group.rows.map(row => {
              const linkedWords = row.words.flatMap(slug => {
                const w = bySlug.get(slug)
                return w ? [w] : []
              })
              return (
                <div className="st-row" key={row.say}>
                  <CopyBlock text={row.say} />
                  {row.meaning && <p className="st-meta"><strong>Means:</strong> {row.meaning}</p>}
                  <p className="st-meta"><strong>When:</strong> {row.when}</p>
                  {row.aiDoes && <p className="st-meta"><strong>AI does:</strong> {row.aiDoes}</p>}
                  {linkedWords.length > 0 && (
                    <p className="st-words">
                      <strong>Words:</strong>{" "}
                      {linkedWords.map((word, i) => (
                        <Fragment key={word.slug}>
                          {i > 0 && ", "}
                          <WordLink word={word} link={link(wordRoute(word))} />
                        </Fragment>
                      ))}
                    </p>
                  )}
                </div>
              )
            })}
          </section>
        )
      })}
      {!shown && <p>No sentence matches. Try fewer words, or clear the filter.</p>}
    </article>
  )
}
