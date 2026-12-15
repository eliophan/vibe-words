---
term: "easing"
slug: easing
aliases: ["timing function", "easing function"]
fields: ["frontend-ui", "game-design"]
topics: ["animation", "motion"]
level: beginner
short_definition: "A rule that sets how far an animation has progressed at each point in time."
example_prompt: "Change the easing of the card hover transition in Card.css to ease-out with a 200ms duration, and use ease-in only for the exit; avoid linear on UI movement."
vague_phrases:
  - "make the animation feel smoother"
  - "it moves like a robot"
  - "make it feel natural"
  - "make it smooth"
ai_mistake: "An AI uses linear easing for a card sliding in, so it moves at a steady rate and then stops abruptly."
related: ["duration-animation", "spring-animation"]
sources:
  - title: "MDN Web Docs: easing-function"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function"
    supports: "keywords ease, ease-in, ease-out; cubic-bezier; linear()"
  - title: "Wikipedia: Easing function"
    url: "https://en.wikipedia.org/wiki/Easing_function"
    supports: "definition"
  - title: "Wikipedia: Inbetweening"
    url: "https://en.wikipedia.org/wiki/Inbetweening"
    supports: "ease-in and ease-out in digital animation"
status: reviewed
updated: 2026-12-15
---

## Explanation
Easing shapes an animation's progress. A change can progress at a steady rate, speed up, slow down or happen in steps.
Ease-out starts fast and ends slow. Ease-in starts slow and ends fast. Ease-in-out does both.
It is like a car: it does not jump to 50 km/h and stop at once. It speeds up and brakes.

## Why it exists
Things in the real world do not move at one speed. They need time to start and to stop.
A move with constant speed looks artificial. A move that starts or stops instantly feels sudden. Easing gives the motion a believable start and end.

## Where the name comes from
Wikipedia defines an easing function as a function that specifies how a variable transitions between two values over time or space.
Wikipedia's Inbetweening article says "ease-in" and "ease-out" in digital animation describe the physics of a transition.
The history of the word is not documented in the sources used here. "To ease" means to make less abrupt.

## Example
```css
.card { transition: transform 200ms ease-out; }
```

## When prompting AI
Name the curve (ease-out for entering, ease-in for leaving) and the duration. For custom feel, give a cubic-bezier or a linear() list.
