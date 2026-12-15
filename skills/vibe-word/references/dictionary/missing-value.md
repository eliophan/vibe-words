---
term: "missing value"
slug: missing-value
aliases: ["missing data"]
fields: [ai-data-analysis]
topics: [data-preparation]
level: beginner
short_definition: "A value that is absent for a record or measurement."
example_prompt: "For each missing value in delivery_days, keep it null and count it by region. Report observed delivery times separately."
vague_phrases: ["some cells are blank","handle empty numbers"]
ai_mistake: "The model treats empty delivery times as zero-day deliveries and understates the average."
sources:
  - title: "pandas guide to working with missing data"
    url: "https://pandas.pydata.org/docs/user_guide/missing_data.html"
    supports: "Missing-value representations and handling in pandas"
status: reviewed
updated: 2026-12-15
---

## Explanation

A missing value means that a value is unavailable. A blank space for a parcel’s delivery date is like an unanswered question on a survey.

## Why it exists

A missing measurement can be stored as a blank cell or another marker. Treating it as an observed value changes calculations and conceals gaps.

## Where the name comes from

"Missing" indicates that a recorded value is absent. The source does not document the history of the phrase.

## When prompting AI

Name your missing markers and specify whether to retain, exclude, or fill them for each calculation.
