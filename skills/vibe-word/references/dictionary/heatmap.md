---
term: "heatmap"
slug: heatmap
aliases: ["heat map", "correlation matrix heatmap", "calendar heatmap"]
fields: [ai-data-analysis, frontend-ui]
topics: [charts, visualization, analytics]
level: beginner
short_definition: "A 2D grid encoding numeric intensity as color across rows and columns—ideal for cohort tables, hourly traffic patterns, and correlation matrices."
example_prompt: "Build a weekday-by-hour traffic heatmap using a perceptually uniform single-hue color scale (white to deep amber) with direct cell labels and a color legend so peak hours stand out cleanly."
vague_phrases:
  - "color-code a 2D table of values by intensity so hot spots jump out at a glance"
  - "show peak traffic across days of the week and hours of the day in one compact grid"
  - "avoid ugly rainbow color palettes on a matrix chart"
ai_mistake: "An AI uses a rainbow (`jet`) colormap that creates fake visual boundaries and fails for colorblind viewers, instead of a perceptually uniform sequential or diverging palette."
related: [cohort-analysis, confusion-matrix, scatter-plot, oklch]
sources:
  - title: "Wikipedia — Heat map"
    url: "https://en.wikipedia.org/wiki/Heat_map"
    supports: "A heat map represents the magnitude of values across a 2D matrix using color variation so patterns and clusters are visually immediate."
updated: 2026-12-16
---

## Explanation
A heatmap turns a 2D matrix of numbers—such as day-of-week vs hour-of-day traffic, signup week vs retention week cohorts, or variable-by-variable correlations—into colored cells where lighter or darker shades encode magnitude. Patterns like "Tuesday 10 a.m. peak" or "Cohort 4 dropped early" pop out in milliseconds without reading a hundred separate digits. Think of a thermal camera scanning a house: hot spots and cold drafts leap off the screen instantly.

## Why it exists
Scanning raw numeric grids forces readers to compare numbers mentally cell by cell. Mapping magnitude to a clean sequential or diverging color scale turns dense 2D tables into immediate visual patterns.

## Where the name comes from
Originated in financial and scientific displays showing "hot" (high-value) and "cold" (low-value) regions in a matrix.

## When prompting AI
Specify a perceptually uniform sequential palette (for 0-to-max counts) or a diverging palette centered at zero (for positive/negative correlations or deltas), never a rainbow scale, and include exact cell numbers when the grid is small enough (under ~12×12).
