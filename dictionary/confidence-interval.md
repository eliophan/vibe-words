---
term: "confidence interval"
slug: confidence-interval
aliases: ["CI (statistics)", "error bar", "margin of error"]
fields: [ai-data-analysis]
topics: [statistics, experimentation, charts]
level: intermediate
short_definition: "A plausible range of values around a sample estimate—such as +1.2% to +4.8% lift—showing how uncertain a measurement is."
example_prompt: "Plot the conversion rate per variant with 95% confidence interval error bars (Wilson score interval) so stakeholders can see the range of plausible lift instead of a single noisy point estimate."
vague_phrases:
  - "show how uncertain this average or conversion rate is instead of one bare number"
  - "add error bars to a bar chart or A/B test result"
  - "give the realistic lower and upper bound for an experiment lift"
ai_mistake: "An AI reports a single point estimate like '+4.2% lift' with no confidence interval, hiding that the true effect could easily range from -3% to +11%."
related: [p-value, a-b-test, box-plot]
sources:
  - title: "Wikipedia — Confidence interval"
    url: "https://en.wikipedia.org/wiki/Confidence_interval"
    supports: "A confidence interval provides a range of plausible values for an unknown population parameter computed from sample data at a chosen confidence level (commonly 95%)."
updated: 2026-12-16
---

## Explanation
A confidence interval puts honest upper and lower bounds around a sample estimate—for example reporting "+3.0% conversion lift (95% CI: +0.8% to +5.2%)" instead of a bare "+3.0%." A wide interval warns you that the sample is still too small to be sure; a narrow interval shows high precision. Think of estimating a fish's weight by hand: saying "between 2.5 and 3.5 kg" is far more truthful than claiming "exactly 3.04 kg."

## Why it exists
Bare averages and percentages create false precision, encouraging bad business decisions on tiny samples. Showing the interval communicates both magnitude and uncertainty at once.

## Where the name comes from
From statistics: an *interval* constructed by a procedure that captures the true population value at the stated *confidence* level (such as 95% of repeated samples).

## When prompting AI
Ask the AI to report 95% confidence intervals alongside every A/B lift, survey proportion, or sample mean, and render them visually as shaded bands or error bars on charts.
