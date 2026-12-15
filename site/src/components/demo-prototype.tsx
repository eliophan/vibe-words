// PROTOTYPE — throwaway. Question: does a small live example make a frontend word clearer than the definition alone?
// Open #prototype/demos/a (side by side) or #prototype/demos/b (one control you move). Not linked from the navigation.
// Definitions are the real entries; the demos are plain CSS and state no numbers or rules beyond what you see.
import { useState } from "react"
import type { Navigate } from "@/components/dictionary"
import { linker, wordRoute } from "@/components/essay"
import type { Word } from "@/lib/words"

type Demo = {
  slug: string
  // Variant A: the same thing twice, without and with the idea.
  pair: [{ label: string; node: React.ReactNode }, { label: string; node: React.ReactNode }]
  // Variant B: one control the reader moves.
  control: { label: string; min: number; max: number; start: number; render: (v: number) => React.ReactNode; value: (v: number) => string }
}

// Two overlapping cards. The one with the higher z-index is drawn on top.
function Stack({ light, dark }: { light: number; dark: number }) {
  return (
    <span className="dp-stack">
      <span className="dp-layer dp-light" style={{ zIndex: light }}>z-index {light}</span>
      <span className="dp-layer dp-dark" style={{ zIndex: dark }}>z-index {dark}</span>
    </span>
  )
}
const RATIOS: [string, string][] = [["1 / 1", "1:1"], ["4 / 3", "4:3"], ["16 / 9", "16:9"], ["21 / 9", "21:9"]]

const DEMOS: Demo[] = [
  {
    slug: "padding",
    pair: [
      { label: "little padding", node: <span className="dp-button" style={{ padding: "2px 4px" }}>Save changes</span> },
      { label: "more padding", node: <span className="dp-button" style={{ padding: "10px 18px" }}>Save changes</span> },
    ],
    control: { label: "Padding", min: 0, max: 24, start: 4, value: v => `${v}px`, render: v => <span className="dp-button" style={{ padding: `${v / 2}px ${v}px` }}>Save changes</span> },
  },
  {
    slug: "contrast",
    pair: [
      { label: "low contrast", node: <p className="dp-text" style={{ color: "color-mix(in oklch, var(--foreground) 28%, var(--background))" }}>Your order has shipped.</p> },
      { label: "high contrast", node: <p className="dp-text" style={{ color: "var(--foreground)" }}>Your order has shipped.</p> },
    ],
    control: { label: "Text strength", min: 10, max: 100, start: 25, value: v => `${v}%`, render: v => <p className="dp-text" style={{ color: `color-mix(in oklch, var(--foreground) ${v}%, var(--background))` }}>Your order has shipped.</p> },
  },
  {
    slug: "z-index",
    pair: [
      { label: "dark card on top", node: <Stack light={0} dark={1} /> },
      { label: "light card on top", node: <Stack light={2} dark={1} /> },
    ],
    control: { label: "Light card z-index", min: 0, max: 2, start: 0, value: v => `${v} (dark card: 1)`, render: v => <Stack light={v} dark={1} /> },
  },
  {
    slug: "kerning",
    pair: [
      { label: "kerning off", node: <p className="dp-kern" style={{ fontKerning: "none" }}>AV Ty Wa To</p> },
      { label: "kerning on", node: <p className="dp-kern" style={{ fontKerning: "normal" }}>AV Ty Wa To</p> },
    ],
    // Kerning is on or off per font pair, so the control is a two-step switch, not a spacing slider.
    control: { label: "Kerning", min: 0, max: 1, start: 0, value: v => (v ? "on" : "off"), render: v => <p className="dp-kern" style={{ fontKerning: v ? "normal" : "none" }}>AV Ty Wa To</p> },
  },
  {
    slug: "border-radius",
    pair: [
      { label: "square corners", node: <span className="dp-card" style={{ borderRadius: 0 }} /> },
      { label: "rounded corners", node: <span className="dp-card" style={{ borderRadius: 16 }} /> },
    ],
    control: { label: "Corner radius", min: 0, max: 40, start: 0, value: v => `${v}px`, render: v => <span className="dp-card" style={{ borderRadius: v }} /> },
  },
  {
    slug: "aspect-ratio",
    pair: [
      { label: "1:1", node: <span className="dp-frame" style={{ aspectRatio: "1 / 1" }} /> },
      { label: "16:9", node: <span className="dp-frame" style={{ aspectRatio: "16 / 9" }} /> },
    ],
    control: { label: "Ratio", min: 0, max: RATIOS.length - 1, start: 0, value: v => RATIOS[v][1], render: v => <span className="dp-frame" style={{ aspectRatio: RATIOS[v][0] }} /> },
  },
]

export function DemoPrototype({ variant, words, onNavigate }: { variant: string; words: Word[]; onNavigate: Navigate }) {
  const link = linker(onNavigate)
  const v = variant === "b" ? "b" : "a"
  return (
    <article className="es demo-prototype">
      <header>
        <p className="es-note">Prototype · not linked from the site</p>
        <h1>Show it in place</h1>
        <p className="es-lead">{v === "a" ? "A: each word shown twice, without and with the idea." : "B: each word with one control you move yourself."}</p>
      </header>
      {DEMOS.map(demo => {
        const word = words.find(w => w.slug === demo.slug)
        if (!word) return null
        return (
          <section key={demo.slug} aria-label={word.term} className="dp-section">
            <h2><a {...link(wordRoute(word))}>{word.term}</a></h2>
            <p>{word.definition}</p>
            {v === "a" ? <Pair demo={demo} /> : <Control demo={demo} />}
          </section>
        )
      })}
      <nav className="dp-bar" aria-label="Prototype variant">
        <a {...link("prototype/demos/a")} aria-current={v === "a" ? "page" : undefined}>A · side by side</a>
        <a {...link("prototype/demos/b")} aria-current={v === "b" ? "page" : undefined}>B · move it</a>
      </nav>
    </article>
  )
}

function Pair({ demo }: { demo: Demo }) {
  return (
    <figure className="dp-pair">
      {demo.pair.map(side => (
        <div key={side.label} className="dp-cell">
          <div className="dp-stage">{side.node}</div>
          <figcaption>{side.label}</figcaption>
        </div>
      ))}
    </figure>
  )
}

function Control({ demo }: { demo: Demo }) {
  const { label, min, max, start, render, value } = demo.control
  const [n, setN] = useState(start)
  return (
    <figure className="dp-control">
      <div className="dp-stage">{render(n)}</div>
      <label>
        <span>{label}</span>
        <input type="range" min={min} max={max} step={1} value={n} onChange={event => setN(Number(event.target.value))} />
        <output>{value(n)}</output>
      </label>
    </figure>
  )
}
