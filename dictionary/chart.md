---
term: chart
slug: chart
aliases: [data chart]
fields: [ai-data-analysis, frontend-ui]
topics: [reporting, visualization]
broader: data-visualization
level: beginner
short_definition: A graphical diagram that uses symbols such as bars, lines, or slices to represent numeric or tabular data.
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
status: draft
updated: 2026-12-15
---

## Explanation

A chart is a graphic that turns rows of numbers into visual shapes—such as bars, lines, dots, or slices—so people can read patterns quickly.
Think of a thermometer next to a written temperature: seeing the height of the bar tells you how hot it is faster than reading digits in a table.
Different chart types fit different questions, like bar charts for comparing categories and line charts for tracking change over time.

## Why it exists

Human eyes are slow at scanning long columns of digits to spot rankings, gaps, or sudden jumps.
Encoding numbers as lengths, positions, or angles lets the brain compare values almost instantly.
Without charts, important differences stay buried inside dense tables.

## Where the name comes from

The word "chart" is also used for a map or sheet of information, and in data work it refers to a graphical diagram of values.
The cited source does not document when the word first shifted from maps to statistical graphics.

## When prompting AI

Name the exact chart type (bar, line, scatter, or stacked bar), the x- and y-axis fields, and the units.
Include edge-case rules such as how to label zero values, sort bars, and handle long category names.
