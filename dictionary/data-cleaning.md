---
term: "data cleaning"
slug: data-cleaning
aliases: []
fields: [ai-data-analysis]
topics: [data-preparation]
level: beginner
short_definition: "Finding and correcting data problems before using the data."
example_prompt: "Perform data cleaning on a copy of orders.csv. Report invalid dates, duplicate IDs, and missing prices before changing any rows."
vague_phrases: ["tidy up the spreadsheet","make this data usable"]
ai_mistake: "The model silently standardizes dates or removes rows without recording what it changed."
sources:
  - title: "OpenRefine"
    url: "https://openrefine.org/"
    supports: "Using OpenRefine to clean messy data and transform formats"
status: reviewed
updated: 2026-12-15
---

## Explanation

Data cleaning makes a dataset fit for the task by finding errors and making deliberate corrections. Think of checking a guest list for misspelled names and duplicate invitations before printing badges.

## Why it exists

Records often come from different systems or people who enter values in different ways. Those mismatches can distort sums and group comparisons.

## Where the name comes from

"Cleaning" is a practical metaphor for correcting or removing problems in the data. The source does not document the history of the phrase.

## When prompting AI

Name the checks, keep the raw data, and ask for a record of changed and rejected rows.
