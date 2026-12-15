---
term: "responsive"
slug: responsive
aliases: ["responsive design", "responsive web design"]
fields: ["frontend-ui"]
topics: ["layout", "mobile"]
level: beginner
short_definition: "Able to adjust a page's layout and content to suit the available screen space."
example_prompt: "Make Pricing.tsx responsive. Show one plan per row at 390px and three at 1200px with no horizontal scrolling at either width."
vague_phrases:
  - "make this work on phones and desktops"
  - "let the page fit different screen sizes"
  - "stack them on mobile"
  - "it doesn't work on mobile"
ai_mistake: "An AI shrinks fixed-width cards until their labels wrap badly instead of adjusting the column count."
related: ["breakpoint", "layout", "adaptive-layout"]
sources:
  - title: "Responsive web design — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"
    supports: "Defines responsive web design, notes Ethan Marcotte coined 'responsive design' in 2010, and explains flexible layouts and media queries."
status: reviewed
updated: 2026-12-15
---

## Explanation
A responsive page changes its arrangement to fit the space available. It is like a table that folds down for a small kitchen and opens up when more space is available. A card grid might stack on a phone and spread into columns on a desktop.

## Why it exists
People use the same page on screens of many sizes and can resize a window at any time. A fixed arrangement can make controls too narrow or force readers to scroll sideways.

## Where the name comes from
Responsive describes something that changes in response to a condition, here the available display space. MDN notes that Ethan Marcotte coined the term "responsive design" in 2010 for using fluid grids, fluid images, and media queries.

## When prompting AI
Name the widths to check and describe how each region should behave at those widths. Include long text and narrow screens where content has the least room.
