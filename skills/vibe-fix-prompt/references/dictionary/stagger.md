---
term: "stagger"
slug: stagger
fields: ["frontend-ui"]
topics: ["animation", "motion"]
level: intermediate
short_definition: "Starting a group of animations one after another with a small delay, so items appear in a wave and not all at once."
example_prompt: "Stagger the list items in Menu.tsx by starting each fade 40ms after the previous item until the start delay reaches 400ms. At that point, start all remaining items together."
vague_phrases:
  - "make the items appear one by one"
  - "add a cascade effect"
  - "the list appears all at once and feels flat"
ai_mistake: "An AI gives every item the same animation at the same time, or uses a delay that grows without limit, so the 30th item appears seconds later."
related: ["duration-animation", "easing"]
sources:
  - title: "MDN Web Docs: animation-delay"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay"
    supports: "delay before an animation starts"
  - title: "MDN Web Docs: Using CSS transitions"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions"
    supports: "transition-delay waits before the transition begins"
status: reviewed
updated: 2026-12-15
---

## Explanation
Stagger means each item in a group starts its animation a little after the one before. A short interval keeps the items close together in time.
It is like falling dominoes: each one starts moving when its neighbour does.

## Why it exists
When many items move at once, the eye cannot follow them and the change looks like noise. When they start in order, the eye follows the wave and sees what belongs to what.
Without a limit, the delay adds up and the interface feels slow, so staggering needs a cap.

## Where the name comes from
The history of the word as a design term is not documented in the sources used here. In ordinary English, to stagger is to arrange things so they do not happen at the same time.
In CSS, use different `animation-delay` or `transition-delay` values to start the items at different times.

## When prompting AI
Give the delay per item, the total cap, the direction (top to bottom) and the property. In CSS, ask for a custom property per item (like --i) to set each delay.
