---
term: "content-visibility"
slug: content-visibility
aliases: ["CSS content-visibility", "contain-intrinsic-size"]
fields: [frontend-ui]
topics: [css, performance, rendering]
level: intermediate
short_definition: "A CSS property that tells the browser to skip layout and painting for off-screen sections until the user scrolls near them."
example_prompt: "Add `content-visibility: auto` and `contain-intrinsic-size: auto 320px` to each long dictionary entry section so initial page load skips off-screen layout while keeping scrollbar height stable and native Ctrl+F working."
vague_phrases:
  - "a long documentation or article page with hundreds of sections lags on initial load"
  - "skip browser rendering work for off-screen HTML without breaking Ctrl+F search"
  - "lightweight CSS alternative to JS list virtualization for long pages"
ai_mistake: "An AI sets `content-visibility: auto` without `contain-intrinsic-size`, causing the scrollbar thumb to jump wildly as off-screen sections collapse to 0px height."
related: [virtualized-list, layout-shift, frame-budget]
sources:
  - title: "MDN Web Docs — content-visibility"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility"
    supports: "CSS content-visibility lets the browser skip layout and painting work for off-screen elements until needed, speeding up initial page rendering."
updated: 2026-12-16
---

## Explanation
`content-visibility: auto` instructs the browser to skip expensive layout, style, and paint work for sections outside the viewport until the user scrolls close to them—while still keeping the HTML in the DOM so native `Ctrl+F` find-in-page, anchor links, and accessibility trees continue working normally. Pairing it with `contain-intrinsic-size` reserves an estimated height so the scrollbar stays steady. Think of a chef plating courses only as each table orders them instead of cooking every dish for the entire evening at 5 p.m.

## Why it exists
Full JS list virtualization is overkill for long articles, comment threads, or 500-item glossaries—and breaks native browser find-in-page. `content-visibility: auto` delivers huge initial-render speedups in two lines of CSS.

## Where the name comes from
Literally controls whether an element's rendered *content* is *visible* (and worth laying out/painting) to the browser's rendering engine.

## When prompting AI
Always pair `content-visibility: auto` with `contain-intrinsic-size: auto <estimated-height>` so the scrollbar does not jump, and avoid applying it to tiny individual elements (apply it to medium-sized sections, cards, or list groups instead).
