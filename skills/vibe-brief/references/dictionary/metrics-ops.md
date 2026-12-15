---
term: "metrics"
slug: metrics-ops
sense: "software operations"
aliases: ["operational metrics"]
fields: [deploy-ops, backend-database, testing-debugging, ai-agents]
topics: [telemetry, reliability]
level: beginner
short_definition: "Numeric measurements collected from a running system to track behavior over time."
example_prompt: "Add metrics to POST /checkout that count requests by result and record duration in milliseconds by route."
vague_phrases:
  - "track how many requests fail"
  - "give me numbers for speed over time"
ai_mistake: "The AI emits one line of text per error and gives the team no count of total requests to compute a rate."
related: [observability, slo]
sources:
  - title: "OpenTelemetry on metrics"
    url: "https://opentelemetry.io/docs/concepts/signals/metrics/"
    supports: "Runtime measurements, metric instruments, and aggregation over time."
status: reviewed
updated: 2026-12-15
---

## Explanation
A metric captures a value such as a request count, a queue size, or request duration. It is like reading a thermometer every hour to see when a room heats up. Measurements can be aggregated into trends or grouped by attributes such as route.

## Why it exists
Individual events are too numerous to inspect during an incident. A failure count on its own also means something different under 10 requests than under 10,000. Metrics give responders values they can compare over time and across like groups.

## Where the name comes from
A metric is a measure. In operations, metrics are measures such as counts and sampled values recorded from a running system. The cited documentation does not give a naming history for this usage.

## When prompting AI
Specify what to measure, the unit, the labels, and the question the resulting query should answer. Use stable labels such as a route template so each request does not create its own time series.
