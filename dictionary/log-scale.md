---
term: "log scale"
slug: log-scale
aliases: ["logarithmic scale", "semi-log plot", "log-log plot"]
fields: [ai-data-analysis]
topics: [charts, statistics, visualization]
level: intermediate
short_definition: "A chart axis spaced by equal multiples (1, 10, 100, 1,000) instead of equal sums so wide-range or exponential data stays legible."
example_prompt: "Switch the Y axis on the latency and exponential-growth chart to a base-10 log scale with clear tick labels (10ms, 100ms, 1s, 10s) and an explicit axis subtitle warning readers that the scale is logarithmic."
vague_phrases:
  - "one huge outlier squashes all the normal values flat against the bottom of the chart"
  - "compare percentage growth rates honestly across small and huge numbers on one axis"
  - "plot values ranging from 10 to 10,000,000 without losing detail on the small end"
ai_mistake: "An AI plots zero or negative values on a log axis (dropping them silently) or forgets to label the logarithmic tick marks clearly so readers misread exponential curves as linear."
related: [scatter-plot, histogram, line-chart, outlier]
sources:
  - title: "Wikipedia — Logarithmic scale"
    url: "https://en.wikipedia.org/wiki/Logarithmic_scale"
    supports: "A logarithmic scale displays numerical values spaced by orders of magnitude (equal multiplicative ratios), making wide-range and exponential data readable."
updated: 2026-12-16
---

## Explanation
On a normal linear axis, jumping from 10 to 20 takes the same physical height as jumping from 1,010 to 1,020. On a logarithmic (log) scale, equal physical distances represent equal **multiples**—1 → 10 → 100 → 1,000—so a constant 20% monthly growth rate draws as a clean straight line, and values spanning four orders of magnitude remain legible on one chart. Think of the Richter earthquake scale or audio decibels: each step multiplies intensity by ten rather than adding one.

## Why it exists
Data like revenue across startups, server latency, city populations, and viral growth spans several orders of magnitude; on a linear chart, the largest values crush 95% of the dataset into an unreadable flat line along the bottom.

## Where the name comes from
Short for *logarithmic scale*—positioning ticks by `log10(value)` or `log2(value)`.

## When prompting AI
Use log scales only for strictly positive data (never with zeros or negatives unless using `symlog`), label ticks cleanly (`10, 100, 1k, 10k` instead of `10^3`), and state "Logarithmic scale" prominently in the axis title so readers do not misinterpret visual heights.
