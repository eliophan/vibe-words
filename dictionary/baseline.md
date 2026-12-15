---
term: baseline
slug: baseline
aliases: [baseline metric]
fields: [ai-data-analysis, testing-debugging, deploy-ops]
topics: [metrics, benchmarking, reporting]
level: beginner
short_definition: An initial measurement or reference point used to compare later changes and judge their impact.
example_prompt: "Before editing src/search.ts, record a baseline p50 and p95 latency for the 500 queries in fixtures/queries.json against fixtures/catalog.json. After the edit, rerun the same queries with the same warm-up and settings."
vague_phrases:
  - measure how it works right now before we change it
  - starting number to compare against
  - normal level before the update
ai_mistake: Without a baseline, an AI claims an optimization "improved performance" or a redesign "boosted signups" with no before-number to prove anything changed.
related: [kpi, a-b-test, trend-data]
english_example: "Our page load baseline was 2.4 seconds, so dropping to 1.1 seconds was a real win."
sources:
  - title: "Wiktionary: baseline"
    url: "https://en.wiktionary.org/wiki/baseline"
    supports: "literal reference line and a datum used as a basis for comparison"
status: reviewed
updated: 2026-12-15
---

## Explanation

A baseline is a reference point for comparing results. Think of weighing yourself on the first day of a training plan so you have something to compare with a later reading. In software, a baseline could be the current response time or a simple model you compare with a new one.

## Why it exists

A single number in isolation rarely tells you whether things are getting better or worse.
If a metric reads 4.2% after a launch, you cannot judge it unless you know what it was under the same conditions before the launch.
Recording a baseline separates real progress from guesswork and memory bias.

## Where the name comes from

“Base” is the starting point and “line” is a reference mark. The source lists both the literal reference line and the measurement sense. It does not give a date for the measurement sense.

## When prompting AI

Ask the AI to capture a baseline before editing code or running an experiment, and specify the exact metric, dataset, and time window.
Tell it to keep the measurement conditions identical between the baseline and the follow-up run.
