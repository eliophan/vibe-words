import { loadCatalog } from "../lib/catalog"

// Machine-readable list of every learning-path word, for AI agents and search tools.
export function GET() {
  const { tracks } = loadCatalog()
  const words = tracks.flatMap(track => track.steps.flatMap(step => step.terms.map(term => ({
    slug: term.slug,
    term: term.term,
    sense: term.sense,
    definition: term.definition,
    track: track.id,
    step: step.number,
    stepTitle: step.title,
    level: term.level,
    topics: term.topics,
  }))))
  return new Response(JSON.stringify({ tracks: tracks.map(t => ({ id: t.id, label: t.label, steps: t.steps.length })), words }, null, 2), {
    headers: { "Content-Type": "application/json" },
  })
}
