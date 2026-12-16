---
term: "cohort analysis"
slug: cohort-analysis
aliases: ["cohort table", "cohort retention"]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [analytics, retention, metrics]
level: beginner
short_definition: "Grouping users who share a starting event—such as signup week—and tracking how their behavior changes over subsequent weeks or months."
example_prompt: "Run a weekly cohort analysis on `events.csv` grouped by signup week, showing Week 0 through Week 8 retention percentages as a triangle table so we can see if the onboarding redesign improved retention."
vague_phrases:
  - "overall active users look flat so I cannot tell if new signups are sticking around better than last month's"
  - "group users by the week they signed up and compare how long each group stays active"
  - "the triangle heatmap table showing Day 1, Day 7, and Day 30 retention by signup date"
ai_mistake: "An AI plots total active users over time instead of separating signup cohorts, hiding a retention drop behind a burst of paid ad signups."
related: [retention-curve, churn, heatmap, seasonality]
sources:
  - title: "Wikipedia — Cohort (statistics)"
    url: "https://en.wikipedia.org/wiki/Cohort_(statistics)"
    supports: "A cohort is a group of subjects sharing a defining characteristic (typically a shared starting period) tracked longitudinally over time."
updated: 2026-12-16
---

## Explanation
Cohort analysis groups users by a shared starting milestone—most commonly their signup week, acquisition channel, or first purchase month—and tracks each group's retention or spend over the same relative timeline (Week 1, Week 2, Week 3). Separating cohorts reveals whether product changes actually improved behavior for newer users instead of letting growth in new signups mask silent churn. Think of comparing graduating classes of a school year by year instead of averaging freshmen and seniors into one blurry number.

## Why it exists
Aggregate totals mix brand-new users with loyal veterans, so a surge in marketing spend can make total active users look healthy even while every new signup leaves within a week. Cohort tables isolate true product stickiness cleanly.

## Where the name comes from
From Roman military units (*cohors*), adopted by demography and epidemiology for groups moving through time together.

## When prompting AI
Specify the cohort definition (signup week or first-order month), the return event that counts as "active," and whether to exclude incomplete trailing periods so the latest partial week does not look artificially broken.
