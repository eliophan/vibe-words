---
term: "retention curve"
slug: retention-curve
aliases: ["retention chart", "flattening retention curve"]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [analytics, retention, charts]
level: beginner
short_definition: "A line chart plotting the percentage of a cohort still active over days or weeks since signup, showing whether engagement stabilizes or decays."
example_prompt: "Plot a 90-day retention curve per acquisition channel from `signups.csv` and `sessions.csv` so we can check whether organic users flatten above 25% while paid ad users decay toward zero."
vague_phrases:
  - "see whether users keep coming back long-term or eventually drop off to zero"
  - "chart showing Day 1, Day 7, Day 30, and Day 90 active user percentage"
  - "check if a product has found lasting retention or is a leaky bucket"
ai_mistake: "An AI calculates retention using cumulative 'ever returned' counts instead of strict N-day or rolling retention, making the curve look falsely optimistic."
related: [cohort-analysis, churn, line-chart]
sources:
  - title: "Wikipedia — Customer retention"
    url: "https://en.wikipedia.org/wiki/Customer_retention"
    supports: "Customer retention measures the proportion of customers a product keeps active across specified time intervals."
updated: 2026-12-16
---

## Explanation
A retention curve tracks what percentage of a cohort returns on Day 1, Day 7, Day 30, and beyond. If the line drops early and then flattens horizontally above zero (say at 30%), the product has a loyal core that sticks; if it slopes steadily down toward 0%, every new user eventually leaves no matter how much marketing you spend. Think of pouring water into a bucket: a flattening curve means the leak stops halfway down, while a curve hitting zero means the bottom is missing.

## Why it exists
Growth charts alone hide whether a product is sustainable. A retention curve answers the single most important product question in one glance: do people keep coming back?

## Where the name comes from
Retention is keeping users active over time, and curve refers to the plotted percentage trajectory across days or weeks.

## When prompting AI
Define the exact active event (not just app open if a core action matters), state whether you want exact N-day retention or unbounded/rolling retention, and overlay cohorts or acquisition channels on the same Y axis (0–100%).
