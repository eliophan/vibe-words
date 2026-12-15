---
term: "origin-aware animation"
slug: origin-aware-animation
fields: ["frontend-ui"]
topics: ["animation", "motion"]
level: intermediate
short_definition: "An animation that starts from the point that triggered it, such as a menu that grows out of its button."
example_prompt: "Make the dropdown in Menu.tsx an origin-aware animation from the corner closest to its trigger. Scale from 0.95 to 1 and fade in. Recompute `transform-origin` when the popup flips or changes alignment."
vague_phrases:
  - "the popup should come out of the button"
  - "it appears from the wrong place"
  - "the animation feels disconnected"
ai_mistake: "An AI scales the popup from its centre, the default. The menu seems to appear out of nowhere instead of coming from the button the user pressed."
related: ["shared-element-transition", "easing"]
sources:
  - title: "MDN Web Docs: transform-origin"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin"
    supports: "sets the origin for an element's transformations"
status: reviewed
updated: 2026-12-15
---

## Explanation
An origin-aware animation grows from, or shrinks into, the element that caused it. A menu opens from its button. A tooltip grows from the point it points at.
It is like a flower: it opens from where it is attached, not from the middle of the air.

## Why it exists
An element that appears from nowhere gives no hint of what caused it. The eye has to link the new thing to the action itself.
Starting from the source shows the cause and effect and helps the user keep their place on the screen.

## Where the name comes from
The history of the phrase is not documented in the sources used here. "Origin" is the starting point of the motion.
In CSS the tool is transform-origin, which MDN says sets the origin for an element's transformations.

## When prompting AI
Name the start and end scale and the duration. Ask the AI to set the pivot on the popup from its actual placement next to the trigger.
