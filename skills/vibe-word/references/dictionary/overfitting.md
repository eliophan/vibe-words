---
term: "overfitting"
slug: overfitting
aliases: ["overfit", "underfitting", "generalization gap"]
fields: [ai-data-analysis]
topics: [machine-learning, statistics, evaluation]
level: beginner
short_definition: "When a model memorizes random noise in its training data so tightly that it excels on training examples yet fails on unseen data."
example_prompt: "Check our churn classifier for overfitting by comparing 5-fold cross-validation AUC against training AUC, adding L2 regularization, and capping tree depth if the train-test gap exceeds 0.05."
vague_phrases:
  - "the model gets 99% accuracy on our historical spreadsheet yet performs horribly on new customers"
  - "the fitted curve zig-zags wildly to hit every single noisy dot instead of capturing the real trend"
  - "memorizing training examples instead of generalizing to unseen data"
ai_mistake: "An AI evaluates model accuracy on the same rows it trained on (or tunes hyperparameters directly on the test set), hiding severe overfitting until production."
related: [precision-and-recall, confusion-matrix, data-imputation]
sources:
  - title: "Wikipedia — Overfitting"
    url: "https://en.wikipedia.org/wiki/Overfitting"
    supports: "Overfitting produces an analysis or model that corresponds too closely to a training dataset's noise and consequently performs poorly on new unseen observations."
updated: 2026-12-16
---

## Explanation
Overfitting happens when a statistical model or machine-learning classifier has too much flexibility for the amount of data it has, so it memorizes random noise and accidental quirks in the training set rather than learning the true underlying pattern. On training data it looks like a genius; on tomorrow's real users it falls apart. (Its opposite, **underfitting**, is a model too simple to capture the real pattern at all.) Think of a student who memorizes the exact wording of last year's exam answers without understanding the math—they ace the practice sheet and fail the real test.

## Why it exists
Measuring performance only on training data rewards memorization over real predictive power. Catching overfitting via holdout validation, cross-validation, and regularization is the core discipline of trustworthy modeling.

## Where the name comes from
Literally *fitting* a curve *over*-closely to the sample data points.

## When prompting AI
Always require a clean train/validation/test split (split by time for time-series data, or by user/group so the same user never appears in both train and test), report both training and validation scores side by side, and prefer simpler regularized baselines before complex models.
