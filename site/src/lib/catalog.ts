import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { loadCollections } from "../../../tools/collections.ts"
import { loadDictionary } from "../../../tools/dictionary.ts"
import { checkPatterns, loadPatterns, type Sentence, type SentenceGroup } from "../../../tools/patterns.ts"
import { TRACKS, type Track } from "../../../tools/schema.ts"
import { SKILLS, type SkillCopy } from "../content/skills.ts"

export type { Sentence, SentenceGroup }

export type Term = {
  slug: string
  term: string
  sense?: string
  definition: string
  level: string
  topics: string[]
  // The entry's own fields, most common first. Not the same as a learning-path track.
  areas: string[]
  aliases: string[]
  vague: string[]
  example: string
  mistake: string
  related: string[]
  confused: { slug: string; difference: string }[]
  sections: { title: string; body: string }[]
  sources: { title: string; url: string; supports?: string }[]
  updated: string
  // Only a checked pronunciation is shown.
  ipa?: string
}

export type CollectionPage = {
  slug: string
  title: string
  summary: string
  level: string
  intro: string
  terms: string[]
  track?: Track
  trackLabel?: string
  step?: number
  sentenceGroup?: { id: string; title: string }
}
export type Step = { slug: string; number: number; title: string; summary: string; intro: string; terms: Term[] }
export type TrackPage = { id: Track; label: string; description: string; steps: Step[] }
// `command` is set when the answer was recorded under an earlier skill name.
export type Showcase = { before: string; after: string; input: string; baseline: string; model: string; date: string; command?: string }
export type SkillPage = SkillCopy & { showcase?: Showcase }

const TRACK_COPY: Record<Track, { label: string; description: string }> = {
  core: { label: "Core", description: "Everyone starts here: the words for talking to an AI, testing what it writes, and shipping it safely." },
  web: { label: "Web", description: "Words for screens, layout, and interactions in a web app." },
  backend: { label: "Backend & data", description: "Words for databases, APIs, and code that keeps working when something fails." },
  app: { label: "Mobile app", description: "Words for building and shipping mobile apps." },
  game: { label: "Game", description: "Words for game loops, controls, and how a game feels." },
  "ai-image-video": { label: "AI image & video", description: "Words for generating and editing images and video with AI." },
  "ai-writing-marketing": { label: "AI writing & marketing", description: "Words for copy, landing pages, and testing what converts." },
  "ai-data-analysis": { label: "AI data analysis", description: "Words for cleaning, analyzing, and charting data with AI." },
}

export function loadCatalog() {
  const repo = resolve(process.cwd(), "..")
  const dictionary = loadDictionary(resolve(repo, "dictionary"))
  const sets = loadCollections(resolve(repo, "collections"))
  const patterns = loadPatterns(resolve(repo, "patterns/prompt-patterns.md"))
  const problems = [
    ...dictionary.problems,
    ...sets.problems,
    ...patterns.problems,
    ...checkPatterns("prompt-patterns.md", patterns.groups, dictionary.entries, sets.collections),
  ]
  if (problems.length) throw new Error(problems.map(({ file, message }) => `${file}: ${message}`).join("\n"))

  const bySlug = new Map(dictionary.entries.map(({ concept: c }) => [c.slug, c]))
  const sections = new Map(dictionary.entries.map(({ concept: c, sections }) => [c.slug, sections]))
  // Every entry's name, so a word page can name an entry that is not on the learning path.
  const names: Record<string, string> = Object.fromEntries(dictionary.entries.map(({ concept: c }) => [c.slug, c.term]))
  const toTerm = (slug: string): Term => {
    const e = bySlug.get(slug)!
    return { slug, term: e.term, sense: e.sense, definition: e.short_definition, level: e.level, topics: e.topics, areas: e.fields, aliases: e.aliases, vague: e.vague_phrases, example: e.example_prompt, mistake: e.ai_mistake,
      related: e.related, confused: e.confused_with, sources: e.sources, updated: e.updated, ipa: e.ipa?.verified ? e.ipa.value : undefined,
      sections: Object.entries(sections.get(slug) ?? {}).map(([title, body]) => ({ title, body: body ?? "" })) }
  }
  const tracks: TrackPage[] = TRACKS.map(id => ({
    id,
    ...TRACK_COPY[id],
    steps: sets.collections
      .filter(({ collection: c }) => c.path?.track === id)
      .sort((a, b) => (a.collection.path?.step ?? 0) - (b.collection.path?.step ?? 0))
      .map(({ collection: c, intro }) => ({
        slug: c.slug,
        number: c.path?.step ?? 0,
        title: c.title,
        summary: c.summary,
        intro,
        terms: c.terms.map(slug => {
          if (!bySlug.has(slug)) throw new Error(`collections/${c.slug}.md lists a missing entry: ${slug}`)
          return toTerm(slug)
        }),
      })),
  })).filter(track => track.steps.length)

  // Entries on no learning path, A to Z. They are listed under All words only.
  const onPath = new Set(sets.collections.filter(({ collection: c }) => c.path).flatMap(({ collection: c }) => c.terms))
  const reference: Term[] = dictionary.entries.map(({ concept: c }) => c.slug).filter(slug => !onPath.has(slug))
    .map(toTerm).sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }))

  let showcase: (Showcase & { skill: string })[] = []
  try { showcase = JSON.parse(readFileSync(resolve(process.cwd(), "src/content/showcase.json"), "utf8")) } catch {}
  const skills: SkillPage[] = SKILLS.map(skill => ({ ...skill, showcase: showcase.find(s => s.skill === skill.name) }))

  const groupByCollection = new Map(patterns.groups.filter(g => g.collection).map((g, i) => [g.collection!, { id: g.id, title: g.title, order: i }]))
  const collections: CollectionPage[] = sets.collections
    .map(({ collection: c, intro }) => {
      const group = groupByCollection.get(c.slug)
      return {
        slug: c.slug,
        title: c.title,
        summary: c.summary,
        level: c.level,
        intro,
        terms: c.terms,
        ...(c.path ? { track: c.path.track, trackLabel: TRACK_COPY[c.path.track].label, step: c.path.step } : {}),
        ...(group ? { sentenceGroup: { id: group.id, title: group.title } } : {}),
      }
    })
    .sort((a, b) => {
      const ga = groupByCollection.get(a.slug)?.order
      const gb = groupByCollection.get(b.slug)?.order
      if (ga !== undefined || gb !== undefined) return (ga ?? 999) - (gb ?? 999)
      if (a.track || b.track) {
        if (!a.track) return 1
        if (!b.track) return -1
        return TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track) || (a.step ?? 0) - (b.step ?? 0)
      }
      return a.title.localeCompare(b.title, "en", { sensitivity: "base" })
    })

  return { tracks, reference, skills, names, sentences: patterns.groups, collections }
}

export type Catalog = ReturnType<typeof loadCatalog>
