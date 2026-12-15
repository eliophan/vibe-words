import { release } from "../lib/release"
import { renderLlmsTxt } from "../../../tools/build.ts"

// The dictionary for tools without skills: an index here, every entry in llms-full.txt.
export function GET() {
  const { entries, collections } = release()
  return new Response(renderLlmsTxt(entries, collections), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
