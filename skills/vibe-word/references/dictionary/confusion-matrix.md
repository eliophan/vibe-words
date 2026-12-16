---
term: "confusion matrix"
slug: confusion-matrix
aliases: ["error matrix", "true positive false positive table"]
fields: [ai-data-analysis]
topics: [machine-learning, evaluation, charts]
level: beginner
short_definition: "A grid comparing actual labels against predicted labels—true/false positives and negatives—to reveal exactly which classes a model mixes up."
example_prompt: "Print a normalized confusion matrix heatmap for the 5-class support ticket router on the validation set so we can see which ticket categories are most often misclassified into each other."
vague_phrases:
  - "the classifier is 82% accurate overall, but I need to see WHICH categories it keeps mixing up"
  - "table of true positives, false positives, false negatives, and true negatives"
  - "diagnose specific misclassification pairs in a multi-class model"
ai_mistake: "An AI prints only a single overall accuracy number for a multi-class classifier without a confusion matrix, hiding that two critical categories are constantly swapped."
related: [precision-and-recall, overfitting, heatmap]
sources:
  - title: "Wikipedia — Confusion matrix"
    url: "https://en.wikipedia.org/wiki/Confusion_matrix"
    supports: "A confusion matrix tabulates predicted classes against actual classes so correct predictions sit on the diagonal and specific misclassifications appear off-diagonal."
updated: 2026-12-16
---

## Explanation
A confusion matrix lays out actual true labels down the rows and the model's predicted labels across the columns. Correct predictions pile up cleanly along the diagonal, while every off-diagonal cell exposes an exact mistake—showing, for example, that your classifier rarely mistakes "Billing" for "Security," yet confuses "Refund" with "Subscription Cancel" 40% of the time. Think of a grading tally sheet for a quiz that shows not just your score, but exactly which two look-alike answers you kept swapping.

## Why it exists
A single accuracy or F1 score hides *where* a model fails. Reading off-diagonal errors tells you immediately whether you need cleaner training labels, better features, or merged categories.

## Where the name comes from
Literally shows which classes the model *confuses* with one another in a tabular *matrix*.

## When prompting AI
Ask for both raw counts and row-normalized percentages (so rare classes are not drowned out by common ones), label clearly which axis is Actual and which is Predicted, and render it as a clean sequential heatmap.
