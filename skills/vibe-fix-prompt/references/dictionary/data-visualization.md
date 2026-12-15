---
term: data visualization
slug: data-visualization
aliases: [visualization, data viz]
fields: [ai-data-analysis, frontend-ui]
topics: [visualization, reporting]
level: beginner
short_definition: The practice of turning quantitative or qualitative data into graphic forms so people can explore patterns, trends, and outliers.
example_prompt: "In src/pages/dashboard.tsx, build a data visualization for exports/latency.csv comparing median and p95 response times across four regions. Use milliseconds, label each region, and show the sample count for each region."
vague_phrases:
  - show the data visually
  - turn raw numbers into graphics
  - make a visual view of this dataset
ai_mistake: Asked only to "visualize this data", an AI often adds decorative 3D effects, cluttered colors, or dual y-axes that distort comparisons.
related: [chart, line-chart, outlier, trend-data]
english_example: "Good data visualization made the weekend traffic drop obvious in two seconds."
sources:
  - title: "Wikipedia: Data and information visualization"
    url: "https://en.wikipedia.org/wiki/Data_and_information_visualization"
    supports: "definition as designing and creating graphic or visual representations of quantitative and qualitative data to help an audience explore, understand, and spot patterns, trends, and relationships"
status: reviewed
updated: 2026-12-15
---

## Explanation

Data visualization is the craft of representing data visually—using charts, maps, color scales, or interactive views—so a reader can spot patterns and anomalies quickly.
Think of a subway map: it turns a complex table of station names, distances, and transfer rules into a single picture you can navigate at a glance.
It covers both choosing the right visual form and labeling it clearly so the graphic does not mislead.

## Why it exists

Datasets with thousands of rows exceed what a person can hold in working memory from raw numbers alone.
Summary numbers like averages can also hide clusters, gaps, or sudden outliers.
Visual encoding lets people inspect the shape of the data before drawing conclusions.

## Where the name comes from

The phrase pairs "data" with "visualization" (making something visible to the eye).
It is commonly shortened to "data viz"; the cited source does not document when the phrase was first coined.

## When prompting AI

State the question the visual should answer, the audience, and the exact library (such as Chart.js, Recharts, or matplotlib).
Ask for clear titles, units, accessible colors, and no chart junk so the data stays the focus.
