---
term: aggregation
slug: aggregation
aliases: [data aggregation]
fields: [ai-data-analysis, backend-database]
topics: [tabular-data, summarizing]
level: beginner
short_definition: Summarizing many values as statistics such as totals, averages or counts, optionally for each group.
example_prompt: "In orders.csv, each row is one order. Use pandas aggregation to sum amount, count rows, and average amount per region and calendar month of order_date. Keep missing regions under Unknown and check that the group revenue sums match the overall revenue."
vague_phrases:
  - add up sales per region
  - give me totals by category
  - summarize the table
ai_mistake: An AI may average the group averages without weighting them by the number of orders, or silently drop orders with missing group labels.
related: [pivot-table, join, dataframe, time-series]
english_example: "I aggregated the raw events by day to get one row per day."
sources:
  - title: "pandas documentation: Group by: split-apply-combine"
    url: "https://pandas.pydata.org/docs/user_guide/groupby.html"
    supports: "group by means splitting data into groups, applying a function to each, and combining; aggregation computes a summary statistic for each group"
  - title: "Wikipedia: Aggregate function"
    url: "https://en.wikipedia.org/wiki/Aggregate_function"
    supports: "an aggregate function processes multiple values together to form a single summary statistic"
status: reviewed
updated: 2026-12-16
---

## Explanation
Think of a shop turning a pile of receipts into a daily total and an order count.
An aggregation can give you one or several statistics for the whole table or for each group.
In SQL, GROUP BY can define the groups, while SUM, COUNT and AVG compute the summaries.

## Why it exists
An order table stores one record per order, but questions such as monthly revenue concern a whole group of records.
A summary combines the records at the level the question asks about.
Once you summarize, details can be lost. An unweighted mean of group averages gives each group equal weight even when the groups contain different numbers of orders.

## Where the name comes from
To aggregate is to gather separate things into a whole. In a table, a summary gathers values from multiple rows.
The history of this use of the name is undocumented in these sources.

## Example
For an order table with a `month` column already derived from `order_date`:

```python
df.groupby(["region", "month"], dropna=False).agg(
    revenue=("amount", "sum"),
    orders=("order_id", "size"),
    average_order_value=("amount", "mean"),
)
```

## When prompting AI
Name the grouping columns and the statistic for each value.
Say what to do with missing group labels and values. For sums, ask the AI to reconcile the group totals against the overall total.
