---
term: "small multiples"
slug: small-multiples
aliases: ["trellis chart", "facet grid", "panel chart"]
fields: [ai-data-analysis, frontend-ui]
topics: [charts, visualization, layout]
level: beginner
short_definition: "A grid of compact, identically scaled mini-charts—one per category, region, or cohort—replacing tangled multi-line 'spaghetti charts' with effortless side-by-side comparison."
example_prompt: "Replace the 12-line spaghetti chart with small multiples (a 4x3 facet grid sharing the exact same Y-axis scale and faint overall average line) so each country's revenue trajectory is immediately legible."
vague_phrases:
  - "a line chart with 10 colored lines tangled on top of each other is completely unreadable"
  - "split a crowded multi-series chart into a tidy grid of mini charts sharing one scale"
  - "facet grid or trellis layout for comparing trends across categories"
ai_mistake: "An AI gives each mini-chart its own independent auto-scaled Y axis by default, making a tiny flat series look just as dramatic as a 10x larger region."
related: [line-chart, chart, heatmap]
sources:
  - title: "Wikipedia — Small multiple"
    url: "https://en.wikipedia.org/wiki/Small_multiple"
    supports: "Small multiples (trellis or panel charts) display a series of similar graphs sharing identical axes and scales for direct visual comparison across slices."
updated: 2026-12-16
---

## Explanation
Small multiples break one overcrowded chart—like 12 tangled colored lines on the same axes—into a clean grid of mini-charts, one panel per region, product, or experiment, all sharing the exact same X and Y scales. Your eye scans across the grid in a second and spots which panel grew, which dipped, and which stayed flat without ever hunting through a color legend. Think of a contact sheet of identical-sized portraits: differences jump out immediately because the framing never changes.

## Why it exists
Human vision struggles to track more than 4–5 overlapping colored lines on one graph. Giving each series its own clean frame on a shared scale eliminates clutter and color-legend jumping completely.

## Where the name comes from
Popularized by data-visualization pioneer Edward Tufte to describe repeated *small*, *multiple* views of the same chart design across slices of data.

## When prompting AI
Require a **shared Y-axis scale** across all panels (unless explicitly comparing pure shapes), sort panels meaningfully (for example by total volume or growth rate, not alphabetically), and optionally draw the other series faintly in light gray behind each panel for context.
