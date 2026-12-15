---
term: "transition"
slug: css-transition
sense: CSS
aliases: ["CSS transition"]
fields: ["frontend-ui"]
topics: ["motion", "html-css-basics"]
level: beginner
short_definition: "A smooth change of a CSS property from one value to another over a set time, instead of an instant jump."
example_prompt: "Add a CSS transition to the buttons in Button.tsx: transition: background-color 150ms ease-out, transform 150ms ease-out, with a lighter background and translateY(-1px) on hover. Respect prefers-reduced-motion."
vague_phrases:
  - "make the hover effect smooth"
  - "fade it instead of snapping"
  - "make it fade in"
  - "make it slide in"
ai_mistake: "An AI may write transition: all 1s, which animates layout properties too and feels slow or janky."
related: ["css-animation", "duration-animation", "easing", "interruptible-animation"]
confused_with:
  - slug: css-animation
    difference: "A transition moves between two states when a property changes, while an animation runs its own keyframes and can loop without a trigger."
sources:
  - title: "MDN: Using CSS transitions"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions"
    supports: "CSS transitions control animation speed when changing CSS properties, so changes take place over a period of time instead of immediately, following a customizable acceleration curve."
status: reviewed
updated: 2026-12-15
---

## Explanation
A light switch jumps from off to on. A dimmer fades. A CSS transition is the dimmer: when a value such as color or position changes, the browser eases from the old value to the new one over a time you set.

## Why it exists
Instant changes look abrupt and make it hard to see what happened: an item vanishes, a panel is suddenly there. A short transition shows the link between the old and new state. It needs only a duration and a property, with no script.

## Where the name comes from
In everyday English, a transition is a change from one state to another. CSS uses the word for that. The MDN guide describes the feature but not who named it.

## When prompting AI
Name the property, the duration (150 to 300 ms is common for small controls), and the easing. Avoid `all`. Ask to respect reduced-motion settings.
