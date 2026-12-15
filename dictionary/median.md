---
term: "median"
slug: median
aliases: []
fields: [ai-data-analysis]
topics: [summary-statistics]
level: beginner
short_definition: "The middle value of ordered observations, or the mean of the two middle values when the count is even."
example_prompt: "Report the median order value by region, using observed values only. Show each region’s row count."
vague_phrases:
  - "show the middle order value"
  - "show a typical sale without big orders dominating"
  - "what's the average"
ai_mistake: "The model reports the mean, which can be pulled upward by a few very large orders."
sources:
  - title: "NIST Engineering Statistics Handbook, Measures of Location"
    url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm"
    supports: "Definition of the median and its robustness to extreme values"
status: reviewed
updated: 2026-12-15
---

## Explanation

Sort the values and look in the middle. Imagine lining up books by thickness and picking the one in the center.

## Why it exists

A few very large or small values can shift the arithmetic mean substantially. The middle position answers a different question about what is typical.

## Where the name comes from

"Median" refers to the middle position in the ordered data. The source does not document the history of the term.

## When prompting AI

Name the column, grouping, and missing-value rule. Ask for the count so small groups are visible.
