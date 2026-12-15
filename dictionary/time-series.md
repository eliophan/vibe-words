---
term: time series
slug: time-series
aliases: [time-series data, timeseries]
fields: [ai-data-analysis, backend-database]
topics: [statistics, forecasting]
level: intermediate
short_definition: A sequence of observations indexed by time, often at regular intervals, where the order or timing can carry information.
example_prompt: "Treat daily_visits.csv as a time series. Parse and sort date, report missing dates and duplicate days, and plot totals for complete Monday–Sunday weeks. For a one-week-ahead forecast, use the final eight complete weeks for evaluation and train only on earlier weeks."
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
status: reviewed
updated: 2026-12-16
---

## Explanation
A time series is a list of values where "when" matters.
Daily temperature, hourly web traffic and monthly sales are examples.
It is like a diary. If you tear out the pages and shuffle them, the story is lost.

## Why it exists
Measurements taken over time can share causes. For example, a weekend schedule can affect traffic every Saturday and Sunday.
Order and spacing help reveal patterns such as trends, seasonal cycles or dependence between observations.
A random split can also give a forecast model data from after the date it is meant to predict.

## Where the name comes from
A series is a sequence. Here, the observations are indexed by time.
The history of the name is undocumented in these sources.

## Example
Sales are 100, 110, 120, 130 in four months. A random split could train on month 4 and "predict" month 2. A time-ordered split trains on months 1 to 3 and tests on month 4.

## When prompting AI
Say "time series" and give the date column, the interval (daily, weekly) and how to treat gaps.
Ask for a time-ordered train/test split, and ask what trend or seasonality the AI sees before it forecasts.
