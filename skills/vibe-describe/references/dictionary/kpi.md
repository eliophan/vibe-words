---
term: KPI
slug: kpi
aliases: [key performance indicator]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [reporting, metrics, planning]
level: beginner
short_definition: A measurable number used to judge whether an organization, project, or process is reaching a defined goal.
example_prompt: "Build a weekly KPI summary from exports/orders.csv showing paid order count, average paid order value, and refund rate by order week. Compare each against its target in docs/q4-targets.md and define the denominator for refund rate."
vague_phrases:
  - the main numbers that show if we are doing well
  - the scores we track for this project
  - metrics that tell us if the goal is met
ai_mistake: Without asking for specific KPIs, an AI outputs twenty minor counts like raw page views and button clicks that hide whether the business goal moved.
related: [baseline, conversion-rate, metrics-ops]
english_example: "Our main KPI for onboarding is the share of new users who create their first project within 24 hours."
sources:
  - title: "Wikipedia: Performance indicator"
    url: "https://en.wikipedia.org/wiki/Performance_indicator"
    supports: "definition of a performance indicator or key performance indicator (KPI) as a performance measurement used to evaluate success in achieving defined objectives"
status: reviewed
updated: 2026-12-15
---

## Explanation

A KPI (key performance indicator) is a chosen number that shows how well a team, product, or process is moving toward a clear goal.
Think of the speedometer and fuel gauge on a car dashboard: out of hundreds of engine readings, those few dials tell you whether your trip is on track.
Not every number you can count is a KPI; only the few tied directly to an objective earn that role.

## Why it exists

Software and analytics tools can log thousands of events every day.
When every count gets equal attention, teams argue over noise and miss whether their core goal is actually improving.
Picking a small set of KPIs ties daily decisions to a shared definition of success.

## Where the name comes from

KPI is an initialism for "key performance indicator": a measurement ("indicator") of how well work is doing ("performance") that matters most ("key").
The cited source does not document who coined the phrase or when it first appeared.

## When prompting AI

Name the business or product goal and cap the list (for example, "3 to 5 KPIs") so the AI does not dump every possible metric.
Ask for the exact formula, time window, and target value for each KPI.
