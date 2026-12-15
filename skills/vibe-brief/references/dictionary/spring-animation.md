---
term: "spring"
slug: spring-animation
sense: "animation"
aliases: ["spring animation", "spring physics"]
fields: ["frontend-ui", "game-design"]
topics: ["animation", "motion", "physics"]
level: intermediate
short_definition: "An animation driven by physics, like a weight on a coil: it speeds toward the target, may overshoot, and settles."
example_prompt: "Use a Motion spring with stiffness 300, damping 24 and mass 1 for the bottom sheet. Let a new drag redirect it from its current position and test how it settles at different release speeds."
vague_phrases:
  - "make it bouncy"
  - "make it feel more natural and alive"
  - "add a little bounce at the end"
ai_mistake: "An AI fakes a spring with a long cubic-bezier that overshoots. It has a fixed duration, so if the user changes their mind mid-motion it jumps instead of continuing smoothly."
related: ["easing", "interruptible-animation"]
sources:
  - title: "Wikipedia: Damping"
    url: "https://en.wikipedia.org/wiki/Damping"
    supports: "a mass on a spring overshoots; damping stops oscillation"
  - title: "Wikipedia: Hooke's law"
    url: "https://en.wikipedia.org/wiki/Hooke%27s_law"
    supports: "the physical law of the spring that gives the word"
  - title: "MDN Web Docs: easing-function"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function"
    supports: "CSS easing controls progress during an animation or transition"
  - title: "Motion: React transitions"
    url: "https://motion.dev/docs/react-transitions"
    supports: "physics-based and duration-based springs, stiffness, damping, mass and initial velocity"
status: reviewed
updated: 2026-12-15
---

## Explanation
A physics-based spring models a weight pulled toward a target. Stiffness controls how strongly it pulls, and damping controls how quickly the motion dies down. Some libraries also let you select a spring by duration and bounce.
The element is pulled toward its target. With low damping it overshoots and wobbles. With high damping it settles without bounce.
It is like a diving board: it bends, bounces a little, then rests.

## Why it exists
A dragged element already has a position and a speed when the user lets go. A physics-based spring can start with both and keep moving naturally as it settles or gets a new target.

## Where the name comes from
The name comes from the physical spring. Wikipedia describes the law of the spring (Hooke's law) and damping: a mass on a spring bounces and overshoots, and damping reduces and stops the oscillation.
The sources used here do not say who first applied the word to interface animation.

## When prompting AI
Give stiffness, damping and mass (or a bounce amount), and say if it can be interrupted. Name the library or platform feature (for example a spring in Framer Motion or SwiftUI).
