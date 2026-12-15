---
term: "breakpoint"
slug: breakpoint
sense: "layout"
fields: ["frontend-ui"]
topics: ["layout", "mobile"]
level: beginner
short_definition: "A screen-width threshold where a different layout or style rule takes effect."
example_prompt: "Set a breakpoint at 768px in ProductGrid.tsx. Show one column at 767px and two at 768px while keeping the same item order."
vague_phrases:
  - "switch to two columns when there is room"
  - "change the layout at tablet width"
ai_mistake: "An AI uses a vague tablet preset and switches columns before the product titles can fit."
related: ["responsive", "layout"]
sources:
  - title: "Responsive design — Tailwind CSS"
    url: "https://tailwindcss.com/docs/responsive-design"
    supports: "Documents viewport thresholds where responsive utility rules take effect."
status: reviewed
updated: 2026-12-15
---

## Explanation
A breakpoint gives the page a specific width at which to change a rule. Think of a shelf moved up one notch once a tall book needs to fit. A grid can add a column as soon as its cards have enough space.

## Why it exists
At some widths, a flexible arrangement runs out of room. A threshold lets the design move to another arrangement at a predictable point.

## Where the name comes from
Point names the threshold. Break describes the switch from one set of rules to another. The source does not trace the phrase's history.

## When prompting AI
Give exact widths and say what happens on each side. Ask the AI to check the width just below the threshold and the threshold itself.
