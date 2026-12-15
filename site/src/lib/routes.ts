// Every page has its own path, so each one is rendered at build time and arrives ready: no blank first frame.
// A route is the path without the leading slash; the Overview is "overview" and lives at the site root.
import type { Catalog } from "@/lib/catalog"

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "")

export const routeHref = (route: string) => (route === "overview" || !route ? `${BASE}/` : `${BASE}/${route}`)

export const routeFromPath = (path: string) => path.slice(BASE.length).replace(/^\/+|\/+$/g, "") || "overview"

const PAGE_TITLES: Record<string, string> = {
  overview: "", start: "Quick start", elsewhere: "Other skill sets", phrasebook: "Phrasebook", "mixed-up": "Mixed-up words", sentences: "Prompt sentences",
}

// Every route the site serves, with its page title.
export function routesOf(catalog: Catalog): { route: string; title: string }[] {
  const routes: { route: string; title: string }[] = Object.entries(PAGE_TITLES).map(([route, title]) => ({ route, title }))
  for (const skill of catalog.skills) routes.push({ route: `skills/${skill.name}`, title: `/${skill.name}` })
  routes.push({ route: "vocabulary/all", title: "All words" })
  const seen = new Set<string>()
  for (const track of catalog.tracks) {
    routes.push({ route: `vocabulary/${track.id}`, title: `${track.label} words` })
    for (const term of track.steps.flatMap(step => step.terms)) {
      routes.push({ route: `vocabulary/${track.id}/${term.slug}`, title: term.term })
      if (!seen.has(term.slug)) { seen.add(term.slug); routes.push({ route: `vocabulary/all/${term.slug}`, title: term.term }) }
    }
  }
  for (const term of catalog.reference) routes.push({ route: `vocabulary/all/${term.slug}`, title: term.term })
  return routes
}

export const documentTitle = (title: string) => (title ? `${title} · vibe-words` : "vibe-words")
