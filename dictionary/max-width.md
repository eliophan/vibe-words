---
term: "max width"
slug: max-width
aliases: ["max-width", "container", "content container", "container width"]
fields: ["frontend-ui"]
topics: ["layout", "responsive-design"]
level: beginner
short_definition: "A limit on how wide an element may grow, so content stays narrow on big screens and shrinks on small ones."
example_prompt: "Wrap the page content in a container with max-width: 1100px and margin-inline: auto, with 16px side padding below 1100px. Keep article text at max-width: 70ch."
vague_phrases:
  - "don't let the page get too wide on a big monitor"
  - "center the content in a column"
ai_mistake: "An AI may set a fixed width instead of max-width, so the layout overflows on small phones."
related: ["line-length", "grid-layout", "adaptive-layout"]
sources:
  - title: "MDN: max-width"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/max-width"
    supports: "max-width sets the maximum width of an element and prevents the used width from being larger; it overrides width, and min-width overrides max-width."
status: draft
updated: 2026-12-15
---

## Explanation
Picture a rubber band around a stack of papers. The stack may be smaller, but never wider than the band. A container with max-width works this way: it fills the screen on a phone but stops growing on a large monitor. Most pages also center it.

## Why it exists
Browser windows range from a phone to an ultrawide screen. If content stretches to the full width, lines of text get too long to read and layouts look empty at the sides. A fixed width fixes this but breaks on small screens. max-width gives a limit and still allows shrinking.

## Where the name comes from
The name is literal: the maximum width. "Container" is a layout term for the wrapper that holds this limit. The sources listed here document the CSS property but not the origin of the term container.

## When prompting AI
Give the number and the unit (`1100px`, `70ch`), say how to center, and name the side padding on small screens. Use `ch` for text, since it follows font size.
