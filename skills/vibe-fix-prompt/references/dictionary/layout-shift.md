---
term: "layout shift"
slug: layout-shift
fields: ["frontend-ui"]
topics: ["performance", "web-vitals", "layout"]
level: intermediate
short_definition: A change in the layout start position of an existing visible element between two rendered frames.
example_prompt: "Fix the layout shift on the article page: add image dimensions and reserve 250px for the ad slot. Check that CLS is 0.1 or lower in a Lighthouse run, and use field data at the 75th percentile, separately for mobile and desktop, to assess the Core Web Vitals target."
vague_phrases:
  - "the page jumps while loading"
  - "I clicked the wrong button because it moved"
  - "the text moves down when the image loads"
ai_mistake: "An AI inserts images, banners or ads with no reserved space. When they load, everything below moves, and the user clicks the wrong thing."
related: ["tabular-numbers", "empty-state"]
sources:
  - title: "web.dev: Cumulative Layout Shift (CLS)"
    url: "https://web.dev/articles/cls"
    supports: "definition of layout shift; CLS as largest burst; 0.1 target at the 75th percentile; effects on users"
  - title: "web.dev: Optimize Cumulative Layout Shift"
    url: "https://web.dev/articles/optimize-cls"
    supports: "causes: images without dimensions, ads, injected content, web fonts"
status: reviewed
updated: 2026-12-15
---

## Explanation
A layout shift happens when content already on screen changes its starting position between frames. It can feel like reaching for a product while the shop shelf moves.
Cumulative Layout Shift, or CLS, is the score for the highest-scoring burst of unexpected shifts.

## Why it exists
Pages load and update in pieces. A late image, inserted banner or replacement font can change the size of an area and push visible content out of place. Reserving space and choosing a fallback font with similar metrics can reduce these jumps.
web.dev says unexpected shifts can make people lose their place while reading or click the wrong link.

## Where the name comes from
Web.dev describes a layout shift as an existing visible element changing its start position in the page layout from one frame to the next. CLS is a Core Web Vitals metric for visual stability: the largest burst of layout shift scores for unexpected shifts during a page's lifecycle.
The words are plain: the layout (the arrangement of the page) shifts (moves).

## When prompting AI
Name what moves and what causes it. Ask the AI to reserve space for late content, check fallback fonts and verify the result using the CLS measurement you specify.
