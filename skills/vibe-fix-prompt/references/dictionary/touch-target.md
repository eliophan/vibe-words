---
term: "touch target"
slug: touch-target
aliases: ["tap target", "hit area", "hit target"]
fields: ["frontend-ui"]
topics: ["interaction-design", "accessibility", "mobile"]
level: beginner
short_definition: "The area of a touchscreen that responds to a touch, which can extend beyond the visible icon or label."
example_prompt: "Make every icon button in Toolbar.tsx a touch target of at least 48x48px with 8px spacing between targets, using padding and not bigger icons."
vague_phrases:
  - "the buttons are too small to tap"
  - "I keep hitting the wrong button on my phone"
  - "make it easier to tap"
ai_mistake: "An AI makes a 24px icon button the size of its icon. On a phone users miss it or hit the neighbour, and the problem is invisible in a desktop test."
related: ["affordance", "focus-state"]
sources:
  - title: "web.dev: Accessible tap targets"
    url: "https://web.dev/articles/accessible-tap-targets"
    supports: "48px size and 8px spacing recommendation"
  - title: "Nielsen Norman Group: Touch target size"
    url: "https://www.nngroup.com/articles/touch-target-size/"
    supports: "why target size and placement matter on mobile"
  - title: "Wikipedia: Fitts's law"
    url: "https://en.wikipedia.org/wiki/Fitts%27s_law"
    supports: "pointing at targets; developed by Paul Fitts; 1954 paper"
status: reviewed
updated: 2026-12-15
---

## Explanation
A touch target (also tap target) is the part of the screen that reacts to a tap. It can be bigger than what you see: an icon of 24px can have padding to make a 48px target.
It is like a doorway: a bigger doorway is easier to walk through, even if the door handle stays small.

## Why it exists
A finger is much bigger than a mouse pointer, and it hides what it is touching. Small or close targets give wrong taps and anger.
Nielsen Norman Group says touch target size and placement often decide whether mobile efforts succeed. Fitts's law, from Paul Fitts in 1954, links target width and distance to the time needed to reach a target.

## Where the name comes from
The history of the phrase is not documented in the sources used here. "Target" comes from pointing: the thing you aim at. "Touch" is how you aim at it.
Paul Fitts studied how target width and distance affect the time it takes to reach a target.

## When prompting AI
On a web page with a correctly configured mobile viewport, web.dev recommends targets about 48 by 48 device-independent pixels, with about 8 pixels between them. Ask for padding that expands the clickable button area while keeping the icon the same size.
