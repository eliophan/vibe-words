---
term: "virtualized list"
slug: virtualized-list
aliases: ["list virtualization", "windowing", "virtual scrolling"]
fields: [frontend-ui]
topics: [performance, scrolling, components]
level: intermediate
short_definition: "Rendering only the rows currently visible in a scrollable viewport (plus a small overscan buffer) instead of mounting thousands of DOM nodes at once."
example_prompt: "Replace the plain `.map()` over 15,000 log rows with a virtualized list (with a 10-row overscan buffer and dynamic row measurement) so initial render stays under 50ms and scrolling holds 60 FPS."
vague_phrases:
  - "rendering a table or feed with 10,000 rows freezes the browser tab"
  - "only mount the visible items on screen as the user scrolls a huge list"
  - "scrolling a long log viewer or chat history lags badly"
ai_mistake: "An AI renders all 10,000 list items directly into the DOM (or breaks browser Ctrl+F and keyboard focus when hand-rolling naive scroll listeners)."
related: [content-visibility, infinite-scroll, frame-budget]
sources:
  - title: "Wikipedia — Scrollbar"
    url: "https://en.wikipedia.org/wiki/Scroll_bar"
    supports: "Scrollable viewports display only a small visible slice of a much larger content space at any moment."
  - title: "MDN Web Docs — content-visibility"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility"
    supports: "Skipping layout and painting work for off-screen content dramatically reduces rendering cost on long pages."
updated: 2026-12-16
---

## Explanation
A virtualized list (also called windowing) keeps a tall spacer container matching the full scrollable height of 10,000 rows, while actually mounting only the ~20–30 DOM rows currently inside the viewport plus a tiny overscan buffer above and below. As you scroll, rows recycle or mount cleanly on the fly. Think of a train window passing a hundred-mile landscape: your eyes only need to see the scenery inside the window frame at any moment, not the entire country simultaneously.

## Why it exists
Mounting tens of thousands of DOM elements consumes hundreds of megabytes of RAM and forces massive browser layout and style recalculations on every update, freezing the tab. Virtualization keeps DOM node count constant regardless of dataset size.

## Where the name comes from
Virtual means the full 10,000-row scroll height exists virtually while only a small sliding "window" of real DOM nodes is rendered.

## When prompting AI
Ask for an established virtualizer (such as TanStack Virtual) with a small overscan (5–10 rows) to avoid blank flashes during fast scrolls, specify whether row heights are fixed or dynamic, and consider CSS `content-visibility: auto` first if your list is only a few hundred items and needs native Ctrl+F search.
