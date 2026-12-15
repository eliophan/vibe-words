---
term: "gap"
slug: gap-css
sense: layout spacing
aliases: ["gutter", "grid gap", "column gap", "row gap"]
fields: ["frontend-ui"]
topics: ["layout", "spacing"]
level: beginner
short_definition: "The space between rows and columns inside a flex, grid or multi-column layout."
example_prompt: "In ProductGrid.tsx, replace the margins on the cards with gap: 16px 24px on the grid container, so there are 16px between rows and 24px between columns and no extra space at the outer edge."
vague_phrases:
  - "add spacing between the cards"
  - "more room between items"
ai_mistake: "An AI may add margin to every child, which also adds space at the outer edge and doubles space between items."
related: ["grid-layout", "max-width"]
sources:
  - title: "MDN: gap"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gap"
    supports: "gap sets the gaps, also called gutters, between rows and columns on multi-column, flex and grid containers."
status: draft
updated: 2026-12-15
---

## Explanation
Think of a shelf with books in rows. The gap is the empty space between the books, not the space between a book and the shelf edge. In CSS, you set it once on the container, and every row and column gets that space between items.

## Why it exists
Spacing with margins on each child causes problems: the first and last items get extra space at the edge, and the numbers pile up when items wrap. Gap says the space belongs between items, so one number controls it.

## Where the name comes from
The word means an empty space between two things. MDN notes the same space is also called a gutter, an older print term for the space between columns. The listed source does not document who named the CSS property.

## When prompting AI
Ask for `gap` on the container instead of margins on children. Give one value or a row and column pair, and say whether it changes at small screen sizes.
