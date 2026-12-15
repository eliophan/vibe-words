---
term: "deduplication"
slug: deduplication
aliases: []
fields: [ai-data-analysis]
topics: [data-preparation]
level: beginner
short_definition: "Finding repeated records and keeping one copy according to a rule."
example_prompt: "Run deduplication on order_id, keep the latest updated_at for each ID, and report how many rows were removed."
vague_phrases:
  - "remove the repeats"
  - "keep one row per order"
  - "the items show up duplicated"
ai_mistake: "The model removes valid repeat purchases because two rows have the same customer name."
sources:
  - title: "pandas DataFrame.drop_duplicates reference"
    url: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html"
    supports: "Removing duplicate rows based on selected columns"
status: reviewed
updated: 2026-12-15
---

## Explanation

Deduplication removes repeat records according to a key and a rule. Think of keeping the newest copy of each invoice number in a filing cabinet.

## Why it exists

A merge or repeated export may add another copy of a record. Without a definition of sameness, an automated cleanup can also discard legitimate records.

## Where the name comes from

The name combines "de-," meaning removal here, with "duplicate." The source does not document the history of the term.

## When prompting AI

Name the columns that identify a duplicate and the rule for choosing the surviving copy.
