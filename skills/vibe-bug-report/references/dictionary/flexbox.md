---
term: "Flexbox"
slug: flexbox
aliases: ["Flexible Box Layout", "CSS Flexbox"]
fields: [frontend-ui, vibe-coding]
topics: [css, layout]
level: beginner
short_definition: "A one-dimensional CSS layout model that arranges, wraps, and aligns items along either a single row or column."
example_prompt: "Use Flexbox on the navbar in src/Header.css with align-items centered, a 16px gap, and flex-wrap enabled so buttons wrap cleanly at 360px."
vague_phrases:
  - "line these buttons up horizontally and center them"
  - "make the items share space evenly in one row"
  - "wrap items onto the next line when narrow"
ai_mistake: "An AI writes fragile float rules, fixed pixel widths, or absolute positioning instead of a flex container with gap and alignment properties."
related: [box-model, gap-css, layout, responsive]
confused_with:
  - slug: grid-layout
    difference: "Flexbox is one-dimensional and arranges items along a single row or column at a time; CSS Grid is two-dimensional and controls rows and columns together."
sources:
  - title: "MDN Web Docs: Basic concepts of flexbox"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts"
    supports: "One-dimensional layout model for distributing space between items and aligning them along a main axis (row or column via flex-direction) and cross axis, with multi-line wrapping via flex-wrap."
updated: 2026-12-16
---

## Explanation
Flexbox (`display: flex`) arranges child elements in one direction at a time—either across a row or down a column—and lets them grow, shrink, or stay centered as screen width changes. Think of sliding beads along a single string: you can push them to the left, spread them out evenly, or center them on the cord without knowing the exact width of each bead ahead of time. You work along two axes: the main axis (`flex-direction`) and the perpendicular cross axis.

## Why it exists
Before Flexbox, centering items vertically or giving sibling elements equal-height columns required table hacks, floats, or brittle pixel math that broke on different text lengths and screen sizes. Content inside real interfaces changes length across languages and devices. A flexible one-dimensional layout model lets containers absorb extra space or prevent overflow automatically.

## Where the name comes from
"Flexbox" is short for CSS Flexible Box Layout: layout boxes that can flex—expanding or shrinking to fit available space along their axis.

## When prompting AI
State the direction (`row` or `column`), the spacing (`gap`), how items align on both axes (`justify-content`, `align-items`), and whether `flex-wrap` should wrap items onto new lines on narrow viewports. Ask the AI to set `min-width: 0` on flex children holding long text or code blocks so they do not push past the container.
