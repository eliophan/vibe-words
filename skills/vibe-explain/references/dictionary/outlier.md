---
term: "outlier"
slug: outlier
aliases: []
fields: [ai-data-analysis]
topics: [data-quality]
level: beginner
short_definition: "A value unusually far from the other values under a chosen rule."
example_prompt: "Flag each outlier in order_value using the 1.5× IQR rule within each region. Keep the rows and report their IDs."
vague_phrases: ["show the weird numbers","find the unusually large orders"]
ai_mistake: "The model silently drops large orders that may be genuine."
sources:
  - title: "NIST Engineering Statistics Handbook, What are outliers in the data?"
    url: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm"
    supports: "Outliers as observations unusually far from other values"
status: reviewed
updated: 2026-12-15
---

## Explanation

An outlier sits far from most other points for the comparison you are making. Think of one parcel far heavier than the rest in a batch of similar shipments.

## Why it exists

Extreme values can reveal a measurement error or a real event worth investigating. The difference matters because deleting a valid surprise changes the story.

## Where the name comes from

The word describes a value lying outside the usual group. The source does not document the history of the term.

## When prompting AI

Specify a rule and a comparison group. Request flagged rows and a reason before deciding how to handle them.
