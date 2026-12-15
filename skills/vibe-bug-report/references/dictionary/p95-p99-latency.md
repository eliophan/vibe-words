---
term: "p95 / p99 latency"
slug: p95-p99-latency
aliases: ["p95 latency", "p99 latency", "tail latency percentiles"]
fields: ["deploy-ops", "backend-database", "testing-debugging", "frontend-ui"]
topics: ["performance", "percentiles", "measurement"]
level: intermediate
short_definition: "The response times at or below which roughly 95 percent and 99 percent of measured requests finish."
example_prompt: "Report p95 and p99 latency for GET /search over the full 15-minute run, with the request count and the same histogram buckets for both builds."
vague_phrases:
  - "show how slow the slow requests are"
  - "show the wait time for all but the slowest one percent"
ai_mistake: "An AI may average the p99 values from each replica, which can hide a slow replica and does not give a fleet-wide p99."
related: ["latency", "load-testing", "benchmark-performance"]
sources:
  - title: "Google SRE Book, Monitoring Distributed Systems"
    url: "https://sre.google/sre-book/monitoring-distributed-systems/"
    supports: "Explains why percentiles expose slow responses and describes the 99th percentile in monitoring."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine lining up your receipts from shortest to longest wait. The 95th percentile is the point near the end with about 95 percent of waits at or below it. The 99th percentile looks even closer to the slow end.

## Why it exists
A small group of slow requests may barely change the average. Those delays can still be common in a user action that makes many calls. Percentiles show how far into the slow part of the distribution a delay occurs.

## Where the name comes from
The p stands for percentile. The numbers refer to the 95th and 99th percentiles, and latency is the value being measured. The Google SRE book uses the 99th percentile to describe slow responses. The naming history of the shorthand is not documented there.

## When prompting AI
Name the endpoint, measurement window, and request population. Ask for the sample count and percentiles computed from combined observations or mergeable histograms.
