---
term: "correlation"
slug: correlation
aliases: []
fields: [ai-data-analysis]
topics: [summary-statistics]
level: intermediate
short_definition: "A statistical association between two variables, often summarized by a coefficient."
example_prompt: "Measure the Pearson correlation between weekly ad spend and sign-ups. Plot the pairs and identify plausible confounders before making any causal claim."
vague_phrases: ["check if these numbers move together","see whether ad spend is linked to sign-ups"]
ai_mistake: "The model turns an observed association into a claim that spending caused the increase."
sources:
  - title: "NIST Engineering Statistics Handbook, Scatter Plot"
    url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm"
    supports: "Associations between two variables and the limits of causal inference"
status: reviewed
updated: 2026-12-15
---

## Explanation

Correlation describes how two measurements vary together. Think of umbrellas and wet pavements often appearing together because both respond to rain.

## Why it exists

Two variables can move together because one influences the other, because both have a shared cause, or because of how the data was sampled. The pattern alone leaves those explanations open.

## Where the name comes from

"Correlation" combines "co-" (together) and "relation," describing how two variables relate when considered together. The source does not document the history of the term.

## When prompting AI

Specify which pairs to compare and which measure to use. Ask to see the scatter plot and hear limits on the interpretation.
