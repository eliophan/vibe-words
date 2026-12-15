---
term: chart
slug: chart
aliases: [data chart]
fields: [ai-data-analysis, frontend-ui]
topics: [reporting, visualization]
broader: data-visualization
level: beginner
short_definition: A graphic that represents data with marks such as bars, lines, dots, or slices.
example_prompt: "Render a bar chart in src/components/RevenueChart.tsx from monthlyTotals showing revenue per month for 2026, with labeled axes and currency formatting on the y-axis."
vague_phrases:
  - draw a picture of these numbers
  - turn this table into a visual graphic
  - show the data with bars or slices
ai_mistake: Asked only for "a chart", an AI may pick a pie chart for 15 categories or omit axis labels and units, making the graphic unreadable.
related: [line-chart, spreadsheet]
english_example: "Put a simple bar chart next to the table so readers can compare the five regions in one glance."
sources:
  - title: "Wikipedia: Chart"
    url: "https://en.wikipedia.org/wiki/Chart"
    supports: "definition as a graphical representation for data and information visualization where data is represented by symbols such as bars, lines, or slices"
status: reviewed
updated: 2026-12-15
---

## Explanation

A chart uses visual marks to show data. Think of a thermometer with a marked scale, where the height of the liquid shows the temperature. Bar charts can compare categories, and line charts can show changes over time.

## Why it exists

Human eyes are slow at scanning long columns of digits to spot rankings, gaps, or sudden jumps.
Encoding numbers as lengths, positions, or angles lets the brain compare values almost instantly.
Without charts, important differences stay buried inside dense tables.

## Where the name comes from

A map used for navigation can also be called a chart. In data work, the word means a graphic that shows data. The source does not document when the data sense began.

## When prompting AI

Name the exact chart type (bar, line, scatter, or stacked bar), the x- and y-axis fields, and the units.
Include edge-case rules such as how to label zero values, sort bars, and handle long category names.
