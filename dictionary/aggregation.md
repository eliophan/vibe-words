---
term: aggregation
slug: aggregation
aliases: [group by, groupby, aggregate function, roll-up]
fields: [ai-data-analysis, backend-database]
topics: [tabular-data, summarizing]
level: beginner
short_definition: Combining many rows into one summary value, such as a sum, average or count, often separately for each group.
example_prompt: "Group orders.csv by region and month with a pandas groupby, and aggregate total revenue (sum), order count, and average order value. Output one row per region and month and check that the revenue column adds up to the grand total."
vague_phrases:
  - add up sales per region
  - give me totals by category
  - summarize the table
ai_mistake: An AI often loops over rows to total each group by hand, or averages averages, which gives the wrong result when groups have different sizes.
related: [pivot-table, join, dataframe, time-series]
english_example: "I aggregated the raw events by day to get one row per day."
sources:
  - title: "pandas documentation: Group by: split-apply-combine"
    url: "https://pandas.pydata.org/docs/user_guide/groupby.html"
    supports: "group by means splitting data into groups, applying a function to each, and combining; aggregation computes a summary statistic for each group"
  - title: "Wikipedia: Aggregate function"
    url: "https://en.wikipedia.org/wiki/Aggregate_function"
    supports: "an aggregate function processes multiple values together to form a single summary statistic"
status: draft
updated: 2026-12-15
---

## Explanation
Aggregation turns many rows into few.
Think of a shop's receipts. You do not read each one. You add them up per day.
In SQL this is GROUP BY with SUM, COUNT or AVG. In pandas it is `groupby(...).agg(...)`.

## Why it exists
Raw data is too detailed to read: millions of events, one per row.
Decisions need totals, rates and counts per group.
The risk is hidden in the detail you throw away. An average of group averages is not the overall average when groups differ in size, and a bad grouping key quietly splits one group in two.

## Where the name comes from
"Aggregate" means to gather separate things into a whole.
The pandas guide describes the process as splitting data into groups, applying a function and combining the results.
The sources I opened do not document who first used "aggregation" for data summaries, so that history is not documented here.

## Example
```python
df.groupby(["region", "month"]).agg(revenue=("amount", "sum"), orders=("order_id", "count"))
```

## When prompting AI
Name the grouping columns, the summary for each (sum, mean, median, count) and the expected number of output rows.
Ask for a check that the group totals add up to the overall total.
