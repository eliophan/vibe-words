// Every page has its own path, so each one is rendered at build time and arrives ready: no blank first frame.
// A route is the path without the leading slash; the Overview is "overview" and lives at the site root.
import type { Catalog } from "@/lib/catalog"

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "")

export const routeHref = (route: string) => {
  const [path = "", hash] = route.split("#")
  const href = path === "overview" || !path ? `${BASE}/` : `${BASE}/${path}`
  return hash ? `${href}#${hash}` : href
}

export const routeFromPath = (path: string) => path.slice(BASE.length).replace(/^\/+|\/+$/g, "") || "overview"

export const SITE_DESCRIPTION = "A free dictionary of precise English words for building software with AI coding agents, plus eight skills that fix prompts, explain answers, write briefs, and teach the words."

const PAGES: Record<string, [title: string, description: string]> = {
  overview: ["", SITE_DESCRIPTION],
  start: ["Quick start", "Install the vibe-words skills and use them on a real task with your AI coding agent."],
  elsewhere: ["Other skill sets", "Skill sets and workflows for AI coding agents that are worth knowing, with install commands."],
  phrasebook: ["Phrasebook", "What you would say, and the precise word that says it, for prompting AI coding agents."],
  "mixed-up": ["Mixed-up words", "Pairs of technical words that are easy to confuse, and the one thing that tells them apart."],
  sentences: ["Prompt sentences", "Short sentences for steering an AI coding agent, plus a set for talking with teammates, linked to dictionary words."],
  collections: ["Collections", "Curated sets of words grouped by goal or topic, in the order to learn them."],
}

// `term` is set on word pages, for their structured data.
export type RouteInfo = { route: string; title: string; description: string; canonical: string; term?: { name: string; slug: string; aliases: string[] } }

// Every route the site serves. A word on several lists has one canonical page, under All words.
export function routesOf(catalog: Catalog): RouteInfo[] {
  const routes: RouteInfo[] = Object.entries(PAGES).map(([route, [title, description]]) => ({ route, title, description, canonical: route }))
  const add = (route: string, title: string, description: string, canonical = route, term?: RouteInfo["term"]) => routes.push({ route, title, description, canonical, term })
  for (const skill of catalog.skills) add(`skills/${skill.name}`, `/${skill.name}`, skill.description)
  for (const c of catalog.collections) add(`collections/${c.slug}`, c.title, c.summary)
  add("vocabulary/all", "All words", "Every word in the vibe-words dictionary, with a plain definition.")
  // Word titles name what people search for ("idempotent meaning") and what the page gives them.
  const wordTitle = (term: string) => `${term}: meaning and example prompt`
  // The definition comes first, since search results cut long descriptions; the second sentence says what else the page has.
  const wordDescription = (definition: string) => `${definition.replace(/\.?$/, ".")} Includes an example prompt and the mistake AI makes without this word.`
  const addWord = (route: string, term: { term: string; definition: string; aliases: string[]; slug: string }) =>
    add(route, wordTitle(term.term), wordDescription(term.definition), `vocabulary/all/${term.slug}`, { name: term.term, slug: term.slug, aliases: term.aliases })
  const seen = new Set<string>()
  for (const track of catalog.tracks) {
    add(`vocabulary/${track.id}`, `${track.label} words`, track.description)
    for (const term of track.steps.flatMap(step => step.terms)) {
      addWord(`vocabulary/${track.id}/${term.slug}`, term)
      if (!seen.has(term.slug)) { seen.add(term.slug); addWord(`vocabulary/all/${term.slug}`, term) }
    }
  }
  for (const term of catalog.reference) addWord(`vocabulary/all/${term.slug}`, term)
  return routes
}

export const documentTitle = (title: string) => (title ? `${title} · vibe-words` : "vibe-words: precise English words for building with AI")
