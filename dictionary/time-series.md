---
term: time series
slug: time-series
aliases: [time-series data, timeseries]
fields: [ai-data-analysis, backend-database]
topics: [statistics, forecasting]
level: intermediate
short_definition: A sequence of measurements recorded in time order, usually at regular intervals, where the order itself carries information.
example_prompt: "Treat daily_visits.csv as a time series. Parse date as a datetime index, check for missing days, resample to weekly totals, and plot the trend. Do not shuffle the rows or split train and test randomly; hold out the last 8 weeks."
vague_phrases:
  - predict next month from past months
  - data that changes over time
  - show the trend by date
ai_mistake: An AI often shuffles rows or uses a random train/test split, so the model trains on the future and looks far better than it will in real use.
related: [aggregation, missing-value, outlier, dataframe]
english_example: "Because it was a time series, we tested on the last month instead of random rows."
sources:
  - title: "Wikipedia: Time series"
    url: "https://en.wikipedia.org/wiki/Time_series"
    supports: "a sequence of data points indexed, listed or graphed in chronological order, usually at equally spaced points"
  - title: "NIST/SEMATECH e-Handbook: Introduction to Time Series Analysis"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc4.htm"
    supports: "time series methods take into account possible internal structure in the data, such as dependence between neighboring points"
status: draft
updated: 2026-12-15
---

## Explanation
A time series is a list of values where "when" matters.
Daily temperature, hourly web traffic and monthly sales are examples.
It is like a diary. If you tear out the pages and shuffle them, the story is lost.

## Why it exists
Most basic statistics treat each row as independent and order-free. Time data breaks that: today's value depends on yesterday's, and there may be trends, weekly cycles or seasons.
NIST notes that time series methods account for this internal structure.
If you ignore the order, you can leak the future into the past, or find "patterns" that only come from shuffling.

## Where the name comes from
The name is the plain meaning of its parts: a series of values indexed by time.
The sources I opened do not document who first used the phrase, so its history is not documented here.

## Example
Sales are 100, 110, 120, 130 in four months. A random split could train on month 4 and "predict" month 2. A time-ordered split trains on months 1 to 3 and tests on month 4.

## When prompting AI
Say "time series" and give the date column, the interval (daily, weekly) and how to treat gaps.
Ask for a time-ordered train/test split, and ask what trend or seasonality the AI sees before it forecasts.
