---
term: "fixed"
slug: fixed-position
sense: CSS positioning
aliases: ["position fixed", "fixed positioning"]
fields: ["frontend-ui"]
topics: ["layout", "scrolling"]
level: beginner
short_definition: "An element placed at a spot on the viewport that stays there while the page scrolls."
example_prompt: "Add a fixed cookie banner to the bottom of the viewport in layout.tsx: position: fixed; bottom: 0; left: 0; right: 0, and add 64px bottom padding to <body> so it never covers the last paragraph."
vague_phrases:
  - "always show this button in the corner"
  - "pin the bar to the bottom of the screen"
ai_mistake: "An AI may use fixed but forget the content behind it, so the bar covers the first or last lines of the page."
related: ["sticky-position", "z-index", "safe-area"]
confused_with:
  - slug: sticky-position
    difference: "Fixed is placed against the viewport and leaves normal flow, while sticky scrolls with its container until an offset is reached."
sources:
  - title: "MDN: position"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position"
    supports: "A fixed element is removed from normal flow, takes no space in the layout, and is positioned relative to the viewport for visual media."
status: reviewed
updated: 2026-12-15
---

## Explanation
A fixed element is like a sticker on a window. You can move around the room, but the sticker stays at the same spot on the glass. On a web page it stays in the same place on screen while the content scrolls beneath it.

## Why it exists
Some controls must always be reachable: a chat button, a cookie notice, a top bar. If they sit in normal flow they scroll away. Fixed positioning takes them out of the flow and ties them to the screen. Since they take no space, other content slides underneath unless you add room for them.

## Where the name comes from
"Fixed" means not moving. In CSS, the element is fixed relative to the viewport. MDN documents the value but not who named it.

## When prompting AI
Say which screen edge and how far from it. Ask for padding or margin on the content so the fixed element does not cover it. On phones, mention the safe area so it does not sit under the notch or home bar.
