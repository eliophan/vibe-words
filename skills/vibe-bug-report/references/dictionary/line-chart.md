---
term: "line chart"
slug: line-chart
aliases: []
fields: [ai-data-analysis]
topics: [reporting]
level: beginner
short_definition: "A chart that connects successive data points with lines to show changes across an ordered axis."
example_prompt: "Create a line chart of weekly orders by region. Use Monday week starts, label the axes, and leave gaps for missing weeks."
vague_phrases: ["draw how sales change","plot orders over time"]
ai_mistake: "The model connects gaps as though missing weeks had been measured or sorts dates alphabetically."
sources:
  - title: "Datawrapper guide to creating a line chart"
    url: "https://www.datawrapper.de/academy/how-to-create-a-line-chart"
    supports: "Creating line charts and choosing meaningful axes and labels"
status: reviewed
updated: 2026-12-15
---

## Explanation

A line chart follows a sequence of connected points. Think of tracing your route from one stop to the next on a map.

## Why it exists

A table can make it hard to see direction or turning points. Joining ordered observations helps the eye follow change, provided the ordering and gaps are meaningful.

## Where the name comes from

The name comes from the lines connecting the plotted points on the chart. The source does not document the history of the phrase.

## When prompting AI

Specify the time unit, measure, series, and whether missing points should break the line.
