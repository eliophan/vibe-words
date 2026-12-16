---
term: "histogram"
slug: histogram
aliases: ["frequency distribution", "distribution chart"]
fields: [ai-data-analysis]
topics: [charts, statistics, visualization]
level: beginner
short_definition: "A chart grouping continuous numbers into adjacent value ranges (bins) as bars to reveal distribution shape—skew, clusters, gaps, and outliers."
example_prompt: "Plot a histogram of checkout latency from `orders.csv` using 30 bins (or Freedman-Diaconis bin width) with vertical reference lines at p50 and p95 so we can see if latency is bimodal."
vague_phrases:
  - "see how numbers are spread out—whether they cluster in one peak, two peaks, or have a long tail"
  - "group continuous values into ranges and count how many fall in each bucket"
  - "the bar chart for checking distribution shape before trusting an average"
ai_mistake: "An AI uses a categorical bar chart with gaps or picks 5 huge bins that hide a bimodal split (two distinct peaks) in the data."
related: [box-plot, percentile, outlier, median]
sources:
  - title: "Wikipedia — Histogram"
    url: "https://en.wikipedia.org/wiki/Histogram"
    supports: "A histogram approximates the distribution of numerical data by grouping values into contiguous bins and plotting each bin's frequency."
updated: 2026-12-16
---

## Explanation
A histogram slices a continuous range of numbers—like response times, ages, or order totals—into adjacent equal-width buckets (**bins**) and draws a touching bar showing how many records land in each bin. In one glance it reveals whether your data forms a clean bell curve, a long right-skewed tail, or two separate clusters (bimodal—like cached vs uncached requests). Think of sorting coins by diameter into side-by-side clear tubes: the stack heights immediately show which coin sizes dominate.

## Why it exists
Summary numbers like mean and standard deviation can be identical for wildly different datasets. Plotting a histogram first exposes skew, bimodal clusters, data-entry caps, and outliers before you model or average anything.

## Where the name comes from
Coined by statistician Karl Pearson in 1891, combining Greek roots meaning "upright mast/column" and "drawing."

## When prompting AI
Specify bin count or an automatic rule (such as Freedman-Diaconis), keep bars touching with no category gaps, consider clipping extreme 99.9th-percentile outliers (or using a log scale) so the main body does not squash into one thin bar, and mark the median clearly.
