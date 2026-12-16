---
term: "fluid typography"
slug: fluid-typography
aliases: ["CSS clamp typography", "responsive type scale"]
fields: [frontend-ui]
topics: [css, typography, layout]
level: beginner
short_definition: "Scaling font sizes smoothly between a minimum and maximum size using CSS `clamp()` so headings adapt cleanly across viewports without abrupt media-query jumps."
example_prompt: "Use fluid typography with `clamp(1.75rem, 1.2rem + 2.2vw, 3rem)` on hero `<h1>` headings so titles scale smoothly from phone to desktop while still respecting browser zoom."
vague_phrases:
  - "make headings shrink smoothly on phones without writing five separate media queries"
  - "hero text looks gigantic on mobile or tiny on desktop monitors"
  - "smoothly scale font size between a min and max bound with CSS clamp"
ai_mistake: "An AI writes `font-size: 5vw` without `rem` or `clamp()` bounds, breaking browser text zoom for accessibility and making text unreadably tiny on narrow screens."
related: [typography, type-scale, container-query, accessibility]
sources:
  - title: "MDN Web Docs — clamp()"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp"
    supports: "CSS clamp(min, preferred, max) clamps a fluid middle value between an explicit lower and upper bound."
updated: 2026-12-16
---

## Explanation
Fluid typography uses CSS `clamp(min, preferred, max)`—for example `font-size: clamp(1.5rem, 1rem + 2vw, 2.75rem)`—so headings grow smoothly as the viewport widens instead of snapping abruptly at fixed breakpoints. Combining a `rem` base with a `vw` (or `cqi`) slope ensures the text still scales when a user zooms their browser for readability. Think of a dimmer switch with hard min and max stops instead of a 3-click ceiling fan switch.

## Why it exists
Stepped media queries leave awkward in-between tablet and split-screen widths where headings wrap onto four lines or overflow containers. Clamped fluid sizing keeps hierarchy balanced at every pixel width in one line of CSS.

## Where the name comes from
Fluid contrasts with fixed or stepped breakpoints—the type size flows continuously with available width.

## When prompting AI
Always include a `rem` component inside the middle `clamp()` argument (so WCAG browser zoom still works), set explicit `rem` min/max bounds, and apply fluid sizing mainly to display headings rather than body copy.
