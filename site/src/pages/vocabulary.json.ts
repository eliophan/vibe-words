import { loadCatalog } from "../lib/catalog"

// Machine-readable list of every dictionary word, for AI agents and search tools.
// Words on a learning path carry their track and step, once per track they are on; the rest have neither.
export function GET() {
  const { tracks, reference } = loadCatalog()
  const pick = (term: { slug: string; term: string; sense?: string; definition: string; level: string; topics: string[]; aliases: string[] }) => ({
    slug: term.slug, term: term.term, sense: term.sense, definition: term.definition, aliases: term.aliases, level: term.level, topics: term.topics,
  })
  const onPath = tracks.flatMap(track => track.steps.flatMap(step => step.terms.map(term => ({
    ...pick(term), track: track.id, step: step.number, stepTitle: step.title,
  }))))
  const words = [...onPath, ...reference.map(pick)]
  return new Response(JSON.stringify({ count: new Set(words.map(w => w.slug)).size, tracks: tracks.map(t => ({ id: t.id, label: t.label, steps: t.steps.length })), words }, null, 2), {
    headers: { "Content-Type": "application/json" },
  })
}
