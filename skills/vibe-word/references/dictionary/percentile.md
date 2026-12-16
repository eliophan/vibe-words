---
term: "percentile"
slug: percentile
aliases: ["p50", "p95", "p99", "quantile"]
fields: [ai-data-analysis, backend-database, deploy-ops]
topics: [statistics, performance, metrics]
level: beginner
short_definition: "The threshold value below which a given percentage of observations fall—such as p95 latency meaning 95% of requests finish faster than that time."
example_prompt: "Report API response times at p50, p95, and p99 percentiles from `requests.csv` instead of a plain average so slow tail-latency outliers are visible."
vague_phrases:
  - "average API response time looks fast at 120ms yet 5% of users are waiting over 4 seconds"
  - "measure how fast the slowest 5% or 1% of requests are instead of just the mean"
  - "explain what p50, p95, and p99 mean on a performance dashboard"
ai_mistake: "An AI averages percentiles across multiple servers (mathematically invalid) or reports only the arithmetic mean for skewed latency and income data."
related: [p95-p99-latency, median, outlier, box-plot, histogram]
sources:
  - title: "Wikipedia — Percentile"
    url: "https://en.wikipedia.org/wiki/Percentile"
    supports: "The k-th percentile is the value below which k percent of observations in a distribution fall (with the 50th percentile equal to the median)."
updated: 2026-12-16
---

## Explanation
A percentile tells you where a value sits in a sorted distribution: **p50** (the median) means half of all requests are faster and half are slower; **p95** means 95% are faster while the slowest 5% exceed that threshold; **p99** exposes the worst 1% tail. In skewed data like server latency, order value, or income, percentiles tell the truth that averages hide. Think of lining up 100 runners by finish time: the 95th person in line is the p95 finish time.

## Why it exists
A single arithmetic average hides painful tail experiences—99 fast 50ms responses and one 10-second timeout average to 150ms, hiding that 1% of users suffered a freeze. Percentiles expose both typical (`p50`) and worst-case (`p95`, `p99`) user experience.

## Where the name comes from
From *per cent* (out of 100): dividing a sorted distribution into 100 equal percentage steps.

## When prompting AI
Ask for `p50`, `p95`, and `p99` on latency, load times, and skewed financial metrics—and warn the AI never to average pre-computed percentiles across hosts or time buckets (compute them from raw samples or mergeable histograms instead).
