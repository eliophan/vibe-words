---
term: "scatter plot"
slug: scatter-plot
aliases: ["scatterplot", "XY plot", "bubble chart"]
fields: [ai-data-analysis]
topics: [charts, visualization, statistics]
level: beginner
short_definition: "A chart plotting individual records as dots along X and Y numeric axes to reveal correlations, clusters, nonlinear curves, and outliers."
example_prompt: "Create a scatter plot of `page_load_ms` (X) versus `conversion_rate` (Y) with semi-transparent points (`alpha = 0.35`) and a LOWESS trend line so clusters and outliers stand out clearly."
vague_phrases:
  - "plot two numeric columns against each other as dots to see if they correlate"
  - "check whether a relationship is linear, curved, clustered, or driven by one outlier"
  - "too many dots overlap into one solid blob on my XY chart"
ai_mistake: "An AI plots 50,000 opaque solid dots on top of each other (overplotting) without transparency, hexbinning, or sampling, turning the chart into an unreadable ink blot."
related: [heatmap, log-scale, outlier, small-multiples]
sources:
  - title: "Wikipedia — Scatter plot"
    url: "https://en.wikipedia.org/wiki/Scatter_plot"
    supports: "A scatter plot displays pairs of numerical variables as points on Cartesian coordinates to inspect relationships, clusters, and outliers."
updated: 2026-12-16
---

## Explanation
A scatter plot places one dot for every record using two continuous variables on the horizontal (X) and vertical (Y) axes—optionally encoding a third variable with color or dot size (a bubble chart). Looking at the cloud of dots instantly shows positive or negative correlation, curved relationships, distinct customer clusters, and bizarre outliers that a single correlation coefficient hides. Think of plotting height vs shoe size for a whole classroom: the diagonal band and any unusual outlier jump straight off the page.

## Why it exists
Summary numbers like `r = 0.7` can describe a straight line, a U-shaped curve, or a flat cloud with one giant outlier (Anscombe's quartet). Plotting raw X-Y pairs reveals the real shape of the relationship before fitting any model.

## Where the name comes from
Literally the visual *scatter* of individual data points across two axes.

## When prompting AI
Specify which variable is on X (cause/predictor) and Y (outcome), ask for low dot opacity (`alpha`) or 2D hexbinning when plotting thousands of points to avoid overplotting, and include a smooth trend line plus outlier labels.
