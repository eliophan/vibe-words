import type { APIRoute } from "astro"
import catalog from "virtual:catalog"
import { cardPhrase, wordCard } from "../../../lib/og-card"

// One card per dictionary entry. Track copies of a word share its card.
export function getStaticPaths() {
  const terms = new Map([...catalog.tracks.flatMap(t => t.steps.flatMap(s => s.terms)), ...catalog.reference].map(t => [t.slug, t]))
  return [...terms.values()].map(t => ({ params: { slug: t.slug }, props: { word: t.term, vague: cardPhrase(t.vague) } }))
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await wordCard(props.word as string, props.vague as string | undefined), { headers: { "Content-Type": "image/png" } })
