---
term: "mobile-first"
slug: mobile-first
aliases: ["mobile first", "mobile-first design"]
fields: ["frontend-ui"]
topics: ["responsive-design", "layout", "mobile"]
level: beginner
short_definition: "Designing and coding the small-screen layout first, then layering enhancements as the viewport grows wider."
example_prompt: "Build src/components/PricingGrid.tsx mobile-first: stack cards in a single column by default, then switch to two columns at md (768px) and three columns at lg (1024px)."
vague_phrases:
  - "design for phones first, then expand for desktop"
  - "start with the small screen layout and add breakpoints up"
  - "make the default CSS for mobile"
ai_mistake: "An AI writes a wide desktop layout first and tries to hide or cram elements into max-width media queries, leaving broken horizontal overflow on phones."
related: ["adaptive-layout", "tailwind-css", "touch-target", "safe-area"]
sources:
  - title: "MDN Glossary: Mobile first"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Mobile_First"
    supports: "defines mobile first as a progressive-enhancement approach that prioritizes designing and developing for small screens before enriching for larger screens"
status: reviewed
updated: 2026-12-15
---

## Explanation
Mobile-first means designing and writing your base styles for narrow phone screens first, then adding layout upgrades with `min-width` breakpoints for tablets and desktops. It is like packing a carry-on bag before deciding what extras fit in a suitcase: you keep only what truly matters first, then use extra room thoughtfully. Frameworks like Tailwind CSS follow this model by default, where unprefixed classes apply to mobile and `md:` or `lg:` override them on wider viewports.

## Why it exists
Shrinking a dense desktop layout down to a phone forces awkward compromises, overflowing tables, and tiny tap targets because secondary clutter was built in from the start. Starting with the tightest screen forces a clear content order and gives every device a working baseline before extras are added.

## Where the name comes from
The phrase is literal: design for "mobile" screens "first," then scale up. MDN describes it as a form of progressive enhancement; the cited glossary entry does not document who coined the phrase.

## When prompting AI
Say "mobile-first" and list the exact breakpoints and layout changes—for example, single column by default, two columns at `768px`, and sidebar visible at `1024px`. Ask the AI to use `min-width` media queries and verify there is no horizontal scroll at `375px` width.
