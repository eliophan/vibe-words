---
term: "grid"
slug: grid-layout
sense: "layout"
aliases: ["layout grid", "column grid", "grid system"]
fields: ["frontend-ui"]
topics: ["layout", "design-systems"]
level: beginner
short_definition: "A framework of lines, usually arranged in rows and columns, that helps elements line up consistently."
example_prompt: "Use a 12-column grid with a 24px gutter for the dashboard in Layout.tsx, and make cards span 4, 6 or 12 columns depending on screen width."
vague_phrases:
  - "make the cards line up in columns"
  - "make it responsive"
  - "a consistent page structure"
  - "put them side by side"
  - "put these in columns"
  - "put them in one row"
ai_mistake: "Without a grid, an AI sets widths in pixels for each block. Cards end up with slightly different widths and gaps, and the page breaks at unusual screen sizes."
related: ["alignment-layout", "negative-space", "proximity-design"]
confused_with:
  - slug: flexbox
    difference: "CSS Grid is two-dimensional and controls rows and columns together; Flexbox is one-dimensional and lays out items along one row or one column at a time."
sources:
  - title: "Wikipedia: Grid (graphic design)"
    url: "https://en.wikipedia.org/wiki/Grid_(graphic_design)"
    supports: "definition; history after World War II; CSS Grid Layout"
  - title: "MDN Web Docs: CSS grid layout"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout"
    supports: "grid layout divides a page into regions and rows and columns"
updated: 2026-12-16
---

## Explanation
A layout grid provides shared guides for placing content. A block can span several columns, and nearby blocks can share edges and gaps.
It is like the lines on graph paper: you can draw anything, but everything stays in line.
In CSS, "display: grid" builds one directly.

## Why it exists
Without shared lines, each element is placed by eye, and small mistakes pile up until the page looks unplanned.
A grid turns "where should this go" into "which columns does it take", which is faster, repeatable and easier to adapt to smaller screens.

## Where the name comes from
Wikipedia says that after World War II designers such as Max Bill, Emil Ruder and Josef Muller-Brockmann, influenced by Jan Tschichold, developed a flexible system for organising the page. The result was the modern typographic grid, linked with the International Typographic Style.
The word comes from the image of intersecting vertical and horizontal lines. The W3C later published the CSS Grid Layout Module for web layout.

## When prompting AI
State the columns, the gutter and the breakpoints. Ask for CSS grid (not floats), and say what happens to the columns on phones.
