// Shared pieces for the essay-style pages (Overview, Quick start, skills, vocabulary, word pages).
// One narrow column of soft text; centered mono figures with a [ bracket ] label; each figure plays one effect
// when it scrolls into view. Every word is readable before, during, and after an effect.
import { Fragment, useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import type { Word } from "@/lib/words"
import type { Navigate } from "@/components/dictionary"
import { routeHref } from "@/lib/routes"

export type LinkProps = { href: string; onClick: (event: React.MouseEvent) => void }

// Plain clicks route in place; modified clicks (new tab, new window) are left to the browser.
export function linker(onNavigate: Navigate) {
  return (route: string): LinkProps => ({
    href: routeHref(route),
    onClick: event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      onNavigate(route)
    },
  })
}

// A word on no learning path opens under All words.
export const wordRoute = (word: Word) => `vocabulary/${word.track === "reference" ? "all" : word.track}/${word.slug}`

// A link to a word. On hover or focus, a small note shows one thing people say for it, struck through, then the definition.
export function WordLink({ word, link, className, style, children }: {
  word: Word; link: LinkProps; className?: string; style?: React.CSSProperties; children?: React.ReactNode
}) {
  return (
    <a {...link} className={["es-word", className].filter(Boolean).join(" ")} style={style}>
      {children ?? word.term}
      <span className="es-peek" aria-hidden="true">
        {word.vague[0] && <s>{word.vague[0]}</s>}
        <span>{word.definition}</span>
      </span>
    </a>
  )
}

// True once the element's top has scrolled up past the lower quarter of the viewport, and stays true.
// With reduced motion it is true from the start, so effects show their final state without playing.
export function useSeen(ref: React.RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setSeen(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    }, { rootMargin: "0px 0px -25% 0px" })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return seen
}

// A figure that gets `is-on` once it scrolls into view; its CSS decides what lights up.
export function Reveal({ label, className = "es-fig", children }: { label: React.ReactNode; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const on = useSeen(ref)
  return (
    <figure ref={ref} className={`${className}${on ? " is-on" : ""}`}>
      <figcaption className="es-fig-label">[ {label} ]</figcaption>
      {children}
    </figure>
  )
}

// `view` shows the text differently (for example with parts that must not wrap); the copy is always `text`.
// A command sits on one line, with a "$" prompt unless it is an agent slash command, and is cut with an ellipsis when it is too long;
// the copy button always copies the full text.
export function CopyBlock({ text, command = false }: { text: string; command?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1400) } catch {} }
  return (
    <div className={command ? "es-code es-command" : "es-code"}>
      <pre title={command ? text : undefined}>{command && !text.startsWith("/") && <span className="es-prompt" aria-hidden="true">$ </span>}{text}</pre>
      <button type="button" onClick={copy} aria-label={copied ? "Copied" : "Copy"}>{copied ? <Check size={15} /> : <Copy size={15} />}</button>
      <span className="sr-only" role="status">{copied ? "Copied." : ""}</span>
    </div>
  )
}

// Renders text with the given exact spans emphasized, numbered in reading order for a staggered effect.
// Spans not found are skipped, so the text is never altered.
export function Emphasize({ text, spans, next }: { text: string; spans: string[]; next: () => number }) {
  const hits = spans.flatMap(span => { const at = text.indexOf(span); return at >= 0 ? [{ at, end: at + span.length }] : [] }).sort((a, b) => a.at - b.at)
  const parts: React.ReactNode[] = []
  let cursor = 0
  for (const { at, end } of hits) {
    if (at < cursor) continue
    parts.push(text.slice(cursor, at), <strong key={at} style={{ "--n": next() } as React.CSSProperties}>{text.slice(at, end)}</strong>)
    cursor = end
  }
  parts.push(text.slice(cursor))
  return <>{parts}</>
}

// Vague phrases struck through one after another, each followed by its word.
export function Swap({ rows, label }: { rows: { phrase: string; term: React.ReactNode; key: string }[]; label: string }) {
  return (
    <Reveal label={label}>
      <ul className="es-swap" role="list">
        {rows.map(({ phrase, term, key }, i) => (
          <li key={key} style={{ "--n": i } as React.CSSProperties}>
            <span className="es-said">{phrase}</span>
            <span className="sr-only">is called</span>
            <span className="es-term">{term && <span className="es-hl">{term}</span>}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

// A faded mono block of words; on first view a wave of light rolls through it, then words light up one after another.
export function WordWall({ sample, label, link, allLink, allLabel }: {
  sample: Word[]; label: string; link: (word: Word) => LinkProps; allLink?: LinkProps; allLabel?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const seen = useSeen(ref)
  const [lit, setLit] = useState<number[]>([])
  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let visible = true
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    if (ref.current) observer.observe(ref.current)
    let timer = 0
    const tick = () => {
      // One new word lights every 650ms and the oldest of five goes out, so the light keeps moving around the block.
      if (visible && !document.hidden) setLit(prev => {
        let next = Math.floor(Math.random() * sample.length)
        while (prev.includes(next) && sample.length > 5) next = Math.floor(Math.random() * sample.length)
        return [...prev, next].slice(-5)
      })
      timer = window.setTimeout(tick, 650)
    }
    timer = window.setTimeout(tick, sample.length * 30 + 1200)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [seen, sample.length])
  return (
    <figure ref={ref} className={`es-wall${seen ? " is-on" : ""}`}>
      <figcaption className="es-fig-label">[ {label} ]</figcaption>
      <ul role="list">
        {sample.map((word, i) => (
          <li key={word.slug}>
            <WordLink word={word} link={link(word)} className={lit.includes(i) ? "is-lit" : undefined} style={{ "--i": i } as React.CSSProperties} />
          </li>
        ))}
        {allLink && <li><a {...allLink} className="es-wall-all" style={{ "--i": sample.length } as React.CSSProperties}>{allLabel}</a></li>}
      </ul>
    </figure>
  )
}

// Terms that are also common words with another meaning in code or plain English ("a React hook", "an array index").
// Linking them in free text would point at the wrong sense, so they are never matched.
const AMBIGUOUS = new Set(["hook", "index", "join", "mask", "trend", "segment", "composition", "lighting", "median", "branch", "commit", "token", "schema", "caching", "sprite", "staging"])

// Finds dictionary words in free text. Each word is linked at its first appearance only, longest terms first,
// and numbered in reading order so they can light up in sequence.
export class TermMatcher {
  private pattern: RegExp
  private byTerm: Map<string, Word>
  private used = new Set<string>()
  count = 0
  constructor(words: Word[], private link: (word: Word) => LinkProps) {
    this.byTerm = new Map(words.filter(w => !AMBIGUOUS.has(w.term.toLowerCase())).map(w => [w.term.toLowerCase(), w]))
    const terms = [...this.byTerm.keys()].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    this.pattern = new RegExp(`(?<![\\w-])(${terms.join("|")})(?![\\w-])`, "gi")
  }
  // Distinct dictionary words in a text, for counts shown before the text renders.
  static distinct(words: Word[], text: string) {
    const m = new TermMatcher(words, () => ({ href: "", onClick: () => {} }))
    for (const match of text.matchAll(m.pattern)) m.used.add(match[0].toLowerCase())
    return m.used.size
  }
  mark(text: string): React.ReactNode {
    const out: React.ReactNode[] = []
    let cursor = 0
    for (const match of text.matchAll(this.pattern)) {
      const key = match[0].toLowerCase()
      const word = this.byTerm.get(key)
      if (!word || this.used.has(key)) continue
      this.used.add(key)
      out.push(text.slice(cursor, match.index), (
        <WordLink key={`${match.index}-${key}`} word={word} link={this.link(word)} className="es-found"
          style={{ "--n": this.count++ } as React.CSSProperties}>{match[0]}</WordLink>
      ))
      cursor = match.index + match[0].length
    }
    out.push(text.slice(cursor))
    return <>{out}</>
  }
}

// A small Markdown renderer for recorded agent output and dictionary sections: paragraphs, headings, lists,
// quotes, tables, fenced code, **bold**, and `code`. The words stay as returned; only the markup is drawn.
export function Markdown({ text, terms }: { text: string; terms?: TermMatcher }) {
  const mark = (s: string) => terms ? terms.mark(s) : s
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i}>{mark(part.slice(2, -2))}</strong>
      : part.startsWith("`") && part.endsWith("`") && part.length > 2 ? <code key={i}>{mark(part.slice(1, -1))}</code>
        : <Fragment key={i}>{mark(part)}</Fragment>)

  const lines = text.replace(/\r/g, "").split("\n")
  const blocks: React.ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim() || /^\s*(-{3,}|\*{3,})\s*$/.test(line)) { i++; continue }
    if (line.trimStart().startsWith("```")) {
      const body: string[] = []
      for (i++; i < lines.length && !lines[i].trimStart().startsWith("```"); i++) body.push(lines[i])
      i++
      blocks.push(<pre key={i} className="es-md-code">{mark(body.join("\n"))}</pre>)
      continue
    }
    if (line.trimStart().startsWith("|")) {
      const rows: string[][] = []
      for (; i < lines.length && lines[i].trimStart().startsWith("|"); i++) {
        if (/^[\s|:-]+$/.test(lines[i])) continue
        rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim()))
      }
      blocks.push(
        <div key={i} className="es-md-table" role="table">
          {rows.map((row, r) => (
            <div key={r} role="row" className={r === 0 ? "is-head" : undefined}>
              {row.map((cell, c) => <span key={c} role={r === 0 ? "columnheader" : "cell"}>{inline(cell)}</span>)}
            </div>
          ))}
        </div>)
      continue
    }
    const heading = line.match(/^#{1,6}\s+(.*)$/)
    if (heading) { blocks.push(<h3 key={i} className="es-md-h">{inline(heading[1])}</h3>); i++; continue }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
      const items: { marker: string; text: string }[] = []
      for (; i < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i]); i++) {
        const [, marker, rest] = lines[i].match(/^\s*([-*+]|\d+[.)])\s+(.*)$/)!
        items.push({ marker: /\d/.test(marker) ? marker : "·", text: rest })
      }
      blocks.push(
        <ul key={i} className="es-md-list" role="list">
          {items.map((item, n) => <li key={n}><span className="es-md-marker" aria-hidden="true">{item.marker}</span><span>{inline(item.text)}</span></li>)}
        </ul>)
      continue
    }
    if (line.startsWith(">")) {
      const quote: string[] = []
      for (; i < lines.length && lines[i].startsWith(">"); i++) quote.push(lines[i].replace(/^>\s?/, ""))
      blocks.push(<blockquote key={i} className="es-md-quote">{inline(quote.join(" "))}</blockquote>)
      continue
    }
    const para: string[] = []
    for (; i < lines.length && lines[i].trim() && !/^(```|\||#{1,6}\s|>|\s*([-*+]|\d+[.)])\s)/.test(lines[i].trimStart()); i++) para.push(lines[i].trim())
    if (!para.length) { blocks.push(<p key={i}>{inline(line)}</p>); i++; continue }
    blocks.push(<p key={i}>{inline(para.join(" "))}</p>)
  }
  return <div className="es-md">{blocks}</div>
}
