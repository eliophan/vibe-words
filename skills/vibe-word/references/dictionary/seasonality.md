---
term: "seasonality"
slug: seasonality
aliases: ["seasonal pattern", "periodic cycle", "year-over-year comparison"]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [time-series, analytics, forecasting]
level: beginner
short_definition: "Regular, predictable rises and dips in a time series tied to calendar cycles—such as weekday vs weekend traffic, payday spikes, or Q4 holiday shopping."
example_prompt: "Decompose `daily_revenue.csv` into trend, weekly seasonality, and residuals—and compare year-over-year (YoY) rather than week-over-week so weekend dips and holiday spikes do not look like outages."
vague_phrases:
  - "traffic drops every Saturday and Sunday so Monday-vs-Sunday comparisons always look alarming"
  - "separate repeating weekly or holiday calendar cycles from the true underlying growth trend"
  - "compare this week against the same week last year instead of last week"
ai_mistake: "An AI compares a Sunday or post-holiday Monday against the prior Friday and raises a false alarm about a sudden 40% traffic crash."
related: [moving-average, time-series, line-chart]
sources:
  - title: "Wikipedia — Seasonality"
    url: "https://en.wikipedia.org/wiki/Seasonality"
    supports: "Seasonality consists of regular, periodic, and predictable fluctuations in time-series levels recurring across fixed calendar intervals."
updated: 2026-12-16
---

## Explanation
Seasonality is any repeating, calendar-driven rhythm in a metric: B2B SaaS logins dip every weekend, consumer gaming spikes on Friday nights, and e-commerce surges every November. Ignoring seasonality makes normal calendar rhythms look like sudden growth breakthroughs or terrifying crashes. Think of noticing ice-cream sales drop in October: you compare October this year against October last year, not against July.

## Why it exists
Raw day-to-day or month-to-month comparisons mix real business changes with predictable calendar cycles. Accounting for seasonality (via seasonal decomposition, 7-day moving averages, or YoY comparisons) isolates genuine growth or regressions.

## Where the name comes from
Named after the four calendar seasons, broadened in time-series statistics to any repeating period (hourly, weekly, monthly, or annual).

## When prompting AI
Name the expected cycle (day-of-week, month-end, annual holidays), ask for year-over-year (YoY) or same-weekday comparisons, and plot a 7-day or 28-day moving average alongside daily bars to reveal the underlying trend.
