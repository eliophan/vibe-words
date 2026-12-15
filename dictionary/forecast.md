---
term: forecast
slug: forecast
aliases: [forecasting, data forecast]
fields: [ai-data-analysis]
topics: [time-series, reporting, planning]
level: intermediate
short_definition: An estimate of future values based on past and present data, often paired with a range of uncertainty.
example_prompt: "Write a Python script in scripts/forecast_signups.py that reads 24 months of data from data/monthly_signups.csv and produces a 6-month forecast with 80% prediction intervals. Report the error on a 6-month holdout before refitting to all 24 months."
vague_phrases:
  - guess next quarter's numbers from past data
  - project future sales forward
  - predict how this chart continues
ai_mistake: Asked to predict future numbers without specifying a method or uncertainty range, an AI may draw a straight line from the last two points and ignore seasonality or uncertainty in future observations.
related: [time-series, trend-data, baseline]
english_example: "Our Q3 server cost forecast accounts for the usual back-to-school traffic spike in September."
sources:
  - title: "Wikipedia: Forecasting"
    url: "https://en.wikipedia.org/wiki/Forecasting"
    supports: "definition as making predictions based on past and present data that can later be compared with actual outcomes"
  - title: "Forecasting: Principles and Practice, Getting started"
    url: "https://otexts.com/fpp3/intro.html"
    supports: "how statistical forecasts inform scheduling, staffing, and long-term planning"
status: reviewed
updated: 2026-12-15
---

## Explanation

A forecast is a data-based estimate of what a number will look like in the future, built from historical patterns and current conditions.
Think of a weather report estimating tomorrow's high temperature from past seasons and current wind data: it is an informed estimate with a margin of error, not a guarantee.
Teams compare forecasts against actual outcomes later to see how accurate their assumptions were.

## Why it exists

Budgets, server capacity, and hiring plans have to be decided before future demand actually arrives.
Making those choices from gut feel alone leads to under-building during busy months or over-spending during slow ones.
Forecasting turns past observations into structured estimates you can plan around and measure later.

## Where the name comes from

The word combines "fore" (ahead or in advance) and "cast" (to throw or reckon ahead).
The cited sources do not document the exact historical origin of the word.

## When prompting AI

Give the AI the historical frequency (daily, weekly, monthly), the horizon (how far ahead to project), and any known seasonal cycles.
Ask it to state its model assumptions and include a prediction interval rather than a single exact number.
