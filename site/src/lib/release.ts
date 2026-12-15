import { resolve } from "node:path"
import { RELEASE_STATUS, selectCollections, selectEntries } from "../../../tools/build.ts"
import { loadCollections } from "../../../tools/collections.ts"
import { loadDictionary } from "../../../tools/dictionary.ts"

// The same entries and learning paths the skills ship.
export function release() {
  const repo = resolve(process.cwd(), "..")
  const dictionary = resolve(repo, "dictionary")
  const entries = selectEntries(loadDictionary(dictionary).entries, RELEASE_STATUS)
  const collections = selectCollections(loadCollections(resolve(repo, "collections")).collections, entries, RELEASE_STATUS)
  return { dictionary, entries, collections }
}
