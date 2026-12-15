import { release } from "../lib/release"
import { renderLlmsFull } from "../../../tools/build.ts"

export function GET() {
  const { entries, dictionary } = release()
  return new Response(renderLlmsFull(dictionary, entries), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
