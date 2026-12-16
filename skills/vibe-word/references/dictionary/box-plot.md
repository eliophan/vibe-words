---
term: "box plot"
slug: box-plot
aliases: ["box-and-whisker plot", "boxplot", "interquartile range chart"]
fields: [ai-data-analysis]
topics: [charts, statistics, visualization]
level: beginner
short_definition: "A compact chart summarizing a distribution's median, middle 50% (interquartile range box), typical spread (whiskers), and individual outliers across groups."
example_prompt: "Compare API latency across all 6 endpoints using a horizontal box plot sorted by median, overlaying faint jittered sample points so hidden bimodal clusters are still visible."
vague_phrases:
  - "compare median, spread, and extreme outliers across 5 or 10 categories side by side"
  - "the box-and-whisker chart showing quartiles and outliers per group"
  - "a plain bar chart of averages hides how widely each group's values vary"
ai_mistake: "An AI compares group distributions with a plain bar chart of means, hiding wide variance, skew, and extreme outliers across categories."
related: [histogram, percentile, median, outlier]
sources:
  - title: "Wikipedia — Box plot"
    url: "https://en.wikipedia.org/wiki/Box_plot"
    supports: "A box plot depicts numerical data groups through their quartiles—median, interquartile box, whiskers, and plotted outliers."
updated: 2026-12-16
---

## Explanation
A box plot (box-and-whisker plot) condenses an entire distribution into five numbers: the middle line is the **median**, the box spans the middle 50% of values (**Q1 to Q3**, the interquartile range), the **whiskers** extend to typical non-outlier limits, and dots beyond the whiskers highlight individual **outliers**. Placing ten boxes side by side makes comparing spread and skew across categories effortless. Think of a weather summary showing each city's typical midday temperature band plus record highs and lows on one clean line.

## Why it exists
Stacking ten overlapping histograms turns into visual mud, while a bar chart of averages hides spread and skew completely. Box plots compare distributions cleanly across many groups at once.

## Where the name comes from
Literally a rectangular *box* spanning the middle quartiles with *whisker* lines extending from each end.

## When prompting AI
Ask to sort categories by median, include sample sizes (`n=...`) per group, and overlay faint jittered dots (or use a violin/strip plot) whenever underlying clusters might be bimodal—since a box alone hides two peaks.
