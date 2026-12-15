---
term: "masonry"
slug: masonry-layout
aliases: ["masonry layout", "grid lanes", "Pinterest-style layout"]
fields: ["frontend-ui"]
topics: ["layout", "grids"]
level: intermediate
short_definition: "A layout of columns where items of different heights are packed upward to fill gaps, like bricks in a wall."
example_prompt: "Show the photo gallery in Gallery.tsx as a masonry layout with 3 columns on desktop and 2 on mobile, 12px gap, keeping each photo's aspect ratio and loading order top to bottom."
vague_phrases:
  - "cards with different heights packed together"
  - "Pinterest style grid"
ai_mistake: "An AI may use a normal grid with fixed row heights, so photos are cropped or leave empty holes under short items."
related: ["grid-layout", "gap-css", "aspect-ratio"]
sources:
  - title: "MDN: Grid lanes layout (masonry)"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout"
    supports: "Grid lanes layout is often called masonry layout because it resembles the way bricks are laid in a wall, filling gaps as efficiently as possible, and uses display: grid-lanes with grid-template-columns."
status: reviewed
updated: 2026-12-15
---

## Explanation
Picture a stone wall where each stone has a different height. The builder puts the next stone in the lowest spot, so no big gaps remain. A masonry layout does this with columns: each new item goes into the shortest column.

## Why it exists
In a normal grid, rows are as tall as their tallest item, so shorter items leave empty space beneath them. For images and cards of different heights this wastes room. Masonry packs the items tight and keeps their natural heights.

## Where the name comes from
MDN says grid lanes layout is often referred to as masonry layout because it resembles the way bricks are laid in a wall, filling gaps as efficiently as possible. Masonry is the trade of building with brick or stone.

## When prompting AI
Give the column count at each screen size and the gap. Say how order should read: strict left-to-right order is not the same as shortest-column-first. Mention that browser support for CSS grid lanes may vary, so ask for a fallback.
