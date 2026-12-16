// Share cards (1200x630 PNG) rendered at build time with satori, in the site's dark theme.
// X crops the card to 2:1 and lays the page title over its lower-left corner, so the bottom band stays empty.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import satori from "satori"
import sharp from "sharp"

const require = createRequire(import.meta.url)
const font = (file: string) => readFileSync(require.resolve(`@fontsource/${file}`))
const FONTS = [
  { name: "Newsreader", data: font("newsreader/files/newsreader-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
  { name: "Newsreader", data: font("newsreader/files/newsreader-latin-600-italic.woff"), weight: 600 as const, style: "italic" as const },
  { name: "Inter", data: font("inter/files/inter-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Geist Mono", data: font("geist-mono/files/geist-mono-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
]

// The dark theme from global.css, as hex because satori does not read oklch.
const C = { background: "#111113", foreground: "#f0eff1", text: "#b5b4b6", faint: "#808081", mark: "#5e4116", logoMark: "#faca4b" }
const W = 1200
const H = 630
const SIDE = 80

type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style: { display: "flex", ...style }, children: children.length === 1 ? children[0] : children },
})

const logo = () =>
  h("div", { alignItems: "center", gap: 18 },
    h("div", { position: "relative", width: 52, height: 52, borderRadius: 11, background: C.foreground, justifyContent: "center" },
      h("div", { position: "absolute", left: 10, top: 24, width: 32, height: 14, borderRadius: 2, background: C.logoMark }),
      h("div", { position: "absolute", top: 2, fontFamily: "Newsreader", fontStyle: "italic", fontWeight: 600, fontSize: 44, color: C.background }, "w")),
    h("div", { fontFamily: "Newsreader", fontSize: 44, color: C.foreground, letterSpacing: "-0.02em" }, "vibe-words"))

// The site's highlighter: an amber band behind the lower part of the text.
const highlight = (text: string, size: number) =>
  h("div", { position: "relative", paddingLeft: size * 0.06, paddingRight: size * 0.06 },
    h("div", { position: "absolute", left: 0, right: 0, bottom: size * 0.08, height: size * 0.62, background: C.mark }),
    h("div", { position: "relative", whiteSpace: "nowrap" }, text))

const struck = (text: string, size: number) =>
  h("div", { fontFamily: "Geist Mono", fontSize: size, color: C.faint, textDecoration: "line-through" }, `“${text}”`)

// Logo at the top, content resting on the empty bottom band (150px) that X's title overlay covers.
const frame = (content: Node) =>
  h("div", { position: "relative", width: W, height: H, background: C.background },
    h("div", { position: "absolute", left: SIDE, top: 60 }, logo()),
    h("div", { position: "absolute", left: SIDE, right: SIDE, bottom: 150, flexDirection: "column" }, content))

async function png(node: Node) {
  const svg = await satori(node as never, { width: W, height: H, fonts: FONTS })
  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer())
}

// Long terms break at the space nearest the middle so each line stays large.
function lines(word: string) {
  if (word.length <= 12 || !word.includes(" ")) return [word]
  const spaces = [...word.matchAll(/ /g)].map(m => m.index!)
  const cut = spaces.reduce((best, i) => (Math.abs(i - word.length / 2) < Math.abs(best - word.length / 2) ? i : best))
  return [word.slice(0, cut), word.slice(cut + 1)]
}

// Wide letters and capitals run Newsreader up to about 0.52em per character, so this size keeps the longest line inside the card.
// Two lines are capped lower so they stay clear of the logo.
const wordSize = (rows: string[]) => Math.round(Math.min(rows.length > 1 ? 110 : 150, (W - 2 * SIDE - 20) / (Math.max(...rows.map(r => r.length)) * 0.52)))

export function wordCard(word: string, vague: string | undefined) {
  const rows = lines(word)
  const size = wordSize(rows)
  return png(frame(
    h("div", { flexDirection: "column" },
      ...(vague ? [struck(vague, 30)] : []),
      h("div", { flexDirection: "column", alignItems: "flex-start", fontFamily: "Newsreader", fontSize: size, color: C.foreground, letterSpacing: "-0.02em", lineHeight: 1.12, marginTop: 6 },
        ...rows.map(row => highlight(row, size)))),
  ))
}

export function homeCard() {
  return png(frame(
    h("div", { flexDirection: "column" },
      h("div", { flexDirection: "column", fontFamily: "Newsreader", fontSize: 84, color: C.foreground, letterSpacing: "-0.02em", lineHeight: 1.12 },
        // Flex drops spaces at text edges, so the words around the highlight are spaced with a gap.
        h("div", { gap: 20 }, "The", highlight("precise", 84), "English words"),
        h("div", {}, "for building with AI.")),
      // The font subsets have no arrow glyph, so the swap reads left to right: struck phrase, then the word.
      h("div", { marginTop: 30, alignItems: "flex-end", gap: 18 },
        h("div", { fontFamily: "Geist Mono", fontSize: 28, color: C.faint, textDecoration: "line-through", paddingBottom: 6 }, "“don't double charge if they click again”"),
        h("div", { fontFamily: "Newsreader", fontSize: 44, color: C.foreground }, highlight("idempotent", 44)))),
  ))
}

// Shorter phrases read better at card size.
export const cardPhrase = (vague: string[]) => [...vague].sort((a, b) => a.length - b.length)[0]
