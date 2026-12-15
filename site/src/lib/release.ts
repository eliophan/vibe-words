import { resolve } from "node:path"
import { selectCollections, sortEntries } from "../../../tools/build.ts"
import { loadCollections } from "../../../tools/collections.ts"
import { loadDictionary } from "../../../tools/dictionary.ts"

// The same entries and learning paths the skills ship.
export function release() {
  const repo = resolve(process.cwd(), "..")
  const dictionary = resolve(repo, "dictionary")
  const entries = sortEntries(loadDictionary(dictionary).entries)
  const collections = selectCollections(loadCollections(resolve(repo, "collections")).collections, entries)
  return { dictionary, entries, collections }
}
