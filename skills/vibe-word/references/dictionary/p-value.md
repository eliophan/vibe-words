---
term: "p-value"
slug: p-value
aliases: ["statistical significance", "significance level"]
fields: [ai-data-analysis]
topics: [statistics, experimentation, analytics]
level: intermediate
short_definition: "The probability of observing a result at least as extreme as your sample if there were actually no real difference (the null hypothesis)."
example_prompt: "Run a two-sided two-proportion z-test on the A/B test checkout conversions, report the p-value alongside the 95% confidence interval and absolute lift, and warn if the sample size is underpowered."
vague_phrases:
  - "is this 3% A/B test conversion lift actually real or just random noise"
  - "check whether the difference between group A and group B is statistically significant"
  - "avoid calling an experiment a winner too early on tiny sample sizes"
ai_mistake: "An AI declares an A/B test a winner after seeing a higher percentage on 40 users without running a significance test, or misstates `p = 0.03` as a 97% chance the variant is better."
related: [confidence-interval, a-b-test, selection-bias]
sources:
  - title: "Wikipedia — p-value"
    url: "https://en.wikipedia.org/wiki/P-value"
    supports: "A p-value is the probability of obtaining test results at least as extreme as the observed results under the assumption that the null hypothesis is true."
updated: 2026-12-16
---

## Explanation
A p-value measures how surprising your data would be if nothing actually changed—for example, if a new checkout button had zero real effect on sales. A small p-value (commonly below `0.05`) means the observed difference would rarely happen by pure coin-flip luck alone, though it does **not** tell you how large or commercially meaningful the effect is. Think of flipping a coin 20 times and getting 18 heads: the p-value asks "if this coin were truly fair, how unlikely would a streak this extreme be?"

## Why it exists
Small random samples fluctuate wildly by chance. Testing against a null baseline stops teams from shipping noisy placebo changes—or killing good features—based on random luck.

## Where the name comes from
Short for *probability value*—the tail probability under the null hypothesis.

## When prompting AI
Ask for the p-value **together with** effect size and a 95% confidence interval (since huge samples make tiny useless lifts look "significant"), state whether the test is two-sided, and avoid peeking repeatedly at p-values before reaching the planned sample size.
