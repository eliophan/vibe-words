---
term: "duration"
slug: duration-animation
sense: "animation"
aliases: ["animation duration", "animation-duration", "transition duration"]
fields: ["frontend-ui"]
topics: ["animation", "motion"]
level: beginner
short_definition: "The time one run of an animation takes, from start to finish."
example_prompt: "Set the dropdown open animation to a 150ms duration and the page transition to 300ms, and make the dropdown visibly respond within 100ms of activation."
vague_phrases:
  - "the animation is too slow"
  - "it feels laggy"
  - "it is too fast to see"
  - "make it feel snappy"
ai_mistake: "An AI uses one duration (often 0.3s or 1s) for every animation. Small things feel slow and big transitions feel rushed."
related: ["easing", "stagger"]
sources:
  - title: "MDN Web Docs: animation-duration"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration"
    supports: "definition; length of time for one cycle"
  - title: "web.dev: Measure performance with the RAIL model"
    url: "https://web.dev/articles/rail"
    supports: "response within 100ms feels immediate"
status: reviewed
updated: 2026-12-15
---

## Explanation
Duration is the time an animation takes to play once. In CSS, set `animation-duration` for a keyframe animation, or use the first time value in a `transition`.
Small changes (a button press) should be short. Bigger moves (a full-screen panel) can take longer.
It is like a door: a light door swings fast, a heavy vault door moves slowly.

## Why it exists
People notice delays. web.dev, using research on how users perceive delay, says a response within 100 ms feels immediate, and the link between action and reaction breaks after that.
An animation that is too long makes the interface feel slow. One that is too short is not seen and does not explain what changed. So the right time depends on size and purpose.

## Where the name comes from
The history of the phrase is not documented in the sources used here. It is the plain word for the length of time something lasts.
MDN defines animation-duration as the length of time an animation takes to complete one cycle.

## When prompting AI
Give a duration for each motion and say which action triggers it. For example, try 100ms for a hover effect and 200ms for a panel. Ask for a reduced-motion alternative.
