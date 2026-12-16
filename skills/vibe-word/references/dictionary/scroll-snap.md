---
term: "scroll snap"
slug: scroll-snap
aliases: ["CSS scroll snap", "scroll-snap-type", "scroll-snap-align"]
fields: [frontend-ui]
topics: [css, scrolling, interaction]
level: beginner
short_definition: "CSS properties that lock scrolling cleanly onto defined child positions—such as carousel slides, photo galleries, or horizontal tabs—using native browser physics."
example_prompt: "Build the horizontal image gallery with CSS scroll snap (`scroll-snap-type: x mandatory`, `scroll-snap-align: start`, and `scroll-padding-inline: 16px`) instead of a heavy JavaScript carousel library."
vague_phrases:
  - "horizontal card carousel stops awkwardly halfway between two cards when swiping"
  - "snap swipes cleanly to each slide using native CSS instead of a JS slider plugin"
  - "keep native touch momentum while landing cleanly on card edges"
ai_mistake: "An AI installs a 40KB JavaScript swipe-carousel library that hijacks touch events and fights native trackpad momentum instead of using 3 lines of CSS scroll snap."
related: [overscroll-behavior, scroll-rubber-banding, sticky-position]
sources:
  - title: "MDN Web Docs — CSS scroll snap"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap"
    supports: "CSS scroll snap locks the viewport to designated snap points along a scroll container using scroll-snap-type and scroll-snap-align."
updated: 2026-12-16
---

## Explanation
CSS scroll snap lets a normal native scroll container settle neatly onto specific alignment points—such as the left edge or center of each card—after the user finishes swiping or flicking a trackpad. Because the browser drives the scroll directly on the compositor thread, inertia, touch gestures, and keyboard arrow scrolling all feel completely native. Think of a detent knob on a camera dial: you turn it smoothly, and it clicks cleanly into each numbered notch.

## Why it exists
JavaScript carousels that intercept wheel and touch events often feel janky, break horizontal trackpad gestures, and fight accessibility tools. Native CSS scroll snap delivers silky 60–120 FPS snapping with zero JavaScript overhead.

## Where the name comes from
Literally snapping the browser's native scroll position onto designated alignment points.

## When prompting AI
Choose `mandatory` for strict slide carousels or `proximity` for long sections where users should still be able to stop freely in between, add `scroll-padding-inline` to match container horizontal padding, and keep `overscroll-behavior-x: contain` so swiping past the edge does not trigger browser back navigation.
