---
term: "moving average"
slug: moving-average
aliases: ["rolling average", "SMA", "EMA", "7-day rolling mean"]
fields: [ai-data-analysis]
topics: [time-series, charts, statistics]
level: beginner
short_definition: "Averaging a sliding window of consecutive data points—such as the last 7 or 28 days—to smooth noisy daily spikes and reveal the underlying trend."
example_prompt: "Overlay a 7-day trailing moving average line on top of the light gray daily signups bars in `signups.csv` so weekly zig-zags smooth out and the real growth slope is immediately readable."
vague_phrases:
  - "the daily line chart zig-zags wildly every weekend so I cannot see if we are actually growing"
  - "smooth out noisy daily metrics using a rolling 7-day window"
  - "average the last N days at every point along a time-series chart"
ai_mistake: "An AI plots raw noisy daily lines across 6 months (creating an unreadable sawtooth) or uses a centered window on live dashboards that looks into future dates."
related: [seasonality, time-series, line-chart]
sources:
  - title: "Wikipedia — Moving average"
    url: "https://en.wikipedia.org/wiki/Moving_average"
    supports: "A moving average creates a series of averages over sliding subsets of a dataset to smooth short-term fluctuations and highlight longer-term trends."
updated: 2026-12-16
---

## Explanation
A moving average (or rolling average) slides a fixed window—most commonly 7 days to cancel weekday/weekend swings, or 28/30 days for slower trends—across a time series and plots the average of each window. Keeping the raw daily points faint behind a bold rolling-average line lets readers see both daily volatility and the clean underlying trajectory at once. Think of looking at a choppy ocean from a helicopter: smoothing out the individual waves reveals which way the tide is actually flowing.

## Why it exists
Daily metrics are full of weekend dips, holidays, and one-off spikes that obscure real direction. A 7-day rolling average removes weekly cycles cleanly without discarding daily granularity.

## Where the name comes from
Literally an *average* whose window *moves* forward one step at a time across the series.

## When prompting AI
Specify the window length (7-day for weekly cycles, 28-day for monthly), choose trailing windows for live monitoring (never leaking future points), and ask to show raw data subtly underneath so sharp recent drops are not hidden by lag.
