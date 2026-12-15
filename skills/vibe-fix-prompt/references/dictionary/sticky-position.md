---
term: "sticky"
slug: sticky-position
sense: CSS positioning
aliases: ["position sticky", "sticky positioning"]
fields: ["frontend-ui"]
topics: ["layout", "scrolling"]
level: beginner
short_definition: "An element that scrolls with the page until it reaches a set offset, then stays in view."
example_prompt: "Make the table header row in OrdersTable.tsx sticky with position: sticky; top: 0 and a z-index of 10 so it stays visible while the rows scroll. Check that no parent has overflow: hidden."
vague_phrases:
  - "keep the header visible when I scroll"
  - "make the sidebar follow me down the page"
ai_mistake: "An AI may write position: sticky but forget the top value, or leave a parent with overflow hidden, so nothing sticks."
related: ["fixed-position", "z-index", "overflow-css"]
confused_with:
  - slug: fixed-position
    difference: "Sticky scrolls with the page until it reaches an offset inside its scrolling container, while fixed is placed against the viewport and leaves the normal flow."
sources:
  - title: "MDN: position"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position"
    supports: "Sticky elements are placed in normal flow, then offset relative to the nearest scrolling ancestor using top, right, bottom or left."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a name tag you stick to a wall once you walk past it. A sticky element moves with the page like normal content. When it reaches the offset you set, such as 0 from the top, it stops moving and stays on screen.

## Why it exists
Long pages hide the controls the reader needs, such as a table header or a section title. A fixed bar always stays, but it covers content and leaves normal layout. Sticky solves this by staying in normal flow until the moment it would scroll away.

## Where the name comes from
The word is plain English: the element "sticks" to the edge when scrolling reaches it. MDN uses the value name `sticky` and describes the behavior, but does not document who proposed the name.

## When prompting AI
Give the edge and offset (`top: 0`) and name the scrolling container. Ask the AI to check that no ancestor has `overflow: hidden` or `auto`, which changes what the element sticks to. Add a z-index if it must stay above other content.
