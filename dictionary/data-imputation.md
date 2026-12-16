---
term: "data imputation"
slug: data-imputation
aliases: ["imputation", "missing value imputation", "missingness flag"]
fields: [ai-data-analysis]
topics: [data-cleaning, statistics, machine-learning]
level: intermediate
short_definition: "Replacing missing values (`null` / `NaN`) in a dataset with principled estimates—such as median, group average, or forward-fill—while tracking why they were missing."
example_prompt: "Inspect missingness in `customers.csv` before data imputation: drop columns over 80% empty, add a boolean `_was_missing` indicator flag for informative nulls, and impute remaining numeric gaps using training-set medians only."
vague_phrases:
  - "empty cells and NaNs in my CSV are crashing the chart or ML model"
  - "fill in missing values sensibly without blindly replacing every blank with zero"
  - "avoid data leakage when filling missing numbers before training a model"
ai_mistake: "An AI blindly runs `.fillna(0)` across all columns (turning missing ages or temperatures into 0) or computes imputation medians across the full dataset before train/test splitting, causing data leakage."
related: [overfitting, median, outlier]
sources:
  - title: "Wikipedia — Imputation (statistics)"
    url: "https://en.wikipedia.org/wiki/Imputation_(statistics)"
    supports: "Imputation replaces missing data with substituted estimates rather than discarding incomplete records, requiring attention to missingness mechanisms."
updated: 2026-12-16
---

## Explanation
Data imputation fills in missing cells (`null`, `NaN`, blank strings) cleanly instead of throwing away entire rows or blindly inserting `0`. Good imputation first asks **why** a value is missing (a blank `cancel_date` means the user is still subscribed, not broken data!), adds a boolean `is_missing` flag when absence itself carries signal, and fits median/mean/model imputers strictly on training data. Think of restoring torn pages in a ledger: you check whether a blank row means "$0 spent" or "page lost" before writing a number in pencil.

## Why it exists
Real-world CSVs and production tables always have gaps; blindly dropping every row with one null can delete half your dataset, while blindly filling with `0` silently corrupts averages, charts, and models.

## Where the name comes from
From statistics: *imputing* (attributing/substituting) a plausible value where an observation is missing.

## When prompting AI
Ask the AI to report per-column missing percentages first, never blindly use `.fillna(0)` on continuous measurements, preserve a `was_missing` flag when missingness is meaningful, and fit imputers strictly inside the training split.
