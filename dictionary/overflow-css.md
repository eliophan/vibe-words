---
term: "overflow"
slug: overflow-css
sense: content that does not fit
aliases: ["overflowing", "scrollable", "scroll container", "text overflow"]
fields: ["frontend-ui"]
topics: ["layout", "scrolling"]
level: beginner
short_definition: "Content that is bigger than its box, and the CSS rule that decides whether it is shown, clipped or scrolled."
example_prompt: "The long email in the user card in UserCard.tsx overflows its container on a 320px screen. Fix it with overflow-wrap: anywhere on the text and overflow-x: auto on the table wrapper. Do not use overflow: hidden on the page."
vague_phrases:
  - "the text is going out of the box"
  - "make this part scrollable"
ai_mistake: "An AI may hide the problem with overflow: hidden, which cuts off content so users cannot see or reach it, instead of fixing the width."
related: ["max-width", "sticky-position", "layout-shift"]
sources:
  - title: "MDN: overflow"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow"
    supports: "The overflow property sets what happens when content does not fit in the element's padding box, with values such as visible, hidden, clip, scroll and auto."
status: draft
updated: 2026-12-15
---

## Explanation
A glass fills to the rim, and then more water pours over the edge. Overflow is the same on a page: content bigger than its box spills out. The CSS `overflow` property says what to do: let it spill, cut it, or add a scroll bar. A "scrollable" box is one that chose scroll.

## Why it exists
A box has a size but content does not know about it. A long word, a wide table or a large image can be larger than the box, especially on small screens. Without a rule, content may cover other things or push the page sideways.

## Where the name comes from
The term "overflow" comes from the same image: something flows over the edge of a container. The MDN page documents the property but not who chose the name.

## When prompting AI
Say which element overflows and at which screen width. Ask for the cause to be fixed (wrapping, a smaller width, a scroll wrapper) instead of hiding it. Name the direction: `overflow-x` for wide tables, `overflow-y` for long lists.
