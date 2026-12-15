---
term: "trend"
slug: trend-data
aliases: []
fields: [ai-data-analysis]
topics: [time-series]
level: beginner
short_definition: "A longer-term direction of change in values observed over time."
example_prompt: "Describe the trend in monthly paid sign-ups over the last 18 months. Separate recurring seasonal changes from sustained movement."
vague_phrases: ["tell me whether this is going up","look for a lasting change"]
ai_mistake: "The model calls one holiday spike a durable increase."
sources:
  - title: "Forecasting: Principles and Practice, Time Series Patterns"
    url: "https://otexts.com/fpp3/tspatterns.html"
    supports: "Trend as a longer-term increase or decrease in a time series"
status: reviewed
updated: 2026-12-15
---

## Explanation

A trend is a sustained direction you can see across observations. Think of looking at a hillside from far enough away to see the slope beyond individual bumps.

## Why it exists

Measurements often jump around from one period to the next. You need enough history and comparable periods to distinguish a lasting change from short-term variation.

## Where the name comes from

"Trend" describes the overall direction in which values move over time. The source does not document the history of the term.

## When prompting AI

Name the period, aggregation, and known seasonal effects. Ask the AI to show the observations behind its interpretation.
