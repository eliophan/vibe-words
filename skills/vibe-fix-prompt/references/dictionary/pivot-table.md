---
term: "pivot table"
slug: pivot-table
aliases: []
fields: [ai-data-analysis]
topics: [reporting]
level: beginner
short_definition: "A summary table that groups records by categories and shows an aggregate for each group."
example_prompt: "Make a pivot table with month as rows, region as columns, and sum of net revenue in the cells."
vague_phrases: ["summarize this by month and region","make a breakdown of the rows"]
ai_mistake: "The model chooses a count instead of a sum or places grouping fields on the wrong axis."
sources:
  - title: "pandas pivot_table reference"
    url: "https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html"
    supports: "Grouping and aggregation with pivot tables"
status: reviewed
updated: 2026-12-15
---

## Explanation

A pivot table rearranges many records into a compact grid of summaries. Think of sorting receipts into trays by month and department and totaling each tray.

## Why it exists

A raw table tells you what happened record by record. It takes deliberate grouping and an aggregation rule to see how totals compare.

## Where the name comes from

"Pivot" here refers to reshaping the view of the data around chosen categories, and "table" is the resulting summary grid. The source does not document the history of the phrase.

## When prompting AI

Name the rows, columns, value, and calculation. Say how to handle missing combinations and totals.
