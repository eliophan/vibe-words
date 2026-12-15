---
term: "animation"
slug: css-animation
sense: CSS
aliases: ["CSS animation", "keyframe animation"]
fields: ["frontend-ui"]
topics: ["motion", "html-css-basics"]
level: beginner
short_definition: "A sequence of style changes defined with keyframes that the browser plays without needing a trigger or script."
example_prompt: "Add a CSS animation to the loading spinner in Spinner.tsx: @keyframes spin from rotate(0) to rotate(360deg), 800ms linear infinite. Stop it when the user has prefers-reduced-motion enabled."
vague_phrases:
  - "make it pulse"
  - "add a spinning effect"
  - "make it bounce"
  - "make it slide up"
ai_mistake: "An AI may animate width or top, which forces layout on each frame, instead of transform or opacity."
related: ["css-transition", "duration-animation", "easing", "spring-animation", "stagger"]
confused_with:
  - slug: css-transition
    difference: "An animation plays keyframes by itself, can loop, and has more than two steps, while a transition only moves between two states when a property changes."
sources:
  - title: "MDN: Using CSS animations"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations"
    supports: "CSS animations animate from one style configuration to another using a style describing the animation and keyframes for start, end and optional waypoints."
status: reviewed
updated: 2026-12-15
---

## Explanation
A flip book shows a drawing on each page, and flipping makes it move. A CSS animation is a flip book: you write the key pages (keyframes), and the browser draws the frames between them. It can repeat on its own.

## Why it exists
Some motion has no user trigger: a spinner, a pulse, an entrance on page load. A transition needs a change to start it. Animation lets the author write the whole path with keyframes and run it by itself.

## Where the name comes from
"Animation" comes from the idea of giving life to still images. CSS uses the word for keyframe-based motion. The MDN guide does not document the history of the word.

## When prompting AI
Name the keyframes, duration, easing, repeat count and what happens at the end. Prefer `transform` and `opacity`. Ask for reduced-motion support.
