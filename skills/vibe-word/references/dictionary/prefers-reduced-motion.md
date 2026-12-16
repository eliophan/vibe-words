---
term: "prefers-reduced-motion"
slug: prefers-reduced-motion
aliases: ["reduced motion", "reduced-motion media query"]
fields: [frontend-ui]
topics: [accessibility, css, motion]
level: beginner
short_definition: "A CSS media feature and JS check detecting when a user has asked their operating system to minimize non-essential animations and parallax movement."
example_prompt: "Respect `prefers-reduced-motion: reduce` across all CSS transitions, parallax scroll effects, and View Transitions—replacing large sliding movements with instant state swaps or subtle short opacity fades."
vague_phrases:
  - "disable flashy sliding and parallax animations for users who get motion sick"
  - "respect the user's operating-system Reduce Motion accessibility setting"
  - "stop auto-playing animations when reduced motion is enabled"
ai_mistake: "An AI strips all transitions including helpful loading spinners or forgets to check `window.matchMedia('(prefers-reduced-motion: reduce)')` inside JavaScript animation loops."
related: [accessibility, view-transitions, easing]
sources:
  - title: "MDN Web Docs — prefers-reduced-motion"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"
    supports: "The prefers-reduced-motion CSS media feature detects if the user has requested the system minimize non-essential motion."
updated: 2026-12-16
---

## Explanation
`prefers-reduced-motion` is a standard CSS media query (`@media (prefers-reduced-motion: reduce)`) and JavaScript check that tells your app the user enabled "Reduce Motion" in macOS, Windows, iOS, or Android. When active, your UI replaces sweeping zooms, parallax scrolling, and bouncing drawers with instant updates or quiet opacity fades. Think of a quiet-carriage setting on a train: you still reach the exact same destination, without the rattling motion.

## Why it exists
Large sweeping animations, parallax scrolling, and continuous motion can trigger vestibular dizziness, migraines, or nausea for many users, and also distract people who prefer crisp, instantaneous interfaces.

## Where the name comes from
Named directly after the CSS media feature querying whether the user *prefers reduced motion*.

## When prompting AI
Ask the AI to honor `prefers-reduced-motion: reduce` in both CSS (`@media`) and JS (`matchMedia`), keeping essential state feedback (like a brief opacity fade or progress bar) while cutting spatial translation, scaling, and parallax.
