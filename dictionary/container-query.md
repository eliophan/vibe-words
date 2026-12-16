---
term: "container query"
slug: container-query
aliases: ["CSS container queries", "CSS @container", "container units"]
fields: [frontend-ui]
topics: [css, layout, components]
level: beginner
short_definition: "Styling a component based on the size of its own parent container (`@container`) rather than the entire browser viewport (`@media`)."
example_prompt: "Give the product card wrapper `container-type: inline-size` and use a `@container (min-width: 420px)` container query so the same card switches from stacked to horizontal layout whether placed in a narrow sidebar or a wide grid."
vague_phrases:
  - "the same card component breaks when dropped into a narrow sidebar on a wide desktop screen"
  - "adapt component layout based on its own parent width instead of window width"
  - "reusable component that switches from vertical to horizontal when given enough space"
ai_mistake: "An AI uses `@media (min-width: 768px)` on a reusable card component, causing it to render in wide desktop layout even when squeezed inside a 260px sidebar."
related: [fluid-typography, adaptive-layout]
sources:
  - title: "MDN Web Docs — CSS container queries"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries"
    supports: "CSS container queries let elements apply styles based on the size or style of a containment ancestor rather than the viewport."
updated: 2026-12-16
---

## Explanation
A container query (`@container`) lets a UI component inspect the width of its own parent wrapper instead of the whole browser window. Drop the exact same card into a 280px sidebar and it stacks vertically; drop it into a 600px main column on the very same desktop screen and it switches to a horizontal split automatically. Think of water taking the shape of the glass it is poured into, rather than checking how big the kitchen is.

## Why it exists
Viewport `@media` queries assume a component always knows how wide the whole page is, which breaks modern component libraries used across sidebars, split panes, drawers, and multi-column grids.

## Where the name comes from
Container refers to the parent box marked with `container-type: inline-size` whose dimensions the query measures.

## When prompting AI
Remind the AI to put `container-type: inline-size` on a wrapper element (since an element cannot query its own size), and name the container if nested components might otherwise match the wrong ancestor.
