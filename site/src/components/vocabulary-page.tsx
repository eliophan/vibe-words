import { useState } from "react"
import type { Word } from "@/lib/words"
import type { Navigate } from "@/components/dictionary"
import { linker } from "@/components/essay"

const ACRONYMS: Record<string, string> = { ai: "AI", llm: "LLM", ui: "UI", ux: "UX", api: "API", seo: "SEO", ci: "CI" }

export function topicLabel(topic: string) {
  const label = topic.split("-").map(word => ACRONYMS[word] ?? word).join(" ")
  return label.charAt(0).toUpperCase() + label.slice(1)
}

type Props = {
  title: string
  description: string
  words: Word[]
  // Where this list lives; each word's page is `${route}/${slug}`.
  route: string
  onNavigate: Navigate
  // Set on All words: lets readers filter by field and shows each word's field.
  fields?: { id: string; label: string }[]
}

export function VocabularyPage({ title, description, words, route, onNavigate, fields }: Props) {
  const link = linker(onNavigate)
  const [query, setQuery] = useState("")
  const [field, setField] = useState<string>()


  const needle = query.trim().toLowerCase()
  const shown = words.filter(term =>
    (!field || term.fields.includes(field)) &&
    // Topics are searched too, so "git" or "accessibility" finds its words without a list of topic filters.
    (!needle || [term.term, term.sense ?? "", term.definition, ...term.aliases, ...term.vague, ...term.topics.map(topicLabel)].some(text => text.toLowerCase().includes(needle))))
  const filtered = Boolean(needle || field)
  const clear = () => { setQuery(""); setField(undefined) }

  return (
    <article className="es vocabulary-list">
      <header>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="es-filters" role="search" aria-label={`Filter ${title} words`}>
        <label className="es-search">
          <span className="sr-only">Filter words</span>
          <input type="search" value={query} placeholder={`Filter ${words.length} words, or describe the thing…`} onChange={event => setQuery(event.target.value)} />
        </label>
        {fields && (
          <p className="es-pick"><span className="es-pick-label">Track</span>
            {fields.map(f => (
              <Pick key={f.id} active={field === f.id} onClick={() => setField(field === f.id ? undefined : f.id)}
                count={words.filter(w => w.fields.includes(f.id)).length}>{f.label}</Pick>
            ))}
          </p>
        )}
      </div>

      <p className="es-count" role="status">
        {shown.length === words.length ? fields ? `${words.length} words` : `${words.length} words, in learning order` : `${shown.length} of ${words.length} words`}
        {filtered && <> · <button type="button" onClick={clear}>clear filters</button></>}
      </p>

      {shown.length ? (
        <ol className="es-glossary" role="list">
          {shown.map(term => (
            <li key={term.slug}>
              <span className="es-num" aria-hidden="true">{String(words.indexOf(term) + 1).padStart(2, "0")}</span>
              <div>
                <a {...link(`${route}/${term.slug}`)}>{term.term}</a>
                {(term.sense || fields) && <span className="es-sense"> {[term.sense, fields && term.trackLabel].filter(Boolean).join(" · ")}</span>}
                <p>{term.definition}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p>No word matches. Try fewer filters, or ask <a className="es-cmd" {...link("skills/vibe-word")}>/vibe-word</a> to find it.</p>
      )}
    </article>
  )
}

function Pick({ active, onClick, count, children }: { active: boolean; onClick: () => void; count: number; children: React.ReactNode }) {
  return (
    <button type="button" className="es-pick-item" aria-pressed={active} onClick={onClick}>
      {children}<span className="es-pick-count">{count}</span>
    </button>
  )
}
