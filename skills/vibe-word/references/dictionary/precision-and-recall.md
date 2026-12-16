---
term: "precision and recall"
slug: precision-and-recall
aliases: ["precision", "recall", "F1 score", "false positive vs false negative"]
fields: [ai-data-analysis]
topics: [machine-learning, evaluation, metrics]
level: beginner
short_definition: "Two complementary classification metrics: precision measures how many flagged positives are truly positive, while recall measures how many real positives the system caught."
example_prompt: "Evaluate the fraud detector using precision and recall (plus a precision-recall curve) instead of plain accuracy, tuning the decision threshold for at least 90% recall while reporting the false-positive rate."
vague_phrases:
  - "my spam or fraud model says 99% accuracy yet misses almost all real fraud cases"
  - "trade off catching more real bugs/fraud against triggering fewer false alarms"
  - "meaningful metrics when 99% of rows are negative and only 1% are positive"
ai_mistake: "An AI reports raw `accuracy = 99.1%` on a 1%-fraud imbalanced dataset where a dumb classifier predicting 'not fraud' every time would score 99%."
related: [confusion-matrix, overfitting]
sources:
  - title: "Wikipedia — Precision and recall"
    url: "https://en.wikipedia.org/wiki/Precision_and_recall"
    supports: "Precision is the fraction of retrieved/flagged instances that are relevant (true positives / predicted positives), while recall is the fraction of all relevant instances successfully retrieved."
updated: 2026-12-16
---

## Explanation
Precision and recall separate the two very different mistakes a detector or classifier can make: **Precision** asks "when the alarm rings, how often is it a real fire?" (few false alarms), while **Recall** asks "of all the real fires, how many did the alarm actually catch?" (few missed cases). Raising the threshold boosts precision at the expense of recall, and lowering it does the opposite—**F1 score** balances both. Think of a fishing net: a huge fine-mesh net catches every fish (high recall) along with lots of boots and seaweed (low precision); a spear catches only fish (high precision) but misses most of the school (low recall).

## Why it exists
In imbalanced problems—fraud, medical screening, spam filtering, bug detection—plain accuracy is meaningless because predicting "nothing wrong" 100% of the time already scores 99%. Precision and recall measure the actual business trade-off.

## Where the name comes from
Originated in information retrieval (library search systems): how *precise* the returned results are, and how many relevant documents were *recalled* from the archive.

## When prompting AI
State which error costs more in your domain (missing fraud → prioritize high recall; blocking legitimate customers → prioritize high precision), ask for a precision-recall curve across thresholds, and never accept raw accuracy alone on imbalanced datasets.
