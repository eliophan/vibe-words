import type { Term, TrackPage } from "@/lib/catalog"

// A word as shown outside its track: where it lives, and every field that teaches it.
export type Word = Term & { track: string; trackLabel: string; fields: string[] }

export function trackWords(track: TrackPage): Word[] {
  return track.steps.flatMap(step => step.terms).map(term => ({ ...term, track: track.id, trackLabel: track.label, fields: [track.id] }))
}

// Every learning-path word once, in path order. A word taught in two fields keeps its first field as home.
export function allWords(tracks: TrackPage[]): Word[] {
  const bySlug = new Map<string, Word>()
  for (const word of tracks.flatMap(trackWords)) {
    const seen = bySlug.get(word.slug)
    if (seen) seen.fields.push(word.track)
    else bySlug.set(word.slug, word)
  }
  return [...bySlug.values()]
}

// Dictionary entries on no learning path. They live under All words with their own filter.
export const REFERENCE = { id: "reference", label: "Not on a path" }
export function referenceWords(terms: Term[]): Word[] {
  return terms.map(term => ({ ...term, track: REFERENCE.id, trackLabel: "", fields: [REFERENCE.id] }))
}

const STOP = new Set("the a an and or but to of in on at for with when what that this it its is are was be my i me we our you your so too way very do does dont don't not no make makes get gets have has just".split(" "))
const tokens = (text: string) => text.toLowerCase().split(/[^a-z0-9.+#-]+/).filter(t => t.length > 2 && !STOP.has(t))

// Same word, ignoring a plural or -ing ending: "requests" matches "request", "typing" matches "type".
const stem = (t: string) => t.replace(/(ing|ed|es|s)$/, "").replace(/e$/, "")
const same = (a: string, b: string) => a === b || (a.length > 3 && b.length > 3 && stem(a) === stem(b))

// Ranks words for a plain-language description. A hit in a phrase people really type counts most.
export function describe(query: string, words: Word[], limit = 5): { word: Word; phrase?: string }[] {
  const q = query.trim().toLowerCase()
  const wanted = tokens(q)
  if (!wanted.length) return []
  const scored = words.map(word => {
    const term = word.term.toLowerCase()
    let score = term === q ? 30 : q.includes(term) && term.length > 3 ? 12 : 0
    let phrase: string | undefined
    let best = 0
    for (const text of [...word.vague, ...word.aliases]) {
      const own = tokens(text)
      const hits = wanted.filter(t => own.some(o => same(t, o))).length
      // Reward covering the phrase: all of it ("the AI is lying" has one real word), or most of a longer one.
      const full = hits > 0 && hits === own.length
      const value = hits * 3 + (full ? 4 : hits >= 2 && hits / own.length >= 0.5 ? 3 : 0)
      if (value > best) { best = value; phrase = word.vague.includes(text) ? text : undefined }
    }
    score += best
    // A term counts only when all of its words appear: "type" alone must not pull in "type check".
    const termTokens = tokens(term)
    if (termTokens.length && termTokens.every(o => wanted.some(t => same(t, o)))) score += 6
    const definition = tokens(word.definition)
    score += wanted.filter(t => t.length > 4 && definition.some(o => same(t, o))).length
    return { word, phrase, score }
  }).filter(s => s.score >= 4).sort((a, b) => b.score - a.score)
  const top = scored[0]?.score ?? 0
  return scored.filter(s => s.score >= top * 0.6).slice(0, limit).map(({ word, phrase }) => ({ word, phrase }))
}
