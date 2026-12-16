---
term: "selection bias"
slug: selection-bias
aliases: ["sampling bias", "self-selection bias"]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [statistics, biases, analytics]
level: beginner
short_definition: "Skewing analysis results because the analyzed sample was not drawn representatively from the target population—such as users who opted into a beta."
example_prompt: "Audit the feature-adoption analysis for selection bias by checking whether power users self-selected into the beta opt-in rather than being randomly assigned."
vague_phrases:
  - "the beta users loved the feature, yet regular users barely touched it after launch"
  - "our sample only includes volunteers or power users so the numbers do not represent everyone"
  - "comparing users who chose to use a feature against users who did not"
ai_mistake: "An AI compares retention of users who voluntarily clicked a feature against everyone else and claims the feature *caused* 3x higher retention, ignoring self-selection bias."
related: [survivorship-bias, simpsons-paradox, a-b-test]
sources:
  - title: "Wikipedia — Selection bias"
    url: "https://en.wikipedia.org/wiki/Selection_bias"
    supports: "Selection bias occurs when individuals or records are selected non-randomly so the analyzed sample fails to represent the broader population."
updated: 2026-12-16
---

## Explanation
Selection bias creeps in whenever the group of users or rows in your dataset differs systematically from the whole population you care about—for instance, early beta volunteers, users who respond to optional surveys, or people who voluntarily try a power-user feature. Comparing self-selected feature users to everyone else confuses "engaged users try new buttons" with "this button causes engagement." Think of polling people standing outside a gym to estimate how often the average city resident exercises.

## Why it exists
Observational product logs are rarely random samples; the most motivated users click more features, leave more reviews, and answer more surveys. Recognizing selection bias prevents mistaking correlation for causation.

## Where the name comes from
Refers to distortion introduced by how records were *selected* into the sample.

## When prompting AI
Ask the AI to check how records entered the sample (random assignment vs opt-in/filter), flag observational comparisons as correlation rather than causation, and suggest randomized A/B testing or propensity matching when causal proof is needed.
