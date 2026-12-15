---
term: baseline
slug: baseline
aliases: [baseline metric]
fields: [ai-data-analysis, testing-debugging, deploy-ops]
topics: [metrics, benchmarking, reporting]
level: beginner
short_definition: An initial measurement or reference point used to compare later changes and judge their impact.
example_prompt: "Before optimizing src/search.ts, record a baseline of p50 and p95 latency over 500 queries against fixtures/catalog.json so we can measure the speedup."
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
    supports: "definition as an initial measurement or observation used as a reference point to compare future changes, and a datum used as the basis for calculation or comparison"
status: draft
updated: 2026-12-15
---

## Explanation

A baseline is the starting measurement you take before making a change, so you have a clear point of comparison afterward.
Think of stepping on a bathroom scale on day one of a training plan: without that first number, you cannot tell whether you gained or lost weight a month later.
In software and data work, baselines are used for response times, error rates, sales, and conversion rates.

## Why it exists

A single number in isolation rarely tells you whether things are getting better or worse.
If a metric reads 4.2% after a launch, you cannot judge it unless you know what it was under the same conditions before the launch.
Recording a baseline separates real progress from guesswork and memory bias.

## Where the name comes from

The word combines "base" and "line", originally a reference line used for measurement or construction.
By extension, it came to mean any starting datum used to compare future measurements; the cited source does not document when software or analytics adopted it.

## When prompting AI

Ask the AI to capture a baseline before editing code or running an experiment, and specify the exact metric, dataset, and time window.
Tell it to keep the measurement conditions identical between the baseline and the follow-up run.
