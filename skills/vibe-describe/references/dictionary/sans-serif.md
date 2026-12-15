---
term: "sans-serif"
slug: sans-serif
aliases: ["sans serif", "sans-serif font"]
fields: ["frontend-ui"]
topics: ["typography", "visual-design", "readability"]
level: beginner
short_definition: "A typeface style whose letter strokes end cleanly without small decorative feet or projecting lines."
example_prompt: "Set the body and UI font stack in src/styles/globals.css to Inter with a system sans-serif fallback so labels, tables, and buttons stay crisp at 14px."
vague_phrases:
  - "a clean modern font without little feet on the letters"
  - "plain straight-edged lettering like Arial or Inter"
  - "modern UI font with even stroke thickness"
ai_mistake: "An AI leaves the browser's default serif font (Times New Roman) when a custom web font fails to load because it forgot to include sans-serif as the generic CSS fallback."
related: ["readability", "type-scale", "x-height", "kerning"]
confused_with:
  - slug: serif
    difference: "Sans-serif letterforms end cleanly with no projecting feet, while serif letterforms have small decorative strokes attached to the ends of main strokes."
sources:
  - title: "Wikipedia: Sans-serif"
    url: "https://en.wikipedia.org/wiki/Sans-serif"
    supports: "defines a sans-serif letterform as one without extending serif strokes at the end of strokes, typically with less stroke width variation, and explains the name: French sans (without) plus serif"
status: reviewed
updated: 2026-12-15
---

## Explanation
A sans-serif typeface has clean, plain stroke endings with no small decorative feet attached to the tips of its letters—examples include Inter, Helvetica, and Arial. Its strokes tend to have relatively even thickness, which makes small UI labels, buttons, and navigation menus easy to scan on screens. Think of crisp block lettering on modern airport signs compared with the carved letters on an old stone monument.

## Why it exists
Interfaces pack small labels, numbers, and controls into tight spaces where delicate decorative strokes can blur or feel cluttered. Clean, uniform letterforms keep buttons, tables, and dense dashboards legible at small sizes and convey a modern, neutral tone.

## Where the name comes from
Wikipedia says "sans" is the French word for "without", so "sans-serif" means "without serifs". It says "serif" itself is of uncertain origin, possibly from the Dutch word *schreef*, meaning a line or pen stroke. The cited page does not document who first used the compound.

## When prompting AI
Name both your primary sans-serif typeface and the generic `sans-serif` fallback in `font-family` (for example, `'Inter', system-ui, sans-serif`), and specify weights and line heights so headings and small UI labels stay distinct.
